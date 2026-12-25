import { describe, it, expect } from 'vitest';
import {
  emptyProjectProgressState,
  toggleProject,
  isProjectDone,
  fieldProjectsProgress,
  projectProgress
} from './projectProgress';

describe('toggleProject', () => {
  it('marca e desmarca sem mutar o estado recebido', () => {
    const s0 = emptyProjectProgressState();
    const s1 = toggleProject(s0, 'c1', 0);
    expect(isProjectDone(s1, 'c1', 0)).toBe(true);
    expect(isProjectDone(s0, 'c1', 0)).toBe(false);
    const s2 = toggleProject(s1, 'c1', 0);
    expect(isProjectDone(s2, 'c1', 0)).toBe(false);
  });

  it('chaves são por campo e índice (não colidem entre campos)', () => {
    const s = toggleProject(emptyProjectProgressState(), 'c1', 1);
    expect(isProjectDone(s, 'c1', 1)).toBe(true);
    expect(isProjectDone(s, 'c1', 0)).toBe(false);
    expect(isProjectDone(s, 'c2', 1)).toBe(false);
  });
});

describe('fieldProjectsProgress', () => {
  it('conta só os índices do campo dentro do total', () => {
    let s = emptyProjectProgressState();
    s = toggleProject(s, 'c1', 0);
    s = toggleProject(s, 'c1', 2);
    s = toggleProject(s, 'c2', 1);
    expect(fieldProjectsProgress(s, 'c1', 3)).toEqual({ done: 2, total: 3, complete: false });
    expect(fieldProjectsProgress(s, 'c2', 3).done).toBe(1);
    expect(fieldProjectsProgress(s, 'c1', 0)).toEqual({ done: 0, total: 0, complete: false });
  });

  it('complete quando todos são marcados', () => {
    let s = emptyProjectProgressState();
    for (let i = 0; i < 3; i++) s = toggleProject(s, 'c1', i);
    expect(fieldProjectsProgress(s, 'c1', 3)).toEqual({ done: 3, total: 3, complete: true });
  });

  it('resetProjectProgress zera o store', async () => {
    const { get } = await import('svelte/store');
    const { resetProjectProgress } = await import('./projectProgress');
    projectProgress.set(toggleProject(emptyProjectProgressState(), 'c1', 0));
    expect(get(projectProgress)).toEqual({ 'c1#0': true });
    resetProjectProgress();
    expect(get(projectProgress)).toEqual({});
  });
});
