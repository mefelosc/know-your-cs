/**
 * MARGEM VIVA — Piloto de simplificação radical (Spec 2).
 *
 * Conteúdo bilíngue dos 3 blocos-modelo: tradução direta sem jargão,
 * 3 notas ligadas às etapas do verbete, um pilar formal (o teorema
 * mínimo) e um experimento prático de ~45–60 min no PC.
 *
 * Persistência: `kyc-marginalia-v1` (entra no backup). As funções de
 * estado são puras e testadas; a store só faz a leitura/gravação.
 */
import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export const MARGINALIA_KEY = 'kyc-marginalia-v1';

export type MarginaliaLocale = 'pt' | 'en';
export type MarginaliaKind = 'skip' | 'intuition' | 'trap';
export type MarginaliaMarker = '§1' | '§2' | '§3';

export interface MarginaliaNote {
  marker: MarginaliaMarker;
  kind: MarginaliaKind;
  /** Etapa do verbete à qual a nota se liga (0 = abertura, 1..6 = etapas). */
  stepIndex: number;
  title: string;
  body: string;
}

export interface FormalPillar {
  title: string;
  statement: string;
  checklist: string[];
}

export interface MarginaliaExperiment {
  title: string;
  duration: string;
  goal: string;
  command: string;
  verify: string;
}

export interface BlockMarginalia {
  blockId: string;
  brutalTruth: string;
  notes: [MarginaliaNote, MarginaliaNote, MarginaliaNote];
  formalPillar: FormalPillar;
  experiment: MarginaliaExperiment;
}

export const MARGINALIA_PILOT_BLOCKS = ['da-tecla-ao-pixel', 'ordenacao-algoritmos', 'so-processos'] as const;

type MarginaliaBody = Omit<BlockMarginalia, 'blockId'>;

const CONTENT: Record<string, Record<MarginaliaLocale, MarginaliaBody>> = {
  'da-tecla-ao-pixel': {
    pt: {
      brutalTruth:
        'Apertar uma tecla e ver a letra na tela é uma fila de tradutores: cada um entende só o idioma do vizinho — contato elétrico, número, interrupção, código de caractere e, no fim, luz colorida.',
      notes: [
        {
          marker: '§1',
          kind: 'skip',
          stepIndex: 4,
          title: 'O que adiar',
          body: 'As promissórias da Etapa 4 (cache, GPU, sistema operacional) não explicam esta viagem: são os próximos prédios. Anote a pergunta e siga — elas abrem em blocos próprios.'
        },
        {
          marker: '§2',
          kind: 'intuition',
          stepIndex: 1,
          title: 'Intuição oculta',
          body: 'Nenhuma estação enxerga o todo: o switch não sabe o que é a letra “A”, a CPU não sabe o que é um fóton. A cadeia inteira funciona porque cada contrato é pequeno e exato.'
        },
        {
          marker: '§3',
          kind: 'trap',
          stepIndex: 5,
          title: 'Onde o caldo entorna',
          body: 'Gigahertz e “processador rápido” não são mapa: o gargalo aqui é tradução e espera (debounce, IRQ, fila), não velocidade de relógio. Confundir os dois faz você depurar o lugar errado.'
        }
      ],
      formalPillar: {
        title: 'Bits mínimos e código sem prefixo',
        statement:
          'Para distinguir |Σ| símbolos são necessários pelo menos ⌈log₂|Σ|⌉ bits. O UTF-8 é prefix-free: nenhum código é prefixo de outro, então o decodificador lê um caractere sem saber onde o próximo começa — os bits iniciais anunciam o tamanho.',
        checklist: [
          '⌈log₂|Σ|⌉ bits mínimos para |Σ| símbolos distintos',
          'UTF-8: 0xxxxxxx (1 byte), 110xxxxx (2), 1110xxxx (3), 11110xxx (4)',
          'Prefix-free: nenhum código é prefixo de outro — fronteira sempre recuperável',
          'Conferir: “Ç” (U+00C7) vira 2 bytes UTF-8, nunca 1'
        ]
      },
      experiment: {
        title: 'Siga uma tecla no seu próprio PC',
        duration: '≈ 50 min',
        goal: 'Escreva um mini-pipeline: caractere → code point → bytes UTF-8 → grade de pixels 12×12 com um “A” desenhado por você. Rode, confira os bytes e mude a letra.',
        command: `python3 - <<'PY'
for ch in "AÇ7{":
    b = ch.encode("utf-8")
    print(ch, "U+%04X" % ord(ch), " ".join(f"{x:08b}" for x in b))
# grade 12x12 do "A": 1 = pixel aceso
A = ["....1111....","...11..11...","..11....11..","..11....11..",".1111111111.",".11......11.",".11......11.",".11......11.",".11......11.",".11......11.","..1......1..","............"]
for row in A: print(row)
PY`,
        verify: 'A saída mostra “A” em 1 byte, “Ç” em 2 e “{” em 1; a grade desenha um A reconhecível. Se “Ç” saísse em 1 byte, o experimento falhou.'
      }
    },
    en: {
      brutalTruth:
        'Pressing a key and seeing the letter on screen is a chain of translators: each one only speaks its neighbour’s language — electric contact, number, interrupt, character code and, at the end, coloured light.',
      notes: [
        {
          marker: '§1',
          kind: 'skip',
          stepIndex: 4,
          title: 'What to postpone',
          body: 'Step 4’s IOUs (cache, GPU, operating system) do not explain this journey: they are the next buildings. Note the question and move on — each opens in its own block.'
        },
        {
          marker: '§2',
          kind: 'intuition',
          stepIndex: 1,
          title: 'Hidden intuition',
          body: 'No station sees the whole: the switch does not know what the letter “A” is, the CPU does not know what a photon is. The whole chain works because each contract is small and exact.'
        },
        {
          marker: '§3',
          kind: 'trap',
          stepIndex: 5,
          title: 'Where it goes wrong',
          body: 'Gigahertz and a “fast processor” are not a map: the bottleneck here is translation and waiting (debounce, IRQ, queue), not clock speed. Mixing the two makes you debug the wrong place.'
        }
      ],
      formalPillar: {
        title: 'Minimum bits and prefix-free codes',
        statement:
          'Distinguishing |Σ| symbols needs at least ⌈log₂|Σ|⌉ bits. UTF-8 is prefix-free: no code is a prefix of another, so the decoder reads one character without knowing where the next begins — the leading bits announce the length.',
        checklist: [
          '⌈log₂|Σ|⌉ minimum bits for |Σ| distinct symbols',
          'UTF-8: 0xxxxxxx (1 byte), 110xxxxx (2), 1110xxxx (3), 11110xxx (4)',
          'Prefix-free: no code is a prefix of another — boundaries are always recoverable',
          'Check: “Ç” (U+00C7) takes 2 UTF-8 bytes, never 1'
        ]
      },
      experiment: {
        title: 'Follow a key on your own PC',
        duration: '≈ 50 min',
        goal: 'Write a mini-pipeline: character → code point → UTF-8 bytes → a 12×12 pixel grid with an “A” drawn by you. Run it, check the bytes and change the letter.',
        command: `python3 - <<'PY'
for ch in "AÇ7{":
    b = ch.encode("utf-8")
    print(ch, "U+%04X" % ord(ch), " ".join(f"{x:08b}" for x in b))
# 12x12 grid for "A": 1 = lit pixel
A = ["....1111....","...11..11...","..11....11..","..11....11..",".1111111111.",".11......11.",".11......11.",".11......11.",".11......11.",".11......11.","..1......1..","............"]
for row in A: print(row)
PY`,
        verify: 'The output shows “A” in 1 byte, “Ç” in 2 and “{” in 1; the grid draws a recognisable A. If “Ç” came out as 1 byte, the experiment failed.'
      }
    }
  },
  'ordenacao-algoritmos': {
    pt: {
      brutalTruth:
        'Ordenar rápido não é capricho: a cada comparação você elimina metade dos lugares possíveis. Quem compara um por um (n²) afoga quando a lista cresce; quem divide (n log n) não.',
      notes: [
        {
          marker: '§1',
          kind: 'skip',
          stepIndex: 4,
          title: 'O que adiar',
          body: 'Timsort, radix sort e o formato da entrada (Etapa 4) são refinamentos: primeiro domine o piso de comparação. Quem pula o piso decora nomes sem saber o que é impossível.'
        },
        {
          marker: '§2',
          kind: 'intuition',
          stepIndex: 2,
          title: 'Intuição oculta',
          body: 'Insertion Sort mantém um invariante simples: o prefixo já está ordenado. A intuição escondida é que todo algoritmo bom é uma história sobre o que já está garantido antes do próximo passo.'
        },
        {
          marker: '§3',
          kind: 'trap',
          stepIndex: 5,
          title: 'Onde o caldo entorna',
          body: 'O pivô fixo do quicksort vira quadrático numa lista quase ordenada ou invertida. “Quicksort é rápido” sem dizer a entrada é propaganda, não engenharia.'
        }
      ],
      formalPillar: {
        title: 'Invariante e piso Ω(n log n)',
        statement:
          'Insertion Sort: no início de cada iteração externa, A[0..i−1] está ordenado (invariante do laço). Por comparação: cada folha da árvore de decisão é uma permutação; com n! folhas e altura h, 2^h ≥ n! logo h ≥ log₂(n!) = Ω(n log n) comparações no pior caso.',
        checklist: [
          'Invariante do Insertion: prefixo A[0..i−1] ordenado ao fim de cada rodada',
          'Árvore de decisão: n! folhas (uma por permutação)',
          'Altura h satisfaz 2^h ≥ n! ⟹ h = Ω(n log n)',
          'Concluir: nenhum sort por comparação vence Ω(n log n) no pior caso'
        ]
      },
      experiment: {
        title: 'Meça o muro quadrático com as próprias mãos',
        duration: '≈ 55 min',
        goal: 'Cronometre Insertion vs. Merge implementados por você em listas invertidas de n = 500, 1000, 2000 e 4000. Dobre n e observe: o Insertion quadruplica o tempo, o Merge apenas dobra (× log).',
        command: `python3 - <<'PY'
import time, random
def insertion(a):
    a = a[:]
    for i in range(1, len(a)):
        j = i
        while j > 0 and a[j-1] > a[j]:
            a[j-1], a[j] = a[j], a[j-1]; j -= 1
    return a
def merge(a):
    a = a[:]
    if len(a) <= 1: return a
    m = len(a)//2
    L, R = merge(a[:m]), merge(a[m:])
    out, i, j = [], 0, 0
    while i < len(L) and j < len(R):
        if L[i] <= R[j]: out.append(L[i]); i += 1
        else: out.append(R[j]); j += 1
    return out + L[i:] + R[j:]
for n in (500, 1000, 2000, 4000):
    a = list(range(n, 0, -1))
    for name, fn in (("insertion", insertion), ("merge", merge)):
        t = time.perf_counter(); fn(a); print(n, name, round(time.perf_counter()-t, 4))
PY`,
        verify: 'Ao dobrar n, o tempo do Insertion cresce ≈ 4× e o do Merge ≈ 2× (um pouco mais pelo log). Confira também que as duas saídas estão ordenadas.'
      }
    },
    en: {
      brutalTruth:
        'Sorting fast is not a whim: each comparison eliminates half of the possible places. Whoever compares one by one (n²) drowns as the list grows; whoever divides (n log n) does not.',
      notes: [
        {
          marker: '§1',
          kind: 'skip',
          stepIndex: 4,
          title: 'What to postpone',
          body: 'Timsort, radix sort and the shape of the input (Step 4) are refinements: first master the comparison floor. Whoever skips the floor memorises names without knowing what is impossible.'
        },
        {
          marker: '§2',
          kind: 'intuition',
          stepIndex: 2,
          title: 'Hidden intuition',
          body: 'Insertion Sort keeps a simple invariant: the prefix is already sorted. The hidden intuition: every good algorithm is a story about what is already guaranteed before the next step.'
        },
        {
          marker: '§3',
          kind: 'trap',
          stepIndex: 5,
          title: 'Where it goes wrong',
          body: 'Quicksort’s fixed pivot turns quadratic on a nearly sorted or reversed list. “Quicksort is fast” without naming the input is advertising, not engineering.'
        }
      ],
      formalPillar: {
        title: 'Invariant and the Ω(n log n) floor',
        statement:
          'Insertion Sort: at the start of each outer iteration, A[0..i−1] is sorted (the loop invariant). By comparison: each leaf of the decision tree is one permutation; with n! leaves and height h, 2^h ≥ n! so h ≥ log₂(n!) = Ω(n log n) comparisons in the worst case.',
        checklist: [
          'Insertion invariant: prefix A[0..i−1] sorted at the end of each round',
          'Decision tree: n! leaves (one per permutation)',
          'Height h satisfies 2^h ≥ n! ⟹ h = Ω(n log n)',
          'Conclude: no comparison sort beats Ω(n log n) in the worst case'
        ]
      },
      experiment: {
        title: 'Measure the quadratic wall yourself',
        duration: '≈ 55 min',
        goal: 'Time your own Insertion vs. Merge on reversed lists of n = 500, 1000, 2000 and 4000. Double n and watch: Insertion quadruples its time, Merge merely doubles (times a log).',
        command: `python3 - <<'PY'
import time
def insertion(a):
    a = a[:]
    for i in range(1, len(a)):
        j = i
        while j > 0 and a[j-1] > a[j]:
            a[j-1], a[j] = a[j], a[j-1]; j -= 1
    return a
def merge(a):
    a = a[:]
    if len(a) <= 1: return a
    m = len(a)//2
    L, R = merge(a[:m]), merge(a[m:])
    out, i, j = [], 0, 0
    while i < len(L) and j < len(R):
        if L[i] <= R[j]: out.append(L[i]); i += 1
        else: out.append(R[j]); j += 1
    return out + L[i:] + R[j:]
for n in (500, 1000, 2000, 4000):
    a = list(range(n, 0, -1))
    for name, fn in (("insertion", insertion), ("merge", merge)):
        t = time.perf_counter(); fn(a); print(n, name, round(time.perf_counter()-t, 4))
PY`,
        verify: 'Doubling n makes Insertion grow ≈ 4× and Merge ≈ 2× (slightly more, by the log). Also check both outputs come out sorted.'
      }
    }
  },
  'so-processos': {
    pt: {
      brutalTruth:
        'Um processo é só uma ficha (o PCB) mais a promessa de que a CPU volta para ele. Trocar de processo é trocar de ficha: salvar registradores, carregar os do próximo — nada de mágica.',
      notes: [
        {
          marker: '§1',
          kind: 'skip',
          stepIndex: 4,
          title: 'O que adiar',
          body: 'Threads, TLB e os “três dramas” completos ficam para depois: primeiro a ficha precisa fazer sentido sozinha. Sem o PCB claro, thread vira palavra decorada.'
        },
        {
          marker: '§2',
          kind: 'intuition',
          stepIndex: 2,
          title: 'Intuição oculta',
          body: 'O kernel não executa o seu programa: ele executa a ficha do seu programa. A intuição escondida é que “programa rodando” é um estado na tabela, não um fantasma na CPU.'
        },
        {
          marker: '§3',
          kind: 'trap',
          stepIndex: 5,
          title: 'Onde o caldo entorna',
          body: 'kill -9 de primeira e o filho zumbi: matar sem colher (wait) deixa a ficha ocupada na tabela. Zumbi não é processo rodando — é recibo não recolhido.'
        }
      ],
      formalPillar: {
        title: 'Invariante de segurança dos 5 estados',
        statement:
          'Todo PCB está em exatamente um dos estados {NOVO, PRONTO, EXECUTANDO, BLOQUEADO, ZUMBI}; no máximo um processo está EXECUTANDO por CPU; as únicas transições legais são criação→NOVO→PRONTO, PRONTO↔EXECUTANDO, EXECUTANDO→BLOQUEADO→PRONTO e EXECUTANDO→ZUMBI→(wait do pai)→removido. ZUMBI conserva só PID, PPID e código de saída até o wait.',
        checklist: [
          'Exatamente 1 estado por PCB, entre os 5',
          'No máximo 1 EXECUTANDO por CPU',
          'ZUMBI: só metadados mínimos até o pai chamar wait()',
          'wait() remove o PCB — sem ele, a tabela vaza fichas'
        ]
      },
      experiment: {
        title: 'Crie, zumbifique e colha um filho',
        duration: '≈ 45 min',
        goal: 'Com fork(), faça um filho sair sem o pai esperar: observe a ficha Z no ps. Depois chame wait() e veja a linha sumir. Repita lendo PC/registradores no /proc.',
        command: `python3 - <<'PY'
import os, time
pid = os.fork()
if pid == 0:
    print("filho:", os.getpid(), "pai:", os.getppid()); os._exit(7)
print("pai:", os.getpid(), "filho criado:", pid)
print("agora rode num outro terminal: ps -o pid,ppid,stat,cmd -p", pid)
time.sleep(20)   # janela para observar o ZUMBI no ps
print("wait ->", os.waitpid(pid, 0))
PY`,
        verify: 'No ps, o filho aparece com estado Z até o wait; depois da chamada, a linha some e o status de saída é 7. Se a linha sumir antes do wait, você está em outro sistema — investigue.'
      }
    },
    en: {
      brutalTruth:
        'A process is just a record (the PCB) plus the promise that the CPU will come back to it. Switching processes is switching records: save the registers, load the next one’s — no magic involved.',
      notes: [
        {
          marker: '§1',
          kind: 'skip',
          stepIndex: 4,
          title: 'What to postpone',
          body: 'Threads, the TLB and the full “three dramas” come later: first the record must make sense on its own. Without a clear PCB, “thread” is just a memorised word.'
        },
        {
          marker: '§2',
          kind: 'intuition',
          stepIndex: 2,
          title: 'Hidden intuition',
          body: 'The kernel does not run your program: it runs your program’s record. The hidden intuition: “a running program” is a row in the table, not a ghost inside the CPU.'
        },
        {
          marker: '§3',
          kind: 'trap',
          stepIndex: 5,
          title: 'Where it goes wrong',
          body: 'kill -9 first thing and the zombie child: killing without reaping (wait) leaves the record occupying the table. A zombie is not a running process — it is an uncollected receipt.'
        }
      ],
      formalPillar: {
        title: 'Safety invariant of the 5 states',
        statement:
          'Every PCB is in exactly one of {NEW, READY, RUNNING, BLOCKED, ZOMBIE}; at most one process is RUNNING per CPU; the only legal transitions are creation→NEW→READY, READY↔RUNNING, RUNNING→BLOCKED→READY and RUNNING→ZOMBIE→(parent wait())→removed. ZOMBIE keeps only PID, PPID and exit code until wait.',
        checklist: [
          'Exactly 1 state per PCB, among the 5',
          'At most 1 RUNNING per CPU',
          'ZOMBIE: only minimal metadata until the parent calls wait()',
          'wait() removes the PCB — without it, the table leaks records'
        ]
      },
      experiment: {
        title: 'Create, zombify and reap a child',
        duration: '≈ 45 min',
        goal: 'With fork(), let a child exit without the parent waiting: watch the Z row in ps. Then call wait() and watch the line vanish. Repeat reading PC/registers in /proc.',
        command: `python3 - <<'PY'
import os, time
pid = os.fork()
if pid == 0:
    print("child:", os.getpid(), "parent:", os.getppid()); os._exit(7)
print("parent:", os.getpid(), "child created:", pid)
print("now run in another terminal: ps -o pid,ppid,stat,cmd -p", pid)
time.sleep(20)   # window to watch the ZOMBIE in ps
print("wait ->", os.waitpid(pid, 0))
PY`,
        verify: 'In ps, the child shows state Z until wait; after the call, the line disappears and the exit status is 7. If the line vanishes before wait, you are on another system — investigate.'
      }
    }
  }
};

/** Margem Viva do bloco no idioma pedido; `null` fora dos 3 pilotos. */
export function getMarginalia(
  blockId: string,
  locale: MarginaliaLocale
): BlockMarginalia | null {
  const perLocale = CONTENT[blockId];
  if (!perLocale) return null;
  const body = perLocale[locale] ?? perLocale.pt;
  return { blockId, ...body };
}

/* ------------------------- persistência ------------------------- */

export interface MarginaliaProgressEntry {
  proofDone: boolean;
  expDone: boolean;
}

export type MarginaliaState = Record<string, MarginaliaProgressEntry>;

export function emptyMarginaliaState(): MarginaliaState {
  return {};
}

function entryOf(state: MarginaliaState, blockId: string): MarginaliaProgressEntry {
  return state[blockId] ?? { proofDone: false, expDone: false };
}

/** Alterna a prova formal verificada (puro: não muta o estado recebido). */
export function toggleProofDone(state: MarginaliaState, blockId: string): MarginaliaState {
  const entry = entryOf(state, blockId);
  return { ...state, [blockId]: { ...entry, proofDone: !entry.proofDone } };
}

/** Alterna o experimento executado (puro: não muta o estado recebido). */
export function toggleExpDone(state: MarginaliaState, blockId: string): MarginaliaState {
  const entry = entryOf(state, blockId);
  return { ...state, [blockId]: { ...entry, expDone: !entry.expDone } };
}

export interface MarginaliaCompletion {
  proofDone: boolean;
  expDone: boolean;
  /** 0, 1 ou 2 — selo não-bloqueante do mandato duplo. */
  done: number;
  complete: boolean;
}

export function marginaliaCompletion(
  state: MarginaliaState,
  blockId: string
): MarginaliaCompletion {
  const entry = entryOf(state, blockId);
  const done = (entry.proofDone ? 1 : 0) + (entry.expDone ? 1 : 0);
  return { proofDone: entry.proofDone, expDone: entry.expDone, done, complete: done === 2 };
}

function loadMarginaliaState(): MarginaliaState {
  if (!browser) return emptyMarginaliaState();
  try {
    const raw = localStorage.getItem(MARGINALIA_KEY);
    if (!raw) return emptyMarginaliaState();
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return emptyMarginaliaState();
    }
    const state: MarginaliaState = {};
    for (const [blockId, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!value || typeof value !== 'object') continue;
      const entry = value as Partial<MarginaliaProgressEntry>;
      state[blockId] = { proofDone: entry.proofDone === true, expDone: entry.expDone === true };
    }
    return state;
  } catch {
    return emptyMarginaliaState();
  }
}

/** Progresso da Margem Viva (`kyc-marginalia-v1`), lido uma vez e regravado a cada mudança. */
export const marginaliaProgress = writable<MarginaliaState>(loadMarginaliaState());

if (browser) {
  marginaliaProgress.subscribe((state) => {
    try {
      localStorage.setItem(MARGINALIA_KEY, JSON.stringify(state));
    } catch {
      // storage cheio/bloqueado: ignora
    }
  });
}

export function resetMarginalia() {
  marginaliaProgress.set(emptyMarginaliaState());
  if (browser) {
    try {
      localStorage.removeItem(MARGINALIA_KEY);
    } catch {
      // ignora
    }
  }
}
