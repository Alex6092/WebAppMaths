import { checkAnswer, createRng, type ExercisePlugin, type WidgetId } from '@app/core';
import { describe, expect, it } from 'vitest';
import reponds from './francais/lecture/reponds-texte/plugin';
import raison from './francais/lecture/trouve-raison/plugin';
import { QUESTION_STORIES, WHY_ITEMS } from './francais/lib/textes-questions';

describe('questions sur un texte', () => {
  it('chaque question a une seule phrase-réponse, et assez de questions de chaque sorte', () => {
    for (const story of QUESTION_STORIES) {
      for (const q of story.questions) {
        expect(
          story.sentences.filter((s) => s.includes(q.proof)),
          `${story.id} : ${q.proof}`,
        ).toHaveLength(1);
        expect(new Set([q.answer, ...q.wrong]).size).toBe(3);
        expect(q.ask.endsWith(' ?')).toBe(true);
      }
      const count = (kind: string) => story.questions.filter((q) => q.kind === kind).length;
      expect(count('literal'), story.id).toBeGreaterThanOrEqual(4);
      expect(count('reformule'), story.id).toBeGreaterThanOrEqual(2);
      expect(count('deduit'), story.id).toBeGreaterThanOrEqual(2);
    }
  });

  it('les raisons : la bonne réponse, des pièges distincts', () => {
    for (const item of WHY_ITEMS) {
      expect(new Set([item.answer, ...item.wrong, item.effect]).size).toBe(4);
      const stem = item.word.replace(/e$/, '');
      expect(item.text.toLowerCase(), item.text).toContain(stem);
    }
  });

  it('les réponses attendues sont justes', () => {
    for (const plugin of [reponds, raison] as ExercisePlugin<WidgetId, unknown, unknown>[])
      plugin.levels.forEach((_, l) => {
        for (let seed = 0; seed < 200; seed++) {
          const q = plugin.generate({
            level: l + 1,
            rng: createRng(seed),
            params: plugin.levels[l]!.params,
          });
          expect(checkAnswer(plugin, q, plugin.solve(q)).correct, plugin.id).toBe(true);
        }
      });
  });
});
