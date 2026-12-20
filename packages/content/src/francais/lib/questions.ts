import type { ClassifyCategory, PickColor, WordToken } from '@app/core';

/**
 * Comprendre les questions : chaque mot-question (qui, quoi, où, quand, comment, pourquoi,
 * combien) cherche une sorte de réponse. Une couleur et une image par mot-question, les mêmes
 * dans tous les exercices.
 */

export const QUESTION_WORDS_NOTION = 'francais.lecture.mots-questions';
export const QUESTION_SENTENCE_NOTION = 'francais.lecture.questions-phrase';

export type QWord = 'qui' | 'quoi' | 'ou' | 'quand' | 'comment' | 'pourquoi' | 'combien';
export const QWORDS: readonly QWord[] = [
  'qui',
  'quoi',
  'ou',
  'quand',
  'comment',
  'pourquoi',
  'combien',
];
/** Les quatre premiers : ceux qu'on travaille d'abord. */
export const FIRST_QWORDS: readonly QWord[] = ['qui', 'quoi', 'ou', 'quand'];

export interface QInfo {
  /** « Qui ? » */
  label: string;
  icon: string;
  /** Ce que la question cherche : « une personne ou un animal ». */
  seek: string;
  color: string;
  colorName: string;
}

export const Q: Record<QWord, QInfo> = {
  qui: {
    label: 'Qui ?',
    icon: '👤',
    seek: 'une personne ou un animal',
    color: '#90caf9',
    colorName: 'bleu',
  },
  quoi: {
    label: 'Quoi ? Que ?',
    icon: '📦',
    seek: 'une chose',
    color: '#f8bbd0',
    colorName: 'rose',
  },
  ou: { label: 'Où ?', icon: '📍', seek: 'un lieu', color: '#a5d6a7', colorName: 'vert' },
  quand: { label: 'Quand ?', icon: '⏰', seek: 'un moment', color: '#ffcc80', colorName: 'orange' },
  comment: {
    label: 'Comment ?',
    icon: '🛠️',
    seek: 'une manière de faire',
    color: '#ce93d8',
    colorName: 'violet',
  },
  pourquoi: {
    label: 'Pourquoi ?',
    icon: '💡',
    seek: 'une raison (parce que…)',
    color: '#fff59d',
    colorName: 'jaune',
  },
  combien: {
    label: 'Combien ?',
    icon: '🔢',
    seek: 'un nombre',
    color: '#bcaaa4',
    colorName: 'marron',
  },
};

export const qPick = (w: QWord): PickColor => ({
  id: w,
  label: `« ${Q[w].label} » en ${Q[w].colorName}`,
  color: Q[w].color,
});
export const qCategory = (w: QWord): ClassifyCategory => ({
  id: w,
  label: `${Q[w].icon} ${Q[w].label}`,
  color: Q[w].color,
});

/** Une phrase dont les morceaux répondent chacun à une question. */
export interface QSentence {
  /** Les morceaux entre crochets : « [qui:Léo] mange [quoi:une pomme]. » */
  text: string;
  /** La question qui appelle chaque morceau. */
  questions: Partial<Record<QWord, string>>;
}

const s = (text: string, questions: Partial<Record<QWord, string>>): QSentence => ({
  text,
  questions,
});

export const SENTENCES: readonly QSentence[] = [
  s('[quand:Hier soir], [qui:Léo] a mangé [quoi:une pomme] [ou:dans la cuisine].', {
    qui: 'Qui a mangé une pomme ?',
    quoi: 'Qu’est-ce que Léo a mangé ?',
    ou: 'Où Léo a-t-il mangé une pomme ?',
    quand: 'Quand Léo a-t-il mangé une pomme ?',
  }),
  s('[qui:Le chat] dort [ou:sur le canapé] [pourquoi:parce qu’il est fatigué].', {
    qui: 'Qui dort sur le canapé ?',
    ou: 'Où le chat dort-il ?',
    pourquoi: 'Pourquoi le chat dort-il ?',
  }),
  s('[quand:Mercredi], [qui:Lina] va [ou:à la piscine] [comment:à vélo].', {
    qui: 'Qui va à la piscine ?',
    quand: 'Quand Lina va-t-elle à la piscine ?',
    ou: 'Où Lina va-t-elle mercredi ?',
    comment: 'Comment Lina va-t-elle à la piscine ?',
  }),
  s('[qui:Papa] prépare [quoi:une soupe] [quand:ce soir].', {
    qui: 'Qui prépare une soupe ?',
    quoi: 'Que prépare Papa ?',
    quand: 'Quand Papa prépare-t-il une soupe ?',
  }),
  s('[qui:Les enfants] jouent [ou:dans la cour] [quand:pendant la récréation].', {
    qui: 'Qui joue dans la cour ?',
    ou: 'Où les enfants jouent-ils ?',
    quand: 'Quand les enfants jouent-ils dans la cour ?',
  }),
  s('[qui:Tom] marche [comment:lentement] [pourquoi:parce qu’il a mal au pied].', {
    qui: 'Qui marche lentement ?',
    comment: 'Comment Tom marche-t-il ?',
    pourquoi: 'Pourquoi Tom marche-t-il lentement ?',
  }),
  s('[qui:Mamie] a acheté [combien:six] œufs [ou:au marché].', {
    qui: 'Qui a acheté six œufs ?',
    combien: 'Combien d’œufs Mamie a-t-elle achetés ?',
    ou: 'Où Mamie a-t-elle acheté les œufs ?',
  }),
  s('[quand:Ce matin], [qui:la maîtresse] lit [quoi:une histoire] [comment:à voix haute].', {
    qui: 'Qui lit une histoire ?',
    quand: 'Quand la maîtresse lit-elle une histoire ?',
    quoi: 'Que lit la maîtresse ?',
    comment: 'Comment la maîtresse lit-elle l’histoire ?',
  }),
  s('[qui:Zoé] met [quoi:son manteau] [pourquoi:parce qu’il fait froid].', {
    qui: 'Qui met son manteau ?',
    quoi: 'Que met Zoé ?',
    pourquoi: 'Pourquoi Zoé met-elle son manteau ?',
  }),
  s('[qui:Le chien] cache [quoi:son os] [ou:sous le tapis].', {
    qui: 'Qui cache son os ?',
    quoi: 'Que cache le chien ?',
    ou: 'Où le chien cache-t-il son os ?',
  }),
  s('[quand:Samedi], [qui:Hugo et Léa] iront [ou:au cinéma] [comment:en bus].', {
    qui: 'Qui ira au cinéma ?',
    quand: 'Quand Hugo et Léa iront-ils au cinéma ?',
    ou: 'Où Hugo et Léa iront-ils samedi ?',
    comment: 'Comment Hugo et Léa iront-ils au cinéma ?',
  }),
  s('[qui:Sami] a ramassé [combien:trois] coquillages [ou:sur la plage].', {
    qui: 'Qui a ramassé trois coquillages ?',
    combien: 'Combien de coquillages Sami a-t-il ramassés ?',
    ou: 'Où Sami a-t-il ramassé des coquillages ?',
  }),
  s('[qui:Nina] pleure [ou:dans son lit] [pourquoi:parce qu’elle a perdu son doudou].', {
    qui: 'Qui pleure ?',
    ou: 'Où Nina pleure-t-elle ?',
    pourquoi: 'Pourquoi Nina pleure-t-elle ?',
  }),
  s('[qui:Le boulanger] fait [quoi:du pain] [quand:la nuit].', {
    qui: 'Qui fait du pain ?',
    quoi: 'Que fait le boulanger la nuit ?',
    quand: 'Quand le boulanger fait-il du pain ?',
  }),
  s('[quand:Après l’école], [qui:Inès] fait [quoi:ses devoirs] [ou:dans sa chambre].', {
    qui: 'Qui fait ses devoirs ?',
    quand: 'Quand Inès fait-elle ses devoirs ?',
    quoi: 'Que fait Inès dans sa chambre ?',
    ou: 'Où Inès fait-elle ses devoirs ?',
  }),
  s('[qui:Les oiseaux] construisent [quoi:un nid] [ou:dans l’arbre] [quand:au printemps].', {
    qui: 'Qui construit un nid ?',
    quoi: 'Que construisent les oiseaux ?',
    ou: 'Où les oiseaux construisent-ils leur nid ?',
    quand: 'Quand les oiseaux construisent-ils un nid ?',
  }),
  s('[qui:Maman] ferme [quoi:la fenêtre] [pourquoi:parce qu’il pleut].', {
    qui: 'Qui ferme la fenêtre ?',
    quoi: 'Que ferme Maman ?',
    pourquoi: 'Pourquoi Maman ferme-t-elle la fenêtre ?',
  }),
  s('[qui:Lucas] range [quoi:ses jouets] [comment:très vite].', {
    qui: 'Qui range ses jouets ?',
    quoi: 'Que range Lucas ?',
    comment: 'Comment Lucas range-t-il ses jouets ?',
  }),
  s('[quand:Dimanche], [qui:Papi] a pêché [combien:deux] poissons [ou:dans la rivière].', {
    qui: 'Qui a pêché deux poissons ?',
    quand: 'Quand Papi a-t-il pêché des poissons ?',
    combien: 'Combien de poissons Papi a-t-il pêchés ?',
    ou: 'Où Papi a-t-il pêché ?',
  }),
  s('[qui:La tortue] avance [comment:tout doucement] [ou:dans l’herbe].', {
    qui: 'Qui avance dans l’herbe ?',
    comment: 'Comment la tortue avance-t-elle ?',
    ou: 'Où la tortue avance-t-elle ?',
  }),
  s('[qui:Jade] chante [quoi:une chanson] [quand:avant de dormir].', {
    qui: 'Qui chante une chanson ?',
    quoi: 'Que chante Jade ?',
    quand: 'Quand Jade chante-t-elle une chanson ?',
  }),
  s('[qui:Les élèves] mettent [quoi:leurs bottes] [pourquoi:parce que la cour est mouillée].', {
    qui: 'Qui met des bottes ?',
    quoi: 'Que mettent les élèves ?',
    pourquoi: 'Pourquoi les élèves mettent-ils leurs bottes ?',
  }),
  s('[qui:Le facteur] apporte [quoi:une lettre] [comment:en voiture].', {
    qui: 'Qui apporte une lettre ?',
    quoi: 'Qu’est-ce que le facteur apporte ?',
    comment: 'Comment le facteur apporte-t-il la lettre ?',
  }),
  s('[qui:Max] mange [ou:à la cantine] [quand:à midi].', {
    qui: 'Qui mange à la cantine ?',
    ou: 'Où Max mange-t-il à midi ?',
    quand: 'Quand Max mange-t-il à la cantine ?',
  }),
  s('[qui:Le lapin] grignote [quoi:une carotte] [ou:dans le jardin].', {
    qui: 'Qui grignote une carotte ?',
    quoi: 'Que grignote le lapin ?',
    ou: 'Où le lapin grignote-t-il une carotte ?',
  }),
  s('[quand:Samedi], [qui:Rayan] a invité [combien:cinq] amis [ou:chez lui].', {
    qui: 'Qui a invité cinq amis ?',
    quand: 'Quand Rayan a-t-il invité ses amis ?',
    combien: 'Combien d’amis Rayan a-t-il invités ?',
    ou: 'Où Rayan a-t-il invité ses amis ?',
  }),
  s('[qui:Le bébé] rit [ou:dans son bain] [pourquoi:parce que le chiot lui lèche la main].', {
    qui: 'Qui rit dans son bain ?',
    ou: 'Où le bébé rit-il ?',
    pourquoi: 'Pourquoi le bébé rit-il ?',
  }),
  s('[qui:Les pompiers] arrivent [comment:très vite] [pourquoi:parce qu’il y a un incendie].', {
    qui: 'Qui arrive très vite ?',
    comment: 'Comment les pompiers arrivent-ils ?',
    pourquoi: 'Pourquoi les pompiers arrivent-ils ?',
  }),
  s('[quand:L’hiver], [qui:l’ours] dort [ou:dans sa grotte].', {
    qui: 'Qui dort dans sa grotte ?',
    quand: 'Quand l’ours dort-il dans sa grotte ?',
    ou: 'Où l’ours dort-il l’hiver ?',
  }),
  s('[quand:Le matin], [qui:Arthur] traverse la rue [comment:en donnant la main à sa maman].', {
    qui: 'Qui traverse la rue ?',
    quand: 'Quand Arthur traverse-t-il la rue ?',
    comment: 'Comment Arthur traverse-t-il la rue ?',
  }),
  s('[qui:Mila] a cueilli [combien:dix] fraises [ou:dans le potager].', {
    qui: 'Qui a cueilli dix fraises ?',
    combien: 'Combien de fraises Mila a-t-elle cueillies ?',
    ou: 'Où Mila a-t-elle cueilli des fraises ?',
  }),
  s('[qui:Le maître] ouvre [quoi:la porte] [comment:avec une grosse clé].', {
    qui: 'Qui ouvre la porte ?',
    quoi: 'Qu’est-ce que le maître ouvre ?',
    comment: 'Comment le maître ouvre-t-il la porte ?',
  }),
  s('[quand:Demain], [qui:la classe] partira [ou:à la ferme] [comment:en car].', {
    qui: 'Qui partira à la ferme ?',
    quand: 'Quand la classe partira-t-elle à la ferme ?',
    ou: 'Où la classe partira-t-elle demain ?',
    comment: 'Comment la classe partira-t-elle à la ferme ?',
  }),
  s('[qui:Paul] boit [quoi:un grand verre d’eau] [pourquoi:parce qu’il a soif].', {
    qui: 'Qui boit un grand verre d’eau ?',
    quoi: 'Que boit Paul ?',
    pourquoi: 'Pourquoi Paul boit-il un grand verre d’eau ?',
  }),
  s('[qui:Les poules] picorent [quoi:des graines] [ou:dans la cour de la ferme].', {
    qui: 'Qui picore des graines ?',
    quoi: 'Que picorent les poules ?',
    ou: 'Où les poules picorent-elles des graines ?',
  }),
  s('[qui:Ma sœur] a [combien:quatre] dents de lait [pourquoi:parce qu’elle est encore petite].', {
    qui: 'Qui a quatre dents de lait ?',
    combien: 'Combien de dents de lait ma sœur a-t-elle ?',
    pourquoi: 'Pourquoi ma sœur n’a-t-elle que quatre dents ?',
  }),
];

export interface Group {
  qword: QWord;
  /** Tel qu'il est écrit dans la phrase. */
  text: string;
}

/** Les morceaux de la phrase qui répondent à une question, dans l'ordre. */
export function groupsOf(sentence: QSentence): Group[] {
  return [...sentence.text.matchAll(/\[(\w+):([^\]]+)\]/g)].map((m) => ({
    qword: m[1] as QWord,
    text: m[2]!,
  }));
}

/** La phrase sans les crochets. */
export const plainText = (sentence: QSentence) => sentence.text.replace(/\[\w+:([^\]]+)\]/g, '$1');

/** Les prénoms (et Papa, Mamie…) gardent leur majuscule hors de la phrase. */
const KEEP_CAPITAL =
  /^(Léo|Lina|Papa|Tom|Mamie|Zoé|Hugo|Sami|Nina|Inès|Lucas|Papi|Jade|Max|Rayan|Arthur|Mila|Paul|Maman)(?=[\s,]|$)/;

/** Un morceau montré seul : « hier soir », mais « Léo ». */
export const alone = (text: string) =>
  KEEP_CAPITAL.test(text) ? text : text[0]!.toLowerCase() + text.slice(1);

/**
 * Les mots de la phrase à toucher : un morceau-réponse est un seul bouton (« dans la cuisine »),
 * les autres mots un bouton chacun ; la ponctuation ne se touche pas.
 */
export function sentenceTokens(sentence: QSentence): {
  tokens: WordToken[];
  qwords: (QWord | null)[];
} {
  const tokens: WordToken[] = [];
  const qwords: (QWord | null)[] = [];
  for (const m of sentence.text.matchAll(/\[(\w+):([^\]]+)\]|([^\s[\],.!?]+)|([,.!?])/g)) {
    if (m[1]) {
      tokens.push({ text: m[2]! });
      qwords.push(m[1] as QWord);
    } else if (m[3]) {
      tokens.push({ text: m[3] });
      qwords.push(null);
    } else {
      tokens.push({ text: m[4]!, selectable: false, glue: true });
      qwords.push(null);
    }
  }
  return { tokens, qwords };
}
