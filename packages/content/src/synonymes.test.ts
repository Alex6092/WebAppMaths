import { checkAnswer, createRng, type ExercisePlugin, type WidgetId } from '@app/core';
import { describe, expect, it } from 'vitest';
import { SYNONYM_NOUN_DET, SYNONYMS } from './francais/lib/vocabulaire';
import repetition from './francais/vocabulaire/evite-repetition/plugin';
import nature from './francais/vocabulaire/synonymes-nature/plugin';

const SEEDS = Array.from({ length: 200 }, (_, i) => i);

function questionAt<W extends WidgetId, P, D>(
  plugin: ExercisePlugin<W, P, D>,
  level: number,
  seed: number,
) {
  return plugin.generate({ level, rng: createRng(seed), params: plugin.levels[level - 1]!.params });
}

describe('synonymes', () => {
  it('la banque a des synonymes de chaque nature, sans mot en double', () => {
    for (const n of ['nom', 'verbe', 'adjectif', 'mot'] as const)
      expect(SYNONYMS.filter((p) => p.nature === n).length).toBeGreaterThanOrEqual(4);
    const words = SYNONYMS.flatMap((p) => [p.a, p.b]);
    expect(new Set(words).size).toBe(words.length);
    for (const p of SYNONYMS.filter((p) => p.nature === 'nom')) {
      expect(SYNONYM_NOUN_DET[p.a]).toBeDefined();
      expect(SYNONYM_NOUN_DET[p.b]).toBeDefined();
    }
  });

  it('le mot répété est dans la première phrase, et seul le synonyme est juste', () => {
    for (const level of [1, 2])
      for (const seed of SEEDS) {
        const q = questionAt(repetition, level, seed);
        const options = (q.blanks[0] as { options: string[] }).options;
        expect(options).toHaveLength(level + 2);
        expect(new Set(options).size).toBe(options.length);
        expect(q.prompt.split('{0}')[0]).toContain(q.data.word);
        expect(checkAnswer(repetition, q, repetition.solve(q)).correct).toBe(true);
        for (const o of options.filter((o) => o !== q.data.answer))
          expect(checkAnswer(repetition, q, { values: [o] }).correct).toBe(false);
      }
  });

  it('chaque paire est rangée avec sa nature', () => {
    for (const level of [1, 2, 3])
      for (const seed of SEEDS) {
        const q = questionAt(nature, level, seed);
        expect(q.items).toHaveLength(q.categories.length * 2);
        for (const c of q.categories)
          expect(q.data.natures.filter((n) => n === c.id)).toHaveLength(2);
        expect(checkAnswer(nature, q, nature.solve(q)).correct).toBe(true);
      }
  });
});
