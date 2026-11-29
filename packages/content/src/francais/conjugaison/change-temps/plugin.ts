import { compareBlanks, defineLevels, definePlugin } from '@app/core';
import {
  acceptedForms,
  conjugate,
  MOMENT_LABEL,
  MOMENT_TENSE,
  MOMENTS,
  type Moment,
  type Person,
  type VerbKind,
} from '../../lib/conjugaison';
import { SIMPLE_INDICATOR } from '../../lib/indicateurs';
import { assemble, buildSentence, promptWithBlanks } from '../../lib/phrases';
import { TROUVER_VERBE_NOTION } from '../../lib/trouver-verbe';
import { verbsOfKinds } from '../../lib/verbes';

// « Changer le temps de la phrase » : le verbe change avec l'indicateur de temps (le chat dort →
// demain le chat dormira) ; le reste de la phrase ne bouge pas.

interface Params {
  kinds: VerbKind[];
  /** Le point de départ est toujours le présent. */
  fromPresent: boolean;
}

interface Data {
  from: Moment;
  to: Moment;
  inf: string;
  person: Person;
  answers: string[];
}

export default definePlugin<'fill-blank', Params, Data>('fill-blank', {
  id: 'francais.conjugaison.change-temps',
  version: 1,
  title: 'Change le temps de la phrase',
  description: 'Hier, aujourd’hui, demain : seul le verbe change.',
  icon: '🔁',
  notions: [TROUVER_VERBE_NOTION, 'francais.conjugaison.bon-temps'],
  expectedLevel: 2,
  levels: defineLevels<Params>([
    {
      label: 'Depuis le présent, verbes en -er',
      grade: 'CE1',
      params: { kinds: ['regular', 'spelling'], fromPresent: true },
    },
    {
      label: 'Depuis le présent, tous les verbes',
      grade: 'CE1',
      params: { kinds: ['regular', 'spelling', 'group2', 'irregular'], fromPresent: true },
    },
    {
      label: 'D’un temps à un autre',
      grade: 'CE1',
      params: { kinds: ['regular', 'spelling', 'group2', 'irregular'], fromPresent: false },
    },
  ]),
  minVariety: 20,

  generate({ rng, params }) {
    const from: Moment = params.fromPresent ? 'present' : rng.pick(MOMENTS);
    const to = rng.pick(MOMENTS.filter((m) => m !== from));
    // « je » devant un trou ne s'élide pas (j'aime) : on l'écarte.
    const s = buildSentence(rng, {
      verbs: verbsOfKinds(params.kinds),
      moment: from,
      indicator: 'none',
      excludePersons: [0],
    });
    const at = { indicatorAt: 'start' as const };
    const source = assemble({ ...s.pieces, indicator: SIMPLE_INDICATOR[from], ...at }).text;
    const target = promptWithBlanks(
      { ...s.pieces, indicator: SIMPLE_INDICATOR[to], ...at },
      { form: '{0}' },
    );
    return {
      widget: 'fill-blank',
      instruction: `CHANGE le temps de la phrase : ÉCRIS le verbe au ${MOMENT_LABEL[to]}.`,
      prompt: `${source}\n${target}`,
      blanks: [{ kind: 'text', size: 12 }],
      data: {
        from,
        to,
        inf: s.verb.inf,
        person: s.person,
        answers: acceptedForms(s.verb.inf, MOMENT_TENSE[to], s.person),
      },
    };
  },

  solve: (q) => ({ values: [q.data.answers[0]!] }),
  check: (q, answer) => compareBlanks(q, [q.data.answers], answer),

  explain: (q) =>
    `Avec « ${SIMPLE_INDICATOR[q.data.to]} », le verbe de ${q.data.inf} se met au ${MOMENT_LABEL[q.data.to]} : ${conjugate(q.data.inf, MOMENT_TENSE[q.data.to], q.data.person)}.`,

  signature: (q) => q.prompt,
});
