import { defineLevels, definePlugin } from '@app/core';
import {
  alone,
  groupsOf,
  Q,
  qCategory,
  QUESTION_WORDS_NOTION,
  SENTENCES,
  type QWord,
} from '../../lib/questions';

// Comprendre les questions, étape 1 : ranger des réponses sous le mot-question qu'elles
// appellent (« dans le jardin » → Où ? ; « parce qu'il pleut » → Pourquoi ?). Sans la phrase,
// « une pomme » ou « le chien » pourraient répondre à qui ou à quoi : on laisse quoi de côté.

const POOL: QWord[] = ['qui', 'ou', 'quand', 'comment', 'pourquoi', 'combien'];
const ANSWERS: Record<QWord, string[]> = Object.fromEntries(
  POOL.map((w) => [
    w,
    [
      ...new Set(
        SENTENCES.flatMap((s) => groupsOf(s))
          .filter((g) => g.qword === w)
          .map((g) => alone(g.text)),
      ),
    ],
  ]),
) as Record<QWord, string[]>;

interface Params {
  /** Les mots-questions de chaque question (tirés parmi ceux-ci). */
  from: readonly QWord[];
  categories: number;
  perCategory: number;
}
interface Data {
  qwords: QWord[];
}

export default definePlugin<'classify', Params, Data>('classify', {
  id: 'francais.lecture.range-reponses',
  version: 1,
  title: 'À quelle question ça répond ?',
  description: 'Une personne, un lieu, un moment, une raison… je range chaque réponse.',
  icon: '🗂️',
  notions: [QUESTION_WORDS_NOTION],
  expectedLevel: 2,
  levels: defineLevels<Params>([
    {
      label: 'Qui, où, quand',
      grade: 'CE1',
      params: { from: ['qui', 'ou', 'quand'], categories: 3, perCategory: 2 },
    },
    {
      label: 'Avec comment, pourquoi, combien',
      grade: 'CE1',
      params: { from: POOL, categories: 4, perCategory: 2 },
    },
  ]),

  generate({ rng, params }) {
    const chosen = rng.sample([...params.from], params.categories);
    const qwords = POOL.filter((w) => chosen.includes(w));
    const items = rng.shuffle(
      qwords.flatMap((w) =>
        rng.sample(ANSWERS[w], params.perCategory).map((text) => ({ text, qword: w })),
      ),
    );
    return {
      widget: 'classify',
      instruction: 'RANGE chaque réponse sous la question qu’elle appelle.',
      layout: 'columns',
      items: items.map((i) => ({ text: i.text })),
      categories: qwords.map(qCategory),
      data: { qwords: items.map((i) => i.qword) },
    };
  },

  solve: (q) => ({ placed: [...q.data.qwords] }),

  explain: (q) =>
    q.categories
      .map((c) => {
        const w = c.id as QWord;
        const texts = q.items.filter((_, i) => q.data.qwords[i] === w).map((i) => i.text);
        return `${Q[w].label} cherche ${Q[w].seek} : ${texts.join(', ')}`;
      })
      .join('. ') + '.',

  signature: (q) =>
    q.items
      .map((i) => i.text)
      .sort()
      .join('|'),
});
