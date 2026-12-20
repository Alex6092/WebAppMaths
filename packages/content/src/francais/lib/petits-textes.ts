import type { QWord } from './questions';

/**
 * Comprendre les questions, étape 3 : de petits textes de deux à quatre phrases. La réponse
 * n'est pas toujours dans la phrase qui nomme le personnage : il faut savoir qui sont « il »,
 * « elle », « ils »… Dans les phrases, {Il|Léo} s'affiche « Il » et dit qui c'est.
 */

export const QUESTION_TEXT_NOTION = 'francais.lecture.questions-petit-texte';

export interface TextQuestion {
  qword: QWord;
  ask: string;
  answer: string;
  /** Deux mauvaises réponses de la même sorte : il faut vérifier dans le texte. */
  wrong: [string, string];
  /** Un morceau de la phrase qui donne la réponse (une seule phrase le contient). */
  proof: string;
  /** La phrase-réponse dit « il », « elle »… à la place du nom de la question. */
  pronoun: boolean;
}

export interface MiniText {
  id: string;
  title: string;
  icon: string;
  sentences: string[];
  /** Les personnages (et les choses) que les pronoms peuvent remplacer. */
  characters: string[];
  questions: TextQuestion[];
}

const q = (
  qword: QWord,
  ask: string,
  answer: string,
  wrong: [string, string],
  proof: string,
  pronoun = false,
): TextQuestion => ({ qword, ask, answer, wrong, proof, pronoun });

export const MINI_TEXTS: readonly MiniText[] = [
  {
    id: 'plage',
    title: 'À la plage',
    icon: '🏖️',
    sentences: [
      'Ce matin, Léo arrive à la plage avec sa sœur Lina.',
      '{Il|Léo} construit un château de sable.',
      '{Elle|Lina} ramasse des coquillages dans un seau.',
    ],
    characters: ['Léo', 'Lina'],
    questions: [
      q(
        'quand',
        'Quand Léo arrive-t-il à la plage ?',
        'ce matin',
        ['à midi', 'ce soir'],
        'Ce matin',
      ),
      q(
        'ou',
        'Où Léo et Lina vont-ils ?',
        'à la plage',
        ['à la piscine', 'au parc'],
        'arrive à la plage',
      ),
      q(
        'quoi',
        'Que construit Léo ?',
        'un château de sable',
        ['un bateau', 'une cabane'],
        'construit un château',
        true,
      ),
      q(
        'quoi',
        'Que ramasse Lina ?',
        'des coquillages',
        ['des cailloux', 'des fleurs'],
        'ramasse des coquillages',
        true,
      ),
      q(
        'ou',
        'Où Lina met-elle les coquillages ?',
        'dans un seau',
        ['dans sa poche', 'dans un sac'],
        'dans un seau',
        true,
      ),
    ],
  },
  {
    id: 'caramel',
    title: 'Le chat de Mamie',
    icon: '🐱',
    sentences: [
      'Mamie a un chat qui s’appelle Caramel.',
      'Chaque matin, {elle|Mamie} {lui|Caramel} donne du lait.',
      'Ensuite, {il|Caramel} dort au soleil sur la fenêtre.',
    ],
    characters: ['Mamie', 'Caramel'],
    questions: [
      q('qui', 'Qui a un chat ?', 'Mamie', ['Papi', 'Lina'], 'Mamie a un chat'),
      q(
        'quoi',
        'Que donne Mamie à Caramel ?',
        'du lait',
        ['des croquettes', 'de l’eau'],
        'donne du lait',
        true,
      ),
      q(
        'quand',
        'Quand Mamie donne-t-elle du lait à Caramel ?',
        'chaque matin',
        ['chaque soir', 'le dimanche'],
        'Chaque matin',
        true,
      ),
      q(
        'ou',
        'Où Caramel dort-il ?',
        'au soleil sur la fenêtre',
        ['dans son panier', 'sous le lit'],
        'dort au soleil',
        true,
      ),
    ],
  },
  {
    id: 'recreation',
    title: 'La récréation',
    icon: '⚽',
    sentences: [
      'Hugo et Max sont dans la même classe.',
      'À la récréation, {ils|Hugo et Max} jouent au ballon.',
      'Max tombe et {il|Max} se fait mal au genou.',
    ],
    characters: ['Hugo', 'Max', 'Hugo et Max'],
    questions: [
      q(
        'quand',
        'Quand Hugo et Max jouent-ils au ballon ?',
        'à la récréation',
        ['après l’école', 'le samedi'],
        'À la récréation',
        true,
      ),
      q(
        'quoi',
        'À quoi jouent Hugo et Max ?',
        'au ballon',
        ['à cache-cache', 'aux billes'],
        'jouent au ballon',
        true,
      ),
      q('qui', 'Qui tombe ?', 'Max', ['Hugo', 'la maîtresse'], 'Max tombe'),
      q('ou', 'Où Max se fait-il mal ?', 'au genou', ['à la main', 'à la tête'], 'mal au genou'),
    ],
  },
  {
    id: 'gateau-jade',
    title: 'Le gâteau de Jade',
    icon: '🎂',
    sentences: [
      'Pour l’anniversaire de Papa, Jade prépare un gâteau au chocolat.',
      '{Elle|Jade} casse trois œufs dans un grand bol.',
      'Le soir, Papa goûte le gâteau.',
      '{Il|Papa} le trouve délicieux.',
    ],
    characters: ['Jade', 'Papa'],
    questions: [
      q(
        'pourquoi',
        'Pourquoi Jade prépare-t-elle un gâteau ?',
        'pour l’anniversaire de Papa',
        ['parce qu’elle a faim', 'pour la fête de l’école'],
        'Pour l’anniversaire de Papa',
      ),
      q(
        'combien',
        'Combien d’œufs Jade casse-t-elle ?',
        'trois',
        ['deux', 'six'],
        'casse trois œufs',
        true,
      ),
      q(
        'ou',
        'Où Jade casse-t-elle les œufs ?',
        'dans un grand bol',
        ['dans une assiette', 'dans une casserole'],
        'dans un grand bol',
        true,
      ),
      q('qui', 'Qui goûte le gâteau ?', 'Papa', ['Jade', 'Mamie'], 'Papa goûte le gâteau'),
      q(
        'comment',
        'Comment Papa trouve-t-il le gâteau ?',
        'délicieux',
        ['trop sucré', 'raté'],
        'le trouve délicieux',
        true,
      ),
    ],
  },
  {
    id: 'foret-filou',
    title: 'Promenade en forêt',
    icon: '🌲',
    sentences: [
      'Dimanche, Inès se promène dans la forêt avec son chien Filou.',
      'Tout à coup, {il|Filou} aboie très fort.',
      'Inès voit un écureuil.',
      '{Il|l’écureuil} grimpe vite dans un arbre.',
    ],
    characters: ['Inès', 'Filou', 'l’écureuil'],
    questions: [
      q('quand', 'Quand Inès se promène-t-elle ?', 'dimanche', ['samedi', 'mercredi'], 'Dimanche'),
      q(
        'ou',
        'Où Inès se promène-t-elle ?',
        'dans la forêt',
        ['dans le parc', 'sur la plage'],
        'dans la forêt',
      ),
      q(
        'comment',
        'Comment Filou aboie-t-il ?',
        'très fort',
        ['tout doucement', 'sans arrêt'],
        'aboie très fort',
        true,
      ),
      q(
        'ou',
        'Où l’écureuil grimpe-t-il ?',
        'dans un arbre',
        ['sur le toit', 'sur un rocher'],
        'grimpe vite dans un arbre',
        true,
      ),
    ],
  },
  {
    id: 'marche-zoe',
    title: 'Au marché',
    icon: '🧺',
    sentences: [
      'Zoé et Papi vont au marché à pied.',
      '{Ils|Zoé et Papi} achètent des pommes et des carottes.',
      'Zoé porte le panier parce que Papi a mal au dos.',
      'À la maison, {il|Papi} fait une bonne soupe.',
    ],
    characters: ['Zoé', 'Papi', 'Zoé et Papi'],
    questions: [
      q(
        'comment',
        'Comment Zoé et Papi vont-ils au marché ?',
        'à pied',
        ['en bus', 'à vélo'],
        'au marché à pied',
      ),
      q(
        'quoi',
        'Qu’achètent Zoé et Papi ?',
        'des pommes et des carottes',
        ['du pain et du fromage', 'des fraises et des tomates'],
        'achètent des pommes',
        true,
      ),
      q('qui', 'Qui porte le panier ?', 'Zoé', ['Papi', 'la marchande'], 'Zoé porte le panier'),
      q(
        'pourquoi',
        'Pourquoi Zoé porte-t-elle le panier ?',
        'parce que Papi a mal au dos',
        ['parce que le panier est léger', 'parce qu’elle aime porter'],
        'Papi a mal au dos',
      ),
      q(
        'quoi',
        'Que fait Papi à la maison ?',
        'une bonne soupe',
        ['un gâteau', 'une tarte'],
        'fait une bonne soupe',
        true,
      ),
    ],
  },
  {
    id: 'bus-rayan',
    title: 'Dans le bus',
    icon: '🚌',
    sentences: [
      'Le matin, Rayan prend le bus pour aller à l’école.',
      '{Il|Rayan} s’assoit à côté de son amie Mila.',
      '{Elle|Mila} {lui|Rayan} montre son nouveau livre sur les dinosaures.',
    ],
    characters: ['Rayan', 'Mila'],
    questions: [
      q('quand', 'Quand Rayan prend-il le bus ?', 'le matin', ['le soir', 'à midi'], 'Le matin'),
      q(
        'comment',
        'Comment Rayan va-t-il à l’école ?',
        'en bus',
        ['à pied', 'en voiture'],
        'prend le bus',
      ),
      q(
        'qui',
        'À côté de qui Rayan s’assoit-il ?',
        'Mila',
        ['Max', 'la maîtresse'],
        'à côté de son amie Mila',
        true,
      ),
      q(
        'quoi',
        'Que montre Mila à Rayan ?',
        'son nouveau livre',
        ['son cartable', 'un dessin'],
        'montre son nouveau livre',
        true,
      ),
      q(
        'quoi',
        'De quoi parle le livre de Mila ?',
        'des dinosaures',
        ['des chevaux', 'des étoiles'],
        'sur les dinosaures',
        true,
      ),
    ],
  },
  {
    id: 'tomates-nina',
    title: 'Les tomates',
    icon: '🍅',
    sentences: [
      'Au printemps, Papa et Nina plantent des tomates dans le jardin.',
      'Ensuite, {elle|Nina} arrose les plantes tous les soirs.',
      'En été, les tomates sont bien rouges.',
      '{Ils|Papa et Nina} les mangent en salade.',
    ],
    characters: ['Papa', 'Nina', 'Papa et Nina'],
    questions: [
      q(
        'quand',
        'Quand Papa et Nina plantent-ils des tomates ?',
        'au printemps',
        ['en hiver', 'en automne'],
        'Au printemps',
      ),
      q(
        'ou',
        'Où Papa et Nina plantent-ils les tomates ?',
        'dans le jardin',
        ['dans des pots', 'sur le balcon'],
        'dans le jardin',
      ),
      q(
        'quand',
        'Quand Nina arrose-t-elle les plantes ?',
        'tous les soirs',
        ['tous les matins', 'le dimanche'],
        'tous les soirs',
        true,
      ),
      q(
        'quand',
        'Quand les tomates sont-elles rouges ?',
        'en été',
        ['au printemps', 'en hiver'],
        'En été',
      ),
      q(
        'comment',
        'Comment Papa et Nina mangent-ils les tomates ?',
        'en salade',
        ['en soupe', 'en sauce'],
        'en salade',
        true,
      ),
    ],
  },
  {
    id: 'piscine-lucas',
    title: 'À la piscine',
    icon: '🏊',
    sentences: [
      'Le mercredi, Lucas va à la piscine avec sa maman.',
      '{Il|Lucas} nage avec des brassards parce qu’il a encore un peu peur.',
      'Sa maman {le|Lucas} regarde depuis le bord du bassin.',
    ],
    characters: ['Lucas', 'sa maman'],
    questions: [
      q(
        'quand',
        'Quand Lucas va-t-il à la piscine ?',
        'le mercredi',
        ['le samedi', 'le lundi'],
        'Le mercredi',
      ),
      q(
        'qui',
        'Avec qui Lucas va-t-il à la piscine ?',
        'avec sa maman',
        ['avec son papa', 'avec sa classe'],
        'avec sa maman',
      ),
      q(
        'comment',
        'Comment Lucas nage-t-il ?',
        'avec des brassards',
        ['sous l’eau', 'très vite'],
        'nage avec des brassards',
        true,
      ),
      q(
        'pourquoi',
        'Pourquoi Lucas a-t-il des brassards ?',
        'parce qu’il a encore un peu peur',
        ['parce qu’il nage très bien', 'parce que c’est joli'],
        'un peu peur',
        true,
      ),
      q(
        'ou',
        'D’où la maman de Lucas le regarde-t-elle ?',
        'depuis le bord du bassin',
        ['depuis la cafétéria', 'depuis l’eau'],
        'depuis le bord',
        false,
      ),
    ],
  },
  {
    id: 'bonhomme-neige',
    title: 'Le bonhomme de neige',
    icon: '⛄',
    sentences: [
      'Cet hiver, la neige est tombée sur le village.',
      'Arthur et sa cousine Emma font un bonhomme de neige.',
      '{Il|Arthur} {lui|le bonhomme de neige} met une carotte pour le nez.',
      '{Elle|Emma} {lui|le bonhomme de neige} donne son écharpe rouge.',
    ],
    characters: ['Arthur', 'Emma', 'le bonhomme de neige'],
    questions: [
      q(
        'quand',
        'Quand la neige est-elle tombée ?',
        'cet hiver',
        ['cet été', 'ce matin'],
        'Cet hiver',
      ),
      q(
        'quoi',
        'Que font Arthur et Emma ?',
        'un bonhomme de neige',
        ['une cabane', 'une bataille de boules de neige'],
        'font un bonhomme',
      ),
      q(
        'quoi',
        'Que met Arthur pour le nez ?',
        'une carotte',
        ['un bouton', 'une pomme'],
        'une carotte pour le nez',
        true,
      ),
      q(
        'quoi',
        'Que donne Emma au bonhomme de neige ?',
        'son écharpe rouge',
        ['son bonnet bleu', 'ses gants'],
        'son écharpe rouge',
        true,
      ),
    ],
  },
  {
    id: 'bibliotheque',
    title: 'À la bibliothèque',
    icon: '📚',
    sentences: [
      'Samedi, Paul et sa grande sœur Sarah vont à la bibliothèque.',
      '{Il|Paul} choisit un livre sur les pirates.',
      'Sarah préfère une bande dessinée.',
      '{Elle|Sarah} s’installe dans un fauteuil pour la lire.',
    ],
    characters: ['Paul', 'Sarah'],
    questions: [
      q(
        'quand',
        'Quand Paul et Sarah vont-ils à la bibliothèque ?',
        'samedi',
        ['mercredi', 'dimanche'],
        'Samedi',
      ),
      q(
        'ou',
        'Où Paul et Sarah vont-ils ?',
        'à la bibliothèque',
        ['à l’école', 'au cinéma'],
        'vont à la bibliothèque',
      ),
      q(
        'qui',
        'Qui choisit un livre sur les pirates ?',
        'Paul',
        ['Sarah', 'le bibliothécaire'],
        'choisit un livre',
        true,
      ),
      q(
        'quoi',
        'Que préfère Sarah ?',
        'une bande dessinée',
        ['un livre sur les pirates', 'un dictionnaire'],
        'préfère une bande dessinée',
      ),
      q(
        'ou',
        'Où Sarah s’installe-t-elle ?',
        'dans un fauteuil',
        ['par terre', 'à une table'],
        'dans un fauteuil',
        true,
      ),
    ],
  },
  {
    id: 'velo-sami',
    title: 'Le vélo rouge',
    icon: '🚲',
    sentences: [
      'Pour ses huit ans, Sami a reçu un vélo rouge.',
      '{Il|Sami} l’essaie tout de suite dans la rue avec son papa.',
      'Son papa court derrière Sami.',
      '{Il|son papa} tient la selle pour que Sami ne tombe pas.',
    ],
    characters: ['Sami', 'son papa'],
    questions: [
      q(
        'pourquoi',
        'Pourquoi Sami a-t-il reçu un vélo ?',
        'pour ses huit ans',
        ['pour Noël', 'parce qu’il a bien travaillé'],
        'Pour ses huit ans',
      ),
      q(
        'quoi',
        'Qu’a reçu Sami ?',
        'un vélo rouge',
        ['un ballon rouge', 'une trottinette'],
        'reçu un vélo',
      ),
      q(
        'ou',
        'Où Sami essaie-t-il son vélo ?',
        'dans la rue',
        ['dans le jardin', 'au parc'],
        'dans la rue',
        true,
      ),
      q(
        'quand',
        'Quand Sami essaie-t-il son vélo ?',
        'tout de suite',
        ['le lendemain', 'le soir'],
        'tout de suite',
        true,
      ),
      q(
        'pourquoi',
        'Pourquoi le papa de Sami tient-il la selle ?',
        'pour que Sami ne tombe pas',
        ['pour aller plus vite', 'parce qu’il est fatigué'],
        'tient la selle',
        true,
      ),
    ],
  },
];

/** La phrase telle qu'elle s'affiche : {Il|Léo} → Il. */
export const shown = (sentence: string) => sentence.replace(/\{([^|}]+)\|[^}]+\}/g, '$1');

export interface PronounRef {
  /** Le rang de la phrase. */
  sentence: number;
  /** « il », en minuscules. */
  pronoun: string;
  referent: string;
}

/** Les pronoms du texte et qui ils remplacent. */
export function pronounsOf(text: MiniText): PronounRef[] {
  return text.sentences.flatMap((s, i) =>
    [...s.matchAll(/\{([^|}]+)\|([^}]+)\}/g)].map((m) => ({
      sentence: i,
      pronoun: m[1]!.toLowerCase(),
      referent: m[2]!,
    })),
  );
}

/** Le rang de la phrase qui contient le morceau `proof`. */
export const proofIndex = (text: MiniText, proof: string) =>
  text.sentences.findIndex((s) => shown(s).includes(proof));

/** Le texte, une phrase par ligne, numérotées : « 1. Ce matin… ». */
export const numbered = (text: MiniText) =>
  text.sentences.map((s, i) => `${i + 1}. ${shown(s)}`).join('\n');

/** « (« il », c’est Léo) » : les pronoms de la phrase, pour la correction. */
export function pronounHint(text: MiniText, sentence: number): string {
  const refs = pronounsOf(text).filter((r) => r.sentence === sentence);
  return refs.map((r) => `« ${r.pronoun} », c’est ${r.referent}`).join(' ; ');
}
