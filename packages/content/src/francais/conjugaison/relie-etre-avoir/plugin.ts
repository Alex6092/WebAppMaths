import { defineLevels, definePlugin } from '@app/core';
import { ETRE_AVOIR_NOTION, FORMS, LESSON_PRONOUNS, type EtreAvoir } from '../../lib/etre-avoir';

// Leçon CONJ 4 : relier chaque pronom à la bonne forme, comme dans le tableau de la leçon.

interface Params {
  verb: EtreAvoir;
}
interface Data {
  verb: EtreAvoir;
  links: number[];
}

export default definePlugin<'match', Params, Data>('match', {
  id: 'francais.conjugaison.relie-etre-avoir',
  version: 1,
  title: 'Relie le pronom et le verbe',
  description: 'Je → suis, tu → es… J’ → ai, tu → as…',
  icon: '🔗',
  notions: [ETRE_AVOIR_NOTION],
  expectedLevel: 2,
  levels: defineLevels<Params>([
    { label: 'Le verbe être', grade: 'CE1', params: { verb: 'être' } },
    { label: 'Le verbe avoir', grade: 'CE1', params: { verb: 'avoir' } },
  ]),

  generate({ rng, params }) {
    const left = rng.shuffle([0, 1, 2, 3, 4, 5]);
    const right = rng.shuffle([0, 1, 2, 3, 4, 5]);
    return {
      widget: 'match',
      instruction: `RELIE chaque pronom au verbe ${params.verb} conjugué au présent.`,
      columns: [
        { cards: left.map((p) => ({ text: LESSON_PRONOUNS[params.verb][p]! })) },
        { cards: right.map((p) => ({ text: FORMS[params.verb][p]! })) },
      ],
      data: { verb: params.verb, links: left.map((p) => right.indexOf(p)) },
    };
  },

  solve: (q) => ({ links: [[...q.data.links]] }),

  explain: (q) => {
    const { verb } = q.data;
    return `Au présent : ${LESSON_PRONOUNS[verb]
      .map((p, i) => (p.endsWith('’') ? `${p}${FORMS[verb][i]}` : `${p} ${FORMS[verb][i]}`))
      .join(', ')}.`;
  },
});
