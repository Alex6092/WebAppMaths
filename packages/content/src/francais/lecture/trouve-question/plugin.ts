import { defineLevels, definePlugin } from '@app/core';
import {
  alone,
  groupsOf,
  plainText,
  Q,
  QUESTION_SENTENCE_NOTION,
  QWORDS,
  SENTENCES,
  type QWord,
} from '../../lib/questions';

// Comprendre les questions, étape 2, à l'envers : voici la réponse, quelle était la question ?
// D'abord le mot-question seul, puis la question entière.

interface Params {
  /** Les questions entières de la phrase, plutôt que les mots-questions. */
  full: boolean;
}
interface Data {
  qword: QWord;
  answer: string;
}

export default definePlugin<'mcq', Params, Data>('mcq', {
  id: 'francais.lecture.trouve-question',
  version: 1,
  title: 'Trouve la question',
  description: 'Voici la réponse : quelle était la question ?',
  icon: '🤔',
  notions: [QUESTION_SENTENCE_NOTION],
  expectedLevel: 2,
  levels: defineLevels<Params>([
    { label: 'Le mot-question', grade: 'CE1', params: { full: false } },
    { label: 'La question entière', grade: 'CE1', params: { full: true } },
  ]),

  generate({ rng, params }) {
    const sentence = rng.pick(SENTENCES);
    const groups = groupsOf(sentence);
    const target = rng.pick(groups);
    const present = groups.map((g) => g.qword);
    // Les mots-questions de la phrase d'abord, puis d'autres, jusqu'à quatre.
    const qwords = params.full
      ? present
      : [...present, ...rng.shuffle(QWORDS.filter((w) => !present.includes(w)))].slice(
          0,
          Math.max(4, present.length),
        );
    return {
      widget: 'mcq',
      instruction: 'LIS la phrase. Voici une réponse : COCHE la question qui l’appelle.',
      text: plainText(sentence),
      prompt: `Réponse : « ${alone(target.text)} »`,
      choices: rng
        .shuffle(qwords)
        .map((w) =>
          params.full
            ? { id: w, label: sentence.questions[w]! }
            : { id: w, label: Q[w].label, icon: Q[w].icon },
        ),
      multiple: false,
      layout: params.full ? 'list' : 'grid',
      data: { qword: target.qword, answer: alone(target.text) },
    };
  },

  solve: (q) => ({ selected: [q.data.qword] }),

  explain: (q) => {
    const { icon, label, seek } = Q[q.data.qword];
    return `${icon} « ${q.data.answer} », c’est ${seek} : c’est la réponse à la question « ${label} ».`;
  },

  signature: (q) => `${q.text}|${q.prompt}`,
});
