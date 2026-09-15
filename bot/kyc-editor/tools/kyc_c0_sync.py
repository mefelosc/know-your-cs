#!/usr/bin/env python3
"""Sincroniza a estrutura do Campo 0 (categorias por tópico).

Reescreve, a partir do spec abaixo:
  - a ordem dos blocos do c0 em data/curriculum.{pt,en}.json (a lei P4 lê daqui)
  - a lista blockIds do c0 em src/lib/fields.ts
  - as categorias do c0 em src/lib/trilhas.ts

Uso: python3 bot/kyc-editor/tools/kyc_c0_sync.py
"""
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[3]

# (id, nome pt, tagline pt, nome en, tagline en, blocos existentes na categoria)
CATS = [
    ('hist', 'História da computação', 'Da contagem no barro aos computadores ligados em rede: o panorama que dá mapa ao curso.',
     'History of computing', 'From clay counting to networked computers: the panorama that maps the course.',
     ['historia-da-computacao', 'babbage-ada-motores', 'von-neumann-modelo', 'transistor-moore', 'era-mainframe-pc', 'unix-c-historia', 'internet-web-origens']),
    ('intro', 'Introdução à Ciência da Computação', 'O que é computar, como a máquina é por dentro, o que é um programa e até onde dá para ir.',
     'Introduction to Computer Science', 'What computing is, how the machine looks inside, what a program is and how far it can go.', []),
    ('metodo', 'Método de estudo', 'Como estudar aqui sem se perder: ritual, revisão e constância.',
     'Study method', 'How to study here without getting lost: ritual, review, consistency.', ['como-estudar']),
    ('oficina', 'Oficina: ambiente', 'A bancada montada: editor, interpretador e terminal prontos no dia 1.',
     'Workshop: environment', 'The bench set up: editor, interpreter and terminal ready on day one.', ['instalacao-ambiente']),
    ('terminal', 'Terminal', 'A linha de comando como ferramenta diária: navegar, criar, encadear.',
     'Terminal', 'The command line as a daily tool: navigate, create, chain.', ['terminal-git']),
    ('git', 'Git', 'A história, o essencial e o dia a dia do versionamento, do zero ao avançado.',
     'Git', 'The history, the essentials and the daily practice of version control.', []),
    ('internet', 'Internet: o mapa', 'O caminho ponta a ponta: pacotes, nomes, servidores e a física por baixo.',
     'Internet: the map', 'The end-to-end path: packets, names, servers and the physics underneath.', ['internet-como-funciona']),
    ('numeros', 'Números e códigos', 'Como o mundo vira bit: bases, texto e as convenções que todo programa assume.',
     'Numbers and codes', 'How the world becomes bits: bases, text and the conventions every program assumes.', ['numeros-codigos']),
    ('matematica', 'Matemática do zero', 'A matemática que a faculdade assume que você já sabe, começando do começo mesmo.',
     'Math from zero', 'The math college assumes you already know, starting from the very beginning.', []),
    ('logica', 'Lógica', 'Proposições, conectivos e prova: a linguagem exata do resto do curso.',
     'Logic', 'Propositions, connectives and proof: the exact language of the rest of the course.', ['logica-discreta']),
    ('ingles', 'Inglês técnico', 'Ler a documentação no original: cognatos, rotina e vocabulário de oficina.',
     'Technical English', 'Read the docs in the original: cognates, routine and workshop vocabulary.', ['ingles-tecnico']),
    ('pesquisa', 'Pesquisa eficaz', 'Achar a resposta certo: operadores, fontes e a pergunta que destrava.',
     'Effective search', 'Find the right answer: operators, sources and the question that unblocks you.', ['pesquisa-eficaz']),
    ('comunidade', 'Comunidade e open source', 'Pedir ajuda, contribuir e devolver: o software como obra coletiva.',
     'Community and open source', 'Ask for help, contribute and give back: software as collective work.', ['comunidade-oss']),
]

# blocos novos na ordem interna da categoria (origem → introdução → uso → avançado)
INS = {
    'intro': ['o-que-e-computacao', 'anatomia-do-computador', 'o-que-e-um-programa', 'limites-da-computacao'],
    'git': ['historia-do-git', 'introducao-ao-git', 'git-no-dia-a-dia', 'git-avancado'],
    'matematica': ['numeros-e-operacoes', 'fracoes-porcentagem', 'potencias-raizes', 'algebra-basica', 'funcoes-e-graficos', 'notacao-matematica'],
    'logica': ['proposicoes-e-conectivos', 'logica-discreta'],
}


def ordem_final(existentes: set) -> list:
    final = []
    for cid, _a, _b, _c, _d, ids in CATS:
        for b in INS.get(cid, ids):
            if b in existentes:
                final.append(b)
    return final


def sync_curriculum() -> list:
    final = None
    for loc in ('pt', 'en'):
        p = ROOT / 'data' / f'curriculum.{loc}.json'
        cur = json.loads(p.read_text())
        c0 = [a for a in cur if a['id'] == 'c0'][0]
        byid = {b['id']: b for b in c0['blocks']}
        final = ordem_final(set(byid))
        faltando = [b for b in byid if b not in final]
        assert not faltando, f'blocos fora do spec: {faltando}'
        c0['blocks'] = [byid[i] for i in final]
        p.write_text(json.dumps(cur, ensure_ascii=False, indent=2) + '\n')
    return final


def sync_fields(final: list) -> None:
    fp = ROOT / 'src' / 'lib' / 'fields.ts'
    s = fp.read_text()
    novo = '    blockIds: [' + ', '.join(f"'{b}'" for b in final) + '],'
    s2 = re.sub(r"(id: 'c0',\n(?:    papel: '[a-z]+',\n)?)    blockIds: \[[^\]]*\],", lambda m: m.group(1) + novo, s, count=1)
    assert novo in s2, 'fields.ts c0 não casou'
    fp.write_text(s2)


def sync_trilhas(final: list) -> None:
    linhas = ['  c0: [']
    pos = 0
    for cid, n_pt, t_pt, n_en, t_en, ids in CATS:
        lista = [b for b in INS.get(cid, ids) if b in final]
        if not lista:
            continue
        frm, pos = pos, pos + len(lista)
        linhas.append('    {')
        linhas.append(f"      id: '{cid}',")
        linhas.append(f'      from: {frm},')
        linhas.append(f'      to: {pos},')
        linhas.append(f"      pt: {{ name: '{n_pt}', tagline: '{t_pt}' }},")
        linhas.append(f"      en: {{ name: '{n_en}', tagline: '{t_en}' }}")
        linhas.append('    },')
    linhas.append('  ],')
    tp = ROOT / 'src' / 'lib' / 'trilhas.ts'
    t = tp.read_text()
    t2 = re.sub(r"  c0: \[\n(?:.*?\n)*?  \],\n  c1: \[", '\n'.join(linhas) + '\n  c1: [', t, count=1)
    assert t2.count('  c0: [') == 1, 'trilhas.ts c0 não casou'
    tp.write_text(t2)


if __name__ == '__main__':
    final = sync_curriculum()
    sync_fields(final)
    sync_trilhas(final)
    print(f'c0 sincronizado: {len(final)} blocos')
    print('  ' + '\n  '.join(final))
