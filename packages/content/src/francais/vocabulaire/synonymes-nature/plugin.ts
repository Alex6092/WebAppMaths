import { defineLevels, definePlugin } from '@app/core';
import { type Nature, SYNONYM_NOUN_DET, SYNONYMS } from '../../lib/vocabulaire';

// Fiche « Donner le synonyme d'un mot » : les synonymes ont toujours la même nature
// (un docteur / un médecin ; marcher / avancer ; beau / joli ; après / puis).

const LABEL: Record<Nature, string> = {
  nom: 'noms',
  verbe: 'verbes',
  adjectif: 'adjectifs',
  mot: 'mots invariables',
};

const withDet = (word: string) => {
  const det = SYNONYM_NOUN_DET[word];
  return det ? `${det} ${word}` : word;
};

interface Params {
  natures: readonly Nature[];
  /** Le nombre de paires par nature. */
  perNature: number;
}
interface Data {
  natures: Nature[];
}

export default definePlugin<'classify', Params, Data>('classify', {
  id: 'francais.vocabulaire.synonymes-nature',
  version: 1,
  title: 'Des synonymes de même nature',
  description: 'Range les paires de synonymes : noms, verbes, adjectifs, mots invariables.',
  icon: '🗂️',
  notions: ['francais.vocabulaire.synonymes'],
  expectedLevel: 2,
  levels: defineLevels<Params>([
    { label: 'Noms ou verbes', grade: 'CE1', params: { natures: ['nom', 'verbe'], perNature: 2 } },
    {
      label: 'Noms, verbes ou adjectifs',
      grade: 'CE1',
      params: { natures: ['nom', 'verbe', 'adjectif'], perNature: 2 },
    },
    {
      label: 'Avec les mots invariables',
      grade: 'CE1',
      params: { natures: ['nom', 'verbe', 'adjectif', 'mot'], perNature: 2 },
    },
  ]),

  generate({ rng, params }) {
    const pairs = rng.shuffle(
      params.natures.flatMap((n) =>
        rng.sample(
          SYNONYMS.filter((p) => p.nature === n),
          params.perNature,
        ),
      ),
    );
    return {
      widget: 'classify',
      instruction: 'Des synonymes ont toujours la même nature. RANGE chaque paire de synonymes.',
      layout: 'columns',
      items: pairs.map((p) => {
        const [x, y] = rng.chance(0.5) ? [p.a, p.b] : [p.b, p.a];
        return { text: `${withDet(x)} = ${withDet(y)}` };
      }),
      categories: params.natures.map((n) => ({ id: n, label: LABEL[n] })),
      data: { natures: pairs.map((p) => p.nature) },
    };
  },

  solve: (q) => ({ placed: [...q.data.natures] }),

  explain: (q) =>
    q.categories
      .map(
        (c) =>
          `${c.label} : ${q.items
            .filter((_, i) => q.data.natures[i] === c.id)
            .map((i) => i.text)
            .join(' ; ')}`,
      )
      .join('. ') + '.',

  signature: (q) =>
    q.items
      .map((i) => i.text)
      .sort()
      .join('|'),
});
