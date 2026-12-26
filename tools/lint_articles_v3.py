"""Validador do verbete wiki-v3 (ordem canônica + scaffolding sem jargão solto).

Uso:  python3 tools/lint_articles_v3.py            # audita tudo, falha se algum V3 violar
      python3 tools/lint_articles_v3.py terminal-git  # só um tópico

Regras V3 (só cobradas dos tópicos em V3_TOPICS; o resto é dívida listada):
  1. blocos[0] é lede; último bloco é callout (mão na massa).
  2. sem headings genéricos (História/Contexto/Uso); todo heading começa
     com "Etapa" (pt) / "Step" (en) — a aula é uma escada numerada.
  3. scaffolding: cada termo de keyTerms aparece no texto das etapas
     ANTES do glossário (nada é cobrado sem ter sido ensinado acima).
  4. >= 4 links wiki nas etapas (tudo se conecta; pt → pt.wikipedia, en → en.wikipedia).
  5. timeline com textos longos (média >= 60 chars): datas explicam decisões.
  6. paridade pt/en: mesma sequência de tipos de bloco.

Verde = exit 0. Vermelho = exit 1 (não commitar).
"""

import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
LINK_RE = re.compile(r"\[([^\[\]]+)\]\((https:\/\/(?:[^()\s]|\([^()\s]*\))*)\)")

# Tópicos já reescritos no modelo V3 (aumentar a cada lote; 1 tópico = 1 commit).
V3_TOPICS = {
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

GENERIC_PT = {
    "história",
    "contexto: onde se encaixa",
    "contexto: onde isso se encaixa",
    "uso: para que serve",
    "uso: para que serve hoje",
    "uso: para que serve hoje?",
}
GENERIC_EN = {
    "history",
    "context: where this fits",
    "context in the map",
    "use: what it is for",
    "usage: why it matters today",
}


def steps_text(blocks: list) -> str:
    """Texto das etapas (tudo antes de timeline/figures/keyTerms/video/callout)."""
    out = []
    for b in blocks:
        if b["type"] in ("timeline", "figures", "keyTerms", "video", "callout"):
            break
        out.append(json.dumps(b, ensure_ascii=False))
    return "\n".join(out).lower()


def check_topic(tid: str, blocks: list, lang: str) -> list[str]:
    errs = []
    types = [b["type"] for b in blocks]
    if not blocks or blocks[0]["type"] != "lede":
        errs.append("blocos[0] não é lede")
    if not blocks or blocks[-1]["type"] != "callout":
        errs.append("último bloco não é callout")
    generic = GENERIC_PT if lang == "pt" else GENERIC_EN
    want = "etapa" if lang == "pt" else "step"
    headings = [b["text"] for b in blocks if b["type"] == "heading"]
    if not headings:
        errs.append("sem headings (aula sem etapas)")
    nums: list[int] = []
    for h in headings:
        if h.strip().lower() in generic:
            errs.append(f"heading genérico: {h!r}")
        if not h.strip().lower().startswith(want):
            errs.append(f"heading sem {want!r}: {h!r}")
        mnum = re.search(r"(?:etapa|step)\s+(\d+)", h.strip().lower())
        if mnum:
            nums.append(int(mnum.group(1)))
    # Etapas em sequência 1..N na ordem da fonte (história-primeiro de verdade,
    # sem Etapa 1 no meio — caso distribuidos)
    if nums != list(range(1, len(nums) + 1)):
        errs.append(f"etapas fora de sequência: {nums}")
    # scaffolding: keyTerms ensinados antes de cobrados
    taught = steps_text(blocks)
    for b in blocks:
        if b["type"] == "keyTerms":
            if not isinstance(b.get("items"), list) or not 3 <= len(b["items"]) <= 8:
                errs.append("keyTerms deve ter entre 3 e 8 itens")
            for item in b.get("items", []):
                if not isinstance(item.get("term"), str) or not isinstance(item.get("text"), str):
                    errs.append("keyTerm com schema inválido")
                    continue
                if item["term"].lower() not in taught:
                    errs.append(f"keyTerm sem ensino prévio: {item['term']!r}")
    links = [m.group(2) for b in blocks for m in LINK_RE.finditer(json.dumps(b, ensure_ascii=False))]
    host = "pt.wikipedia.org" if lang == "pt" else "en.wikipedia.org"
    wiki = [u for u in links if host in u]
    if len(wiki) < 4:
        errs.append(f"poucos links wiki ({len(wiki)} < 4)")
    for b in blocks:
        if b["type"] == "timeline":
            avg = sum(len(i["text"]) for i in b["items"]) / max(1, len(b["items"]))
            if avg < 60:
                errs.append(f"timeline rasa (média {avg:.0f} < 60 chars)")
            # ordem cronológica (mesma regra do curriculum.test.ts)
            def _key(y: str) -> int:
                import re as _re

                m = _re.search(r"\d{3,4}", y)
                if not m:
                    return 10**9
                n = int(m.group(0))
                return -n if ("a.C" in y or "BC" in y) else n

            ks = [_key(i["year"]) for i in b["items"]]
            if ks != sorted(ks):
                errs.append(f"timeline fora de ordem: {[i['year'] for i in b['items']]}")
    return errs


def main() -> None:
    only = set(sys.argv[1:])
    arts = {lang: json.loads((ROOT / "data" / f"articles.{lang}.json").read_text()) for lang in ("pt", "en")}
    fails = 0
    todo = 0
    for tid in sorted(arts["pt"]):
        if only and tid not in only:
            continue
        if tid not in V3_TOPICS:
            todo += 1
            continue
        for lang in ("pt", "en"):
            errs = check_topic(tid, arts[lang].get(tid, []), lang)
            # paridade de estrutura pt/en
            tp = [b["type"] for b in arts["pt"].get(tid, [])]
            te = [b["type"] for b in arts["en"].get(tid, [])]
            if lang == "en" and tp != te:
                errs.append(f"sequência de blocos diverge pt/en: {tp} x {te}")
            for e in errs:
                print(f"V3-FAIL {tid} [{lang}]: {e}")
            fails += len(errs)
        if not errs:
            print(f"V3-OK {tid}")
    print(f"v3={len(V3_TOPICS)} dívida={todo} falhas={fails}")
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
