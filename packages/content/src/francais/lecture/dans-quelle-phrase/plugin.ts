import { defineLevels, definePlugin } from '@app/core';
import {
  MINI_TEXTS,
  numbered,
  pronounHint,
  proofIndex,
  QUESTION_TEXT_NOTION,
  shown,
} from '../../lib/petits-textes';
import { Q, type QWord } from '../../lib/questions';

// Comprendre les questions, étape 3, le 3e geste de la méthode : retrouver la phrase qui
// répond. Ensuite, la phrase-réponse dit « il » ou « elle » au lieu du nom de la question.

interface Params {
  pronoun: boolean;
}
interface Data {
  text: string;
  qword: QWord;
  answer: number;
  /** La réponse à la question, pour la correction. */
  reply: string;
}

const ITEMS = MINI_TEXTS.flatMap((text) => text.questions.map((question) => ({ text, question })));

export default definePlugin<'mcq', Params, Data>('mcq', {
  id: 'francais.lecture.dans-quelle-phrase',
  version: 1,
  title: 'Dans quelle phrase est la réponse ?',
  description: 'Je retrouve la phrase du texte qui répond à la question.',
  icon: '🔎',
  notions: [QUESTION_TEXT_NOTION],
  expectedLevel: 2,
  levels: defineLevels<Params>([
    { label: 'La phrase nomme le personnage', grade: 'CE1', params: { pronoun: false } },
    { label: 'La phrase dit « il » ou « elle »', grade: 'CE1', params: { pronoun: true } },
  ]),
  minVariety: 20,

  generate({ rng, params }) {
    const { text, question } = rng.pick(ITEMS.filter((i) => i.question.pronoun === params.pronoun));
    return {
      widget: 'mcq',
      instruction: 'LIS le texte. Dans quelle phrase est la réponse à la question ?',
      text: numbered(text),
      prompt: `${Q[question.qword].icon} ${question.ask}`,
      choices: text.sentences.map((_, i) => ({ id: String(i), label: `Phrase ${i + 1}` })),
      multiple: false,
      layout: 'grid',
      data: {
        text: text.id,
        qword: question.qword,
        answer: proofIndex(text, question.proof),
        reply: question.answer,
      },
    };
  },

  solve: (q) => ({ selected: [String(q.data.answer)] }),

  explain: (q) => {
    const text = MINI_TEXTS.find((t) => t.id === q.data.text)!;
    const hint = pronounHint(text, q.data.answer);
    return `La réponse est dans la phrase ${q.data.answer + 1} : « ${shown(text.sentences[q.data.answer]!)} »${hint ? ` (${hint})` : ''}. ${Q[q.data.qword].label} → ${q.data.reply}.`;
  },

  signature: (q) => `${q.data.text}|${q.prompt}`,
});
