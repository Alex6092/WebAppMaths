import { defineLevels, definePlugin } from '@app/core';
import { RED_PEN } from '../../lib/couleurs';
import { type VerbKind } from '../../lib/conjugaison';
import { buildSentence } from '../../lib/phrases';
import { joinTokens, negativeTokens, TROUVER_VERBE_NOTION } from '../../lib/trouver-verbe';
import { verbsOfKinds } from '../../lib/verbes';

// « Trouver le verbe conjugué » : à la forme négative, le verbe est entre « ne » et « pas ».

interface Params {
  kinds: VerbKind[];
}

interface Data {
  verbIndex: number;
  text: string;
}

export default definePlugin<'word-select', Params, Data>('word-select', {
  id: 'francais.conjugaison.souligne-verbe-negation',
  version: 1,
  title: 'Le verbe entre « ne » et « pas »',
  description: 'À la forme négative, le verbe est entre les lunettes : ne… pas.',
  icon: '👓',
  notions: [TROUVER_VERBE_NOTION, 'francais.conjugaison.verbe-conjugue-phrase'],
  expectedLevel: 2,
  levels: defineLevels<Params>([
    { label: 'Verbes en -er', grade: 'CE1', params: { kinds: ['regular', 'spelling'] } },
    {
      label: 'Tous les verbes',
      grade: 'CE1',
      params: { kinds: ['regular', 'spelling', 'group2', 'irregular'] },
    },
  ]),

  generate({ rng, params }) {
    const s = buildSentence(rng, {
      verbs: verbsOfKinds(params.kinds),
      moment: 'present',
      indicator: 'none',
    });
    const { tokens, verbIndex } = negativeTokens(s);
    return {
      widget: 'word-select',
      instruction: 'SOULIGNE le verbe conjugué : il est entre « ne » et « pas ».',
      layout: 'sentence',
      mark: 'underline',
      tokens,
      colors: RED_PEN,
      data: { verbIndex, text: joinTokens(tokens) },
    };
  },

  solve: (q) => ({ picks: q.tokens.map((_, i) => (i === q.data.verbIndex ? 'x' : null)) }),

  explain: (q) =>
    `Le verbe conjugué est « ${q.tokens[q.data.verbIndex]!.text} » : il est entre « ne » et « pas », comme entre des lunettes.`,

  signature: (q) => q.data.text,
});
