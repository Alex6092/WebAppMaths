import { conjugate, type Person } from './conjugaison';

/**
 * Leçon CONJ 4 : le présent de l'indicatif des verbes être et avoir (3e groupe).
 * je suis, tu es… ; j'ai, tu as… On les apprend par cœur.
 */

export const ETRE_AVOIR_NOTION = 'francais.conjugaison.present-etre-avoir';

export type EtreAvoir = 'être' | 'avoir';
export const ETRE_AVOIR: readonly EtreAvoir[] = ['être', 'avoir'];

const PERSONS = [0, 1, 2, 3, 4, 5] as const;

/** Les six formes au présent : suis, es, est, sommes, êtes, sont. */
export const FORMS: Record<EtreAvoir, readonly string[]> = {
  être: PERSONS.map((p) => conjugate('être', 'present', p)),
  avoir: PERSONS.map((p) => conjugate('avoir', 'present', p)),
};

/** Les pronoms du tableau de la leçon (j' devant ai). */
export const LESSON_PRONOUNS: Record<EtreAvoir, readonly string[]> = {
  être: ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'],
  avoir: ['j’', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'],
};

/** « je suis », « j’ai », « il a » : le premier pronom du tableau, puis le verbe. */
export const withPronoun = (verb: EtreAvoir, person: Person) => {
  const pronoun = LESSON_PRONOUNS[verb][person]!.split(' / ')[0]!;
  const form = FORMS[verb][person]!;
  return pronoun.endsWith('’') ? `${pronoun}${form}` : `${pronoun} ${form}`;
};

/** Des sujets pour chaque personne ; « La classe » est un seul groupe. */
export const SUBJECTS: Record<Person, readonly string[]> = {
  0: ['Je'],
  1: ['Tu'],
  2: ['Il', 'Elle', 'On', 'Océane', 'Tom', 'Mon chat', 'La maîtresse', 'La classe'],
  3: ['Nous', 'Léa et moi'],
  4: ['Vous', 'Tom et toi'],
  5: ['Ils', 'Elles', 'Les enfants', 'Mes parents', 'Léa et Tom', 'Les élèves'],
};

/** Des compléments qui ne s'accordent pas avec le sujet. */
export const COMPLEMENTS: Record<EtreAvoir, readonly string[]> = {
  être: [
    'à l’école',
    'dans la cour',
    'au parc',
    'en vacances',
    'chez Mamie',
    'à la piscine',
    'en retard',
    'dans le jardin',
  ],
  avoir: [
    'un chien',
    'faim',
    'soif',
    'de la chance',
    'un vélo rouge',
    'peur de l’orage',
    'les yeux bleus',
    'mal au ventre',
  ],
};

export const PERSON_LABEL: Record<Person, string> = {
  0: 'je',
  1: 'tu',
  2: 'il, elle ou on',
  3: 'nous',
  4: 'vous',
  5: 'ils ou elles',
};
