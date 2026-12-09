import { describe, it, expect } from 'vitest';
import { allBlockIds } from '$lib/curriculum';
import {
  allBlackBoxes,
  blackBoxById,
  blackBoxPiso,
  blackBoxStatus,
  blockLedger,
  ledgerTotals,
  outstandingBoxes
} from '$lib/blackboxes';

const ids = new Set<string>(allBlockIds());
const position = new Map(allBlockIds().map((id, i) => [id, i]));
const boxes = allBlackBoxes();

describe('livro-razão de caixas-pretas', () => {
  it('todo registro tem id estável, termo e descrição nos dois idiomas', () => {
    expect(boxes.length).toBeGreaterThan(0);
    const seen = new Set<string>();
    for (const box of boxes) {
      expect(box.id, box.id).toMatch(/^[a-z0-9-]+$/);
      expect(seen.has(box.id), `caixa duplicada: ${box.id}`).toBe(false);
      seen.add(box.id);
      expect(box.term.pt.trim(), box.id).not.toBe('');
      expect(box.term.en.trim(), box.id).not.toBe('');
      expect(box.description.pt.trim(), box.id).not.toBe('');
      expect(box.description.en.trim(), box.id).not.toBe('');
      expect(box.openedIn.trim(), box.id).not.toBe('');
      expect(box.paidIn.trim(), box.id).not.toBe('');
      expect(box.openedIn, `${box.id}: paga no mesmo bloco em que abre`).not.toBe(box.paidIn);
    }
  });

  it('o piso declarado está nos dois idiomas', () => {
    expect(blackBoxPiso().term.pt.trim()).not.toBe('');
    expect(blackBoxPiso().term.en.trim()).not.toBe('');
    expect(blackBoxPiso().note.pt.trim()).not.toBe('');
    expect(blackBoxPiso().note.en.trim()).not.toBe('');
  });

  it('bloco citado existe, salvo quando a promissória ainda é planejada', () => {
    for (const box of boxes) {
      const openedKnown = ids.has(box.openedIn);
      const paidKnown = ids.has(box.paidIn);
      if (box.planned) {
        expect(
          openedKnown && paidKnown,
          `${box.id} está planned mas os dois blocos existem`
        ).toBe(false);
        continue;
      }
      expect(openedKnown, `${box.id}: openedIn ${box.openedIn} não existe`).toBe(true);
      expect(paidKnown, `${box.id}: paidIn ${box.paidIn} não existe`).toBe(true);
    }
  });

  it('a abertura vem antes do pagamento na ordem do currículo', () => {
    for (const box of boxes) {
      const open = position.get(box.openedIn);
      const pay = position.get(box.paidIn);
      if (open === undefined || pay === undefined) continue;
      expect(open, `${box.id}: ${box.openedIn} depois de ${box.paidIn}`).toBeLessThan(pay);
    }
  });

  it('o status nasce aberto e vira pago com o bloco de quitação concluído', () => {
    const box = boxes.find((b) => b.id === 'silicio-transistor')!;
    expect(box).toBeDefined();
    expect(blackBoxStatus(box, [])).toBe('aberta');
    expect(blackBoxStatus(box, new Set(['outro-bloco']))).toBe('aberta');
    expect(blackBoxStatus(box, [box.paidIn])).toBe('paga');
    expect(blackBoxById('nao-existe')).toBeUndefined();
    expect(blackBoxById(box.id)?.paidIn).toBe(box.paidIn);
  });

  it('a ficha do bloco separa o que ele emite do que ele quita', () => {
    const emite = blockLedger('git-essencial', []);
    expect(emite.openedHere.map((e) => e.box.id).sort()).toEqual([
      'dns-nome-ip',
      'git-dag',
      'mini-git-objeto'
    ]);
    expect(emite.paidHere).toEqual([]);

    const quita = blockLedger('transistor-moore', []);
    expect(quita.paidHere.map((e) => e.box.id)).toEqual(['silicio-transistor']);
    expect(quita.paidHere[0].status).toBe('aberta');
    expect(blockLedger('transistor-moore', ['transistor-moore']).paidHere[0].status).toBe('paga');
    expect(blockLedger('bloco-sem-caixa', []).openedHere).toEqual([]);
  });

  it('os totais somam o arquivo inteiro e separam as planejadas', () => {
    const vazio = ledgerTotals([]);
    expect(vazio.total).toBe(boxes.length);
    expect(vazio.paid).toBe(0);
    expect(vazio.planned).toBe(boxes.filter((b) => b.planned).length);
    expect(vazio.paid + vazio.open + vazio.planned).toBe(vazio.total);

    const tudo = ledgerTotals(allBlockIds());
    expect(tudo.paid).toBe(boxes.filter((b) => !b.planned && ids.has(b.paidIn)).length);
    expect(tudo.open).toBe(0);
  });

  it('a Parte 6 quita as duas promissórias restantes e zera as planejadas', () => {
    const tempoReal = blackBoxById('tempo-real-escalonador')!;
    expect(tempoReal).toBeDefined();
    expect(tempoReal.planned).toBeUndefined();
    expect(tempoReal.openedIn).toBe('escalonamento');
    expect(tempoReal.paidIn).toBe('embarcados-tempo-real');
    expect(blackBoxStatus(tempoReal, ['embarcados-tempo-real'])).toBe('paga');
    expect(blockLedger('embarcados-tempo-real', []).paidHere.map((e) => e.box.id)).toEqual([
      'tempo-real-escalonador'
    ]);
    const portaQuantica = blackBoxById('porta-quantica')!;
    expect(portaQuantica).toBeDefined();
    expect(portaQuantica.planned).toBeUndefined();
    expect(portaQuantica.openedIn).toBe('transistor-moore');
    expect(portaQuantica.paidIn).toBe('portas-quanticas');
    expect(blackBoxStatus(portaQuantica, ['portas-quanticas'])).toBe('paga');
    expect(blockLedger('portas-quanticas', []).paidHere.map((e) => e.box.id)).toEqual([
      'porta-quantica'
    ]);
    // nenhuma promissória segue planejada no livro-razão inteiro
    expect(boxes.filter((b) => b.planned)).toEqual([]);
    expect(ledgerTotals(allBlockIds()).planned).toBe(0);
    expect(ledgerTotals(allBlockIds()).open).toBe(0);
  });

  it('a dívida viva só conta promissórias emitidas em blocos visitados', () => {
    const visitados = ['python-basico'];
    const dividas = outstandingBoxes(visitados, []);
    expect(dividas.map((b) => b.id).sort()).toEqual(
      boxes
        .filter((b) => b.openedIn === 'python-basico')
        .map((b) => b.id)
        .sort()
    );
    expect(dividas.length).toBeGreaterThan(0);
    // pagar o bloco de quitação tira a promissória da dívida
    expect(outstandingBoxes(visitados, ['bytecode-vm']).map((b) => b.id)).not.toContain(
      'interpretador-python'
    );
  });
});
