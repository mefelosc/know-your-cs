#!/usr/bin/env python3
"""Validador do plano do c14: confere a lei do lint ANTES de existir verbo.

Erros que este validador pegou antes de uma linha de conteúdo (e que o olho
nao pegaria):
  - html-css exigindo redes-http  -> P4, Redes e' campo posterior (pos 8 vs 3)
  - autenticacao-web exigindo cripto-simetrica -> P4, Seguranca e' posterior

Uso: python3 kyc_c14_precheck.py [--plano]
"""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / 'tools'))

C14 = [
    # (id, requires, depth, motivo do pre-requisito)
    ('html-css', [], 1, 'raiz do campo'),
    ('javascript-dom', ['html-css', 'funcoes'], 2, 'anima o html-css; usa funcoes do c2'),
    ('react-spa', ['javascript-dom'], 3, 'organiza o javascript-dom'),
    ('api-rest', ['react-spa', 'python-basico'], 3, 'o cliente do react-spa; servidor em Python'),
    ('autenticacao-web', ['api-rest'], 3, 'a API precisa saber quem chama'),
    ('docker-compose', ['api-rest'], 2, 'empacota a API'),
    ('acessibilidade-web', ['html-css', 'react-spa'], 2, 'a interface existe no html-css e no react'),
    ('publicar-web', ['acessibilidade-web', 'docker-compose', 'autenticacao-web'], 3,
     'sobe o que ja foi medido, empacotado e protegido por sessao'),
]

SAIEM = ['backend-rest', 'frontend-web', 'hci-ux']


def main():
    cur = json.loads((ROOT / 'data/curriculum.pt.json').read_text())
    req = json.loads((ROOT / 'data/requires.json').read_text())
    ordem = {a['id']: i for i, a in enumerate(cur)}
    campo = {b['id']: a['id'] for a in cur for b in a['blocks']}
    for b, _, _, _ in C14:
        campo.setdefault(b, 'c14')
    pos = {}
    for i, a in enumerate(cur):
        if a['id'] == 'c14':
            for j, b in enumerate(a['blocks']):
                pos[b['id']] = j

    erros, avisos = [], []

    print('=' * 74)
    print('1) P4 — pai vem antes (campo anterior, ou mesmo campo antes)')
    print('=' * 74)
    idx_plano = {b: i for i, (b, _, _, _) in enumerate(C14)}
    for b, rs, _, _ in C14:
        for r in rs:
            if r not in campo:
                erros.append(f'{b} exige {r}, que NAO existe no atlas')
                continue
            if ordem[campo[r]] > ordem['c14']:
                erros.append(f'P4 {b} (c14, pos {ordem["c14"]}) exige {r} de campo '
                             f'POSTERIOR ({campo[r]}, pos {ordem[campo[r]]})')
            elif campo[r] == 'c14' and idx_plano[r] >= idx_plano[b]:
                erros.append(f'P4 {b} exige {r}, que vem DEPOIS no mesmo campo')
    for e in erros:
        print('  ERRO:', e)
    if not erros:
        print('  (nenhuma violacao)')

    print()
    print('=' * 74)
    print('2) P8 — raiz do campo e o primeiro bloco')
    print('=' * 74)
    raizes = [b for b, rs, _, _ in C14 if not rs]
    if raizes != [C14[0][0]]:
        erros.append(f'P8 raiz {raizes} != primeiro bloco {C14[0][0]}')
        print('  ERRO: raiz', raizes, '!= primeiro', C14[0][0])
    else:
        print(f'  raiz = {raizes[0]} = primeiro bloco  OK')

    print()
    print('=' * 74)
    print('3) P3 — pai nao e mais avancado (faixa 1/2/3)')
    print('=' * 74)
    from lint_requires import profundidades, faixa  # as MESMAS funcoes do lint
    campo_m, prof = profundidades(cur, req)

    # simula o grafo novo para a faixa
    novo = dict(req)
    for b, rs, _, _ in C14:
        novo[b] = {'requires': rs, 'depth': 2}
    prof_novo = {}

    def calc(bid, seen=()):
        if bid in prof_novo:
            return prof_novo[bid]
        if bid in seen:
            return 0
        prof_novo[bid] = max([calc(r, seen + (bid,))
                              for r in (novo.get(bid, {}).get('requires') or [])],
                             default=-1) + 1
        return prof_novo[bid]

    for b, _, _, _ in C14:
        calc(b)
    for b, rs, _, _ in C14:
        for r in rs:
            if r in campo_m:
                if faixa(prof_novo[r]) > faixa(prof_novo[b]):
                    erros.append(f'P3 {b} (faixa {faixa(prof_novo[b])}) requer '
                                 f'{r} (faixa {faixa(prof_novo[r])})')
                    print(f'  ERRO: {b} <- {r}')
    print('  (nenhuma violacao)' if not any('P3' in e for e in erros) else '')

    print()
    print('=' * 74)
    print('4) P6 — faixa 1 nao volta depois de faixa 3 no mesmo campo')
    print('=' * 74)
    vi = [faixa(prof_novo[b]) for b, _, _, _ in C14]
    for i in range(1, len(vi)):
        if vi[i] == 1 and 3 in vi[:i]:
            erros.append(f'P6 {C14[i][0]} (faixa 1) depois de faixa 3')
            print(f'  ERRO: {C14[i][0]}')
    print('  faixas:', vi, '(nenhuma violacao)' if vi[0] == min(vi) else '')

    print()
    print('=' * 74)
    print('5) BECOS — todo bloco tem consumidor (o lint NAO cobre isso)')
    print('=' * 74)
    # O ULTIMO bloco do campo e o capstone: por definicao nao e exigido por
    # ninguem dentro do campo. Um campo fecha nele (regra do dono: a rampa
    # termina em um projeto que obrigou tudo). Nao e beco.
    CAPSTONE = C14[-1][0]
    consumido = set()
    for v in novo.values():
        consumido.update(x for x in (v.get('requires') or []))
    for b, _, _, _ in C14:
        interno = b in consumido
        externo = any(b in (novo[k].get('requires') or [])
                      for k in novo if campo.get(k, k) != 'c14')
        if interno or externo:
            estado = 'consumido'
        elif b == CAPSTONE:
            estado = 'capstone (ok por definicao)'
        else:
            estado = '<<< BECO SEM SAIDA'
            erros.append(f'{b} e beco sem saida: nenhum bloco o exige')
        quem = [k for k, v in novo.items()
               if b in (v.get('requires') or []) and campo.get(k, k) == 'c14']
        print(f'  {b:22s} {estado:28s} por {quem}')

    print()
    print('=' * 74)
    print('6) IDS: mantidos / novos / mortos')
    print('=' * 74)
    atuais = {b['id'] for a in cur if a['id'] == 'c14' for b in a['blocks']}
    novos = [b for b, _, _, _ in C14]
    for b in novos:
        tag = 'mantido' if b in atuais else 'NOVO'
        print(f'  {b:22s} {tag}')
    print(f'  saem: {sorted(atuais - set(novos))}')

    print()
    print('=' * 74)
    if erros:
        print(f'REPROVADO: {len(erros)} erro(s)')
        for e in erros:
            print('  -', e)
        return 1
    print('PLANO APROVADO: P3/P4/P6/P8 + sem beco sem saida')
    return 0


if __name__ == '__main__':
    sys.exit(main())