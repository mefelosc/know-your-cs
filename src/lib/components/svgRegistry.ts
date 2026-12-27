/**
 * Registro de diagramas SVG inline (código do app, tema-aware).
 * Exceção aprovada à regra "só Commons": SVG aqui é código versionado,
 * não mídia externa — usa currentColor e respeita o tema via CSS.
 *
 * 1 bloco = 1 entrada: importe o componente e registre pelo id usado
 * no bloco `{ type: 'svg', id }` do verbete.
 */
import type { Component } from 'svelte';
import FsmStates from './svg/FsmStates.svelte';
import SqlJoinVenn from './svg/SqlJoinVenn.svelte';
import PipelineCpu from './svg/PipelineCpu.svelte';
import BinarySearchRange from './svg/BinarySearchRange.svelte';
import OsiModel from './svg/OsiModel.svelte';
import StackHeapDiagram from './svg/StackHeapDiagram.svelte';
import DpTable from './svg/DpTable.svelte';
import CpuRamIoFlow from './svg/CpuRamIoFlow.svelte';
import DaTeclaAoPixel from './svg/DaTeclaAoPixel.svelte';
import BinaryHexUtf8 from './svg/BinaryHexUtf8.svelte';
import GitThreeAreas from './svg/GitThreeAreas.svelte';
import BigOCurves from './svg/BigOCurves.svelte';
import RecursionTree from './svg/RecursionTree.svelte';
import LinearTransform2d from './svg/LinearTransform2d.svelte';
import PythonRefsMemory from './svg/PythonRefsMemory.svelte';
import CallStackFrames from './svg/CallStackFrames.svelte';
import ArrayVsLinkedList from './svg/ArrayVsLinkedList.svelte';
import StackQueueOps from './svg/StackQueueOps.svelte';
import HashTableChaining from './svg/HashTableChaining.svelte';
import BfsVsDfsGraph from './svg/BfsVsDfsGraph.svelte';
import TwoPointersWindow from './svg/TwoPointersWindow.svelte';
import AvlRotations from './svg/AvlRotations.svelte';
import HeapArrayTree from './svg/HeapArrayTree.svelte';
import UnionFindDsu from './svg/UnionFindDsu.svelte';
import MosfetSwitch from './svg/MosfetSwitch.svelte';
import LogicGatesTable from './svg/LogicGatesTable.svelte';
import FullAdderCircuit from './svg/FullAdderCircuit.svelte';
import DFlipFlopClock from './svg/DFlipFlopClock.svelte';
import SramVsDramCell from './svg/SramVsDramCell.svelte';
import HackCpuDatapath from './svg/HackCpuDatapath.svelte';
import CMemoryLayout from './svg/CMemoryLayout.svelte';
import ElfLinkLoad from './svg/ElfLinkLoad.svelte';
import CacheAssociativity from './svg/CacheAssociativity.svelte';
import PipelineHazards from './svg/PipelineHazards.svelte';
import SimdVectorLanes from './svg/SimdVectorLanes.svelte';
import CallFrameRiscv from './svg/CallFrameRiscv.svelte';
import UserKernelTrap from './svg/UserKernelTrap.svelte';
import ProcessStates from './svg/ProcessStates.svelte';
import PageTableTlb from './svg/PageTableTlb.svelte';
import DeadlockWaitGraph from './svg/DeadlockWaitGraph.svelte';
import PacketEncapsulation from './svg/PacketEncapsulation.svelte';
import CidrSubnetNat from './svg/CidrSubnetNat.svelte';
import TlsHandshakeFlow from './svg/TlsHandshakeFlow.svelte';
import BtreeVsLsm from './svg/BtreeVsLsm.svelte';
import MvccSnapshots from './svg/MvccSnapshots.svelte';
import QueryPlanJoins from './svg/QueryPlanJoins.svelte';
import WalCrashRecovery from './svg/WalCrashRecovery.svelte';
import CompilerPipeline from './svg/CompilerPipeline.svelte';
import GcMarkSweep from './svg/GcMarkSweep.svelte';
import ChomskyHierarchy from './svg/ChomskyHierarchy.svelte';
import TuringTapeHead from './svg/TuringTapeHead.svelte';
import PnpReductionMap from './svg/PnpReductionMap.svelte';
import HexagonalArch from './svg/HexagonalArch.svelte';
import CacheAsideFlow from './svg/CacheAsideFlow.svelte';
import CiCdCanaryPipeline from './svg/CiCdCanaryPipeline.svelte';
import LamportVectorClocks from './svg/LamportVectorClocks.svelte';
import ConsistentHashingRing from './svg/ConsistentHashingRing.svelte';
import CapPacelcMatrix from './svg/CapPacelcMatrix.svelte';
import RaftElectionLog from './svg/RaftElectionLog.svelte';
import DefenseInDepthLayers from './svg/DefenseInDepthLayers.svelte';
import PkiCertChain from './svg/PkiCertChain.svelte';
import OAuth2AuthCodeFlow from './svg/OAuth2AuthCodeFlow.svelte';
import DomEventLoop from './svg/DomEventLoop.svelte';
import RestHttpCycle from './svg/RestHttpCycle.svelte';
import DockerComposeLayers from './svg/DockerComposeLayers.svelte';
import KubernetesClusterArch from './svg/KubernetesClusterArch.svelte';
import BiasVarianceCurves from './svg/BiasVarianceCurves.svelte';
import TransformerAttention from './svg/TransformerAttention.svelte';
import RagPipelineFlow from './svg/RagPipelineFlow.svelte';
import WarpDivergenceSimt from './svg/WarpDivergenceSimt.svelte';
import GpuMemoryHierarchy from './svg/GpuMemoryHierarchy.svelte';
import GraphicsPipeline3d from './svg/GraphicsPipeline3d.svelte';
import RayTracingBvh from './svg/RayTracingBvh.svelte';
import BezierEasingCurves from './svg/BezierEasingCurves.svelte';
import SystemDesignScaling from './svg/SystemDesignScaling.svelte';
import EmbeddedDutyCycle from './svg/EmbeddedDutyCycle.svelte';
import MobileLifecycleSync from './svg/MobileLifecycleSync.svelte';
import QuantumBellCircuit from './svg/QuantumBellCircuit.svelte';
import CompilerAssemblerStages from './svg/CompilerAssemblerStages.svelte';
import ObservabilityThreePillars from './svg/ObservabilityThreePillars.svelte';
import EventBusPubSub from './svg/EventBusPubSub.svelte';

export const SVG_REGISTRY: Record<string, Component> = {
  'fsm-states': FsmStates,
  'sql-join-venn': SqlJoinVenn,
  'pipeline-cpu': PipelineCpu,
  'binary-search-range': BinarySearchRange,
  'osi-model': OsiModel,
  'stack-heap-diagram': StackHeapDiagram,
  'dp-table': DpTable,
  'cpu-ram-io-flow': CpuRamIoFlow,
  'da-tecla-ao-pixel': DaTeclaAoPixel,
  'binary-hex-utf8': BinaryHexUtf8,
  'git-three-areas': GitThreeAreas,
  'big-o-curves': BigOCurves,
  'recursion-tree': RecursionTree,
  'linear-transform-2d': LinearTransform2d,
  'python-refs-memory': PythonRefsMemory,
  'call-stack-frames': CallStackFrames,
  'array-vs-linked-list': ArrayVsLinkedList,
  'stack-queue-ops': StackQueueOps,
  'hash-table-chaining': HashTableChaining,
  'bfs-vs-dfs-graph': BfsVsDfsGraph,
  'two-pointers-window': TwoPointersWindow,
  'avl-rotations': AvlRotations,
  'heap-array-tree': HeapArrayTree,
  'union-find-dsu': UnionFindDsu,
  'mosfet-switch': MosfetSwitch,
  'logic-gates-table': LogicGatesTable,
  'full-adder-circuit': FullAdderCircuit,
  'd-flip-flop-clock': DFlipFlopClock,
  'sram-vs-dram-cell': SramVsDramCell,
  'hack-cpu-datapath': HackCpuDatapath,
  'c-memory-layout': CMemoryLayout,
  'elf-link-load': ElfLinkLoad,
  'cache-associativity': CacheAssociativity,
  'pipeline-hazards': PipelineHazards,
  'simd-vector-lanes': SimdVectorLanes,
  'call-frame-riscv': CallFrameRiscv,
  'user-kernel-trap': UserKernelTrap,
  'process-states': ProcessStates,
  'page-table-tlb': PageTableTlb,
  'deadlock-wait-graph': DeadlockWaitGraph,
  'packet-encapsulation': PacketEncapsulation,
  'cidr-subnet-nat': CidrSubnetNat,
  'tls-handshake-flow': TlsHandshakeFlow,
  'btree-vs-lsm': BtreeVsLsm,
  'mvcc-snapshots': MvccSnapshots,
  'query-plan-joins': QueryPlanJoins,
  'wal-crash-recovery': WalCrashRecovery,
  'compiler-pipeline': CompilerPipeline,
  'gc-mark-sweep': GcMarkSweep,
  'chomsky-hierarchy': ChomskyHierarchy,
  'turing-tape-head': TuringTapeHead,
  'pnp-reduction-map': PnpReductionMap,
  'hexagonal-arch': HexagonalArch,
  'cache-aside-flow': CacheAsideFlow,
  'ci-cd-canary-pipeline': CiCdCanaryPipeline,
  'lamport-vector-clocks': LamportVectorClocks,
  'consistent-hashing-ring': ConsistentHashingRing,
  'cap-pacelc-matrix': CapPacelcMatrix,
  'raft-election-log': RaftElectionLog,
  'defense-in-depth-layers': DefenseInDepthLayers,
  'pki-cert-chain': PkiCertChain,
  'oauth2-auth-code-flow': OAuth2AuthCodeFlow,
  'dom-event-loop': DomEventLoop,
  'rest-http-cycle': RestHttpCycle,
  'docker-compose-layers': DockerComposeLayers,
  'kubernetes-cluster-arch': KubernetesClusterArch,
  'bias-variance-curves': BiasVarianceCurves,
  'transformer-attention': TransformerAttention,
  'rag-pipeline-flow': RagPipelineFlow,
  'warp-divergence-simt': WarpDivergenceSimt,
  'gpu-memory-hierarchy': GpuMemoryHierarchy,
  'graphics-pipeline-3d': GraphicsPipeline3d,
  'ray-tracing-bvh': RayTracingBvh,
  'bezier-easing-curves': BezierEasingCurves,
  'system-design-scaling': SystemDesignScaling,
  'embedded-duty-cycle': EmbeddedDutyCycle,
  'mobile-lifecycle-sync': MobileLifecycleSync,
  'quantum-bell-circuit': QuantumBellCircuit,
  'compiler-assembler-stages': CompilerAssemblerStages,
  'observability-three-pillars': ObservabilityThreePillars,
  'event-bus-pubsub': EventBusPubSub
};
