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
    "limites-da-computacao",
    "o-que-e-um-programa",
    "anatomia-do-computador",
    "o-que-e-computacao",
    "proposicoes-e-conectivos",
    "notacao-matematica",
    "funcoes-e-graficos",
    "algebra-basica",
    "potencias-raizes",
    "fracoes-porcentagem",
    "numeros-e-operacoes",
    "git-no-dia-a-dia",
    "introducao-ao-git",
    "historia-do-git","agentes-mlops", "agentes-react", "aleatoriedade-aproximacao", "algebra-booleana", "algebra-linear", "algoritmos-strings", "alinhamento-rlhf", "alocadores-malloc", "amostragem-quantizacao", "apis-web", "armazenamento-distribuido", "armazenamento-indices", "arquitetura", "arquitetura-gpu", "arquitetura-software", "arvores-avancadas", "arvores-boosting", "arvores-ensembles", "arvores-heaps", "ascii-unicode", "assembly-riscv", "atencao-transformer", "auth-oauth", "automatos", "avaliacao-llm", "babbage-ada-motores", "backend-rest", "benchmark-profiling", "bert-gpt-pretraining", "bibliotecas-aceleradas", "big-o", "bits-bytes", "boot-kernel", "build-make-cmake", "busca-planejamento", "bytecode-vm", "caching-estrategias", "calculo-otimizacao", "capstone-agente", "capstone-nlp", "capstone-plataforma", "capstone-tabular", "carreira-junior", "cdn-edge", "chamadas-sistema", "chaos-resiliencia", "cicd-deploy", "clean-code", "cloud-aws", "cnns-rnns", "codigo-maquina-encoding", "colaboracao", "coloracao-grafos", "combinatoria-inducao", "como-estudar", "compiladores", "complexidade-pnp", "compressao-intro", "computabilidade", "comunicacao-tecnica", "comunidade-oss", "concorrencia", "concorrencia-linguagens", "conjunto-instrucoes-isa", "conjuntos-funcoes", "consenso-raft", "consistencia-cap", "contribuicao-oss", "copy-on-write-fork", "cpu-hack", "cripto-aplicada-tls", "cripto-simetrica", "criptografia-informacao", "cuda-fundamentos", "deadlock-livelock", "debug-erros", "debug-gdb-valgrind", "deep-learning", "design-patterns", "design-patterns-avancado", "disco-particoes", "distribuidos", "docker-compose", "dp-greedy", "drivers-modulos", "embeddings-palavras", "embeddings-rag", "enderecos-fisicos-virtuais", "energy-power-wall", "engenharia-dados", "entrevista-comportamental", "entrevistas-tecnicas", "era-mainframe-pc", "escalonamento", "estruturas-essenciais", "etica-tecnologia", "features-avaliacao", "ferramentas-dsl", "finetuning-instrucao", "forense-incidentes", "frontend-web", "funcional-avancado", "futuro-tendencias", "garbage-collection", "genericidade-traits", "gerenciamento-memoria", "git-avancado", "grafos-avancados", "grafos-intro", "gramaticas-livres", "hardware-software", "hash-dinamica", "hci-ux", "hierarquia-memoria", "historia-da-computacao", "html-css", "ia-ml", "imagens-audio-digital", "indecidibilidade", "indices-otimizacao", "inferencia-vllm", "ingles-tecnico", "instalacao-ambiente", "inteiros-complemento2", "internet-como-funciona", "internet-web-origens", "interpretadores-ast", "interrupcoes-excecoes", "ip-subredes", "ipc-sinais", "javascript-dom", "journaling-recuperacao", "kubernetes-basico", "latches-flipflops", "linguagens-regulares", "linker-loader-elf", "linux-admin", "llms-pratica", "logica-computacional", "logica-discreta", "lora-peft", "maquinas-estado", "maquinas-turing", "memoria-cache", "memoria-gpu-otimizacao", "memorias-sram-dram", "mensageria-eventos", "mensageria-streaming", "metaprogramacao-macros", "microarquitetura-intro", "ml-classico", "ml-probabilistico", "mmap-arquivos", "modelagem", "modelos-osi", "modos-enderecamento", "multiplexadores-decodificadores", "nlp-classico", "normalizacao", "nosql-documento", "np-completude", "numeros-codigos", "nuvem-devops", "nuvem-multi-regiao", "observabilidade-sre", "ordenacao-grafos", "orientacao-objetos", "orquestracao-agentes", "otimizacao-compilador", "otimizacao-ml", "otimizador-consultas", "owasp-top10", "pacotes-ambientes", "paginacao-segmentacao", "paradigmas", "paralelismo-simd", "paralelismo-smp", "paridade-checksums", "pensamento-computacional", "pentest-red-team", "perfilamento-otimizacao", "permissoes-acesso", "pesquisa-eficaz", "pipeline-paralelismo", "pki-tls", "ponto-flutuante-ieee", "portas-logica", "portas-logicas-familias", "portfolio-github", "predicao-desvios", "privacidade-lgpd", "prob-estatistica", "profiling-nsight", "programacao-logica", "projeto-final", "protecao-isolamento", "python-basico", "quantizacao-gguf", "rag-avancado", "react-spa", "recorrencias-series", "recursao", "redes-http", "redes-tcp-dns", "refatoracao-legado", "regex-ferramentas", "registradores-contadores", "registradores-pilha-chamadas", "regressao-regularizacao", "regressao-validacao", "relogio-clock-sincronismo", "relogios-distribuidos", "replicacao-backup", "replicacao-consistencia", "replicacao-sharding", "resposta-incidentes", "risc-cisc-arm", "roteamento-bgp", "seguranca", "seguranca-llm", "seguranca-pratica", "seguranca-redes", "seguranca-software", "service-mesh-observabilidade", "serving-gpu", "shell-scripting", "simplificacao-karnaugh", "simuladores-hdl", "sinais-analogico-digital", "sincronizacao-locks", "sintaxe-gramaticas", "sistemas-arquivos", "sistemas-tipos", "so-processos", "sockets-pratica", "somadores-subtratores", "sql-avancado", "sql-basico", "streaming-kafka", "swap-demand-paging", "syscall-abi", "system-design", "system-design-entrevista", "tabelas-verdade", "tcp-udp", "tensor-cores-precisao", "teoria-numeros", "terminal-git", "terraform-iac", "testes-design", "testes-mutuacao", "tipos-memoria", "tlb-traducao", "tls-certificados", "tokenizacao-bpe", "tolerancia-falhas", "tpu-xla", "transacoes-nosql", "transacoes-saga", "transistor-moore", "tratamento-erros", "treewidth-fpt", "treino-distribuido", "treino-escala", "triton-kernels", "two-pointers", "ula-circuitos", "union-find", "unix-c-historia", "virtualizacao-containers", "visao-cnn", "von-neumann-modelo", "websocket-grpc",
    "agentes-react", "capstone-agente", "inferencia-vllm", "orquestracao-agentes", "seguranca-llm", "alinhamento-rlhf", "atencao-transformer", "avaliacao-llm", "bert-gpt-pretraining", "capstone-nlp", "embeddings-palavras", "finetuning-instrucao", "lora-peft", "nlp-classico", "quantizacao-gguf", "rag-avancado", "tokenizacao-bpe", "features-avaliacao", "regressao-regularizacao", "arvores-boosting", "ml-probabilistico", "otimizacao-ml", "cnns-rnns", "treino-escala", "capstone-tabular", "arquitetura-gpu", "cuda-fundamentos", "memoria-gpu-otimizacao", "profiling-nsight", "bibliotecas-aceleradas", "tensor-cores-precisao", "triton-kernels", "treino-distribuido", "tpu-xla", "serving-gpu", "capstone-plataforma", "chaos-resiliencia", "cripto-aplicada-tls", "mensageria-streaming", "nuvem-multi-regiao", "pentest-red-team", "refatoracao-legado", "replicacao-consistencia", "resposta-incidentes", "service-mesh-observabilidade", "testes-mutuacao", "agentes-mlops", "aleatoriedade-aproximacao", "algebra-booleana", "algebra-linear", "algoritmos-strings", "apis-web", "armazenamento-distribuido", "armazenamento-indices", "arquitetura", "arquitetura-software", "arvores-avancadas", "arvores-ensembles", "arvores-heaps", "assembly-riscv", "auth-oauth", "automatos", "backend-rest", "big-o", "bits-bytes", "boot-kernel", "busca-planejamento", "bytecode-vm", "caching-estrategias", "calculo-otimizacao", "carreira-junior", "cdn-edge", "cicd-deploy", "clean-code", "cloud-aws", "colaboracao", "combinatoria-inducao", "como-estudar", "compiladores", "complexidade-pnp", "computabilidade", "comunicacao-tecnica", "comunidade-oss", "concorrencia", "concorrencia-linguagens", "conjuntos-funcoes", "consenso-raft", "consistencia-cap", "contribuicao-oss", "cpu-hack", "cripto-simetrica", "criptografia-informacao", "debug-erros", "deep-learning", "design-patterns", "distribuidos", "docker-compose", "dp-greedy", "embeddings-rag", "engenharia-dados", "entrevista-comportamental", "entrevistas-tecnicas", "escalonamento", "estruturas-essenciais", "etica-tecnologia", "ferramentas-dsl", "forense-incidentes", "frontend-web", "funcional-avancado", "futuro-tendencias", "gerenciamento-memoria", "git-avancado", "grafos-avancados", "grafos-intro", "gramaticas-livres", "hardware-software", "hash-dinamica", "hci-ux", "historia-da-computacao", "html-css", "ia-ml", "indecidibilidade", "indices-otimizacao", "ingles-tecnico", "instalacao-ambiente", "internet-como-funciona", "interpretadores-ast", "ip-subredes", "ipc-sinais", "javascript-dom", "kubernetes-basico", "linguagens-regulares", "linux-admin", "llms-pratica", "logica-computacional", "logica-discreta", "maquinas-turing", "memoria-cache", "mensageria-eventos", "ml-classico", "modelagem", "modelos-osi", "normalizacao", "nosql-documento", "np-completude", "numeros-codigos", "nuvem-devops", "observabilidade-sre", "ordenacao-grafos", "orientacao-objetos", "owasp-top10", "pacotes-ambientes", "paradigmas", "pensamento-computacional", "pesquisa-eficaz", "pipeline-paralelismo", "pki-tls", "portas-logica", "portfolio-github", "privacidade-lgpd", "prob-estatistica", "projeto-final", "python-basico", "react-spa", "recorrencias-series", "recursao", "redes-http", "redes-tcp-dns", "regex-ferramentas", "regressao-validacao", "relogios-distribuidos", "replicacao-backup", "replicacao-sharding", "risc-cisc-arm", "roteamento-bgp", "seguranca", "seguranca-pratica", "seguranca-redes", "seguranca-software", "shell-scripting", "sintaxe-gramaticas", "sistemas-arquivos", "sistemas-tipos", "so-processos", "sockets-pratica", "sql-avancado", "sql-basico", "streaming-kafka", "system-design", "system-design-entrevista", "tcp-udp", "teoria-numeros", "terminal-git", "testes-mutuacao", "terraform-iac", "testes-design", "tipos-memoria", "tls-certificados", "tolerancia-falhas", "transacoes-nosql", "transacoes-saga", "two-pointers", "ula-circuitos", "union-find", "virtualizacao-containers", "visao-cnn", "websocket-grpc"}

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
