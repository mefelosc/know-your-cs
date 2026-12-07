<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'kubernetes · plano de controle + nós',
          meta: 'API SERVER · ETCD · SCHEDULER · KUBELET',
          control: 'CONTROL PLANE',
          etcd: 'etcd',
          etcdSub: 'estado do cluster',
          etcdSub2: 'Raft · consistente',
          scheduler: 'scheduler',
          schedulerSub: 'escolhe o nó',
          schedulerSub2: 'por recursos e regras',
          api: 'kube-apiserver',
          apiSub: 'valida · autentica · persiste',
          apiSub2: 'único que fala com o etcd',
          controller: 'controller-manager',
          controllerSub: 'reconcilia o estado',
          controllerSub2: 'real → desejado',
          watch: 'watch + reconcile',
          watchSub: 'ninguém muda estado',
          watchSub2: 'sem passar pela API',
          controlNote: 'o scheduler só decide; quem executa o pod é o kubelet do nó.',
          workers: 'WORKER NODES · KUBELET',
          node1: 'NODE 1',
          node2: 'NODE 2',
          kubelet: 'kubelet',
          kubeletSub: 'executa o que o scheduler mandou',
          podWeb: 'POD · web',
          podWebSub: 'container nginx',
          podWebIp: '10.0.1.7:80',
          podApi: 'POD · api',
          podApiSub: 'container node',
          podApiIp: '10.0.1.8:8080',
          pod2WebSub: 'container nginx',
          pod2WebIp: '10.0.2.7:80',
          pod2ApiSub: 'container node',
          pod2ApiIp: '10.0.2.8:8080',
          workerNote: 'pods são efêmeros: quem dá nome estável é o Service.',
          service: 'SERVICE · INGRESS · TRÁFEGO EXTERNO',
          serviceRight: 'norte-sul',
          internet: 'INTERNET',
          internetSub: 'usuário externo',
          internetSub2: 'https://loja.dev',
          ingress: 'INGRESS',
          ingressSub: 'TLS · host · path',
          ingressSub2: 'roteia /api → service',
          serviceBox: 'SERVICE',
          serviceSub: 'ClusterIP · porta 80',
          serviceSub2: 'seleciona pods por label',
          pods: 'PODS',
          podsSub: 'app=web · app=api',
          podsSub2: 'IPs efêmeros · porta 8080',
          serviceNote: 'kube-proxy traduz o Service em regras de rede; o Ingress só fala HTTP(S) e termina TLS.',
          foot1: 'nada muda o estado sem passar pelo API server; o etcd é a única fonte da verdade.',
          foot2: 'tráfego externo em âmbar: internet → ingress → service → pods.',
          aria: 'Arquitetura Kubernetes em três painéis. À esquerda, o control plane tem o etcd, o scheduler e o controller-manager ligados ao kube-apiserver, que é o único componente que fala com o etcd. À direita, dois worker nodes mostram o kubelet e pods web e api. Embaixo, em âmbar, o tráfego externo entra pela internet, passa pelo Ingress, chega ao Service ClusterIP e é encaminhado para os pods selecionados por label'
        }
      : {
          title: 'kubernetes · control plane + nodes',
          meta: 'API SERVER · ETCD · SCHEDULER · KUBELET',
          control: 'CONTROL PLANE',
          etcd: 'etcd',
          etcdSub: 'cluster state',
          etcdSub2: 'Raft · consistent',
          scheduler: 'scheduler',
          schedulerSub: 'picks a node',
          schedulerSub2: 'by resources and rules',
          api: 'kube-apiserver',
          apiSub: 'validates · authenticates · persists',
          apiSub2: 'the only one that talks to etcd',
          controller: 'controller-manager',
          controllerSub: 'reconciles state',
          controllerSub2: 'actual → desired',
          watch: 'watch + reconcile',
          watchSub: 'nobody changes state',
          watchSub2: 'without going through the API',
          controlNote: 'the scheduler only decides; the node kubelet runs the pod.',
          workers: 'WORKER NODES · KUBELET',
          node1: 'NODE 1',
          node2: 'NODE 2',
          kubelet: 'kubelet',
          kubeletSub: 'runs what the scheduler assigned',
          podWeb: 'POD · web',
          podWebSub: 'nginx container',
          podWebIp: '10.0.1.7:80',
          podApi: 'POD · api',
          podApiSub: 'node container',
          podApiIp: '10.0.1.8:8080',
          pod2WebSub: 'nginx container',
          pod2WebIp: '10.0.2.7:80',
          pod2ApiSub: 'node container',
          pod2ApiIp: '10.0.2.8:8080',
          workerNote: 'pods are ephemeral: the Service gives them a stable name.',
          service: 'SERVICE · INGRESS · EXTERNAL TRAFFIC',
          serviceRight: 'north-south',
          internet: 'INTERNET',
          internetSub: 'external user',
          internetSub2: 'https://shop.dev',
          ingress: 'INGRESS',
          ingressSub: 'TLS · host · path',
          ingressSub2: 'routes /api → service',
          serviceBox: 'SERVICE',
          serviceSub: 'ClusterIP · port 80',
          serviceSub2: 'selects pods by label',
          pods: 'PODS',
          podsSub: 'app=web · app=api',
          podsSub2: 'ephemeral IPs · port 8080',
          serviceNote: 'kube-proxy turns the Service into network rules; the Ingress only speaks HTTP(S) and terminates TLS.',
          foot1: 'nothing changes state without going through the API server; etcd is the single source of truth.',
          foot2: 'external traffic in amber: internet → ingress → service → pods.',
          aria: 'Kubernetes architecture in three panels. On the left, the control plane has etcd, the scheduler and the controller-manager connected to the kube-apiserver, the only component that talks to etcd. On the right, two worker nodes show the kubelet and web and api pods. At the bottom, in amber, external traffic enters from the internet, goes through the Ingress, reaches the ClusterIP Service and is forwarded to the pods selected by label'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';
</script>

<svg
  viewBox="0 0 900 620"
  class="w-full h-auto"
  role="img"
  aria-label={T.aria}
>
  <title>{T.title}</title>
  <defs>
    <marker id="k8s-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="k8s-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class={AMBER} />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{T.meta}</text>

  <!-- control plane -->
  <rect x="16" y="48" width="348" height="300" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="72" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.control}</text>

  <rect x="32" y="96" width="120" height="58" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.3" stroke-opacity="0.7" />
  <text x="92" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.etcd}</text>
  <text x="92" y="134" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.etcdSub}</text>
  <text x="92" y="148" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.5" font-family="monospace">{T.etcdSub2}</text>

  <rect x="204" y="96" width="144" height="58" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.55" />
  <text x="276" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.scheduler}</text>
  <text x="276" y="134" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.schedulerSub}</text>
  <text x="276" y="148" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.5" font-family="monospace">{T.schedulerSub2}</text>

  <rect x="100" y="188" width="200" height="62" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.8" />
  <text x="200" y="212" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor" font-family="monospace">{T.api}</text>
  <text x="200" y="228" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.apiSub}</text>
  <text x="200" y="242" text-anchor="middle" font-size="7.5" fill="currentColor" class={AMBER} font-family="monospace">{T.apiSub2}</text>

  <rect x="32" y="278" width="150" height="58" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.55" />
  <text x="107" y="300" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.controller}</text>
  <text x="107" y="316" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.controllerSub}</text>
  <text x="107" y="330" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.controllerSub2}</text>

  <rect x="198" y="278" width="150" height="58" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.05" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3" />
  <text x="273" y="300" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.watch}</text>
  <text x="273" y="316" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.watchSub}</text>
  <text x="273" y="330" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.watchSub2}</text>

  <line x1="120" y1="154" x2="152" y2="188" stroke="currentColor" stroke-width="1.3" opacity="0.6" marker-start="url(#k8s-arrow)" marker-end="url(#k8s-arrow)" />
  <line x1="276" y1="154" x2="244" y2="188" stroke="currentColor" stroke-width="1.3" opacity="0.6" marker-end="url(#k8s-arrow)" />
  <line x1="140" y1="278" x2="168" y2="250" stroke="currentColor" stroke-width="1.3" opacity="0.6" marker-end="url(#k8s-arrow)" />

  <!-- worker nodes -->
  <rect x="380" y="48" width="504" height="300" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="396" y="72" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.workers}</text>

  <rect x="396" y="84" width="230" height="252" rx="10" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.45" />
  <text x="511" y="106" text-anchor="middle" font-size="9" font-weight="700" letter-spacing="1" fill="currentColor" font-family="monospace">{T.node1}</text>
  <rect x="412" y="116" width="198" height="44" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.6" />
  <text x="511" y="135" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.kubelet}</text>
  <text x="511" y="150" text-anchor="middle" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.kubeletSub}</text>

  <rect x="412" y="176" width="198" height="64" rx="7" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1" stroke-opacity="0.4" />
  <text x="511" y="198" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.podWeb}</text>
  <text x="511" y="214" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.podWebSub}</text>
  <text x="511" y="228" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.podWebIp}</text>

  <rect x="412" y="252" width="198" height="64" rx="7" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1" stroke-opacity="0.4" />
  <text x="511" y="274" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.podApi}</text>
  <text x="511" y="290" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.podApiSub}</text>
  <text x="511" y="304" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.podApiIp}</text>

  <rect x="638" y="84" width="230" height="252" rx="10" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.45" />
  <text x="753" y="106" text-anchor="middle" font-size="9" font-weight="700" letter-spacing="1" fill="currentColor" font-family="monospace">{T.node2}</text>
  <rect x="654" y="116" width="198" height="44" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.6" />
  <text x="753" y="135" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.kubelet}</text>
  <text x="753" y="150" text-anchor="middle" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.kubeletSub}</text>

  <rect x="654" y="176" width="198" height="64" rx="7" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1" stroke-opacity="0.4" />
  <text x="753" y="198" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.podWeb}</text>
  <text x="753" y="214" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.pod2WebSub}</text>
  <text x="753" y="228" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.pod2WebIp}</text>

  <rect x="654" y="252" width="198" height="64" rx="7" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1" stroke-opacity="0.4" />
  <text x="753" y="274" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.podApi}</text>
  <text x="753" y="290" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.pod2ApiSub}</text>
  <text x="753" y="304" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.pod2ApiIp}</text>

  <text x="32" y="366" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.controlNote}</text>
  <text x="396" y="366" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.workerNote}</text>

  <!-- service / ingress -->
  <rect x="16" y="382" width="868" height="152" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="406" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.service}</text>
  <text x="868" y="406" text-anchor="end" font-size="8" fill="currentColor" class={AMBER} font-family="monospace">{T.serviceRight}</text>

  <rect x="32" y="420" width="140" height="72" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.5" />
  <text x="102" y="444" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.internet}</text>
  <text x="102" y="461" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.internetSub}</text>
  <text x="102" y="476" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.5" font-family="monospace">{T.internetSub2}</text>

  <rect x="212" y="420" width="160" height="72" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.06" stroke="currentColor" stroke-width="1.4" />
  <text x="292" y="444" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.ingress}</text>
  <text x="292" y="461" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.7" font-family="monospace">{T.ingressSub}</text>
  <text x="292" y="476" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.ingressSub2}</text>

  <rect x="412" y="420" width="170" height="72" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.06" stroke="currentColor" stroke-width="1.4" />
  <text x="497" y="444" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.serviceBox}</text>
  <text x="497" y="461" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.7" font-family="monospace">{T.serviceSub}</text>
  <text x="497" y="476" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.serviceSub2}</text>

  <rect x="622" y="420" width="250" height="72" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.5" />
  <text x="747" y="444" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.pods}</text>
  <text x="747" y="461" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.podsSub}</text>
  <text x="747" y="476" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.5" font-family="monospace">{T.podsSub2}</text>

  <line x1="172" y1="456" x2="212" y2="456" stroke="currentColor" stroke-width="1.6" class={AMBER} marker-end="url(#k8s-amber)" />
  <line x1="372" y1="456" x2="412" y2="456" stroke="currentColor" stroke-width="1.6" class={AMBER} marker-end="url(#k8s-amber)" />
  <line x1="582" y1="456" x2="622" y2="456" stroke="currentColor" stroke-width="1.6" class={AMBER} marker-end="url(#k8s-amber)" />

  <text x="32" y="518" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.serviceNote}</text>

  <text x="32" y="560" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.foot1}</text>
  <text x="32" y="578" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.foot2}</text>
</svg>
