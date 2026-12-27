/**
 * Registro de playgrounds (simulações interativas dos verbetes).
 * 1 componente Svelte por simulação em `./playgrounds/`, registrado pelo id
 * usado no bloco `{ type: 'interactive', id }`.
 *
 * Regras de todos os playgrounds: stone monocromático, controles discretos,
 * sem som, teclado navegável, prefers-reduced-motion desliga animação,
 * ~200–400 linhas. Cada playground = 1 commit (registro + bloco + teste).
 */
import type { Component } from 'svelte';
import BitsFlip from './BitsFlip.svelte';
import SortingViz from './SortingViz.svelte';
import BinarySearch from './BinarySearch.svelte';
import GraphBfsDfs from './GraphBfsDfs.svelte';
import DfaSimulator from './DfaSimulator.svelte';
import SqlJoin from './SqlJoin.svelte';
import PipelineCpu from './PipelineCpu.svelte';
import ParsingTokens from './ParsingTokens.svelte';
import ShannonEntropy from './ShannonEntropy.svelte';
import RateLimiter from './RateLimiter.svelte';
import GitMerge from './GitMerge.svelte';
import BstInsert from './BstInsert.svelte';
import TcpHandshake from './TcpHandshake.svelte';
import StackHeap from './StackHeap.svelte';
import MemoryLeak from './MemoryLeak.svelte';
import DpKnapsack from './DpKnapsack.svelte';
import GrowthExplorer from './GrowthExplorer.svelte';
import PythonRefsViz from './PythonRefsViz.svelte';
import HashTableViz from './HashTableViz.svelte';
import LogicGateBench from './LogicGateBench.svelte';
import FloatIeee754 from './FloatIeee754.svelte';
import CacheSimulator from './CacheSimulator.svelte';
import CpuSchedulerViz from './CpuSchedulerViz.svelte';
import CidrCalculatorViz from './CidrCalculatorViz.svelte';
import BPlusTreeViz from './BPlusTreeViz.svelte';
import AcidIsolationViz from './AcidIsolationViz.svelte';
import TuringMachineSim from './TuringMachineSim.svelte';
import RaftConsensusSim from './RaftConsensusSim.svelte';
import PasswordHashLab from './PasswordHashLab.svelte';
import DiffieHellmanViz from './DiffieHellmanViz.svelte';
import OverfittingCurveViz from './OverfittingCurveViz.svelte';
import AttentionWeightsViz from './AttentionWeightsViz.svelte';
import TriangleRasterizer3D from './TriangleRasterizer3D.svelte';
import CPointersViz from './CPointersViz.svelte';
import VirtualPagingViz from './VirtualPagingViz.svelte';
import CircuitBreakerSim from './CircuitBreakerSim.svelte';
import DeadlockCycleSim from './DeadlockCycleSim.svelte';
import QLearningGrid from './QLearningGrid.svelte';
import AmdahlSpeedupSim from './AmdahlSpeedupSim.svelte';
import PunchCardLoom from './PunchCardLoom.svelte';
import AbacusEstimator from './AbacusEstimator.svelte';
import AssemblyStackLab from './AssemblyStackLab.svelte';
import StackMachineCalc from './StackMachineCalc.svelte';
import UnixPipeLab from './UnixPipeLab.svelte';
import HttpCacheLab from './HttpCacheLab.svelte';
import LoadBalancerLab from './LoadBalancerLab.svelte';
import EmbeddedDutyLab from './EmbeddedDutyLab.svelte';
import OfflineSyncLab from './OfflineSyncLab.svelte';
import QubitGateLab from './QubitGateLab.svelte';
import CapacityPlannerLab from './CapacityPlannerLab.svelte';
import OhmPowerLab from './OhmPowerLab.svelte';

export const PLAYGROUND_REGISTRY: Record<string, Component> = {
  'bits-flip': BitsFlip,
  'sorting-viz': SortingViz,
  'binary-search': BinarySearch,
  'graph-bfs-dfs': GraphBfsDfs,
  'dfa-simulator': DfaSimulator,
  'sql-join': SqlJoin,
  'pipeline-cpu': PipelineCpu,
  'parsing-tokens': ParsingTokens,
  'shannon-entropy': ShannonEntropy,
  'rate-limiter': RateLimiter,
  'git-merge': GitMerge,
  'bst-insert': BstInsert,
  'tcp-handshake': TcpHandshake,
  'stack-heap': StackHeap,
  'memory-leak': MemoryLeak,
  'dp-knapsack': DpKnapsack,
  'growth-explorer': GrowthExplorer,
  'python-refs-viz': PythonRefsViz,
  'hash-table-viz': HashTableViz,
  'logic-gate-bench': LogicGateBench,
  'float-ieee754': FloatIeee754,
  'cache-simulator': CacheSimulator,
  'cpu-scheduler-viz': CpuSchedulerViz,
  'cidr-calculator-viz': CidrCalculatorViz,
  'bplus-tree-viz': BPlusTreeViz,
  'acid-isolation-viz': AcidIsolationViz,
  'turing-machine-sim': TuringMachineSim,
  'raft-consensus-sim': RaftConsensusSim,
  'password-hash-lab': PasswordHashLab,
  'diffie-hellman-viz': DiffieHellmanViz,
  'overfitting-curve-viz': OverfittingCurveViz,
  'attention-weights-viz': AttentionWeightsViz,
  'triangle-rasterizer-3d': TriangleRasterizer3D,
  'c-pointers-viz': CPointersViz,
  'virtual-paging-viz': VirtualPagingViz,
  'circuit-breaker-sim': CircuitBreakerSim,
  'deadlock-cycle-sim': DeadlockCycleSim,
  'qlearning-grid': QLearningGrid,
  'amdahl-speedup-sim': AmdahlSpeedupSim,
  'punch-card-loom': PunchCardLoom,
  'abacus-estimator': AbacusEstimator,
  'assembly-stack-lab': AssemblyStackLab,
  'stack-machine-calc': StackMachineCalc,
  'unix-pipe-lab': UnixPipeLab,
  'http-cache-lab': HttpCacheLab,
  'load-balancer-lab': LoadBalancerLab,
  'embedded-duty-lab': EmbeddedDutyLab,
  'offline-sync-lab': OfflineSyncLab,
  'qubit-gate-lab': QubitGateLab,
  'capacity-planner-lab': CapacityPlannerLab,
  'ohm-power-lab': OhmPowerLab
};
