import { checkAnswer, createRng, type ExercisePlugin, type WidgetId } from '@app/core';
import { describe, expect, it } from 'vitest';
import classe from './francais/conjugaison/classe-etre-avoir/plugin';
import present from './francais/conjugaison/etre-avoir-present/plugin';
import relie from './francais/conjugaison/relie-etre-avoir/plugin';
import { FORMS } from './francais/lib/etre-avoir';

const SEEDS = Array.from({ length: 200 }, (_, i) => i);

function questionAt<W extends WidgetId, P, D>(
  plugin: ExercisePlugin<W, P, D>,
  level: number,
  seed: number,
) {
  return plugin.generate({ level, rng: createRng(seed), params: plugin.levels[level - 1]!.params });
}

describe('être et avoir au présent', () => {
  it('les formes de la leçon', () => {
    expect(FORMS.être).toEqual(['suis', 'es', 'est', 'sommes', 'êtes', 'sont']);
    expect(FORMS.avoir).toEqual(['ai', 'as', 'a', 'avons', 'avez', 'ont']);
  });

  it('une seule forme va avec le sujet, et j’ devant ai', () => {
    for (const level of [1, 2, 3])
      for (const seed of SEEDS) {
        const q = questionAt(present, level, seed);
        const { verb, person, answer } = q.data;
        expect(answer).toBe(FORMS[verb][person]);
        expect(checkAnswer(present, q, present.solve(q)).correct).toBe(true);
        for (const other of FORMS[verb].filter((f) => f !== answer))
          expect(checkAnswer(present, q, { values: [other] }).correct).toBe(false);
        if (person === 0)
          expect(q.prompt.startsWith(verb === 'avoir' ? 'J’{0}' : 'Je {0}')).toBe(true);
      }
  });

  it('chaque pronom est relié à sa forme', () => {
    for (const level of [1, 2])
      for (const seed of SEEDS.slice(0, 50)) {
        const q = questionAt(relie, level, seed);
        expect(checkAnswer(relie, q, relie.solve(q)).correct).toBe(true);
        q.columns[0]!.cards.forEach((card, i) => {
          const person = (
            q.data.verb === 'être'
              ? ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles']
              : ['j’', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles']
          ).indexOf(card.text);
          expect(q.columns[1]!.cards[q.data.links[i]!]!.text).toBe(FORMS[q.data.verb][person]);
        });
      }
  });

  it('chaque forme est rangée sous son verbe', () => {
    for (const level of [1, 2])
      for (const seed of SEEDS) {
        const q = questionAt(classe, level, seed);
        q.items.forEach((item, i) => {
          const form = item.text.replace(/^(je |j’|tu |il |nous |vous |ils )/, '');
          expect(FORMS[q.data.verbs[i]!]).toContain(form);
        });
        expect(checkAnswer(classe, q, classe.solve(q)).correct).toBe(true);
      }
  });
});
