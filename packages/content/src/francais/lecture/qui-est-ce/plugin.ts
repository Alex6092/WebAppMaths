import { defineLevels, definePlugin } from '@app/core';
import {
  MINI_TEXTS,
  numbered,
  pronounsOf,
  QUESTION_TEXT_NOTION,
  type PronounRef,
} from '../../lib/petits-textes';

// Comprendre les questions, étape 3 : « il », « elle », « ils » remplacent un personnage déjà
// nommé. Qui est-ce ? Ensuite, les petits mots plus discrets : lui, le.

const SUBJECTS = new Set(['il', 'elle', 'ils', 'elles']);

interface Params {
  /** Aussi lui, le, la. */
  all: boolean;
}
interface Data {
  text: string;
  sentence: number;
  pronoun: string;
  answer: string;
}

const REFS: { text: (typeof MINI_TEXTS)[number]; ref: PronounRef }[] = MINI_TEXTS.flatMap((text) =>
  pronounsOf(text).map((ref) => ({ text, ref })),
);

export default definePlugin<'mcq', Params, Data>('mcq', {
  id: 'francais.lecture.qui-est-ce',
  version: 1,
  title: 'Qui est « il » ?',
  description: 'Il, elle, ils remplacent un personnage : je trouve lequel.',
  icon: '🔍',
  notions: [QUESTION_TEXT_NOTION],
  expectedLevel: 2,
  levels: defineLevels<Params>([
    { label: 'il, elle, ils', grade: 'CE1', params: { all: false } },
    { label: 'Avec lui et le', grade: 'CE1', params: { all: true } },
  ]),
  minVariety: 20,

  generate({ rng, params }) {
    const { text, ref } = rng.pick(REFS.filter((r) => params.all || SUBJECTS.has(r.ref.pronoun)));
    return {
      widget: 'mcq',
      instruction: 'LIS le texte, puis COCHE qui est caché derrière le petit mot.',
      text: numbered(text),
      prompt: `Phrase ${ref.sentence + 1} : qui est « ${ref.pronoun} » ?`,
      choices: rng.shuffle(text.characters).map((c) => ({ id: c, label: c })),
      multiple: false,
      layout: 'list',
      data: { text: text.id, sentence: ref.sentence, pronoun: ref.pronoun, answer: ref.referent },
    };
  },

  solve: (q) => ({ selected: [q.data.answer] }),

  explain: (q) =>
    `Dans la phrase ${q.data.sentence + 1}, « ${q.data.pronoun} » remplace ${q.data.answer}. Je regarde la phrase d’avant pour savoir de qui on parle.`,

  signature: (q) => `${q.data.text}|${q.data.sentence}|${q.data.pronoun}`,
});
