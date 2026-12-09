import { defineLevels, definePlugin } from '@app/core';

// Fiche « Donner le synonyme d'un mot » : dans un texte, on utilise les synonymes pour
// éviter les répétitions (Maman mange un gâteau. → Papa déguste un gâteau.).

interface Text {
  /** Deux phrases : le mot répété revient à la place de {0}. */
  text: string;
  /** Le mot répété, tel qu'il est écrit dans la première phrase. */
  word: string;
  answer: string;
  /** Des mots qui vont dans la phrase mais ne veulent pas dire la même chose (le contraire d'abord). */
  wrong: readonly [string, string, string];
}

const TEXTS: readonly Text[] = [
  {
    text: 'Papa mange une pomme. Maman {0} un gâteau.',
    word: 'mange',
    answer: 'déguste',
    wrong: ['cache', 'lance', 'casse'],
  },
  {
    text: 'Le docteur arrive. Le {0} soigne Tom.',
    word: 'docteur',
    answer: 'médecin',
    wrong: ['malade', 'boulanger', 'maître'],
  },
  {
    text: 'Paul est un garçon drôle. Sa sœur est {0} elle aussi.',
    word: 'drôle',
    answer: 'amusante',
    wrong: ['triste', 'méchante', 'malade'],
  },
  {
    text: 'Nous marchons dans la forêt. Nous {0} vers la rivière.',
    word: 'marchons',
    answer: 'avançons',
    wrong: ['reculons', 'dormons', 'chantons'],
  },
  {
    text: 'Léa a une belle robe. Elle a aussi une {0} jupe.',
    word: 'belle',
    answer: 'jolie',
    wrong: ['laide', 'vieille', 'sale'],
  },
  {
    text: 'Après l’école, je goûte. {0}, je fais mes devoirs.',
    word: 'Après',
    answer: 'Puis',
    wrong: ['Avant', 'Jamais', 'Hier'],
  },
  {
    text: 'Tom a une voiture rouge. Sa {0} roule très vite.',
    word: 'voiture',
    answer: 'auto',
    wrong: ['maison', 'tortue', 'chaise'],
  },
  {
    text: 'Le bébé crie. Il {0} très fort.',
    word: 'crie',
    answer: 'hurle',
    wrong: ['chuchote', 'dort', 'mange'],
  },
  {
    text: 'Mon ami s’appelle Lucas. Mon {0} habite à côté de chez moi.',
    word: 'ami',
    answer: 'copain',
    wrong: ['ennemi', 'vélo', 'cartable'],
  },
  {
    text: 'Le spectacle commence à huit heures. Il {0} par une chanson.',
    word: 'commence',
    answer: 'débute',
    wrong: ['finit', 'tombe', 'court'],
  },
  {
    text: 'La fête finit tard. Elle {0} à minuit.',
    word: 'finit',
    answer: 'se termine',
    wrong: ['commence', 'se lève', 'se lave'],
  },
  {
    text: 'Le chaton est petit. Son panier est {0} lui aussi.',
    word: 'petit',
    answer: 'minuscule',
    wrong: ['immense', 'lourd', 'mouillé'],
  },
  {
    text: 'Le chemin monte dans la montagne. Le {0} est étroit.',
    word: 'chemin',
    answer: 'sentier',
    wrong: ['sommet', 'nuage', 'mouton'],
  },
  {
    text: 'Léa est contente. Elle est {0} d’aller à la plage.',
    word: 'contente',
    answer: 'heureuse',
    wrong: ['triste', 'malade', 'fatiguée'],
  },
  {
    text: 'Sami regarde les étoiles. Il les {0} avec ses jumelles.',
    word: 'regarde',
    answer: 'observe',
    wrong: ['mange', 'casse', 'lave'],
  },
  {
    text: 'Le bateau quitte le port. Le {0} part vers une île.',
    word: 'bateau',
    answer: 'navire',
    wrong: ['camion', 'avion', 'poisson'],
  },
  {
    text: 'Le vase est tombé et il s’est cassé. Il s’est {0} en mille morceaux.',
    word: 'cassé',
    answer: 'brisé',
    wrong: ['réparé', 'lavé', 'envolé'],
  },
  {
    text: 'Ce matin, je suis fatigué. Je suis {0} car j’ai mal dormi.',
    word: 'fatigué',
    answer: 'épuisé',
    wrong: ['reposé', 'mouillé', 'caché'],
  },
  {
    text: 'Le château est grand. Son jardin est {0} lui aussi.',
    word: 'grand',
    answer: 'immense',
    wrong: ['petit', 'minuscule', 'vide'],
  },
  {
    text: 'Tom court vite. Il mange {0} aussi.',
    word: 'vite',
    answer: 'rapidement',
    wrong: ['lentement', 'jamais', 'hier'],
  },
  {
    text: 'Mamie m’offre un cadeau. Papi m’offre un {0} aussi.',
    word: 'cadeau',
    answer: 'présent',
    wrong: ['nuage', 'escalier', 'trou'],
  },
  {
    text: 'Le bruit me réveille. Quel {0} dans la rue !',
    word: 'bruit',
    answer: 'vacarme',
    wrong: ['silence', 'soleil', 'gâteau'],
  },
];

interface Params {
  choices: number;
}
interface Data {
  word: string;
  answer: string;
}

export default definePlugin<'fill-blank', Params, Data>('fill-blank', {
  id: 'francais.vocabulaire.evite-repetition',
  version: 1,
  title: 'Évite la répétition',
  description: 'Remplace le mot répété par un synonyme.',
  icon: '📝',
  notions: ['francais.vocabulaire.synonymes'],
  expectedLevel: 2,
  levels: defineLevels<Params>([
    { label: 'Parmi trois mots', grade: 'CE1', params: { choices: 3 } },
    { label: 'Parmi quatre mots', grade: 'CE1', params: { choices: 4 } },
  ]),

  generate({ rng, params }) {
    const t = rng.pick(TEXTS);
    // Au premier niveau, le contraire (le piège le plus fort) reste de côté.
    const wrong = params.choices === 4 ? t.wrong : rng.sample(t.wrong.slice(1), 2);
    return {
      widget: 'fill-blank',
      instruction: `Le mot « ${t.word.toLowerCase()} » est répété. CHOISIS un synonyme pour le remplacer.`,
      prompt: t.text,
      blanks: [{ kind: 'choice', options: rng.shuffle([t.answer, ...wrong]) }],
      data: { word: t.word, answer: t.answer },
    };
  },

  solve: (q) => ({ values: [q.data.answer] }),

  explain: (q) =>
    `« ${q.data.word.toLowerCase()} » et « ${q.data.answer.toLowerCase()} » veulent dire presque la même chose : ce sont des synonymes. Je les utilise pour ne pas répéter le même mot.`,

  signature: (q) => q.prompt,
});
