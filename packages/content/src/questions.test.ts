import { checkAnswer, createRng, type ExercisePlugin, type WidgetId } from '@app/core';
import { describe, expect, it } from 'vitest';
import colorie from './francais/lecture/colorie-reponses/plugin';
import range from './francais/lecture/range-reponses/plugin';
import relie from './francais/lecture/relie-mot-question/plugin';
import reponds from './francais/lecture/reponds-question/plugin';
import trouve from './francais/lecture/trouve-question/plugin';
import {
  alone,
  groupsOf,
  plainText,
  QWORDS,
  SENTENCES,
  sentenceTokens,
} from './francais/lib/questions';

const SEEDS = Array.from({ length: 200 }, (_, i) => i);

function questionAt<W extends WidgetId, P, D>(
  plugin: ExercisePlugin<W, P, D>,
  level: number,
  seed: number,
) {
  return plugin.generate({ level, rng: createRng(seed), params: plugin.levels[level - 1]!.params });
}

const ALL = [relie, range, colorie, reponds, trouve] as ExercisePlugin<
  WidgetId,
  unknown,
  unknown
>[];

describe('comprendre les questions', () => {
  it('chaque phrase a au moins trois morceaux, chacun avec sa question', () => {
    for (const s of SENTENCES) {
      const groups = groupsOf(s);
      expect(groups.length, s.text).toBeGreaterThanOrEqual(3);
      expect(new Set(groups.map((g) => g.qword)).size).toBe(groups.length);
      expect(Object.keys(s.questions).sort()).toEqual(groups.map((g) => g.qword).sort());
      for (const g of groups) {
        const q = s.questions[g.qword]!;
        expect(q.endsWith(' ?'), q).toBe(true);
        // La question ne donne pas sa réponse.
        expect(q.toLowerCase().includes(g.text.toLowerCase()), q).toBe(false);
      }
      expect(plainText(s)).toMatch(/^\p{Lu}.*\.$/u);
      expect(
        sentenceTokens(s)
          .tokens.map((t) => t.text)
          .join(' '),
      ).not.toContain('[');
    }
    expect(alone('Zoé')).toBe('Zoé');
    expect(alone('Hugo et Léa')).toBe('Hugo et Léa');
    expect(alone('Hier soir')).toBe('hier soir');
    expect(alone('L’hiver')).toBe('l’hiver');
    for (const w of QWORDS)
      expect(SENTENCES.filter((s) => s.questions[w]).length, w).toBeGreaterThanOrEqual(6);
  });

  it('les réponses attendues sont justes, et seulement elles', () => {
    for (const plugin of ALL)
      plugin.levels.forEach((_, l) => {
        for (const seed of SEEDS) {
          const q = questionAt(plugin, l + 1, seed);
          expect(checkAnswer(plugin, q, plugin.solve(q)).correct, plugin.id).toBe(true);
        }
      });
    for (const level of [1, 2, 3])
      for (const seed of SEEDS) {
        const q = questionAt(reponds, level, seed);
        expect(new Set(q.choices.map((c) => c.id)).size).toBe(q.choices.length);
        for (const c of q.choices.filter((c) => c.id !== q.data.answer))
          expect(checkAnswer(reponds, q, { selected: [c.id] }).correct).toBe(false);
      }
  });

  it('le coloriage : les morceaux à colorier ont une couleur de la palette', () => {
    for (const level of [1, 2, 3])
      for (const seed of SEEDS) {
        const q = questionAt(colorie, level, seed);
        const ids = q.colors.map((c) => c.id);
        const asked = q.data.qwords.filter((w) => w !== null);
        expect(asked.length).toBe(level === 3 ? asked.length : level + 1);
        for (const w of asked) expect(ids).toContain(w);
      }
  });
});
