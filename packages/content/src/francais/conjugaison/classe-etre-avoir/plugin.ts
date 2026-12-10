import { defineLevels, definePlugin } from '@app/core';
import type { Person } from '../../lib/conjugaison';
import {
  ETRE_AVOIR,
  ETRE_AVOIR_NOTION,
  FORMS,
  withPronoun,
  type EtreAvoir,
} from '../../lib/etre-avoir';

// Leçon CONJ 4 : ne pas confondre être et avoir (il est / il a, ils sont / ils ont).

interface Params {
  perVerb: number;
  /** Le verbe seul (« ont »), sans son pronom. */
  bare: boolean;
}
interface Data {
  verbs: EtreAvoir[];
}

export default definePlugin<'classify', Params, Data>('classify', {
  id: 'francais.conjugaison.classe-etre-avoir',
  version: 1,
  title: 'Être ou avoir ?',
  description: 'Il est, il a ; ils sont, ils ont : je range chaque forme sous son verbe.',
  icon: '🗂️',
  notions: [ETRE_AVOIR_NOTION],
  expectedLevel: 2,
  levels: defineLevels<Params>([
    { label: 'Avec le pronom', grade: 'CE1', params: { perVerb: 3, bare: false } },
    { label: 'Le verbe tout seul', grade: 'CE1', params: { perVerb: 5, bare: true } },
  ]),

  generate({ rng, params }) {
    const items = rng.shuffle(
      ETRE_AVOIR.flatMap((verb) =>
        rng
          .sample([0, 1, 2, 3, 4, 5] as Person[], params.perVerb)
          .map((p) => ({ verb, text: params.bare ? FORMS[verb][p]! : withPronoun(verb, p) })),
      ),
    );
    return {
      widget: 'classify',
      instruction: 'RANGE chaque forme sous son verbe : être ou avoir ?',
      layout: 'columns',
      items: items.map((i) => ({ text: i.text })),
      categories: ETRE_AVOIR.map((v) => ({ id: v, label: v })),
      data: { verbs: items.map((i) => i.verb) },
    };
  },

  solve: (q) => ({ placed: [...q.data.verbs] }),

  explain: (q) =>
    ETRE_AVOIR.map(
      (v) =>
        `${v} : ${q.items
          .filter((_, i) => q.data.verbs[i] === v)
          .map((i) => i.text)
          .join(', ')}`,
    ).join(' ; ') + '. Attention : il est (être), il a (avoir) ; ils sont (être), ils ont (avoir).',

  signature: (q) =>
    q.items
      .map((i) => i.text)
      .sort()
      .join('|'),
});
