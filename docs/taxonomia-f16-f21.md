# Taxonomia F16–F21 (6 fases × 10 tópicos = 60 tópicos), bottom-up

**Lógica bottom-up geral:** F16 (software em escala + segurança aplicada) → F17 (distribuídos/nuvem em produção) → F18 (aceleradores: o hardware que torna IA viável) → F19 (ML clássico + redes neurais) → F20 (NLP/Transformer/LLM) → F21 (IA moderna em produção: quantização, RAG, agentes, LoRA). Cada fase ordena do fundamento ao capstone. **Regra sobre JÁ EXISTE:** são âncoras — mover ou referenciar a partir da fase atual, **não duplicar** o mesmo id em duas fases.

## JSON

```json
{
  "phases": [
    {
      "id": "f16",
      "name": { "pt": "Fase 16 — Engenharia de Software e Segurança Aplicada", "en": "Phase 16 — Software Engineering & Applied Security" },
      "tagline": { "pt": "Do código que funciona ao sistema que aguenta escala e ataque.", "en": "From code that works to systems that survive scale and attack." },
      "milestone": { "pt": "Projetar um serviço com threat model, code review e pipeline seguro ponta a ponta.", "en": "Design a service with threat model, code review, and secure end-to-end pipeline." },
      "topics": [
        { "id": "arquitetura-software", "title": { "pt": "Arquitetura de software: estilos e trade-offs", "en": "Software architecture: styles and trade-offs" }, "status": "JÁ EXISTE", "porque": "Base de vocabulário (monolito, camadas, microsserviços) antes de escalar." },
        { "id": "system-design", "title": { "pt": "System design em escala", "en": "Scalable system design" }, "status": "JÁ EXISTE", "porque": "Aplica a arquitetura em requisitos reais de escala e latência." },
        { "id": "design-patterns-avancado", "title": { "pt": "Padrões avançados: DDD e padrões de microsserviços", "en": "Advanced patterns: DDD and microservices patterns" }, "status": "NOVO", "porque": "Organiza domínios complexos antes de distribuir o sistema." },
        { "id": "testes-mutuacao", "title": { "pt": "Testes além do unitário: contrato, mutação e caos", "en": "Beyond unit tests: contract, mutation, and chaos testing" }, "status": "NOVO", "porque": "Garante comportamento sob mudança, pré-requisito de deploy contínuo." },
        { "id": "refatoracao-legado", "title": { "pt": "Refatoração e strangler fig em legado", "en": "Refactoring and strangler-fig on legacy code" }, "status": "NOVO", "porque": "Transforma sistema real sem rewrite big-bang antes de modernizar." },
        { "id": "criptografia-informacao", "title": { "pt": "Criptografia e teoria da informação", "en": "Cryptography and information theory" }, "status": "JÁ EXISTE", "porque": "Fundamento matemático antes da cripto aplicada em produção." },
        { "id": "cripto-aplicada-tls", "title": { "pt": "Cripto aplicada: TLS, certificados e segredos", "en": "Applied crypto: TLS, certificates, and secrets" }, "status": "NOVO", "porque": "Converte teoria em canais seguros e gestão de segredos." },
        { "id": "seguranca-software", "title": { "pt": "Código seguro e DevSecOps (SAST/DAST/SCA)", "en": "Secure code and DevSecOps (SAST/DAST/SCA)" }, "status": "JÁ EXISTE", "porque": "Fecha o loop: vulnerabilidade vira gate automatizado no pipeline." },
        { "id": "pentest-red-team", "title": { "pt": "Pentest e red team: metodologia e reporte", "en": "Pentesting and red team: methodology and reporting" }, "status": "NOVO", "porque": "Pensa como atacante para validar as defesas construídas." },
        { "id": "resposta-incidentes", "title": { "pt": "Resposta a incidentes e forense aplicada", "en": "Incident response and applied forensics" }, "status": "NOVO", "porque": "Capstone: quando a defesa falha, conter, investigar e aprender." }
      ]
    },
    {
      "id": "f17",
      "name": { "pt": "Fase 17 — Distribuídos e Nuvem em Produção", "en": "Phase 17 — Distributed Systems & Cloud in Production" },
      "tagline": { "pt": "Do consenso no papel ao sistema multi-região que não cai.", "en": "From consensus on paper to multi-region systems that stay up." },
      "milestone": { "pt": "Operar um serviço multi-réplica com deploy zero-downtime e failover ensaiado.", "en": "Run a multi-replica service with zero-downtime deploy and rehearsed failover." },
      "topics": [
        { "id": "distribuidos", "title": { "pt": "Sistemas distribuídos: modelos e falhas", "en": "Distributed systems: models and failures" }, "status": "JÁ EXISTE", "porque": "Vocabulário de falhas parciais antes de qualquer técnica de tolerância." },
        { "id": "consenso-raft", "title": { "pt": "Consenso: Raft e Paxos na prática", "en": "Consensus: Raft and Paxos in practice" }, "status": "JÁ EXISTE", "porque": "Acordo confiável é pré-requisito de replicação e eleição de líder." },
        { "id": "replicacao-consistencia", "title": { "pt": "Replicação, quorum e modelos de consistência", "en": "Replication, quorum, and consistency models" }, "status": "NOVO", "porque": "Conecta consenso a garantias de leitura/escrita do dado." },
        { "id": "mensageria-streaming", "title": { "pt": "Mensageria e streaming: Kafka e semânticas de entrega", "en": "Messaging and streaming: Kafka and delivery semantics" }, "status": "NOVO", "porque": "Desacopla serviços com durabilidade antes de orquestrar sagas." },
        { "id": "transacoes-saga", "title": { "pt": "Transações distribuídas: saga, outbox e idempotência", "en": "Distributed transactions: saga, outbox, and idempotency" }, "status": "JÁ EXISTE", "porque": "Garante correção ponta a ponta sobre infraestrutura assíncrona." },
        { "id": "kubernetes-basico", "title": { "pt": "Kubernetes: pods, deploys e services", "en": "Kubernetes: pods, deploys, and services" }, "status": "JÁ EXISTE", "porque": "Plataforma padrão para empacotar e escalar o que foi projetado." },
        { "id": "service-mesh-observabilidade", "title": { "pt": "Service mesh e observabilidade distribuída", "en": "Service mesh and distributed observability" }, "status": "NOVO", "porque": "Enxerga tráfego e falha entre serviços antes de prometer SLO." },
        { "id": "nuvem-multi-regiao", "title": { "pt": "Nuvem multi-região: VPC, IAM e disaster recovery", "en": "Multi-region cloud: VPC, IAM, and disaster recovery" }, "status": "NOVO", "porque": "Estende o cluster a regiões e contas com isolamento real." },
        { "id": "chaos-resiliencia", "title": { "pt": "Engenharia do caos e resiliência (SLOs, game days)", "en": "Chaos engineering and resilience (SLOs, game days)" }, "status": "NOVO", "porque": "Testa a resiliência desenhada sob falha injetada controlada." },
        { "id": "capstone-plataforma", "title": { "pt": "Capstone: plataforma interna com GitOps", "en": "Capstone: internal platform with GitOps" }, "status": "NOVO", "porque": "Integra tudo: deploy declarativo, rollback e self-service." }
      ]
    },
    {
      "id": "f18",
      "name": { "pt": "Fase 18 — Aceleradores: GPU, TPU e CUDA", "en": "Phase 18 — Accelerators: GPU, TPU, and CUDA" },
      "tagline": { "pt": "Do transistor paralelo ao kernel que treina bilhões de parâmetros.", "en": "From parallel transistors to kernels training billions of parameters." },
      "milestone": { "pt": "Escrever, perfilar e otimizar um kernel CUDA com speedup medido sobre CPU.", "en": "Write, profile, and optimize a CUDA kernel with measured speedup over CPU." },
      "topics": [
        { "id": "arquitetura-gpu", "title": { "pt": "Arquitetura de GPU: SMs, warps e hierarquia de memória", "en": "GPU architecture: SMs, warps, and memory hierarchy" }, "status": "NOVO", "porque": "Modelo mental do hardware antes de qualquer linha de CUDA." },
        { "id": "cuda-fundamentos", "title": { "pt": "CUDA fundamentos: threads, blocos e grids", "en": "CUDA fundamentals: threads, blocks, and grids" }, "status": "NOVO", "porque": "Primeiro programa paralelo real sobre o modelo da fase anterior." },
        { "id": "memoria-gpu-otimizacao", "title": { "pt": "Memória GPU: coalescência, shared e bank conflicts", "en": "GPU memory: coalescing, shared, and bank conflicts" }, "status": "NOVO", "porque": "Largura de banda manda mais que FLOPs; otimiza o gargalo real." },
        { "id": "profiling-nsight", "title": { "pt": "Profiling GPU: Nsight, roofline e occupancy", "en": "GPU profiling: Nsight, roofline, and occupancy" }, "status": "NOVO", "porque": "Mede antes de otimizar; separa limite de memória de limite de computação." },
        { "id": "bibliotecas-aceleradas", "title": { "pt": "Bibliotecas aceleradas: cuBLAS, cuDNN e Thrust", "en": "Accelerated libraries: cuBLAS, cuDNN, and Thrust" }, "status": "NOVO", "porque": "Reusa primitivas otimizadas em vez de reinventar GEMM." },
        { "id": "tensor-cores-precisao", "title": { "pt": "Tensor Cores e precisão mista (FP16/BF16/FP8)", "en": "Tensor Cores and mixed precision (FP16/BF16/FP8)" }, "status": "NOVO", "porque": "Multiplica throughput de treino antes de distribuir o trabalho." },
        { "id": "triton-kernels", "title": { "pt": "Triton: kernels customizados em Python", "en": "Triton: custom kernels in Python" }, "status": "NOVO", "porque": "Escreve kernel rápido sem C++ manual após dominar o modelo CUDA." },
        { "id": "treino-distribuido", "title": { "pt": "Treino distribuído: DDP, FSDP e NCCL", "en": "Distributed training: DDP, FSDP, and NCCL" }, "status": "NOVO", "porque": "Escala além de uma GPU quando modelo e dados não cabem." },
        { "id": "tpu-xla", "title": { "pt": "TPUs e XLA: computação sistólica e compilação", "en": "TPUs and XLA: systolic compute and compilation" }, "status": "NOVO", "porque": "Generaliza aceleradores além da NVIDIA antes de servir modelos." },
        { "id": "serving-gpu", "title": { "pt": "Serving em GPU: batching, MIG e custo por token", "en": "GPU serving: batching, MIG, and cost per token" }, "status": "NOVO", "porque": "Capstone: transforma FLOPs em latência, vazão e conta de nuvem." }
      ]
    },
    {
      "id": "f19",
      "name": { "pt": "Fase 19 — Machine Learning Clássico e Redes Neurais", "en": "Phase 19 — Classical Machine Learning & Neural Networks" },
      "tagline": { "pt": "Do dado bruto à rede neural treinada sem vazar validação.", "en": "From raw data to trained neural nets with no validation leakage." },
      "milestone": { "pt": "Entregar um baseline clássico + uma rede neural com validação honesta e análise de erro.", "en": "Ship a classical baseline plus a neural net with honest validation and error analysis." },
      "topics": [
        { "id": "ml-classico", "title": { "pt": "Machine learning clássico: panorama e workflow", "en": "Classical machine learning: overview and workflow" }, "status": "JÁ EXISTE", "porque": "Mapa do território (supervisionado/não-supervisionado) antes das técnicas." },
        { "id": "features-avaliacao", "title": { "pt": "Features, data leakage e avaliação honesta", "en": "Features, data leakage, and honest evaluation" }, "status": "NOVO", "porque": "Qualidade de feature e split correto decidem mais que algoritmo." },
        { "id": "regressao-regularizacao", "title": { "pt": "Regressão e regularização: Ridge, Lasso e ElasticNet", "en": "Regression and regularization: Ridge, Lasso, ElasticNet" }, "status": "NOVO", "porque": "Primeiro modelo calibrável com controle explícito de overfitting." },
        { "id": "arvores-boosting", "title": { "pt": "Árvores e boosting: random forest, XGBoost e LightGBM", "en": "Trees and boosting: random forest, XGBoost, LightGBM" }, "status": "NOVO", "porque": "Baseline tabular forte contra o qual redes neurais se provam." },
        { "id": "ml-probabilistico", "title": { "pt": "ML probabilístico: Naive Bayes, GMMs e EM", "en": "Probabilistic ML: Naive Bayes, GMMs, and EM" }, "status": "NOVO", "porque": "Incerteza e dados sem rótulo antes do deep determinístico." },
        { "id": "otimizacao-ml", "title": { "pt": "Otimização para ML: SGD, Adam e schedules", "en": "Optimization for ML: SGD, Adam, and schedules" }, "status": "NOVO", "porque": "Como parâmetros realmente convergem, base do treino neural." },
        { "id": "deep-learning", "title": { "pt": "Deep learning: MLPs, backprop e autograd", "en": "Deep learning: MLPs, backprop, and autograd" }, "status": "JÁ EXISTE", "porque": "Aplica otimização a redes multicamadas diferenciáveis." },
        { "id": "cnns-rnns", "title": { "pt": "CNNs e RNNs: viés indutivo para imagem e sequência", "en": "CNNs and RNNs: inductive bias for images and sequences" }, "status": "NOVO", "porque": "Arquiteturas com estrutura antes do Transformer genérico." },
        { "id": "treino-escala", "title": { "pt": "Treino em escala: normalização, dropout e tuning", "en": "Training at scale: normalization, dropout, and tuning" }, "status": "NOVO", "porque": "Faz rede grande convergir de verdade em GPU (ponte com F18)." },
        { "id": "capstone-tabular", "title": { "pt": "Capstone: competição tabular com análise de erro", "en": "Capstone: tabular competition with error analysis" }, "status": "NOVO", "porque": "Compara clássico vs. rede no mesmo dataset e justifica a escolha." }
      ]
    },
    {
      "id": "f20",
      "name": { "pt": "Fase 20 — NLP, Transformers e LLMs", "en": "Phase 20 — NLP, Transformers, and LLMs" },
      "tagline": { "pt": "Do token ao modelo que escreve, traduz e resume.", "en": "From tokens to models that write, translate, and summarize." },
      "milestone": { "pt": "Fazer fine-tuning de um Transformer open-weight avaliado em benchmark próprio.", "en": "Fine-tune an open-weight Transformer evaluated on your own benchmark." },
      "topics": [
        { "id": "nlp-classico", "title": { "pt": "NLP clássico: pré-processamento e modelos de n-gramas", "en": "Classical NLP: preprocessing and n-gram models" }, "status": "NOVO", "porque": "Tokens, stemming e esparsidade antes de vetores densos." },
        { "id": "embeddings-palavras", "title": { "pt": "Embeddings de palavras: Word2Vec, GloVe e FastText", "en": "Word embeddings: Word2Vec, GloVe, FastText" }, "status": "NOVO", "porque": "Semântica distribuída é o degrau entre contagem e atenção." },
        { "id": "tokenizacao-bpe", "title": { "pt": "Tokenização moderna: BPE, WordPiece e SentencePiece", "en": "Modern tokenization: BPE, WordPiece, SentencePiece" }, "status": "NOVO", "porque": "Como texto vira ids — decide vocabulário, custo e multilinguismo." },
        { "id": "atencao-transformer", "title": { "pt": "Atenção e o Transformer original", "en": "Attention and the original Transformer" }, "status": "NOVO", "porque": "Mecanismo central antes de qualquer LLM pronto." },
        { "id": "bert-gpt-pretraining", "title": { "pt": "Pré-treino: BERT vs. GPT, MLM e modelagem causal", "en": "Pretraining: BERT vs. GPT, MLM and causal modeling" }, "status": "NOVO", "porque": "Dois paradigmas de pré-treino antes de escalar parâmetros." },
        { "id": "llms-pratica", "title": { "pt": "LLMs na prática: prompting e uso de APIs", "en": "LLMs in practice: prompting and API use" }, "status": "JÁ EXISTE", "porque": "Uso aplicado ancora a teoria antes do fine-tuning próprio." },
        { "id": "finetuning-instrucao", "title": { "pt": "Fine-tuning e instruction tuning", "en": "Fine-tuning and instruction tuning" }, "status": "NOVO", "porque": "Adapta modelo aberto à tarefa após entender pré-treino." },
        { "id": "alinhamento-rlhf", "title": { "pt": "Alinhamento: RLHF, DPO e constituições", "en": "Alignment: RLHF, DPO, and constitutions" }, "status": "NOVO", "porque": "Comportamento seguro e útil depois de capacidade bruta." },
        { "id": "avaliacao-llm", "title": { "pt": "Avaliação de LLMs: benchmarks, juízes e contaminação", "en": "LLM evaluation: benchmarks, judges, and contamination" }, "status": "NOVO", "porque": "Mede de verdade antes de declarar que o modelo presta." },
        { "id": "capstone-nlp", "title": { "pt": "Capstone: sumarizador com avaliação humana", "en": "Capstone: summarizer with human evaluation" }, "status": "NOVO", "porque": "Integra tokenização, modelo, tuning e métrica num produto." }
      ]
    },
    {
      "id": "f21",
      "name": { "pt": "Fase 21 — IA Moderna em Produção", "en": "Phase 21 — Modern AI in Production" },
      "tagline": { "pt": "Do checkpoint gigante ao agente que roda barato e confiável.", "en": "From giant checkpoints to agents that run cheap and reliably." },
      "milestone": { "pt": "Publicar um agente RAG quantizado com avaliação contínua e custo por query conhecido.", "en": "Ship a quantized RAG agent with continuous eval and known cost per query." },
      "topics": [
        { "id": "embeddings-rag", "title": { "pt": "Embeddings, busca vetorial e RAG essencial", "en": "Embeddings, vector search, and essential RAG" }, "status": "JÁ EXISTE", "porque": "Fundação retrieval-augmented antes de RAG avançado e agentes." },
        { "id": "rag-avancado", "title": { "pt": "RAG avançado: chunking, rerank e hibrid search", "en": "Advanced RAG: chunking, rerank, and hybrid search" }, "status": "NOVO", "porque": "Qualidade de recuperação decide o teto do agente." },
        { "id": "quantizacao-gguf", "title": { "pt": "Quantização e GGUF: INT8/INT4 e ollama/llama.cpp", "en": "Quantization and GGUF: INT8/INT4 and ollama/llama.cpp" }, "status": "NOVO", "porque": "Cabe modelo grande em hardware real antes de servir." },
        { "id": "lora-peft", "title": { "pt": "Adaptação eficiente: LoRA, QLoRA e PEFT", "en": "Efficient adaptation: LoRA, QLoRA, and PEFT" }, "status": "NOVO", "porque": "Customiza sem re-treinar tudo após baratear inferência." },
        { "id": "inferencia-vllm", "title": { "pt": "Inferência em escala: vLLM, KV-cache e throughput", "en": "Inference at scale: vLLM, KV-cache, and throughput" }, "status": "NOVO", "porque": "Transforma modelo adaptado em serviço rápido e barato." },
        { "id": "agentes-react", "title": { "pt": "Agentes ReAct: tools, planning e function calling", "en": "ReAct agents: tools, planning, and function calling" }, "status": "NOVO", "porque": "Ação com ferramentas sobre o modelo servido." },
        { "id": "orquestracao-agentes", "title": { "pt": "Orquestração multi-agente e memória", "en": "Multi-agent orchestration and memory" }, "status": "NOVO", "porque": "Coordena agentes e estado após dominar o agente único." },
        { "id": "agentes-mlops", "title": { "pt": "Agentes, avaliação e MLOps (LLMOps)", "en": "Agents, evaluation, and MLOps (LLMOps)" }, "status": "JÁ EXISTE", "porque": "Avaliação contínua e pipelines antes do capstone público." },
        { "id": "seguranca-llm", "title": { "pt": "Segurança de LLMs: prompt injection e red team", "en": "LLM security: prompt injection and red team" }, "status": "NOVO", "porque": "Nova superfície de ataque do agente precisa de defesa própria." },
        { "id": "capstone-agente", "title": { "pt": "Capstone: agente RAG local e open-source", "en": "Capstone: local open-source RAG agent" }, "status": "NOVO", "porque": "Integra F18–F21: quantizado, com retrieval, tools e custo medido." }
      ]
    }
  ]
}
```

## Tabela markdown

| Fase | # | ID (slug) | Título PT | Status | Porquê bottom-up (1 frase) |
|---|---|---|---|---|---|
| F16 | 1 | `arquitetura-software` | Arquitetura de software: estilos e trade-offs | JÁ EXISTE | Base de vocabulário antes de escalar. |
| F16 | 2 | `system-design` | System design em escala | JÁ EXISTE | Aplica a arquitetura em requisitos reais de escala. |
| F16 | 3 | `design-patterns-avancado` | Padrões avançados: DDD e microsserviços | NOVO | Organiza domínios complexos antes de distribuir. |
| F16 | 4 | `testes-mutuacao` | Testes além do unitário: contrato, mutação e caos | NOVO | Garante comportamento sob mudança, pré-requisito de deploy. |
| F16 | 5 | `refatoracao-legado` | Refatoração e strangler fig em legado | NOVO | Moderniza sem rewrite big-bang. |
| F16 | 6 | `criptografia-informacao` | Criptografia e teoria da informação | JÁ EXISTE | Fundamento matemático antes da cripto aplicada. |
| F16 | 7 | `cripto-aplicada-tls` | Cripto aplicada: TLS, certificados e segredos | NOVO | Converte teoria em canais seguros reais. |
| F16 | 8 | `seguranca-software` | Código seguro e DevSecOps | JÁ EXISTE | Vulnerabilidade vira gate automatizado no pipeline. |
| F16 | 9 | `pentest-red-team` | Pentest e red team | NOVO | Pensa como atacante para validar defesas. |
| F16 | 10 | `resposta-incidentes` | Resposta a incidentes e forense | NOVO | Capstone: conter, investigar e aprender. |
| F17 | 1 | `distribuidos` | Sistemas distribuídos: modelos e falhas | JÁ EXISTE | Vocabulário de falhas parciais primeiro. |
| F17 | 2 | `consenso-raft` | Consenso: Raft e Paxos na prática | JÁ EXISTE | Acordo confiável antes de replicação. |
| F17 | 3 | `replicacao-consistencia` | Replicação, quorum e consistência | NOVO | Conecta consenso a garantias de leitura/escrita. |
| F17 | 4 | `mensageria-streaming` | Mensageria e streaming: Kafka | NOVO | Desacopla com durabilidade antes de sagas. |
| F17 | 5 | `transacoes-saga` | Transações distribuídas: saga, outbox | JÁ EXISTE | Correção ponta a ponta sobre infra assíncrona. |
| F17 | 6 | `kubernetes-basico` | Kubernetes: pods, deploys e services | JÁ EXISTE | Plataforma padrão para escalar o projetado. |
| F17 | 7 | `service-mesh-observabilidade` | Service mesh e observabilidade | NOVO | Enxerga falha entre serviços antes de prometer SLO. |
| F17 | 8 | `nuvem-multi-regiao` | Nuvem multi-região e DR | NOVO | Estende o cluster com isolamento real. |
| F17 | 9 | `chaos-resiliencia` | Engenharia do caos e resiliência | NOVO | Testa resiliência sob falha injetada. |
| F17 | 10 | `capstone-plataforma` | Capstone: plataforma interna com GitOps | NOVO | Integra tudo em deploy declarativo. |
| F18 | 1 | `arquitetura-gpu` | Arquitetura de GPU | NOVO | Modelo do hardware antes do código. |
| F18 | 2 | `cuda-fundamentos` | CUDA fundamentos | NOVO | Primeiro paralelo real sobre o modelo. |
| F18 | 3 | `memoria-gpu-otimizacao` | Memória GPU e otimização | NOVO | Banda manda mais que FLOPs. |
| F18 | 4 | `profiling-nsight` | Profiling GPU: Nsight e roofline | NOVO | Mede antes de otimizar. |
| F18 | 5 | `bibliotecas-aceleradas` | cuBLAS, cuDNN e Thrust | NOVO | Reusa primitivas em vez de reinventar GEMM. |
| F18 | 6 | `tensor-cores-precisao` | Tensor Cores e precisão mista | NOVO | Multiplica throughput antes de distribuir. |
| F18 | 7 | `triton-kernels` | Triton: kernels em Python | NOVO | Kernel rápido sem C++ manual. |
| F18 | 8 | `treino-distribuido` | Treino distribuído: DDP, FSDP, NCCL | NOVO | Escala além de uma GPU. |
| F18 | 9 | `tpu-xla` | TPUs e XLA | NOVO | Generaliza além da NVIDIA. |
| F18 | 10 | `serving-gpu` | Serving em GPU e custo por token | NOVO | Capstone: FLOPs viram latência e conta. |
| F19 | 1 | `ml-classico` | ML clássico: panorama e workflow | JÁ EXISTE | Mapa do território antes das técnicas. |
| F19 | 2 | `features-avaliacao` | Features, leakage e avaliação honesta | NOVO | Split correto decide mais que algoritmo. |
| F19 | 3 | `regressao-regularizacao` | Regressão e regularização | NOVO | Primeiro modelo com controle de overfitting. |
| F19 | 4 | `arvores-boosting` | Árvores e boosting | NOVO | Baseline tabular forte. |
| F19 | 5 | `ml-probabilistico` | ML probabilístico | NOVO | Incerteza antes do deep determinístico. |
| F19 | 6 | `otimizacao-ml` | Otimização: SGD, Adam, schedules | NOVO | Como parâmetros convergem. |
| F19 | 7 | `deep-learning` | Deep learning: MLPs e backprop | JÁ EXISTE | Aplica otimização a redes diferenciáveis. |
| F19 | 8 | `cnns-rnns` | CNNs e RNNs | NOVO | Viés indutivo antes do Transformer genérico. |
| F19 | 9 | `treino-escala` | Treino em escala e tuning | NOVO | Faz rede grande convergir (ponte com F18). |
| F19 | 10 | `capstone-tabular` | Capstone tabular com análise de erro | NOVO | Clássico vs. rede no mesmo dataset. |
| F20 | 1 | `nlp-classico` | NLP clássico e n-gramas | NOVO | Tokens e esparsidade antes de vetores densos. |
| F20 | 2 | `embeddings-palavras` | Embeddings: Word2Vec, GloVe | NOVO | Degrau entre contagem e atenção. |
| F20 | 3 | `tokenizacao-bpe` | Tokenização moderna | NOVO | Texto vira ids: custo e multilinguismo. |
| F20 | 4 | `atencao-transformer` | Atenção e Transformer original | NOVO | Mecanismo central antes de LLM pronto. |
| F20 | 5 | `bert-gpt-pretraining` | Pré-treino: BERT vs. GPT | NOVO | Dois paradigmas antes de escalar. |
| F20 | 6 | `llms-pratica` | LLMs na prática | JÁ EXISTE | Uso ancora a teoria antes do fine-tuning. |
| F20 | 7 | `finetuning-instrucao` | Fine-tuning e instruction tuning | NOVO | Adapta modelo aberto à tarefa. |
| F20 | 8 | `alinhamento-rlhf` | Alinhamento: RLHF e DPO | NOVO | Comportamento após capacidade bruta. |
| F20 | 9 | `avaliacao-llm` | Avaliação de LLMs | NOVO | Mede antes de declarar que presta. |
| F20 | 10 | `capstone-nlp` | Capstone: sumarizador avaliado | NOVO | Produto com tuning e métrica. |
| F21 | 1 | `embeddings-rag` | Embeddings, busca vetorial e RAG | JÁ EXISTE | Fundação antes de RAG avançado. |
| F21 | 2 | `rag-avancado` | RAG avançado: rerank e hybrid | NOVO | Recuperação decide o teto do agente. |
| F21 | 3 | `quantizacao-gguf` | Quantização e GGUF | NOVO | Cabe modelo em hardware real. |
| F21 | 4 | `lora-peft` | LoRA, QLoRA e PEFT | NOVO | Customiza sem re-treinar tudo. |
| F21 | 5 | `inferencia-vllm` | Inferência em escala: vLLM | NOVO | Modelo adaptado vira serviço barato. |
| F21 | 6 | `agentes-react` | Agentes ReAct e function calling | NOVO | Ação com tools sobre modelo servido. |
| F21 | 7 | `orquestracao-agentes` | Multi-agente e memória | NOVO | Coordena após dominar agente único. |
| F21 | 8 | `agentes-mlops` | Agentes, avaliação e MLOps | JÁ EXISTE | Eval contínua antes do capstone. |
| F21 | 9 | `seguranca-llm` | Segurança de LLMs e red team | NOVO | Nova superfície de ataque exige defesa. |
| F21 | 10 | `capstone-agente` | Capstone: agente RAG local | NOVO | Integra F18–F21 com custo medido. |

**Contagem:** 60 tópicos — 13 JÁ EXISTE (`arquitetura-software`, `system-design`, `criptografia-informacao`, `seguranca-software`, `distribuidos`, `consenso-raft`, `transacoes-saga`, `kubernetes-basico`, `ml-classico`, `deep-learning`, `llms-pratica`, `embeddings-rag`, `agentes-mlops`) + 47 NOVO. F18 é 100% nova (nenhum id atual cobre GPU/CUDA). Todos os temas pedidos estão cobertos: GGUF (`quantizacao-gguf`), RAG (`embeddings-rag` + `rag-avancado`), ReAct (`agentes-react`), LoRA (`lora-peft`).

**Decisão pendente p/ o parent:** ids JÁ EXISTE hoje moram em F9–F13; ao criar F16–F21, mover (re-fasear) ou referenciar como pré-requisito — não duplicar o id em duas fases.