/**
 * Registro de diagramas SVG inline (código do app, tema-aware).
 * Exceção aprovada à regra "só Commons": SVG aqui é código versionado,
 * não mídia externa — usa currentColor e respeita o tema via CSS.
 *
 * 1 tópico = 1 entrada: importe o componente e registre pelo id usado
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

export const SVG_REGISTRY: Record<string, Component> = {
  'fsm-states': FsmStates,
  'sql-join-venn': SqlJoinVenn,
  'pipeline-cpu': PipelineCpu,
  'binary-search-range': BinarySearchRange,
  'osi-model': OsiModel,
  'stack-heap-diagram': StackHeapDiagram,
  'dp-table': DpTable
};
