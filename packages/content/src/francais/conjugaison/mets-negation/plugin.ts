import { defineLevels, definePlugin } from '@app/core';
import { startsWithVowel } from '../../lib/conjugaison';
import { assemble, buildSentence } from '../../lib/phrases';
import { capitalize } from '../../lib/indicateurs';
import { TROUVER_VERBE_NOTION } from '../../lib/trouver-verbe';
import { VERBS } from '../../lib/verbes';
import { verbKind } from '../../lib/conjugaison';

// « Trouver le verbe conjugué » : mettre la phrase à la forme négative (ne… pas), le verbe au milieu.

interface Data {
  elided: boolean;
  text: string;
}

const OPTIONS = ['ne', 'n’', 'pas'];
const POOL = VERBS.filter((v) => ['regular', 'spelling'].includes(verbKind(v.inf)));

export default definePlugin<'fill-blank', Record<string, never>, Data>('fill-blank', {
  id: 'francais.conjugaison.mets-negation',
  version: 1,
  title: 'Mets la phrase à la forme négative',
  description: 'Le chat dort → le chat ne dort pas : place le verbe entre ne et pas.',
  icon: '🚫',
  notions: [TROUVER_VERBE_NOTION],
  expectedLevel: 1,
  levels: defineLevels<Record<string, never>>([
    { label: 'Avec ne… pas', grade: 'CE1', params: {} },
  ]),
  minVariety: 20,

  generate({ rng }) {
    const s = buildSentence(rng, { verbs: POOL, moment: 'present', indicator: 'none' });
    const { subject, form, compl } = s.pieces;
    const elided = startsWithVowel(form);
    const head = capitalize(subject);
    return {
      widget: 'fill-blank',
      instruction: 'MET la phrase à la forme négative : le verbe est entre « ne » et « pas ».',
      prompt: `${assemble(s.pieces).text}\n${head} {0}${elided ? '' : ' '}${form} {1} ${compl}.`,
      blanks: [
        { kind: 'choice', options: OPTIONS },
        { kind: 'choice', options: OPTIONS },
      ],
      data: { elided, text: s.text },
    };
  },

  solve: (q) => ({ values: [q.data.elided ? 'n’' : 'ne', 'pas'] }),

  explain: (q) =>
    q.data.elided
      ? 'Devant une voyelle, « ne » devient « n’ » : le verbe est entre « n’ » et « pas ».'
      : 'On entoure le verbe avec « ne » avant et « pas » après.',

  signature: (q) => q.prompt,
});
