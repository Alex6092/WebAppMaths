import { defineLevels, definePlugin } from '@app/core';
import {
  ENTRE_LES_LIGNES_NOTION,
  LUDOVIC,
  SCENES,
  withQuestions,
  type Scene,
} from '../../lib/entre-les-lignes';
import {
  explainStory,
  solveStory,
  storyQuestion,
  type StoryData,
} from '../../lib/histoires/exercice';

// Fiche de lecture 1A « Apprendre à lire entre les lignes » : le texte de la fiche (Ludovic),
// puis d'autres scènes : qui est là, qui parle, et ce que le texte ne dit pas.

type Mode = 'fiche' | 'texte' | 'entre-les-lignes';

interface Params {
  mode: Mode;
}

const FICHE: Scene = { ...LUDOVIC, text: [...LUDOVIC.text, LUDOVIC.source!] };

export default definePlugin<'comprehension', Params, StoryData>('comprehension', {
  id: 'francais.lecture.entre-les-lignes',
  version: 1,
  title: 'Lire entre les lignes',
  description: 'Qui est là ? Qui parle ? Que pensent les personnages, sans le dire ?',
  icon: '🕵️',
  notions: [ENTRE_LES_LIGNES_NOTION],
  expectedLevel: 3,
  inMix: false,
  levels: defineLevels<Params>([
    { label: 'Le texte de la fiche : Ludovic', grade: 'CE1', params: { mode: 'fiche' } },
    { label: 'Qui est là ? Qui parle ?', grade: 'CE1', params: { mode: 'texte' } },
    { label: 'Ce que le texte ne dit pas', grade: 'CE1', params: { mode: 'entre-les-lignes' } },
  ]),
  minVariety: SCENES.length,

  generate({ rng, params }) {
    const options = { instruction: 'LIS le texte, puis RÉPONDS aux questions.', read: true };
    if (params.mode === 'fiche')
      return storyQuestion(rng, FICHE, { questions: 4, why: true, pictures: false }, options);
    const scene = withQuestions(rng.pick(SCENES), params.mode === 'entre-les-lignes');
    return storyQuestion(rng, scene, { questions: 3, why: false, pictures: false }, options);
  },

  solve: solveStory,
  explain: explainStory,

  signature: (q) => `${q.data.story}:${q.data.picked.join(',')}`,
});
