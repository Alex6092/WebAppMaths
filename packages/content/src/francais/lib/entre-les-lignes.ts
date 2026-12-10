import type { Story, StoryQuestion } from './histoires';

/**
 * Fiche de lecture 1A « Apprendre à lire entre les lignes » : qui est là, qui parle, et ce que
 * le texte ne dit pas (ce que pensent les personnages, la vraie raison).
 */

export const ENTRE_LES_LIGNES_NOTION = 'francais.lecture.entre-les-lignes';

export type Scene = Pick<Story, 'id' | 'title' | 'icon' | 'text' | 'questions'> & {
  source?: string;
};

const who = (line: string, answer: string, wrong: string[], proof: string): StoryQuestion => ({
  ask: `Qui dit : « ${line} » ?`,
  answer,
  wrong,
  proof,
});

/** Le texte de la fiche, avec ses questions et les bulles de pensée de l'image. */
export const LUDOVIC: Scene = {
  id: 'ludovic',
  title: 'Ludovic ne veut pas aller à l’école',
  icon: '🥣',
  source:
    '© J.-É. Gombert et coll., Ludovic ne veut pas aller à l’école, « Crocolivre », Nathan, 2001.',
  text: [
    'Dans ce texte, Ludovic est un élève de CP.',
    'C’est mardi matin. Ludovic est à table, il ne peut pas avaler son chocolat.',
    'Il se plaint :',
    '– J’ai mal au ventre !',
    '– Tu as mangé trop de tarte aux prunes, dit sa maman.',
    '– Tu n’es pas malade, ajoute son papa. Il faut te préparer pour aller à l’école. Julie et Arthur t’attendent. N’oublie pas ton livre de lecture !',
    'Ce n’est pas la tarte aux prunes qui donne mal au ventre à Ludovic.',
    'Non ! C’est l’école !',
    'Le mardi, madame Tulipe, la maitresse, fait relire au tableau toute la leçon de lecture.',
  ],
  questions: [
    {
      ask: 'Combien de personnages sont à table, dans la cuisine ?',
      answer: 'trois',
      wrong: ['deux', 'six'],
      proof: 'Ludovic est à table',
    },
    {
      ask: 'Qui sont les personnages de la scène ?',
      answer: 'Ludovic, sa maman et son papa',
      wrong: ['Ludovic, Julie et Arthur', 'Ludovic et madame Tulipe'],
      proof: 'ajoute son papa',
    },
    who('J’ai mal au ventre !', 'Ludovic', ['sa maman', 'son papa'], 'J’ai mal au ventre'),
    who(
      'Tu as mangé trop de tarte aux prunes.',
      'sa maman',
      ['son papa', 'Ludovic'],
      'Tu as mangé trop de tarte',
    ),
    who(
      'Julie et Arthur t’attendent.',
      'son papa',
      ['sa maman', 'madame Tulipe'],
      'Julie et Arthur t’attendent',
    ),
    {
      ask: 'Qui est madame Tulipe ?',
      answer: 'la maîtresse de Ludovic',
      wrong: ['la maman de Ludovic', 'une voisine'],
      proof: 'madame Tulipe',
    },
    {
      claim: 'Julie et Arthur sont à table avec Ludovic.',
      truth: false,
      proof: 'Julie et Arthur t’attendent',
    },
    {
      ask: 'Pourquoi Ludovic a-t-il vraiment mal au ventre ?',
      answer: 'Il a peur d’aller à l’école.',
      wrong: ['Il a mangé trop de tarte aux prunes.', 'Il est très malade.'],
      proof: 'Ce n’est pas la tarte aux prunes',
      why: true,
    },
    {
      ask: 'Que pense Ludovic, sans le dire ?',
      answer: '« Je ne veux pas lire devant toute la classe. »',
      wrong: ['« J’ai encore faim. »', '« J’ai hâte de voir Julie et Arthur. »'],
      proof: 'fait relire au tableau',
      why: true,
    },
    {
      ask: 'Que pense sa maman ?',
      answer: '« Il a été trop gourmand. »',
      wrong: ['« Il a peur de l’école. »', '« Il faut appeler le médecin. »'],
      proof: 'Tu as mangé trop de tarte',
      why: true,
    },
    {
      ask: 'Que pense son papa ?',
      answer: '« Il fait semblant d’être malade pour rester à la maison. »',
      wrong: ['« Il a trop mangé de tarte. »', '« Il faut appeler le médecin. »'],
      proof: 'Tu n’es pas malade',
      why: true,
    },
  ],
};

/** Des scènes écrites pour le Cartable, sur le même modèle : pour s'entraîner sur d'autres textes. */
export const SCENES: readonly Scene[] = [
  {
    id: 'spectacle-noe',
    title: 'Le spectacle de Noé',
    icon: '🦁',
    text: [
      'Ce soir, c’est le spectacle de l’école. Noé est assis sur le canapé avec sa sœur Inès et son papi. Il a mis son costume de lion, mais il ne bouge pas.',
      '– J’ai mal à la gorge, dit Noé tout bas.',
      '– Tu as trop crié à la récréation, dit Papi.',
      '– Mais non, tu chantais très bien ce matin ! ajoute Inès en riant.',
      'Noé regarde ses pattes de lion. Dans la salle, il y aura la maîtresse, tous les parents et même le directeur.',
      '– Et si j’oublie ma phrase ? demande Noé.',
      'Papi sourit. Il a compris : ce n’est pas la gorge de Noé qui va mal.',
    ],
    questions: [
      {
        ask: 'Combien de personnages sont sur le canapé ?',
        answer: 'trois',
        wrong: ['deux', 'six'],
        proof: 'Noé est assis sur le canapé',
      },
      who('Tu as trop crié à la récréation.', 'Papi', ['Inès', 'Noé'], 'Tu as trop crié'),
      who(
        'Tu chantais très bien ce matin !',
        'Inès',
        ['Papi', 'la maîtresse'],
        'tu chantais très bien',
      ),
      {
        claim: 'Le directeur est sur le canapé avec Noé.',
        truth: false,
        proof: 'même le directeur',
      },
      {
        ask: 'Pourquoi Noé dit-il qu’il a mal à la gorge ?',
        answer: 'Il a peur de jouer devant tout le monde.',
        wrong: ['Il a attrapé un rhume.', 'Il a trop crié à la récréation.'],
        proof: 'ce n’est pas la gorge de Noé qui va mal',
        why: true,
      },
      {
        ask: 'Que pense Noé, sans le dire ?',
        answer: '« Tous ces gens vont me regarder. »',
        wrong: ['« Mon costume est trop petit. »', '« J’ai envie de dormir. »'],
        proof: 'tous les parents et même le directeur',
        why: true,
      },
      {
        ask: 'Que pense Papi, à la fin ?',
        answer: '« Noé a le trac, il n’est pas malade. »',
        wrong: ['« Noé doit aller chez le médecin. »', '« Noé chante mal. »'],
        proof: 'Il a compris',
        why: true,
      },
    ],
  },
  {
    id: 'maillot-lou',
    title: 'Le maillot de Lou',
    icon: '🩱',
    text: [
      'C’est mercredi. Lou est dans sa chambre. Elle fouille partout, mais elle ne cherche pas très fort. Maman entre avec le sac de piscine.',
      '– Dépêche-toi, dit Maman. Le cours de natation commence dans dix minutes.',
      '– Je ne trouve plus mon maillot, répond Lou.',
      'Son grand frère Malo passe la tête par la porte.',
      '– Il est sous ton lit, dit Malo. Je l’ai vu ce matin !',
      'Lou devient toute rouge. Aujourd’hui, le maître nageur, monsieur Pierre, veut que tous les enfants sautent dans le grand bassin.',
    ],
    questions: [
      who('Dépêche-toi.', 'Maman', ['Malo', 'Lou'], 'Dépêche-toi'),
      who('Je ne trouve plus mon maillot.', 'Lou', ['Maman', 'Malo'], 'Je ne trouve plus'),
      who('Il est sous ton lit.', 'Malo', ['Maman', 'monsieur Pierre'], 'Il est sous ton lit'),
      {
        ask: 'Qui est monsieur Pierre ?',
        answer: 'le maître nageur',
        wrong: ['le papa de Lou', 'le grand frère de Lou'],
        proof: 'le maître nageur, monsieur Pierre',
      },
      {
        claim: 'Monsieur Pierre est dans la chambre de Lou.',
        truth: false,
        proof: 'veut que tous les enfants sautent',
      },
      {
        ask: 'Pourquoi Lou devient-elle toute rouge ?',
        answer: 'Tout le monde va savoir qu’elle a caché son maillot.',
        wrong: ['Elle a trop chaud.', 'Elle est malade.'],
        proof: 'Lou devient toute rouge',
        why: true,
      },
      {
        ask: 'Pourquoi Lou ne veut-elle pas aller à la piscine ?',
        answer: 'Elle a peur de sauter dans le grand bassin.',
        wrong: ['Elle n’aime pas son maillot.', 'Elle veut ranger sa chambre.'],
        proof: 'sautent dans le grand bassin',
        why: true,
      },
      {
        ask: 'Que montre la phrase « elle ne cherche pas très fort » ?',
        answer: 'Lou ne veut pas vraiment trouver son maillot.',
        wrong: ['Lou est très fatiguée.', 'Lou a perdu ses lunettes.'],
        proof: 'elle ne cherche pas très fort',
        why: true,
      },
    ],
  },
  {
    id: 'vase-mamie',
    title: 'Le vase de Mamie',
    icon: '🏺',
    text: [
      'Dans le salon, le beau vase bleu de Mamie est par terre, en mille morceaux. Mamie regarde Hugo et le chat Pirate.',
      '– Ce n’est pas moi ! dit vite Hugo. C’est sûrement Pirate.',
      'Pirate dort en boule sur le fauteuil. Il ne s’est même pas réveillé quand le vase est tombé.',
      '– Bizarre, dit Mamie. Et pourquoi as-tu ton ballon dans les mains ?',
      'Hugo cache le ballon derrière son dos. Son ami Max l’attend dans le jardin pour jouer au foot.',
    ],
    questions: [
      {
        ask: 'Qui est dans le salon ?',
        answer: 'Mamie, Hugo et le chat Pirate',
        wrong: ['Mamie, Hugo et Max', 'Hugo et Max'],
        proof: 'Mamie regarde Hugo et le chat Pirate',
      },
      who('Ce n’est pas moi !', 'Hugo', ['Mamie', 'Max'], 'Ce n’est pas moi'),
      who('Bizarre.', 'Mamie', ['Hugo', 'Max'], 'Bizarre, dit Mamie'),
      {
        claim: 'Max est dans le salon avec Hugo.',
        truth: false,
        proof: 'Max l’attend dans le jardin',
      },
      {
        ask: 'Qui a sans doute cassé le vase ?',
        answer: 'Hugo, avec son ballon',
        wrong: ['Pirate, le chat', 'Max, le copain de Hugo'],
        proof: 'pourquoi as-tu ton ballon',
        why: true,
      },
      {
        ask: 'Que pense Mamie ?',
        answer: '« Ce n’est pas le chat : il dormait. »',
        wrong: ['« C’est sûrement Pirate. »', '« Le vent a fait tomber le vase. »'],
        proof: 'Il ne s’est même pas réveillé',
        why: true,
      },
      {
        ask: 'Pourquoi Hugo cache-t-il le ballon ?',
        answer: 'Il ne veut pas qu’on sache qu’il jouait au ballon dans le salon.',
        wrong: ['Il veut le donner à Max.', 'Il a froid aux mains.'],
        proof: 'Hugo cache le ballon',
        why: true,
      },
    ],
  },
  {
    id: 'surprise-papa',
    title: 'La surprise',
    icon: '🎂',
    text: [
      'C’est l’anniversaire de Papa. Jade et son petit frère Tim sont dans la cuisine avec Maman. Papa lit son journal au salon.',
      '– Chut ! dit Maman. Parlez tout bas.',
      'Jade casse les œufs, Tim verse la farine. Il y en a partout !',
      '– Qu’est-ce que vous faites ? crie Papa depuis le salon.',
      '– Rien du tout ! répondent les enfants en même temps.',
      'Tim cache vite le paquet de bougies sous un torchon. Ce soir, Papy et Mamie viendront aussi.',
    ],
    questions: [
      {
        ask: 'Combien de personnages sont dans la cuisine ?',
        answer: 'trois',
        wrong: ['quatre', 'six'],
        proof: 'sont dans la cuisine avec Maman',
      },
      who('Chut !', 'Maman', ['Papa', 'Jade'], 'Chut'),
      who('Qu’est-ce que vous faites ?', 'Papa', ['Maman', 'Tim'], 'Qu’est-ce que vous faites'),
      {
        claim: 'Papy et Mamie sont dans la cuisine.',
        truth: false,
        proof: 'Papy et Mamie viendront aussi',
      },
      {
        ask: 'Que préparent Jade, Tim et Maman ?',
        answer: 'un gâteau d’anniversaire pour Papa',
        wrong: ['des crêpes pour le goûter', 'un cadeau pour Mamie'],
        proof: 'le paquet de bougies',
        why: true,
      },
      {
        ask: 'Pourquoi les enfants répondent-ils « Rien du tout ! » ?',
        answer: 'Ils veulent faire une surprise à Papa.',
        wrong: ['Ils ne font vraiment rien.', 'Ils ont cassé quelque chose.'],
        proof: 'Rien du tout',
        why: true,
      },
      {
        ask: 'Pourquoi Maman dit-elle de parler tout bas ?',
        answer: 'Papa ne doit pas entendre ce qu’ils préparent.',
        wrong: ['Le bébé dort.', 'Maman a mal à la tête.'],
        proof: 'Parlez tout bas',
        why: true,
      },
    ],
  },
  {
    id: 'sortie-zoo',
    title: 'La sortie au zoo',
    icon: '🦒',
    text: [
      'Ce matin, Zoé regarde par la fenêtre de la classe. Le ciel est tout gris. À côté d’elle, Rayan a mis son ciré jaune et ses bottes.',
      '– Est-ce qu’on va quand même au zoo ? demande Zoé.',
      '– Prenez vos capuches, répond la maîtresse, madame Lune. Les girafes nous attendent !',
      'Dans la cour, Rayan saute dans une grosse flaque.',
      '– Ta maman avait raison, dit Zoé. Elle t’a bien habillé !',
    ],
    questions: [
      who(
        'Est-ce qu’on va quand même au zoo ?',
        'Zoé',
        ['Rayan', 'madame Lune'],
        'quand même au zoo',
      ),
      who(
        'Prenez vos capuches.',
        'la maîtresse',
        ['Zoé', 'la maman de Rayan'],
        'Prenez vos capuches',
      ),
      {
        ask: 'Qui est madame Lune ?',
        answer: 'la maîtresse',
        wrong: ['la maman de Rayan', 'la gardienne du zoo'],
        proof: 'répond la maîtresse, madame Lune',
      },
      {
        claim: 'La classe va au zoo malgré le temps.',
        truth: true,
        proof: 'Les girafes nous attendent',
      },
      {
        ask: 'Quel temps fait-il ?',
        answer: 'Il pleut.',
        wrong: ['Il fait très chaud.', 'Il neige.'],
        proof: 'saute dans une grosse flaque',
        why: true,
      },
      {
        ask: 'Pourquoi Rayan a-t-il mis son ciré et ses bottes ?',
        answer: 'Sa maman savait qu’il allait pleuvoir.',
        wrong: ['Il va à la piscine.', 'Il les a mis par erreur.'],
        proof: 'Ta maman avait raison',
        why: true,
      },
      {
        ask: 'Que pense Zoé en regardant le ciel gris ?',
        answer: '« J’espère que la sortie n’est pas annulée. »',
        wrong: ['« Je n’aime pas les girafes. »', '« Il fait trop chaud. »'],
        proof: 'Le ciel est tout gris',
        why: true,
      },
    ],
  },
  {
    id: 'chien-nina',
    title: 'Nina et les croquettes',
    icon: '🐶',
    text: [
      'Au supermarché, Nina pousse le chariot avec Papa. Elle s’arrête longtemps devant les croquettes pour chiens.',
      '– Nous n’avons pas de chien, Nina, dit Papa.',
      '– Je sais, répond Nina. Mais Léon, mon voisin, a eu un chiot. Il est trop mignon !',
      'Papa lève les yeux au ciel. Depuis une semaine, Nina dessine des chiens sur toutes ses feuilles.',
      '– Et si on allait plutôt voir les poissons rouges ? propose Papa.',
    ],
    questions: [
      {
        ask: 'Qui est au supermarché ?',
        answer: 'Nina et Papa',
        wrong: ['Nina, Papa et Léon', 'Nina et Léon'],
        proof: 'Nina pousse le chariot avec Papa',
      },
      who('Nous n’avons pas de chien.', 'Papa', ['Nina', 'Léon'], 'Nous n’avons pas de chien'),
      who('Je sais.', 'Nina', ['Papa', 'Léon'], 'Je sais, répond Nina'),
      {
        claim: 'Léon est au supermarché avec Nina.',
        truth: false,
        proof: 'Léon, mon voisin, a eu un chiot',
      },
      {
        ask: 'Que voudrait Nina ?',
        answer: 'un chien',
        wrong: ['un poisson rouge', 'des croquettes pour son goûter'],
        proof: 'Nina dessine des chiens',
        why: true,
      },
      {
        ask: 'Pourquoi Papa lève-t-il les yeux au ciel ?',
        answer: 'Nina lui parle de chiens tout le temps.',
        wrong: ['Il regarde un avion.', 'Il cherche les croquettes.'],
        proof: 'Papa lève les yeux au ciel',
        why: true,
      },
      {
        ask: 'Pourquoi Papa propose-t-il d’aller voir les poissons rouges ?',
        answer: 'Il préfère un poisson à un chien.',
        wrong: ['Il a faim.', 'Il veut acheter des croquettes.'],
        proof: 'plutôt voir les poissons rouges',
        why: true,
      },
    ],
  },
];

/** Les questions où il faut réfléchir : le texte ne donne pas la réponse telle quelle. */
export const isInference = (q: StoryQuestion) => 'why' in q && q.why === true;

/** La scène avec seulement les questions qui se lisent dans le texte, ou celles où il faut réfléchir. */
export const withQuestions = (scene: Scene, inference: boolean): Scene => ({
  ...scene,
  questions: scene.questions.filter((q) => isInference(q) === inference),
});
