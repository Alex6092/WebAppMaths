import { checkAnswer, createRng } from '@app/core';
import { describe, expect, it } from 'vitest';
import { isInference, LUDOVIC, SCENES } from './francais/lib/entre-les-lignes';
import { proofSentences } from './francais/lib/histoires';
import plugin from './francais/lecture/entre-les-lignes/plugin';

describe('lire entre les lignes', () => {
  it('chaque question a une seule phrase-réponse, et des choix distincts', () => {
    for (const scene of [LUDOVIC, ...SCENES])
      for (const q of scene.questions) {
        expect(proofSentences(scene, q.proof), `${scene.id} : ${q.proof}`).toHaveLength(1);
        if ('answer' in q) {
          expect(q.wrong).toHaveLength(2);
          expect(new Set([q.answer, ...q.wrong]).size).toBe(3);
        }
      }
  });

  it('assez de questions dans le texte et entre les lignes', () => {
    expect(LUDOVIC.questions.filter(isInference).length).toBeGreaterThanOrEqual(3);
    for (const scene of SCENES) {
      expect(scene.questions.filter(isInference).length, scene.id).toBeGreaterThanOrEqual(3);
      expect(
        scene.questions.filter((q) => !isInference(q)).length,
        scene.id,
      ).toBeGreaterThanOrEqual(3);
    }
  });

  it('les questions tirées sont justes', () => {
    for (const level of [1, 2, 3])
      for (let seed = 0; seed < 100; seed++) {
        const q = plugin.generate({
          level,
          rng: createRng(seed),
          params: plugin.levels[level - 1]!.params,
        });
        expect(q.items).toHaveLength(level === 1 ? 4 : 3);
        expect(checkAnswer(plugin, q, plugin.solve(q)).correct).toBe(true);
        if (level === 1) expect(q.data.story).toBe('ludovic');
      }
  });
});
