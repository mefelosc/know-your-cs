import { describe, it, expect } from 'vitest';
import { getOrderedBlocks, resourceCounts } from '$lib/curriculum';
import {
  BLOCK_KINDS,
  LAYERS,
  asOfStatus,
  blocksBelow,
  fieldIdsInPart,
  isAsOfFresh,
  kindLabel,
  layerLabel,
  layerMeta,
  layerName,
  monthsSinceAsOf,
  parseAsOf,
  partLabel,
  partsInBlocks,
  type LayerBlock
} from '$lib/layers';
import type { BlockKind } from '$lib/types';

const index = getOrderedBlocks('pt').map((entry) => entry.block);
const catalog: LayerBlock[] = index.map((block) => ({
  id: block.id,
  title: block.title,
  layer: block.layer,
  requires: block.requires
}));

describe('camadas do prédio (layer 0–7)', () => {
  it('declara as 8 camadas, na ordem, sem buraco', () => {
    expect(LAYERS.map((l) => l.layer)).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
    expect(new Set(LAYERS.map((l) => l.layer)).size).toBe(LAYERS.length);
  });

  it('nomeia cada camada em pt e en, com paridade e nomes distintos', () => {
    for (const layer of LAYERS) {
      expect(layer.pt.name.trim(), `layer ${layer.layer}`).not.toBe('');
      expect(layer.en.name.trim(), `layer ${layer.layer}`).not.toBe('');
      expect(layer.pt.hint.trim(), `layer ${layer.layer}`).not.toBe('');
      expect(layer.en.hint.trim(), `layer ${layer.layer}`).not.toBe('');
      expect(layer.pt.name, `layer ${layer.layer} copiou o en`).not.toBe(layer.en.name);
    }
    expect(new Set(LAYERS.map((l) => l.pt.name)).size).toBe(LAYERS.length);
    expect(new Set(LAYERS.map((l) => l.en.name)).size).toBe(LAYERS.length);
  });

  it('layerMeta devolve null para ausente/fora de 0–7', () => {
    expect(layerMeta(undefined)).toBeNull();
    expect(layerMeta(null)).toBeNull();
    expect(layerMeta(-1)).toBeNull();
    expect(layerMeta(8)).toBeNull();
    expect(layerMeta(3)?.layer).toBe(3);
  });

  it('layerName/layerLabel respeitam o idioma e degradam para vazio', () => {
    expect(layerName(1, 'pt')).toBe('Portas e lógica');
    expect(layerName(1, 'en')).toBe('Gates and logic');
    expect(layerName(undefined, 'pt')).toBe('');
    expect(layerName(99, 'pt')).toBe('');
    expect(layerLabel(3, 'pt')).toBe('Camada 3');
    expect(layerLabel(3, 'en')).toBe('Layer 3');
    expect(layerLabel(undefined, 'pt')).toBe('');
  });

  it('todo bloco com layer no currículo tem nome de camada', () => {
    const withLayer = catalog.filter((b) => b.layer !== undefined);
    expect(withLayer.length).toBeGreaterThan(0);
    for (const block of withLayer) {
      expect(layerMeta(block.layer ?? null), `${block.id} layer ${block.layer}`).not.toBeNull();
    }
  });
});

describe('tipos de bloco (kind)', () => {
  it('são exatamente os 5 do contrato v3', () => {
    expect(BLOCK_KINDS).toEqual(['ideia', 'mecanismo', 'ferramenta', 'teoria', 'projeto']);
  });

  it('cada tipo tem rótulo pt e en, sem vazio e sem cópia', () => {
    for (const kind of BLOCK_KINDS) {
      expect(kindLabel(kind, 'pt'), kind).not.toBe('');
      expect(kindLabel(kind, 'en'), kind).not.toBe('');
      expect(kindLabel(kind, 'pt'), kind).not.toBe(kindLabel(kind, 'en'));
    }
    expect(kindLabel('mecanismo', 'pt')).toBe('Mecanismo');
    expect(kindLabel('ferramenta', 'en')).toBe('Tool');
  });

  it('devolve vazio quando o bloco ainda não foi migrado', () => {
    expect(kindLabel(undefined, 'pt')).toBe('');
    expect(kindLabel(null, 'en')).toBe('');
  });

  it('todo kind do currículo cabe nos rótulos conhecidos', () => {
    const kinds = new Set(index.map((b) => b.kind).filter((k): k is BlockKind => k !== undefined));
    expect(kinds.size).toBeGreaterThan(0);
    for (const kind of kinds) expect(BLOCK_KINDS).toContain(kind);
  });
});

describe('partes da jornada (0–6)', () => {
  it('nomeia as 7 partes nos dois idiomas', () => {
    for (let part = 0; part <= 6; part++) {
      expect(partLabel(part, 'pt'), `parte ${part}`).toContain(`Parte ${part}`);
      expect(partLabel(part, 'en'), `parte ${part}`).toContain(`Part ${part}`);
      expect(partLabel(part, 'pt')).not.toBe(partLabel(part, 'en'));
    }
    expect(partLabel(2, 'pt')).toContain('Falar com a máquina');
    expect(partLabel(undefined, 'pt')).toBe('');
    expect(partLabel(9, 'pt')).toBe('');
  });

  it('lista as partes presentes no currículo sem duplicar', () => {
    const parts = partsInBlocks(index);
    expect(parts).toEqual([...new Set(parts)]);
    expect(parts.length).toBeGreaterThan(0);
    for (const part of parts) expect(part).toBeGreaterThanOrEqual(0);
    expect(partsInBlocks([{ part: 3 }, { part: 3 }])).toEqual([3]);
    expect(partsInBlocks([{ part: 42 }, {}])).toEqual([]);
  });

  it('fieldIdsInPart recorta os campos pelos blocos da parte', () => {
    const partById: Record<string, number | undefined> = {};
    for (const block of index) partById[block.id] = block.part;
    const fields = [
      { id: 'f-a', blockIds: ['x'] },
      { id: 'f-b', blockIds: ['y'] },
      { id: 'f-c', blockIds: ['z'] }
    ];
    const ids = fieldIdsInPart(fields, { x: 0, y: 1, z: 1 }, 1);
    expect(ids).toEqual(['f-b', 'f-c']);
    expect(fieldIdsInPart(fields, { x: 0 }, 5)).toEqual([]);
  });
});

describe('blocksBelow (↓ desça um nível)', () => {
  it('prefere os requires exatamente um andar abaixo', () => {
    const catalogX: LayerBlock[] = [
      { id: 'a', layer: 0 },
      { id: 'b', layer: 2 },
      { id: 'c', layer: 2 },
      { id: 'top', layer: 3, requires: ['a', 'b'] }
    ];
    const below = blocksBelow(catalogX[3], catalogX);
    expect(below.blocks.map((b) => b.id)).toEqual(['b']);
    expect(below.direct).toBe(true);
    expect(below.level).toBe(2);
    expect(below.targetLayer).toBe(3);
  });

  it('cai no andar mais próximo abaixo quando não existe o vizinho exato', () => {
    const catalogX: LayerBlock[] = [
      { id: 'a', layer: 0 },
      { id: 'c', layer: 1 },
      { id: 'top', layer: 4, requires: ['a', 'c'] }
    ];
    const below = blocksBelow(catalogX[2], catalogX);
    expect(below.blocks.map((b) => b.id)).toEqual(['c']);
    expect(below.direct).toBe(false);
    expect(below.level).toBe(1);
  });

  it('sem requires, sem invenção de aresta', () => {
    const below = blocksBelow({ id: 'so', layer: 3 }, [{ id: 'a', layer: 0 }]);
    expect(below.blocks).toEqual([]);
    expect(below.direct).toBe(false);
  });

  it('ignora requires órfãos, auto-referência e pais acima do próprio andar', () => {
    const catalogX: LayerBlock[] = [
      { id: 'higher', layer: 5 },
      { id: 'low', layer: 2 }
    ];
    const below = blocksBelow({ id: 'n', layer: 3, requires: ['n', 'ghost', 'higher'] }, catalogX);
    expect(below.blocks).toEqual([]);
    expect(below.sameLayer).toEqual([]);
    const withLow = blocksBelow({ id: 'n', layer: 3, requires: ['low'] }, catalogX);
    expect(withLow.blocks.map((b) => b.id)).toEqual(['low']);
  });

  it('bloco sem layer usa o menor andar dos pais e marca direct=false', () => {
    const catalogX: LayerBlock[] = [
      { id: 'a', layer: 2 },
      { id: 'b', layer: 4 }
    ];
    const below = blocksBelow({ id: 'x', requires: ['a', 'b'] }, catalogX);
    expect(below.blocks.map((b) => b.id)).toEqual(['a', 'b']);
    expect(below.level).toBe(2);
    expect(below.direct).toBe(false);
    expect(below.targetLayer).toBeNull();
  });

  it('nunca sugere um bloco da mesma camada ou acima (currículo real)', () => {
    let checked = 0;
    for (const block of catalog) {
      if (block.layer === undefined) continue;
      const below = blocksBelow(block, catalog);
      for (const child of below.blocks) {
        expect(child.layer, `${block.id} → ${child.id}`).toBeDefined();
        expect(child.layer as number, `${block.id} → ${child.id}`).toBeLessThan(block.layer);
      }
      if (below.direct) {
        expect(below.level).toBe(block.layer - 1);
        for (const child of below.blocks) expect(child.layer).toBe(below.level);
      }
      checked += 1;
    }
    expect(checked).toBeGreaterThan(50);
  });
});

describe('carimbo asOf (lei da validade)', () => {
  const now = new Date('2026-11-15T00:00:00Z');

  it('aceita só YYYY-MM com ano plausível e mês 1–12', () => {
    expect(parseAsOf('2026-11')).toEqual({ year: 2026, month: 11 });
    expect(parseAsOf(' 2026-01 ')).toEqual({ year: 2026, month: 1 });
    for (const bad of ['2026-13', '2026-00', '26-11', '2026-1', '2026/11', 'novembro', '', undefined, null]) {
      expect(parseAsOf(bad as string | null | undefined), String(bad)).toBeNull();
    }
  });

  it('conta meses a partir do carimbo (negativo = futuro)', () => {
    expect(monthsSinceAsOf('2026-11', now)).toBe(0);
    expect(monthsSinceAsOf('2026-08', now)).toBe(3);
    expect(monthsSinceAsOf('2025-11', now)).toBe(12);
    expect(monthsSinceAsOf('2026-12', now)).toBe(-1);
    expect(monthsSinceAsOf('lixo', now)).toBeNull();
  });

  it('classifica fresco, vencido, futuro, inválido e ausente', () => {
    expect(asOfStatus('2026-11', now)).toBe('fresco');
    expect(asOfStatus('2025-11', now)).toBe('fresco');
    expect(asOfStatus('2025-10', now)).toBe('vencido');
    expect(asOfStatus('2027-01', now)).toBe('futuro');
    expect(asOfStatus('2026-13', now)).toBe('invalido');
    expect(asOfStatus(undefined, now)).toBe('ausente');
    expect(asOfStatus('2024-01', now, 36)).toBe('fresco');
  });

  it('isAsOfFresh é o atalho booleano da mesma régua', () => {
    expect(isAsOfFresh('2026-11', now)).toBe(true);
    expect(isAsOfFresh('2026-12', now)).toBe(false);
    expect(isAsOfFresh('2024-11', now)).toBe(false);
    expect(isAsOfFresh(null, now)).toBe(false);
  });

  it('todo asOf do currículo está no formato e não está no futuro', () => {
    const stamped = index.filter((b) => b.asOf !== undefined);
    expect(stamped.length).toBeGreaterThan(0);
    for (const block of stamped) {
      expect(parseAsOf(block.asOf), `${block.id}: ${block.asOf}`).not.toBeNull();
      expect(asOfStatus(block.asOf, new Date('2026-12-01T00:00:00Z')), `${block.id}: ${block.asOf}`).not.toBe('futuro');
    }
  });
});

describe('sanidade do índice para a UI v3', () => {
  it('resourceCounts cobre todos os blocos do índice', () => {
    const counts = resourceCounts('pt');
    for (const block of index) expect(counts[block.id], block.id).toBeGreaterThanOrEqual(0);
  });
});
