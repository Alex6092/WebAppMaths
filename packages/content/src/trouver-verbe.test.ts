import { checkAnswer, createRng, type ExercisePlugin, type WidgetId } from '@app/core';
import { describe, expect, it } from 'vitest';
import changeTemps from './francais/conjugaison/change-temps/plugin';
import negation from './francais/conjugaison/mets-negation/plugin';
import souligne from './francais/conjugaison/souligne-verbe-negation/plugin';

const SEEDS = Array.from({ length: 200 }, (_, i) => i);

function questionAt<W extends WidgetId, P, D>(
  plugin: ExercisePlugin<W, P, D>,
  level: number,
  seed: number,
) {
  return plugin.generate({ level, rng: createRng(seed), params: plugin.levels[level - 1]!.params });
}

describe('trouver le verbe conjugué', () => {
  it('le verbe est entre ne (ou n’) et pas', () => {
    for (const level of [1, 2])
      for (const seed of SEEDS) {
        const q = questionAt(souligne, level, seed);
        const i = q.data.verbIndex;
        expect(q.tokens[i + 1]!.text).toBe('pas');
        expect(['ne', 'n’']).toContain(q.tokens[i - 1]!.text);
        expect(q.tokens[i - 1]!.text === 'n’').toBe(q.tokens[i]!.glue === true);
      }
  });

  it('n’ devant une voyelle, ne devant une consonne', () => {
    const forms = new Set(SEEDS.map((s) => negation.solve(questionAt(negation, 1, s)).values[0]));
    expect(forms).toEqual(new Set(['ne', 'n’']));
    for (const seed of SEEDS) {
      const q = questionAt(negation, 1, seed);
      const [source, line] = q.prompt.split('\n') as [string, string];
      const verb = /\{0\} ?(\S+) \{1\}/.exec(line)![1]!;
      const elided = negation.solve(q).values[0] === 'n’';
      expect(elided).toBe(/^[aeiouyéèêàâîôûh]/i.test(verb));
      expect(source.endsWith('.')).toBe(true);
    }
  });

  it('le changement de temps accepte le bon verbe, pas l’ancien', () => {
    for (const level of [1, 2, 3])
      for (const seed of SEEDS) {
        const q = questionAt(changeTemps, level, seed);
        const answer = changeTemps.solve(q);
        expect(checkAnswer(changeTemps, q, answer).correct).toBe(true);
        expect(checkAnswer(changeTemps, q, { values: [''] }).correct).toBe(false);
        expect(q.prompt.split('\n')[0]).not.toBe(q.prompt.split('\n')[1]);
      }
  });
});
