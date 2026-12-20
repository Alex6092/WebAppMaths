import { defineLevels, definePlugin } from '@app/core';
import { FIRST_QWORDS, Q, QUESTION_WORDS_NOTION, QWORDS, type QWord } from '../../lib/questions';

// Comprendre les questions, étape 1 : chaque mot-question cherche une sorte de réponse
// (où → un lieu, quand → un moment).

interface Params {
  qwords: readonly QWord[];
}
interface Data {
  links: number[];
}

export default definePlugin<'match', Params, Data>('match', {
  id: 'francais.lecture.relie-mot-question',
  version: 1,
  title: 'Que cherche la question ?',
  description: 'Qui → une personne, où → un lieu, quand → un moment…',
  icon: '🔗',
  notions: [QUESTION_WORDS_NOTION],
  expectedLevel: 2,
  levels: defineLevels<Params>([
    { label: 'Qui, quoi, où, quand', grade: 'CE1', params: { qwords: FIRST_QWORDS } },
    { label: 'Les sept mots-questions', grade: 'CE1', params: { qwords: QWORDS } },
  ]),

  generate({ rng, params }) {
    const left = rng.shuffle([...params.qwords]);
    const right = rng.shuffle([...params.qwords]);
    return {
      widget: 'match',
      instruction: 'RELIE chaque mot-question à ce qu’il cherche.',
      columns: [
        { cards: left.map((w) => ({ text: `${Q[w].icon} ${Q[w].label}` })) },
        { cards: right.map((w) => ({ text: Q[w].seek })) },
      ],
      data: { links: left.map((w) => right.indexOf(w)) },
    };
  },

  solve: (q) => ({ links: [[...q.data.links]] }),

  explain: (q) =>
    q.columns[0]!.cards.map(
      (c, i) => `${c.text} → ${q.columns[1]!.cards[q.data.links[i]!]!.text}`,
    ).join(' ; '),
});
