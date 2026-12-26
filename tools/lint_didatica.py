"""Validador da escada didática de 6 degraus (a mesma escada em todo bloco).

Uso:  python3 tools/lint_didatica.py                 # audita tudo, lista a dívida (exit 0)
      python3 tools/lint_didatica.py --field c0      # só um campo
      python3 tools/lint_didatica.py --topic o-que-e-computacao
      python3 tools/lint_didatica.py --json /tmp/escada.json
      python3 tools/lint_didatica.py --strict        # exit 1 se algum bloco da ESCADA_TOPICS fugir

Regra (decidida pelo dono, 16/09): todo bloco tem SEIS degraus, com o mesmo nome
e na mesma ordem, nos dois idiomas. O subtítulo depois dos dois-pontos é livre.

  1. A história primeiro      / History first
  2. Por dentro               / How it works
  3. Na prática               / In practice
  4. Onde isto se encaixa e para que serve / Where this fits and what it is for
  5. Armadilhas clássicas     / Classic traps
  6. Exemplo guiado           / Guided example

Blocos fora da escada entram como dívida listada (como no lint_articles_v3): a
régua é cobrada só dos tópicos em ESCADA_TOPICS, que cresce a cada lote.
Verde = exit 0. Vermelho (--strict) = exit 1 (não commitar).
"""

import argparse
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
HEAD_RE = re.compile(r"^(?:Etapa|Step)\s+(\d+)\s+—\s+(.*)$")

ESCADA_PT = [
    "a história primeiro",
    "por dentro",
    "na prática",
    "onde isto se encaixa e para que serve",
    "armadilhas clássicas",
    "exemplo guiado",
]
ESCADA_EN = [
    "history first",
    "how it works",
    "in practice",
    "where this fits and what it is for",
    "classic traps",
    "guided example",
]
NOMES_PT = ESCADA_PT

# Tópicos já migrados para a escada (aumentar a cada lote; 1 campo = 1 commit).
ESCADA_TOPICS = {
    "acessibilidade-web",
    "adr-e-documentacao",
    "agentes-seguranca-mlops",
    "al-khwarizmi-algebra",
    "aleatoriedade-aproximacao",
    "algebra-basica",
    "algebra-booleana",
    "algebra-linear",
    "algoritmo-de-euclides",
    "algoritmos-em-c",
    "algoritmos-quanticos",
    "algoritmos-strings",
    "alocadores-malloc",
    "analise-amortizada",
    "android-e-ios-por-dentro",
    "animacao-interpolacao",
    "api-rest",
    "apis-web",
    "aprendizado-por-reforco",
    "armazenamento-distribuido",
    "design-de-interacao",
    "programacao-paralela-cpu",
    "requisitos-e-especificacao",
    "usabilidade-testes",
    "armazenamento-indices",
    "arquitetura",
    "arquitetura-gpu",
    "arquitetura-software",
    "arquivos-e-io",
    "arquivos-e-registros",
    "arvore-das-linguagens",
    "arvores-avancadas",
    "arvores-binarias-bst",
    "arvores-boosting",
    "assembly-riscv",
    "atencao-transformer",
    "autenticacao-web",
    "auth-oauth",
    "babbage-lovelace",
    "backtracking-e-poda",
    "barramentos-e-buffers",
    "benchmark-e-perfil",
    "bert-gpt-pretraining",
    "biblioteca-padrao-c",
    "big-o",
    "bitkeeper-e-o-precedente",
    "bits-bytes",
    "bits-de-imagem-e-som",
    "boot-kernel",
    "build-make-cmake",
    "bundlers-e-build",
    "busca-binaria-divisao",
    "bytecode-vm",
    "c-arquivos-e-io",
    "c-em-2026",
    "c-ponteiros-memoria",
    "c-processos-e-pipes",
    "c-structs-alocacao",
    "caching-estrategias",
    "calculadora-maquina-de-pilha",
    "calculo-otimizacao",
    "camada-fisica-enlace",
    "capstone-distribuido",
    "capstone-plataforma",
    "carreira-junior",
    "cat-wc-em-c",
    "cdn-edge",
    "cesar-enigma",
    "chamadas-sistema",
    "chaos-resiliencia",
    "chave-publica-rsa",
    "chroot-e-jails",
    "cicd-deploy",
    "circuito-integrado",
    "circuitos-e-complexidade",
    "clean-code",
    "cloud-aws",
    "cobol-lisp-algol",
    "code-review-com-ia",
    "codigo-maquina-encoding",
    "como-estudar",
    "como-uma-ia-funciona",
    "compilacao-separada",
    "compilador-vs-interpretador",
    "compiladores",
    "complexidade-pnp",
    "compressao-intro",
    "computabilidade",
    "computadores-humanos",
    "comunicacao-tecnica",
    "comunidade-oss",
    "concorrencia",
    "concorrencia-linguagens",
    "conjunto-instrucoes-isa",
    "conjuntos-relacoes-funcoes",
    "consenso-raft",
    "consistencia-cap",
    "consultas-em-sql",
    "contagem-e-combinatoria",
    "containers-producao",
    "contrato-com-ia",
    "controle-de-fluxo",
    "convencao-de-chamadas",
    "copy-on-write-fork",
    "cp40-virtualizacao",
    "cpu-hack",
    "cripto-simetrica",
    "crise-do-software-1968",
    "cuda-fundamentos",
    "da-tecla-ao-pixel",
    "deadlock-livelock",
    "debug-erros",
    "debug-gdb-valgrind",
    "decoerencia-e-erros",
    "deep-learning",
    "depuracao-embarcada",
    "desenvolvimento-com-agentes",
    "design-patterns",
    "diagnostico-rede",
    "diff-e-patch",
    "difusao-e-multimodal",
    "distribuidos",
    "dns-resolucao",
    "docker-compose",
    "dockerfile-por-dentro",
    "dp-greedy",
    "drivers-modulos",
    "editor-de-texto",
    "eletricidade-e-circuito",
    "emaranhamento",
    "embarcados-tempo-real",
    "enderecos-fisicos-virtuais",
    "energia-e-consumo",
    "engenharia-dados",
    "entrevistas-tecnicas",
    "escalonador-de-brinquedo",
    "escalonamento",
    "estruturas-essenciais",
    "estruturas-lineares",
    "estudar-com-ia",
    "etica-tecnologia",
    "evals-e-benchmarks",
    "fabricacao-de-chips",
    "features-avaliacao",
    "ferramentas-dsl",
    "finetuning-alinhamento",
    "finops-e-custos",
    "firmware-e-bootloader",
    "fluxo-np-pratica",
    "fortran-1957",
    "fracoes-razoes-porcentagem",
    "funcional-avancado",
    "funcoes",
    "funcoes-e-graficos",
    "futuro-tendencias",
    "garbage-collection",
    "gcc-e-o-compilador",
    "genericidade-traits",
    "geracao-de-linguagens",
    "git-bisect-e-historico",
    "git-em-equipe",
    "git-essencial",
    "gpio-e-sensores",
    "gpu-vs-cpu",
    "graficos-pipeline-3d",
    "graficos-rasterizacao",
    "grafos-avancados",
    "grafos-intro",
    "grafos-travessia",
    "gramaticas-livres",
    "hash-dinamica",
    "hci-e-usabilidade",
    "heaps-prioridade",
    "hipertexto-berners-lee",
    "historia-da-computacao",
    "hollerith-tabulation",
    "hopper-a0",
    "html-css",
    "ia-ml",
    "iluminacao-texturas",
    "indices-otimizacao",
    "inducao-e-recursao",
    "inferencia-vllm",
    "ingles-tecnico",
    "instalacao-ambiente",
    "inteiros-complemento2",
    "interpretabilidade",
    "interpretador-por-dentro",
    "interpretador-proprio",
    "interpretadores-ast",
    "interrupcoes-excecoes",
    "ip-subredes",
    "ipc-sinais",
    "iteradores-e-geradores",
    "jacquard-tear",
    "javascript-dom",
    "javascript-e-a-web",
    "karnaugh-minimizacao",
    "kolmogorov-e-compressao",
    "kubernetes-basico",
    "latches-flipflops",
    "lei-de-moore",
    "linguagens-regulares",
    "linker-loader-elf",
    "linux-admin",
    "logica-computacional",
    "logica-e-quantificadores",
    "lojas-e-distribuicao",
    "malloc-por-dentro",
    "man-e-documentacao",
    "maquinas-estado",
    "maquinas-turing",
    "memoria-associativa",
    "memoria-cache",
    "memoria-gpu-otimizacao",
    "memorias-sram-dram",
    "mensageria-eventos",
    "metaprogramacao-macros",
    "microarquitetura-intro",
    "microcontrolador",
    "mini-git",
    "mini-gpt",
    "mini-shell-em-c",
    "ml-probabilistico",
    "mlops-e-deploy",
    "mmap-arquivos",
    "mnemonicos-wilkes",
    "mobile-plataformas",
    "modelagem",
    "modelos-osi",
    "modos-enderecamento",
    "monorepo-e-build",
    "montador-por-dentro",
    "montador-projeto",
    "multiplexadores-decodificadores",
    "mvcc-e-isolamento",
    "namespaces-e-cgroups",
    "new-sql-distribuido",
    "nlp-embeddings",
    "normalizacao",
    "nosql-modelos",
    "np-completude",
    "numeros-codigos",
    "numeros-e-operacoes",
    "nuvem-multi-regiao",
    "o-que-e-computacao",
    "o-que-e-um-programa",
    "observabilidade-distribuida",
    "observabilidade-sre",
    "offline-e-sincronizacao",
    "open-source-e-carreira",
    "ordenacao-algoritmos",
    "orientacao-objetos",
    "otimizacao-de-compilador",
    "otimizacao-ml",
    "otimizador-consultas",
    "owasp-top10",
    "pacotes-ambientes",
    "paginacao-segmentacao",
    "panorama-algoritmos",
    "panorama-bancada-git",
    "panorama-hardware",
    "panorama-ia-fronteira",
    "panorama-linguagens",
    "panorama-redes-bancos",
    "panorama-seguranca-web",
    "panorama-so",
    "paradigmas",
    "paralelismo-simd",
    "paridade-checksums",
    "pascal-leibniz-calculadoras",
    "path-e-ambiente",
    "pensamento-computacional",
    "pentest-red-team",
    "perceptron-e-invernos",
    "permissoes-e-usuarios",
    "pesquisa-eficaz",
    "pilhas-filas-deques",
    "pipeline-paralelismo",
    "pki-tls",
    "ponto-flutuante-ieee",
    "por-que-computar",
    "portas-logica",
    "portas-quanticas",
    "portas-universais",
    "portfolio-github",
    "potencias-raizes-logaritmos",
    "pre-processador-e-macros",
    "predicao-desvios",
    "primeiro-programa-binario",
    "primeiro-repositorio",
    "privacidade-lgpd",
    "prob-estatistica",
    "profiling-nsight",
    "programacao-logica",
    "projeto-embarcado",
    "projeto-final",
    "projeto-mobile",
    "projeto-python",
    "proposicoes-e-conectivos",
    "protocolos-iot",
    "provas-e-contraexemplos",
    "publicar-web",
    "python-basico",
    "quantica-em-2026",
    "qubit-e-superposicao",
    "quic-e-http3",
    "rag-avaliacao-llm",
    "ray-tracing",
    "rcs-cvs-svn",
    "react-spa",
    "realidade-virtual-e-ar",
    "recorrencias-divide-conquer",
    "recursao",
    "redes-http",
    "reducoes-chomsky",
    "refatoracao-legado",
    "regex",
    "registradores-contadores",
    "registradores-pilha-chamadas",
    "regressao-regularizacao",
    "rele-e-valvula",
    "relogio-clock-sincronismo",
    "relogios-distribuidos",
    "relogios-logicos",
    "replicacao-backup",
    "replicacao-consistencia",
    "resposta-incidentes",
    "risc-cisc-arm",
    "roteamento-bgp",
    "seguranca",
    "seguranca-de-ia",
    "seguranca-redes",
    "seguranca-software",
    "semicondutor-fisica",
    "serverless",
    "shaders-webgl",
    "shannon-rele-logica",
    "sharding-particionamento",
    "sinais-analogico-digital",
    "sincronizacao-locks",
    "sintaxe-gramaticas",
    "sistemas-arquivos",
    "sistemas-tipos",
    "so-processos",
    "sockets-pratica",
    "somadores-subtratores",
    "somas-e-series",
    "sql-avancado",
    "sql-basico",
    "streaming-kafka",
    "strings-e-texto",
    "system-design",
    "system-design-entrevista",
    "tcp-udp",
    "telegrafo-arpanet",
    "tensor-cores-precisao",
    "teoria-da-informacao",
    "teoria-numeros",
    "terminal-e-shell",
    "terraform-iac",
    "testes-avancados",
    "testes-de-contrato",
    "testes-design",
    "testes-em-mobile",
    "tipos-e-undefined-behavior",
    "tipos-memoria",
    "tlb-traducao",
    "tls-certificados",
    "tolerancia-falhas",
    "transacoes-acid",
    "transacoes-saga",
    "transistor-cmos",
    "transistor-moore",
    "tratamento-erros",
    "treino-distribuido",
    "triton-kernels",
    "tty-e-historia-do-terminal",
    "two-pointers",
    "ui-mobile-e-ciclo-de-vida",
    "ula-circuitos",
    "unicode-e-texto",
    "union-find",
    "unix-e-o-c",
    "verificacao-de-tipos-pratica",
    "virtualizacao-containers",
    "visao-cnn",
    "von-neumann-edsac",
    "wal-recuperacao",
    "web-performance",
    "webassembly",
    "webgpu-kernels",
    "websocket-grpc",
}


def degrau(heading_text):
    """Devolve (numero, rotulo, subtitulo) de um heading, ou None se não for degrau."""
    m = HEAD_RE.match(heading_text.strip())
    if not m:
        return None
    numero, resto = int(m.group(1)), m.group(2)
    if ":" in resto:
        rot, sub = resto.split(":", 1)
    else:
        rot, sub = resto, ""
    return numero, rot.strip().lower(), sub.strip()


def _refs(blocos):
    """Referências internas do tipo "Etapa 3" / "Etapas 1 a 4" / "Step 3", com faixa."""
    achadas = []
    for x in blocos:
        textos = []
        if isinstance(x.get("text"), str):
            textos.append(x["text"])
        if isinstance(x.get("items"), list):
            for it in x["items"]:
                if isinstance(it, str):
                    textos.append(it)
                elif isinstance(it, dict):
                    textos += [v for v in it.values() if isinstance(v, str)]
        for t in textos:
            for m in re.finditer(r"(?:Etapa|Step)s?\s+(\d+)(?:\s*(?:a|–|-|to)\s*(\d+))?", t):
                achadas.append((int(m.group(1)), int(m.group(2)) if m.group(2) else None))
    return achadas


def auditar(lang, arts, campo_por_topico):
    esperado = ESCADA_PT if lang == "pt" else ESCADA_EN
    linhas = []
    for topic, blocos in arts.items():
        headings = [b["text"] for b in blocos if b.get("type") == "heading"]
        degraus = [degrau(h) for h in headings]
        rotulos = [d[1] for d in degraus if d]
        faltando = [esperado[i] for i in range(6) if i >= len(rotulos) or rotulos[i] != esperado[i]]
        n = len(headings)
        refs = _refs(blocos)
        fora_faixa = [r for r in refs if r[0] > n or (r[1] and r[1] > n) or r[0] < 1]
        strings = [x for x in blocos if isinstance(x, dict) and x.get("type") not in ("heading",)]
        tipos = [x.get("type") for x in strings]
        linhas.append(
            {
                "topic": topic,
                "campo": campo_por_topico.get(topic, "?"),
                "lang": lang,
                "n_etapas": len(headings),
                "rotulos": rotulos,
                "faltando": faltando,
                # head não seguem o padrão "Etapa N — ..." (heading fora da escada)
                "headings_fora": [h for h in headings if not HEAD_RE.match(h.strip())],
                "sem_subtitulo": [d[1] for d in degraus if d and not d[2]],
                "refs_fora_faixa": fora_faixa,
                "tipos_fecho": tipos[-5:],
                "ok": rotulos == esperado and all(d[2] for d in degraus if d) and not fora_faixa,
                "migrado": topic in ESCADA_TOPICS,
            }
        )
    return linhas


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--field", help="filtra por campo (ex.: c0)")
    ap.add_argument("--topic", help="filtra por tópico")
    ap.add_argument("--json", help="grava o relatório completo em JSON")
    ap.add_argument("--strict", action="store_true", help="falha se um tópico migrado fugir da escada")
    ap.add_argument("--todo", action="store_true", help="lista os blocos fora da escada, por campo")
    ap.add_argument("--rules", action="store_true", help="imprime a régua e sai")
    args = ap.parse_args()

    if args.rules:
        print("Régua (6 degraus, mesma ordem):")
        for i, (pt, en) in enumerate(zip(ESCADA_PT, ESCADA_EN), 1):
            print(f"  {i}. {pt} / {en}")
        return 0

    campo_por_topico = {}
    cur = json.loads((ROOT / "data/curriculum.pt.json").read_text())
    for art in cur:
        for blk in art["blocks"]:
            campo_por_topico[blk["id"]] = art["id"]

    rel = []
    for lang in ("pt", "en"):
        arts = json.loads((ROOT / f"data/articles.{lang}.json").read_text())
        rel += auditar(lang, arts, campo_por_topico)

    if args.field:
        rel = [r for r in rel if r["campo"] == args.field]
    if args.topic:
        rel = [r for r in rel if r["topic"] == args.topic]

    if args.json:
        pathlib.Path(args.json).write_text(json.dumps(rel, ensure_ascii=False, indent=2))
        print(f"relatório completo: {args.json}")

    por_topico = {}
    for r in rel:
        por_topico.setdefault(r["topic"], {})[r["lang"]] = r

    migrados = [t for t, v in por_topico.items() if v.get("pt", {}).get("migrado")]
    fora = [t for t in por_topico if t not in set(migrados)]

    for t in sorted(migrados):
        v = por_topico[t]
        quebrados = [lang for lang, r in v.items() if not r["ok"]]
        if quebrados:
            for lang in quebrados:
                r = v[lang]
                print(f"ESCADA-FALHA {t} [{lang}]: falta {', '.join(r['faltando']) or 'nada'}")
        else:
            print(f"ESCADA-OK {t} ({v['pt']['n_etapas']} degraus, pt+en)")

    # paridade de etapas pt/en nos blocos fora da escada
    despar = [t for t in fora if por_topico[t]["pt"]["n_etapas"] != por_topico[t]["en"]["n_etapas"]]

    if args.todo:
        faltas = {nome: 0 for nome in NOMES_PT}
        for t in fora:
            for f in por_topico[t]["pt"]["faltando"]:
                faltas[NOMES_PT[ESCADA_PT.index(f)]] += 1
        por_campo = {}
        for t in fora:
            por_campo.setdefault(por_topico[t]["pt"]["campo"], []).append(t)
        for campo in sorted(por_campo):
            ts = por_campo[campo]
            cont = {}
            for t in ts:
                n = por_topico[t]["pt"]["n_etapas"]
                cont[n] = cont.get(n, 0) + 1
            dist = ", ".join(f"{k} etapas: {v}" for k, v in sorted(cont.items()))
            print(f"\n{campo}: {len(ts)} tópicos fora ({dist})")
            for t in sorted(ts):
                r = por_topico[t]["pt"]
                print(f"   {t:<32} {r['n_etapas']:>2} etapas | falta: {', '.join(r['faltando'])}")
        print("\nfaltas por degrau (tópicos):")
        for nome, n in sorted(faltas.items(), key=lambda kv: -kv[1]):
            print(f"   {n:>3}  {nome}")

    print(f"\nescada={len(migrados)} fora={len(fora)} total={len(por_topico)}"
          + (f" | etapas pt≠en em {len(despar)} tópicos" if despar else ""))

    if args.strict and any(not por_topico[t][lang]["ok"] for t in migrados for lang in ("pt", "en")):
        print("FALHA: tópico migrado fora da escada.")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
