import { defineLevels, definePlugin, type ComprehensionAnswer, type Rng } from '@app/core';
import type { StoryQuestion } from '../../lib/histoires';
import {
  explainStory,
  solveStory,
  storyQuestion,
  type StoryData,
} from '../../lib/histoires/exercice';
import { Q } from '../../lib/questions';
import {
  QUESTION_STORIES,
  QUESTION_STORY_NOTION,
  type AskKind,
  type StoryAsk,
} from '../../lib/textes-questions';

// Comprendre les questions, étape 4 : un texte de six phrases et quatre questions. D'abord avec
// les mots du texte, puis avec d'autres mots (dévorer → manger), puis des réponses à deviner.

type Mix = Record<AskKind, number>;

interface Params {
  mix: Mix;
}
interface Data extends StoryData {
  /** La sorte de chaque question posée, pour la correction. */
  kinds: AskKind[];
}

const TIP: Record<AskKind, string> = {
  literal: '',
  reformule: ' La question dit la même chose avec d’autres mots.',
  deduit: ' La réponse n’est pas écrite : cette phrase donne l’indice.',
};

function pick(rng: Rng, questions: readonly StoryAsk[], mix: Mix): StoryAsk[] {
  return (Object.keys(mix) as AskKind[]).flatMap((kind) =>
    rng.sample(
      questions.filter((q) => q.kind === kind),
      mix[kind],
    ),
  );
}

export default definePlugin<'comprehension', Params, Data>('comprehension', {
  id: 'francais.lecture.reponds-texte',
  version: 1,
  title: 'Réponds aux questions sur un texte',
  description: 'Six phrases, quatre questions : avec les mots du texte, puis d’autres mots.',
  icon: '📗',
  notions: [QUESTION_STORY_NOTION],
  expectedLevel: 2,
  inMix: false,
  levels: defineLevels<Params>([
    {
      label: 'Avec les mots du texte',
      grade: 'CE1',
      params: { mix: { literal: 4, reformule: 0, deduit: 0 } },
    },
    {
      label: 'Avec d’autres mots',
      grade: 'CE1',
      params: { mix: { literal: 2, reformule: 2, deduit: 0 } },
    },
    {
      label: 'Des réponses à deviner',
      grade: 'CE1',
      params: { mix: { literal: 1, reformule: 1, deduit: 2 } },
    },
  ]),
  minVariety: QUESTION_STORIES.length,

  generate({ rng, params }) {
    const text = rng.pick(QUESTION_STORIES);
    const chosen = pick(rng, text.questions, params.mix);
    const questions: StoryQuestion[] = chosen.map((q) => ({
      ask: `${Q[q.qword].icon} ${q.ask}`,
      answer: q.answer,
      wrong: [...q.wrong],
      proof: q.proof,
    }));
    const question = storyQuestion(
      rng,
      { id: text.id, title: text.title, icon: text.icon, text: text.sentences, questions },
      { questions: chosen.length, why: false, pictures: false },
      { instruction: 'LIS le texte, puis RÉPONDS aux questions.', read: true },
    );
    const kinds = question.data.picked.map((i) => chosen[i]!.kind);
    return { ...question, data: { ...question.data, kinds } };
  },

  solve: solveStory,

  explain: (q, answer: ComprehensionAnswer) => {
    const base = explainStory(q, answer);
    const i = q.items.findIndex((_, k) => answer.selected[k] !== q.data.answers[k]);
    const kind = q.data.kinds[i];
    return base && kind ? `${base}${TIP[kind]}` : base;
  },

  signature: (q) => `${q.data.story}|${q.items.map((i) => i.ask).join('|')}`,
});
