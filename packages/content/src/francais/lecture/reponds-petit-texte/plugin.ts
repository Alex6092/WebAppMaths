import { defineLevels, definePlugin, type ComprehensionAnswer, type Rng } from '@app/core';
import type { StoryQuestion } from '../../lib/histoires';
import {
  explainStory,
  solveStory,
  storyQuestion,
  type StoryData,
} from '../../lib/histoires/exercice';
import {
  MINI_TEXTS,
  pronounHint,
  proofIndex,
  QUESTION_TEXT_NOTION,
  shown,
  type MiniText,
  type TextQuestion,
} from '../../lib/petits-textes';
import { Q } from '../../lib/questions';

// Comprendre les questions, étape 3 : un petit texte et trois questions. Au niveau 2, la
// réponse est surtout dans des phrases qui disent « il » ou « elle ».

interface Params {
  /** Au moins deux réponses dans une phrase à pronom ; sinon une au plus. */
  pronouns: boolean;
}
interface Data extends StoryData {
  /** Pour chaque question posée : qui sont les pronoms de sa phrase-réponse. */
  hints: string[];
}

/** Deux questions de la sorte demandée (avec ou sans pronom), et une troisième au hasard. */
function pick(rng: Rng, text: MiniText, pronouns: boolean): TextQuestion[] {
  const two = rng.shuffle(text.questions.filter((q) => q.pronoun === pronouns)).slice(0, 2);
  return [...two, rng.pick(text.questions.filter((q) => !two.includes(q)))];
}

const eligible = (pronouns: boolean) =>
  MINI_TEXTS.filter((t) => t.questions.filter((q) => q.pronoun === pronouns).length >= 2);

export default definePlugin<'comprehension', Params, Data>('comprehension', {
  id: 'francais.lecture.reponds-petit-texte',
  version: 1,
  title: 'Réponds aux questions sur un petit texte',
  description:
    'Trois phrases, trois questions : je repère le mot-question et je retrouve la phrase.',
  icon: '📖',
  notions: [QUESTION_TEXT_NOTION],
  expectedLevel: 2,
  levels: defineLevels<Params>([
    { label: 'La réponse près du nom', grade: 'CE1', params: { pronouns: false } },
    { label: 'Avec il, elle, ils', grade: 'CE1', params: { pronouns: true } },
  ]),
  minVariety: 10,

  generate({ rng, params }) {
    const text = rng.pick(eligible(params.pronouns));
    const chosen = pick(rng, text, params.pronouns);
    const questions: StoryQuestion[] = chosen.map((q) => ({
      ask: `${Q[q.qword].icon} ${q.ask}`,
      answer: q.answer,
      wrong: [...q.wrong],
      proof: q.proof,
    }));
    const story = {
      id: text.id,
      title: text.title,
      icon: text.icon,
      text: text.sentences.map(shown),
      questions,
    };
    const question = storyQuestion(
      rng,
      story,
      { questions: 3, why: false, pictures: false },
      { instruction: 'LIS le texte, puis RÉPONDS aux questions.', read: true },
    );
    const hints = question.data.picked.map((i) =>
      chosen[i]!.pronoun ? pronounHint(text, proofIndex(text, chosen[i]!.proof)) : '',
    );
    return { ...question, data: { ...question.data, hints } };
  },

  solve: solveStory,

  explain: (q, answer: ComprehensionAnswer) => {
    const base = explainStory(q, answer);
    const i = q.items.findIndex((_, k) => answer.selected[k] !== q.data.answers[k]);
    const hint = q.data.hints[i];
    return base && hint ? `${base} (${hint})` : base;
  },

  signature: (q) => `${q.data.story}|${q.items.map((i) => i.ask).join('|')}`,
});
