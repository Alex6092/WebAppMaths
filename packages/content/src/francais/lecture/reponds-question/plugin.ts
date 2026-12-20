import { defineLevels, definePlugin } from '@app/core';
import {
  alone,
  FIRST_QWORDS,
  groupsOf,
  plainText,
  Q,
  QUESTION_SENTENCE_NOTION,
  QWORDS,
  SENTENCES,
  type QWord,
} from '../../lib/questions';

// Comprendre les questions, étape 2 : une phrase, une question, et les morceaux de la phrase
// pour réponses. Ensuite, une réponse de la même sorte, prise ailleurs, fait le piège :
// « dans la cuisine » est bien un lieu, mais la phrase ne le dit pas.

interface Params {
  from: readonly QWord[];
  /** Un piège de la même sorte, pris dans une autre phrase. */
  trap: boolean;
}
interface Data {
  qword: QWord;
  answer: string;
}

export default definePlugin<'mcq', Params, Data>('mcq', {
  id: 'francais.lecture.reponds-question',
  version: 1,
  title: 'Réponds à la question',
  description: 'Je lis la phrase, je repère le mot-question, je trouve la réponse.',
  icon: '🎯',
  notions: [QUESTION_SENTENCE_NOTION],
  expectedLevel: 3,
  levels: defineLevels<Params>([
    { label: 'Qui, quoi, où, quand', grade: 'CE1', params: { from: FIRST_QWORDS, trap: false } },
    { label: 'Toutes les questions', grade: 'CE1', params: { from: QWORDS, trap: false } },
    { label: 'Avec un piège', grade: 'CE1', params: { from: QWORDS, trap: true } },
  ]),

  generate({ rng, params }) {
    const sentence = rng.pick(
      SENTENCES.filter((s) => groupsOf(s).some((g) => params.from.includes(g.qword))),
    );
    const groups = groupsOf(sentence);
    const target = rng.pick(groups.filter((g) => params.from.includes(g.qword)));
    const labels = groups.map((g) => alone(g.text));
    if (params.trap) {
      const others = SENTENCES.filter((s) => s !== sentence)
        .flatMap((s) => groupsOf(s))
        .filter((g) => g.qword === target.qword)
        .map((g) => alone(g.text))
        .filter((t) => !labels.includes(t));
      labels.push(rng.pick(others));
    }
    const answer = alone(target.text);
    return {
      widget: 'mcq',
      instruction: 'LIS la phrase, puis COCHE la réponse à la question.',
      text: plainText(sentence),
      prompt: sentence.questions[target.qword]!,
      choices: rng.shuffle(labels).map((label) => ({ id: label, label })),
      multiple: false,
      layout: 'list',
      data: { qword: target.qword, answer },
    };
  },

  solve: (q) => ({ selected: [q.data.answer] }),

  explain: (q) =>
    `${Q[q.data.qword].icon} « ${Q[q.data.qword].label} » cherche ${Q[q.data.qword].seek} : « ${q.data.answer} ».`,

  signature: (q) => `${q.prompt}|${q.choices.length}`,
});
