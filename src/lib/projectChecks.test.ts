import { describe, expect, it } from 'vitest';
import {
  emptyProjectChecks,
  toggleProjectCheck,
  isProjectCheckDone,
  projectChecksProgress
} from './projectChecks';

describe('projectChecks', () => {
  it('toggles individual test checks without mutating previous state', () => {
    const s0 = emptyProjectChecks();
    const s1 = toggleProjectCheck(s0, 'c6', 0);
    expect(isProjectCheckDone(s0, 'c6', 0)).toBe(false);
    expect(isProjectCheckDone(s1, 'c6', 0)).toBe(true);
    const s2 = toggleProjectCheck(s1, 'c6', 0);
    expect(isProjectCheckDone(s2, 'c6', 0)).toBe(false);
  });

  it('tracks progress across all test cases of a guided project', () => {
    let s = emptyProjectChecks();
    s = toggleProjectCheck(s, 'c6', 0);
    s = toggleProjectCheck(s, 'c6', 2);
    expect(projectChecksProgress(s, 'c6', 3)).toEqual({ done: 2, total: 3, complete: false });
    s = toggleProjectCheck(s, 'c6', 1);
    expect(projectChecksProgress(s, 'c6', 3)).toEqual({ done: 3, total: 3, complete: true });
  });
});
