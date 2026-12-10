import { compareBlanks, defineLevels, definePlugin } from '@app/core';
import type { Person } from '../../lib/conjugaison';
import {
  COMPLEMENTS,
  ETRE_AVOIR,
  ETRE_AVOIR_NOTION,
  FORMS,
  PERSON_LABEL,
  SUBJECTS,
  type EtreAvoir,
} from '../../lib/etre-avoir';

// Leçon CONJ 4 : conjuguer être et avoir au présent dans une phrase.

interface Params {
  verbs: readonly EtreAvoir[];
  /** Écrire le verbe plutôt que le choisir. */
  write: boolean;
}

interface Data {
  verb: EtreAvoir;
  subject: string;
  person: Person;
  answer: string;
}

const PRONOUNS = new Set(['Je', 'Tu', 'Il', 'Elle', 'On', 'Nous', 'Vous', 'Ils', 'Elles']);

export default definePlugin<'fill-blank', Params, Data>('fill-blank', {
  id: 'francais.conjugaison.etre-avoir-present',
  version: 1,
  title: 'Être et avoir au présent',
  description: 'Je suis, tu es… J’ai, tu as… dans une phrase.',
  icon: '✏️',
  notions: [ETRE_AVOIR_NOTION],
  expectedLevel: 3,
  levels: defineLevels<Params>([
    { label: 'Le verbe être', grade: 'CE1', params: { verbs: ['être'], write: false } },
    { label: 'Le verbe avoir', grade: 'CE1', params: { verbs: ['avoir'], write: false } },
    { label: 'J’écris être ou avoir', grade: 'CE1', params: { verbs: ETRE_AVOIR, write: true } },
  ]),
  minVariety: 20,

  generate({ rng, params }) {
    const verb = rng.pick(params.verbs);
    const person = rng.pick([0, 1, 2, 3, 4, 5] as const);
    const subject = rng.pick(SUBJECTS[person]);
    const answer = FORMS[verb][person]!;
    // j’ai : je s’élide devant le verbe avoir.
    const start = subject === 'Je' && verb === 'avoir' ? 'J’{0}' : `${subject} {0}`;
    const sentence = `${start} ${rng.pick(COMPLEMENTS[verb])}.`;
    return {
      widget: 'fill-blank',
      instruction: params.write
        ? 'ÉCRIS le verbe entre parenthèses au présent.'
        : `CHOISIS le verbe ${verb} au présent.`,
      prompt: params.write ? `${sentence} (${verb})` : sentence,
      blanks: [
        params.write
          ? { kind: 'text', size: 8 }
          : { kind: 'choice', options: rng.shuffle([...FORMS[verb]]) },
      ],
      data: { verb, subject, person, answer },
    };
  },

  solve: (q) => ({ values: [q.data.answer] }),
  check: (q, answer) => compareBlanks(q, [[q.data.answer]], answer),

  explain(q) {
    const { verb, subject, person, answer } = q.data;
    const pronoun = PERSON_LABEL[person];
    const replaced = PRONOUNS.has(subject) ? '' : `« ${subject} », c’est ${pronoun}. `;
    const sentence = q.prompt.replace(/ \((être|avoir)\)$/, '').replace('{0}', answer);
    return `${sentence} ${replaced}Avec ${pronoun}, le verbe ${verb} s’écrit « ${answer} ».`;
  },

  signature: (q) => q.prompt,
});
