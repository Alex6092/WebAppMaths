import { defineLevels, definePlugin } from '@app/core';
import {
  FIRST_QWORDS,
  groupsOf,
  Q,
  qPick,
  QUESTION_SENTENCE_NOTION,
  QWORDS,
  SENTENCES,
  sentenceTokens,
  type QWord,
} from '../../lib/questions';

// Comprendre les questions, étape 2 : dans une phrase, colorier le morceau qui répond à chaque
// question, avec le code couleur des mots-questions (qui en bleu, où en vert…).

interface Params {
  /** Les mots-questions possibles. */
  from: readonly QWord[];
  /** Combien de couleurs ; 0 : toutes les couleurs, tous les morceaux à colorier. */
  colors: number;
}
interface Data {
  qwords: (QWord | null)[];
}

export default definePlugin<'word-select', Params, Data>('word-select', {
  id: 'francais.lecture.colorie-reponses',
  version: 1,
  title: 'Colorie les réponses dans la phrase',
  description: 'Qui en bleu, où en vert, quand en orange… dans une phrase.',
  icon: '🖍️',
  notions: [QUESTION_SENTENCE_NOTION],
  expectedLevel: 2,
  levels: defineLevels<Params>([
    { label: 'Deux questions', grade: 'CE1', params: { from: FIRST_QWORDS, colors: 2 } },
    { label: 'Trois questions', grade: 'CE1', params: { from: QWORDS, colors: 3 } },
    { label: 'Toutes les questions', grade: 'CE1', params: { from: QWORDS, colors: 0 } },
  ]),

  generate({ rng, params }) {
    const all = params.colors === 0;
    const sentence = rng.pick(
      SENTENCES.filter(
        (s) =>
          all || groupsOf(s).filter((g) => params.from.includes(g.qword)).length >= params.colors,
      ),
    );
    const present = groupsOf(sentence)
      .map((g) => g.qword)
      .filter((w) => params.from.includes(w));
    const asked = all ? present : rng.sample(present, params.colors);
    const { tokens, qwords } = sentenceTokens(sentence);
    const palette = QWORDS.filter((w) => (all ? true : asked.includes(w)));
    return {
      widget: 'word-select',
      instruction: all
        ? 'COLORIE chaque morceau de la phrase de la couleur de sa question.'
        : `COLORIE ce qui répond à ${asked.map((w) => `« ${Q[w].label} »`).join(asked.length === 2 ? ' et à ' : ', à ')}.`,
      layout: 'sentence',
      mark: 'color',
      tokens,
      colors: palette.map(qPick),
      data: { qwords: qwords.map((w) => (w && asked.includes(w) ? w : null)) },
    };
  },

  solve: (q) => ({ picks: [...q.data.qwords] }),

  explain: (q) =>
    q.tokens
      .flatMap((t, i) => {
        const w = q.data.qwords[i];
        return w ? [`${Q[w].label} → « ${t.text} »`] : [];
      })
      .join(' ; '),

  signature: (q) => `${q.tokens.map((t) => t.text).join(' ')}|${q.colors.map((c) => c.id).join()}`,
});
