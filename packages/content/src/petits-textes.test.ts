import { checkAnswer, createRng, type ExercisePlugin, type WidgetId } from '@app/core';
import { describe, expect, it } from 'vitest';
import dansQuellePhrase from './francais/lecture/dans-quelle-phrase/plugin';
import quiEstCe from './francais/lecture/qui-est-ce/plugin';
import reponds from './francais/lecture/reponds-petit-texte/plugin';
import { MINI_TEXTS, pronounsOf, shown } from './francais/lib/petits-textes';

function questionAt<W extends WidgetId, P, D>(
  plugin: ExercisePlugin<W, P, D>,
  level: number,
  seed: number,
) {
  return plugin.generate({ level, rng: createRng(seed), params: plugin.levels[level - 1]!.params });
}

describe('petits textes', () => {
  it('chaque question a une seule phrase-réponse et des choix distincts', () => {
    for (const text of MINI_TEXTS) {
      for (const q of text.questions) {
        const hits = text.sentences.filter((s) => shown(s).includes(q.proof));
        expect(hits, `${text.id} : ${q.proof}`).toHaveLength(1);
        expect(new Set([q.answer, ...q.wrong]).size).toBe(3);
        expect(q.ask.endsWith(' ?')).toBe(true);
        // Une question « avec pronom » : sa phrase-réponse a bien un pronom.
        if (q.pronoun) expect(hits[0], `${text.id} : ${q.ask}`).toMatch(/\{/);
      }
      expect(text.questions.filter((q) => q.pronoun).length, text.id).toBeGreaterThanOrEqual(2);
      for (const ref of pronounsOf(text)) expect(text.characters).toContain(ref.referent);
      expect(text.characters.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('les réponses attendues sont justes', () => {
    for (const plugin of [quiEstCe, dansQuellePhrase, reponds] as ExercisePlugin<
      WidgetId,
      unknown,
      unknown
    >[])
      plugin.levels.forEach((_, l) => {
        for (let seed = 0; seed < 200; seed++) {
          const q = questionAt(plugin, l + 1, seed);
          expect(checkAnswer(plugin, q, plugin.solve(q)).correct, plugin.id).toBe(true);
        }
      });
  });

  it('au niveau 2, la plupart des réponses sont dans une phrase à pronom', () => {
    for (let seed = 0; seed < 100; seed++) {
      const q = questionAt(reponds, 2, seed);
      expect(q.data.hints.filter(Boolean).length).toBeGreaterThanOrEqual(2);
      const q1 = questionAt(reponds, 1, seed);
      expect(q1.data.hints.filter(Boolean).length).toBeLessThanOrEqual(1);
    }
  });
});
