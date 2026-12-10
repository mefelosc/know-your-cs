import { describe, it, expect } from 'vitest';
import { getOrderedBlocks, resourceCounts } from '$lib/curriculum';
import { allBlackBoxes, blackBoxById } from '$lib/blackboxes';
import {
  aiLabGoal,
  aiLabPitfalls,
  aiLabVerifyCommand,
  aiRoleForPart,
  buildAiLabPrompt,
  completedBlocks,
  completedTitles,
  fillPromptTemplate,
  formatBlockList,
  spoilerBoxes,
  type LabCatalog
} from '$lib/aiLab';
import type { BlockAiLab, ProgressState } from '$lib/types';

const index = getOrderedBlocks('pt').map((entry) => entry.block);
const counts = resourceCounts('pt');
const catalog: LabCatalog = {
  blocks: index.map((block) => ({ id: block.id, title: block.title, layer: block.layer })),
  counts
};

const blank: ProgressState = { quizBest: {}, selfCheck: {}, viewed: {} };

/** Conclui (100% + tudo visto) os blocos pedidos. */
function doneState(ids: string[]): ProgressState {
  const state: ProgressState = { quizBest: {}, selfCheck: {}, viewed: {} };
  for (const id of ids) {
    state.quizBest[id] = 100;
    const n = counts[id] ?? 0;
    for (let i = 0; i < n; i++) state.viewed[`${id}#${i}`] = true;
  }
  return state;
}

const lab: BlockAiLab = {
  conceptKey: 'referencia-x-copia',
  goal: { pt: 'Desmontar a frase até explicá-la sem consultar.', en: 'Take the sentence apart until you can explain it unaided.' },
  promptTemplate: {
    pt: 'Já estudei: {blocos}. Faça uma pergunta por vez.',
    en: 'I have studied: {blocos}. Ask one question at a time.'
  },
  pitfalls: {
    pt: ['Aceitar a resposta sem fonte.', 'Testar só o caso feliz.', 'Pular o experimento mínimo.'],
    en: ['Accepting an answer with no source.', 'Testing only the happy path.', 'Skipping the minimal experiment.']
  },
  verifyCommand: 'python3 -c "a=[];b=a;print(a is b)"'
};

describe('papel da IA por parte da Jornada', () => {
  it('tutora nas Partes 0–2, revisora nas 3–4, colega nas 5–6', () => {
    expect(aiRoleForPart(0)).toBe('tutor');
    expect(aiRoleForPart(2)).toBe('tutor');
    expect(aiRoleForPart(3)).toBe('reviewer');
    expect(aiRoleForPart(4)).toBe('reviewer');
    expect(aiRoleForPart(5)).toBe('colleague');
    expect(aiRoleForPart(6)).toBe('colleague');
    expect(aiRoleForPart(undefined)).toBe('tutor');
  });

  it('o prompt muda o papel conforme a parte', () => {
    const base = { blockTitle: 'Python', locale: 'pt' as const, done: ['Bits'], openBoxes: [] };
    expect(buildAiLabPrompt({ ...base, part: 1 })).toContain('tutora socrática');
    expect(buildAiLabPrompt({ ...base, part: 4 })).toContain('Papel: revisora');
    expect(buildAiLabPrompt({ ...base, part: 6 })).toContain('Papel: colega');
  });
});

describe('progresso real vira contexto do prompt', () => {
  it('só blocos concluídos (100% + vistos) entram na lista', () => {
    const progress = doneState(['por-que-computar']);
    const done = completedBlocks(progress, catalog);
    expect(done.map((b) => b.id)).toEqual(['por-que-computar']);
    // quiz 100% sem os recursos vistos não conclui
    const halfDone: ProgressState = { quizBest: { 'git-essencial': 100 }, selfCheck: {}, viewed: {} };
    expect(completedTitles(halfDone, catalog)).toHaveLength(0);
  });

  it('o prompt cita os blocos concluídos e a regra do degrau', () => {
    const prompt = buildAiLabPrompt({
      blockTitle: 'Python básico',
      locale: 'pt',
      done: ['Por que computar', 'Bits e representação'],
      openBoxes: []
    });
    expect(prompt).toContain('Já estudei 2 blocos');
    expect(prompt).toContain('Por que computar · Bits e representação');
    expect(prompt).toContain('Regra do degrau');
    expect(prompt).toContain('use apenas conceitos que aparecem nessa lista');
  });

  it('sem progresso, o prompt não inventa contexto', () => {
    const prompt = buildAiLabPrompt({
      blockTitle: 'Python básico',
      locale: 'pt',
      done: [],
      openBoxes: []
    });
    expect(prompt).toContain('Ainda não marquei nenhum bloco');
    expect(prompt).not.toContain('Já estudei 0');
  });

  it('versão EN não repete o texto PT', () => {
    const pt = buildAiLabPrompt({ blockTitle: 'X', locale: 'pt', done: ['A'], openBoxes: [] });
    const en = buildAiLabPrompt({ blockTitle: 'X', locale: 'en', done: ['A'], openBoxes: [] });
    expect(en).toContain('I have studied 1 blocks');
    expect(en).toContain('Step rule');
    expect(en).not.toContain('Já estudei');
    expect(en).not.toBe(pt);
  });
});

describe('promissórias abertas não levam spoiler', () => {
  it('lista os termos abertos que o aluno já contraiu', () => {
    const visited = ['terminal-e-shell'];
    const boxes = spoilerBoxes(visited, blank, catalog);
    const ids = boxes.map((box) => box.id);
    expect(ids).toContain('so-processo');
    expect(ids).toContain('sistema-arquivos-vfs');
    expect(ids).not.toContain('hash-conteudo');
  });

  it('promissória paga some da lista de spoiler', () => {
    const paid = doneState(['so-processos']);
    const ids = spoilerBoxes(['terminal-e-shell'], paid, catalog).map((box) => box.id);
    expect(ids).not.toContain('so-processo');
    expect(ids).toContain('sistema-arquivos-vfs');
  });

  it('nenhuma promissória segue planejada: a Parte 6 quitou as últimas duas', () => {
    // tempo-real-escalonador (embarcados-tempo-real) e porta-quantica
    // (portas-quanticas) eram as únicas planned; hoje o livro-razão fecha em 0.
    const planned = allBlackBoxes().filter((box) => box.planned);
    expect(planned).toEqual([]);
  });

  it('o prompt avisa do muro e não copia a descrição da caixa', () => {
    const box = blackBoxById('hash-conteudo');
    expect(box).toBeDefined();
    const prompt = buildAiLabPrompt({
      blockTitle: 'Git essencial',
      locale: 'pt',
      done: ['Terminal e shell'],
      openBoxes: [box!.term.pt]
    });
    expect(prompt).toContain('Caixas-pretas ainda fechadas');
    expect(prompt).toContain(box!.term.pt);
    expect(prompt).toContain('Não dê spoiler');
    expect(prompt).not.toContain(box!.description.pt);
    expect(prompt).not.toContain('Em segurança');
  });

  it('sem promissórias abertas, o muro nem aparece', () => {
    const prompt = buildAiLabPrompt({ blockTitle: 'X', locale: 'pt', done: ['A'], openBoxes: [] });
    expect(prompt).not.toContain('Caixas-pretas ainda fechadas');
  });
});

describe('AiLab completo e fallback legado', () => {
  it('usa goal e promptTemplate do bloco quando existem', () => {
    const prompt = buildAiLabPrompt({
      aiLab: lab,
      blockTitle: 'Python básico',
      locale: 'pt',
      done: ['Bits'],
      openBoxes: ['tokenização'],
      part: 2
    });
    expect(prompt).toContain(lab.goal.pt);
    expect(prompt).toContain('Já estudei: Bits. Faça uma pergunta por vez.');
    expect(prompt).not.toContain('{blocos}');
    expect(prompt).toContain('tokenização');
  });

  it('bloco legado cai no explainPrompt, sem perder contexto nem regras', () => {
    const prompt = buildAiLabPrompt({
      blockTitle: 'História da computação',
      explainPrompt: 'Explique por que a computação nasceu da contagem.',
      locale: 'pt',
      done: ['Por que computar'],
      openBoxes: []
    });
    expect(prompt).toContain('Explique por que a computação nasceu da contagem.');
    expect(prompt).toContain('Por que computar');
    expect(prompt).toContain('Peça que eu explique História da computação em três frases');
  });

  it('legado em EN também funciona', () => {
    const prompt = buildAiLabPrompt({
      blockTitle: 'History of computing',
      explainPrompt: 'Explain why computing grew out of counting.',
      locale: 'en',
      done: [],
      openBoxes: []
    });
    expect(prompt).toContain('Explain why computing grew out of counting.');
    expect(prompt).toContain('Ask me to explain History of computing in three sentences');
  });

  it('extras preenchem tokens do template (ex.: {carga})', () => {
    const withCarga: BlockAiLab = {
      ...lab,
      promptTemplate: { pt: 'Minha carga é {carga}.', en: 'My load is {carga}.' }
    };
    const prompt = buildAiLabPrompt({
      aiLab: withCarga,
      blockTitle: 'System design',
      locale: 'pt',
      done: [],
      openBoxes: [],
      extras: { carga: '10 mil req/s' }
    });
    expect(prompt).toContain('Minha carga é 10 mil req/s.');
    expect(prompt).not.toContain('{carga}');
  });

  it('token desconhecido fica intacto para o aluno preencher', () => {
    const prompt = buildAiLabPrompt({
      aiLab: { ...lab, promptTemplate: { pt: 'Meu sistema: {stack}.', en: 'My stack: {stack}.' } },
      blockTitle: 'X',
      locale: 'pt',
      done: [],
      openBoxes: []
    });
    expect(prompt).toContain('{stack}');
  });
});

describe('modos do laboratório (Spec 2)', () => {
  const base = { blockTitle: 'Ordenação', locale: 'pt' as const, done: ['Bits'], openBoxes: [] };

  it('omitir o modo é idêntico a socratic explícito (prompt histórico intacto)', () => {
    expect(buildAiLabPrompt({ ...base, aiLab: lab })).toBe(
      buildAiLabPrompt({ ...base, aiLab: lab, mode: 'socratic' })
    );
    const legacy = buildAiLabPrompt({ ...base });
    expect(legacy).toBe(buildAiLabPrompt({ ...base, mode: 'socratic' }));
    expect(legacy).toContain('Peça que eu explique Ordenação em três frases');
    expect(legacy).not.toContain('Juiz de Provas');
    expect(legacy).not.toContain('Contraexemplos');
  });

  it('proof_judge cobra caso base, passo indutivo, invariante e redução — sem entregar a prova (pt/en)', () => {
    const pt = buildAiLabPrompt({ ...base, mode: 'proof_judge' });
    expect(pt).toContain('Juiz de Provas');
    expect(pt).toContain('caso base');
    expect(pt).toContain('passo indutivo');
    expect(pt).toContain('invariante de laço');
    expect(pt).toContain('redução formal');
    expect(pt).toContain('NÃO entregue a prova pronta');
    expect(pt).toContain('Ordenação');
    const en = buildAiLabPrompt({ ...base, locale: 'en', mode: 'proof_judge' });
    expect(en).toContain('Proof-judge mode');
    expect(en).toContain('base case');
    expect(en).toContain('inductive step');
    expect(en).toContain('loop invariant');
    expect(en).toContain('formal reduction');
    expect(en).toContain('do NOT hand me the finished proof');
    expect(en).not.toContain('caso base');
  });

  it('counterexample constrói entrada adversária e casos de borda (pt/en)', () => {
    const pt = buildAiLabPrompt({ ...base, mode: 'counterexample' });
    expect(pt).toContain('Contraexemplos');
    expect(pt).toContain('entrada adversária');
    expect(pt).toContain('casos de borda de memória/cache');
    expect(pt).toContain('intercalação concorrente');
    const en = buildAiLabPrompt({ ...base, locale: 'en', mode: 'counterexample' });
    expect(en).toContain('Counterexample-generator mode');
    expect(en).toContain('adversarial input');
    expect(en).toContain('memory/cache edge cases');
    expect(en).toContain('concurrent interleaving');
    expect(en).not.toContain('entrada adversária');
  });

  it('modos novos mantêm contexto, regra do degrau e muro anti-spoiler', () => {
    for (const mode of ['proof_judge', 'counterexample'] as const) {
      const pt = buildAiLabPrompt({ ...base, mode, openBoxes: ['tokenização'] });
      expect(pt).toContain('Já estudei 1');
      expect(pt).toContain('Regra do degrau');
      expect(pt).toContain('tokenização');
      expect(pt).toContain('Pedido:');
      const en = buildAiLabPrompt({ ...base, locale: 'en', mode });
      expect(en).toContain('Step rule');
      expect(en).toContain('Request:');
    }
  });
});

describe('utilitários do cartão', () => {
  it('pitfalls vêm no idioma pedido e com a mesma contagem', () => {
    expect(aiLabPitfalls(lab, 'pt')).toEqual(lab.pitfalls.pt);
    expect(aiLabPitfalls(lab, 'en')).toEqual(lab.pitfalls.en);
    expect(aiLabPitfalls(lab, 'pt')).toHaveLength(aiLabPitfalls(lab, 'en').length);
    expect(aiLabPitfalls(null, 'pt')).toEqual([]);
  });

  it('verifyCommand é aparado e vazio quando ausente', () => {
    expect(aiLabVerifyCommand(lab)).toBe('python3 -c "a=[];b=a;print(a is b)"');
    expect(aiLabVerifyCommand({ ...lab, verifyCommand: undefined })).toBe('');
    expect(aiLabVerifyCommand(null)).toBe('');
  });

  it('aiLabGoal usa o objetivo do bloco ou a pergunta legada', () => {
    expect(aiLabGoal(lab, 'ignorado', 'Python básico', 'en')).toBe(lab.goal.en);
    expect(aiLabGoal(null, 'Explique X.', 'X', 'pt')).toBe('Explique X.');
    expect(aiLabGoal(null, '   ', 'Bits', 'pt')).toContain('Bits');
  });

  it('formatBlockList corta a lista longa com aviso honesto', () => {
    const many = Array.from({ length: 70 }, (_, i) => `B${i}`);
    const out = formatBlockList(many, 'pt', 60);
    expect(out).toContain('B0');
    expect(out).toContain('B59');
    expect(out).not.toContain('B60 ·');
    expect(out).toContain('(+10 anteriores)');
    expect(formatBlockList(many, 'en', 60)).toContain('(+10 earlier)');
    expect(formatBlockList([], 'pt')).toBe('');
    expect(formatBlockList([' ', 'A'], 'pt')).toBe('A');
  });

  it('fillPromptTemplate preserva tokens não fornecidos', () => {
    expect(fillPromptTemplate('a {x} b {y}', { x: '1' })).toBe('a 1 b {y}');
    expect(fillPromptTemplate('sem token', {})).toBe('sem token');
  });
});
