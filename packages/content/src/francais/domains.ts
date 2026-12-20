import type { Domain, LessonBlock, Notion } from '@app/core';
import { MOMENT_LABEL, MOMENTS } from './lib/conjugaison';
import { MOMENT_COLOR, PINK } from './lib/couleurs';
import { CLASS_DICTATIONS, classDictationNotion } from './lib/dictee-classe';
import { PAIRS, type HomophonePair } from './lib/homophones';
import { capitalize, indicatorsOf } from './lib/indicateurs';
import { A_COLORS, A_LESSON_GROUPS, A_NOTION } from './lib/lettre-a';
import { E_COLORS, E_NOTION } from './lib/lettre-e';
import { ENTRE_LES_LIGNES_NOTION } from './lib/entre-les-lignes';
import { QUESTION_TEXT_NOTION } from './lib/petits-textes';
import { QUESTION_STORY_NOTION, WHY_NOTION } from './lib/textes-questions';
import { Q, QUESTION_SENTENCE_NOTION, QUESTION_WORDS_NOTION, QWORDS } from './lib/questions';
import { ETRE_AVOIR_NOTION, FORMS as ETRE_AVOIR_FORMS } from './lib/etre-avoir';
import { TROUVER_VERBE_NOTION } from './lib/trouver-verbe';
import { P_LESSON_GROUPS, P_NOTION } from './lib/lettre-p';
import { ALLER_NOTION } from './lib/premier-groupe';
import { COMMON_PICK, DETERMINANT_NOTION, NOM_NOTION, PROPER_PICK } from './lib/nom-determinant';
import { RULE_TEXT } from './lib/pluriel';

export const domains: Domain[] = [
  { id: 'francais.conjugaison', subject: 'francais', title: 'Conjugaison', icon: '⏳', order: 1 },
  { id: 'francais.grammaire', subject: 'francais', title: 'Grammaire', icon: '🧱', order: 2 },
  { id: 'francais.orthographe', subject: 'francais', title: 'Orthographe', icon: '✏️', order: 3 },
  { id: 'francais.vocabulaire', subject: 'francais', title: 'Vocabulaire', icon: '📚', order: 4 },
  { id: 'francais.oral', subject: 'francais', title: 'Langage oral', icon: '👂', order: 5 },
  { id: 'francais.lecture', subject: 'francais', title: 'Lecture', icon: '👀', order: 6 },
];

// Lecture : lire seul un texte, et le comprendre.
const LECTURE_LESSON: LessonBlock[] = [
  'Pour bien comprendre un texte, je le **lis en entier** une première fois, tranquillement.',
  'Ensuite, je lis la **question** et je **cherche dans le texte** la phrase qui donne la réponse. Le texte reste là : je peux le **relire** autant que je veux !',
  'Les **mots de la question** m’aident : souvent, ils sont aussi dans la phrase du texte.',
  {
    kind: 'example',
    lines: [
      '*Zoé va à la plage __avec sa maman__.*',
      'Avec qui Zoé va-t-elle à la plage ? → **avec sa maman**',
    ],
  },
  'Pour un **pourquoi ?**, la réponse n’est pas toujours écrite : je **réfléchis** avec ce que j’ai lu.',
];

// Langage oral : écouter une histoire lue, et la comprendre.
const ECOUTE_LESSON: LessonBlock[] = [
  'Pour bien comprendre une histoire, je l’**écoute jusqu’au bout**, sans me presser. Je peux la **réécouter** autant de fois que je veux.',
  'Pendant que j’écoute, je me pose des **questions** :',
  {
    kind: 'table',
    columns: [
      {
        title: 'je me demande',
        cells: ['**Qui ?**', '**Où ?**', '**Quand ?**', '**Quoi ?**', '**Pourquoi ?**'],
      },
      {
        title: 'je cherche',
        cells: ['les personnages', 'l’endroit', 'le moment', 'ce qui se passe', 'la raison'],
      },
    ],
  },
  {
    kind: 'example',
    lines: [
      '*Dans « Boucle d’or et les trois ours » :*',
      '**Qui ?** Boucle d’or et les trois ours.',
      '**Où ?** Dans une maison, au milieu de la forêt.',
      '**Quand ?** Un matin.',
      '**Pourquoi** les ours vont-ils se promener ? La soupe est trop chaude.',
    ],
  },
  'Pour un **pourquoi ?**, l’histoire ne dit pas toujours la réponse : je **réfléchis** avec ce que j’ai entendu.',
  {
    kind: 'example',
    lines: [
      '*Boucle d’or voit les trois ours et saute par la fenêtre.*',
      'Pourquoi ? → Elle a **peur** des ours.',
    ],
  },
  'Pour remettre l’histoire **dans l’ordre**, je cherche ce qui se passe **au début**, puis **ensuite**, et **à la fin**. Les petits mots m’aident : *d’abord, puis, soudain, le lendemain, enfin*.',
];

// CONJ 1 : le verbe, forme infinitive et conjuguée.
const CONJ1_LESSON: LessonBlock[] = [
  'Le **verbe à l’infinitif** est le verbe « tout seul », comme dans le dictionnaire. On peut dire « il faut… » devant lui : il faut *chanter*.',
  'Le **verbe conjugué** change selon la personne et le moment. Devant lui, il y a une personne : je, tu, il, Léa, les enfants…',
  {
    kind: 'table',
    columns: [
      { title: 'à l’infinitif', color: PINK[0]!.color, cells: ['chanter', 'finir', 'prendre'] },
      { title: 'conjugué', cells: ['je chante', 'nous finissons', 'tu prendras'] },
    ],
  },
  'Dans une phrase, je **souligne** le verbe conjugué :',
  { kind: 'example', lines: ['*Les enfants __plongent__ dans la piscine.*'] },
  'Pour trouver l’infinitif, je dis « il faut… » :',
  {
    kind: 'example',
    lines: ['nous plongeons → il faut **plonger**', 'tu finis → il faut **finir**'],
  },
];

// CONJ 2 : les temps, passé, présent, futur (la frise et le tableau de la fiche de l'école).
const CONJ2_LESSON: LessonBlock[] = [
  'Dans une phrase, le **verbe conjugué** indique le **moment** où se passe l’action.',
  {
    kind: 'timeline',
    steps: [
      {
        title: 'passé',
        color: MOMENT_COLOR.passe,
        text: 'ce qui s’est passé **AVANT** : *L’année dernière, j’__allais__ à l’école.*',
      },
      {
        title: 'présent',
        color: MOMENT_COLOR.present,
        text: 'ce qui se passe **MAINTENANT** : *Aujourd’hui, je __vais__ à l’école.*',
      },
      {
        title: 'futur',
        color: MOMENT_COLOR.futur,
        text: 'ce qui se passera **APRÈS** : *Demain, j’__irai__ à l’école.*',
      },
    ],
  },
  'Pour connaître le temps d’une action, je repère le **temps du verbe** : *il chantait* → on dit « hier il chantait » → passé.',
  'Je repère aussi les **indicateurs de temps** :',
  {
    kind: 'table',
    columns: MOMENTS.map((m) => ({
      title: MOMENT_LABEL[m],
      color: MOMENT_COLOR[m],
      cells: indicatorsOf(m, true).map((i) => i.text.replace("'", '’')),
    })),
  },
];

// Leçon « La phrase » du cahier.
const PHRASE_LESSON: LessonBlock[] = [
  'Une **phrase** est une suite de mots qui **veut dire quelque chose** : elle a un **sens**.',
  'Elle commence par une **MAJUSCULE** et se termine par un **point**.',
  { kind: 'example', lines: ['*__J__e vais à la piscine__.__*'] },
  'Attention : l’**ordre des mots** compte ! Quand les mots sont mélangés, la phrase ne veut plus rien dire.',
  {
    kind: 'example',
    lines: [
      '*Aujourd’hui mange une je glace.* → ce n’est pas une phrase',
      '*Aujourd’hui je mange une glace.* → c’est une phrase',
    ],
  },
];

// Leçon « Le nom » du cahier : nom propre, nom commun.
const NOM_LESSON: LessonBlock[] = [
  'Un **nom** est un mot qui désigne une **personne**, un **animal**, une **chose** ou un **lieu**.',
  {
    kind: 'table',
    columns: [
      {
        title: 'noms propres',
        color: PROPER_PICK.color,
        cells: [
          'des **lieux** particuliers : villes, pays, départements…',
          '*France, Paris, Haute-Savoie*',
          'des **personnes** : prénom, nom de famille',
          '*Jules Dupont*',
        ],
      },
      {
        title: 'noms communs',
        color: COMMON_PICK.color,
        cells: [
          'des personnes, des animaux, des choses ou des lieux **en général**',
          '*un train, une tortue, la piscine*',
        ],
      },
    ],
  },
  'Les indices pour les reconnaître :',
  {
    kind: 'list',
    items: [
      'Les **noms propres** prennent une **majuscule**, même au milieu de la phrase. Ils sont **invariables**.',
      'Les **noms communs** sont **précédés d’un déterminant** : un, une, des, le, la, les…',
    ],
  },
  { kind: 'example', lines: ['*Le __chat__ de __Léa__ dort sur le __canapé__.*'] },
];

// Leçon « Le déterminant » du cahier.
const DETERMINANT_LESSON: LessonBlock[] = [
  'Le **déterminant** est un petit mot qui est toujours placé **devant le nom**.',
  { kind: 'example', lines: ['**le** chat – **les** enfants – **un** jouet – **une** étagère'] },
  'Les **articles** sont les déterminants que l’on utilise le plus : **le, la, les, l’, un, une, des**.',
  'Le déterminant permet de savoir si le nom est **masculin** ou **féminin**, et s’il est **singulier** ou **pluriel** :',
  {
    kind: 'table',
    columns: [
      { title: 'le nom est', cells: ['masculin', 'féminin', 'pluriel'] },
      { title: 'le, la, les', cells: ['**le** chat', '**la** fleur', '**les** chats'] },
      { title: 'un, une, des', cells: ['**un** chat', '**une** fleur', '**des** fleurs'] },
    ],
  },
  'Attention : devant un nom qui commence par une **voyelle**, « le » et « la » se transforment en **l’** :',
  { kind: 'example', lines: ['le arbre ❌ → **l’**arbre ✅', '**l’**école, **l’**enfant'] },
];

// Leçon « La ponctuation » du cahier.
const PONCTUATION_LESSON: LessonBlock[] = [
  'Les **points** disent **comment lire** la phrase : où faire une pause, et si la voix **descend** ou **monte**.',
  {
    kind: 'list',
    items: [
      '**.** Le **point** : la phrase **donne une information**. La voix descend. *Tom lit un livre.*',
      '**!** Le **point d’exclamation** : pour un **ordre** ou une **émotion** (joie, surprise, peur…). *Waouh, quel beau dessin !*',
      '**?** Le **point d’interrogation** : la phrase **pose une question**. La voix monte. *Où est mon cartable ?*',
    ],
  },
];

// Leçon « Les familles de mots » du cahier.
const FAMILLES_LESSON: LessonBlock[] = [
  'Une **famille de mots**, ce sont tous les mots fabriqués à partir d’un **même mot**. Ils font penser à la **même idée**.',
  'Les mots d’une même famille ont une **partie commune** :',
  {
    kind: 'example',
    lines: [
      '**jardin** → **jardin**ier, **jardin**er, **jardin**age',
      '**nage** → **nage**ur, **nage**oire',
    ],
  },
  'On fabrique les mots de la famille en **ajoutant des lettres** au début ou à la fin du mot :',
  {
    kind: 'example',
    lines: [
      'à la fin : fleur → fleur__iste__, fleur__ir__',
      'au début : faire → __dé__faire, __re__faire',
      'au début et à la fin : terre → __at__terr__ir__',
    ],
  },
  'La plus grande partie commune à tous les mots de la famille s’appelle le **radical** :',
  {
    kind: 'example',
    lines: ['__mont__er, __mont__agne, __mont__agnard → le radical est **mont**'],
  },
  'Attention aux mots qui **se ressemblent** sans avoir la **même idée** : ils ne sont pas de la famille !',
  {
    kind: 'example',
    lines: [
      '*loin* → éloigner ✅ ; *loi* ❌ (une loi, ce n’est pas loin)',
      '*jardin* → jardinier ✅ ; *pelle* ❌ (on s’en sert au jardin, mais pas de partie commune)',
    ],
  },
];

/** La leçon d'une paire d'homophones : l'astuce de chaque mot, et un exemple de chacun. */
function homophoneLesson(pair: HomophonePair): LessonBlock[] {
  const [a, b] = pair.words;
  const example = (word: 0 | 1) => {
    const sentence = pair.sentences[word][0]!.replace('{N}', 'Léa').replace('{M}', 'Tom');
    const form = sentence.startsWith('___') ? capitalize(pair.words[word]) : pair.words[word];
    return sentence.replace('___', `**${form}**`);
  };
  return [
    `« ${a} » et « ${b} » se disent pareil, mais ne s’écrivent pas pareil. Pour choisir, j’essaie de remplacer par un autre mot :`,
    { kind: 'list', items: [...pair.tips] },
    { kind: 'example', lines: [example(0), example(1)] },
  ];
}

const homophoneNotion = (pair: HomophonePair): Notion => ({
  id: `francais.orthographe.${pair.id}`,
  domain: 'francais.orthographe',
  title: `« ${pair.words[0]} » ou « ${pair.words[1]} »`,
  grades: ['CE1'],
  competence: `Choisir entre « ${pair.words[0]} » et « ${pair.words[1]} ».`,
  lesson: homophoneLesson(pair),
});

const PLURIEL_LESSON: LessonBlock[] = [
  'Le **singulier**, c’est **un seul** : un chat, la fleur. Le **pluriel**, c’est **plusieurs** : des chats, les fleurs.',
  'Le petit mot devant le nom m’aide : un, une, le, la, mon… pour un seul ; des, les, mes, deux… pour plusieurs.',
  {
    kind: 'table',
    columns: [
      { title: 'singulier', color: '#e3f2fd', cells: ['un chat', 'un gâteau', 'une souris'] },
      {
        title: 'pluriel',
        color: '#fce4ec',
        cells: ['des chat**s**', 'des gâteau**x**', 'des souris'],
      },
    ],
  },
  { kind: 'list', items: [RULE_TEXT.s, RULE_TEXT.x, RULE_TEXT.same] },
  `Au CE2 : ${RULE_TEXT.aux.charAt(0).toLowerCase()}${RULE_TEXT.aux.slice(1)} (un cheval → des chevaux)`,
];

const ACCORD_LESSON: LessonBlock[] = [
  'Dans un groupe de mots, le petit mot, le nom et l’adjectif **vont ensemble**.',
  'S’il y en a **plusieurs**, ils prennent tous la marque du pluriel :',
  {
    kind: 'example',
    lines: [
      'un ballon rouge → des ballon**s** rouge**s**',
      'une petite fleur → les petite**s** fleur**s**',
    ],
  },
];

const DICTEE_LESSON: LessonBlock[] = [
  'Pour bien écrire sous la dictée :',
  {
    kind: 'list',
    ordered: true,
    items: [
      'j’**écoute** le mot ou la phrase (je peux réécouter) ;',
      'je le **redis** dans ma tête et j’écoute **chaque son** : [ou], [on], [an], [oi]… ;',
      'j’**écris** un mot dans chaque case ;',
      'je **relis** : les accents, la majuscule au début de la phrase.',
    ],
  },
  {
    kind: 'example',
    lines: ['[on] : un ball**on**, un bonb**on**', '[oi] : un r**oi**, une ét**oi**le'],
  },
];

const ALPHABET_LESSON: LessonBlock[] = [
  'Dans le dictionnaire, les mots sont rangés dans l’**ordre alphabétique** : a b c d e f g h i j k l m n o p q r s t u v w x y z.',
  'Je regarde la **1re lettre** : *chat* est avant *lapin*, car c est avant l.',
  'Si la 1re lettre est la même, je regarde la **2e lettre** : *balle* est avant *bille*, car a est avant i.',
  { kind: 'example', lines: ['avion – chat – lapin – zèbre', 'balle – bébé – bille – bol'] },
];

// D'après la fiche « Vocabulaire : Donner le synonyme d'un mot ».
const SYNONYMES_LESSON: LessonBlock[] = [
  'Des **synonymes** sont des mots qui ont **le même sens** ou un **sens proche**. Je peux remplacer l’un par l’autre dans une phrase.',
  { kind: 'example', lines: ['Maman **mange** un gâteau.', 'Papa **déguste** un gâteau.'] },
  'Des synonymes ont toujours **la même nature** :',
  {
    kind: 'list',
    items: [
      'des **noms** : un docteur / un médecin',
      'des **verbes** : marcher / avancer',
      'des **adjectifs** : beau / joli',
      'des **mots invariables** : après / puis',
    ],
  },
  'Dans un texte, j’utilise les synonymes pour **éviter les répétitions**.',
  {
    kind: 'example',
    lines: ['Léa est **contente**. Elle est **heureuse** d’aller à la plage.'],
  },
  'Je peux trouver des synonymes dans le **dictionnaire**.',
  {
    kind: 'example',
    lines: ['Paul est un garçon **amusant**.', 'J’ai beaucoup de copains **drôles**.'],
  },
];

// La lettre T, d'après la fiche de la dictée 4 de la classe.
const LETTRE_T_LESSON: LessonBlock[] = [
  'La lettre **t** ne se prononce pas toujours de la même façon :',
  {
    kind: 'table',
    columns: [
      { title: 'j’entends [t]', color: '#e3f2fd', cells: ['une car**t**e', 'l’his**t**oire'] },
      { title: 'j’entends [s]', color: '#fce4ec', cells: ['la pollu**t**ion', 'spa**t**ial'] },
      { title: 'je ne l’entends pas', color: '#eeeeee', cells: ['souven**t**', 'le spor**t**'] },
    ],
  },
  'Devant **-ion**, **-ie**, **-iel**, **-ial**, le t se dit souvent [s] : une émotion, la patience.',
  'À la fin d’un mot, le t est souvent **muet**. Pour le trouver, je cherche un mot de la même famille, ou le féminin :',
  {
    kind: 'example',
    lines: [
      'sauter → un sau**t** ; chanter → un chan**t**',
      'petite → peti**t** ; forte → for**t**',
    ],
  },
];

// La lettre D, d'après ORTHO 5 et la fiche de la dictée 5 de la classe.
const LETTRE_D_LESSON: LessonBlock[] = [
  'La lettre **d** se prononce [d] presque toujours… sauf à la fin de beaucoup de mots :',
  {
    kind: 'table',
    columns: [
      {
        title: 'j’entends [d]',
        color: '#e3f2fd',
        cells: [
          'un **d**ragon, **d**emain',
          'un ca**d**eau, mala**d**e',
          'le su**d**, un plai**d**',
        ],
      },
      { title: 'dd', color: '#fff3e0', cells: ['une a**dd**ition'] },
      {
        title: 'je ne l’entends pas',
        color: '#eeeeee',
        cells: ['un lézar**d**, un pie**d**', 'gran**d**, froi**d**', 'je pren**d**s, il ven**d**'],
      },
    ],
  },
  'Pour savoir s’il y a un **d muet** à la fin, je cherche le **féminin** ou un mot de la **même famille** : on y entend le d.',
  {
    kind: 'example',
    lines: [
      'grande → gran**d** ; froide → froi**d**',
      'bavarder → bavar**d** ; regarder → un regar**d**',
    ],
  },
  'Les verbes en **-dre** gardent leur d : je pren**d**s, tu appren**d**s, il ven**d**, elle atten**d**.',
];

// CONJ 3 : « Le présent de l'indicatif des verbes du premier groupe ».
const PRESENT_ER_LESSON: LessonBlock[] = [
  'Les verbes du **1er groupe** sont les verbes qui se terminent par **-er** à l’infinitif : *jouer, sauter, préparer, ranger…*',
  'Attention : *aller* finit par -er, mais il n’est pas du 1er groupe.',
  'Pour conjuguer un verbe, je trouve le **radical** (j’enlève -er), puis j’ajoute la **terminaison** :',
  { kind: 'example', lines: ['jouer → **jou** / er → nous **jou**__ons__'] },
  'Au **présent**, les terminaisons du 1er groupe sont toujours les mêmes :',
  {
    kind: 'table',
    columns: [
      { title: 'personne', cells: ['je', 'tu', 'il, elle, on', 'nous', 'vous', 'ils, elles'] },
      {
        title: 'terminaison',
        color: MOMENT_COLOR.present,
        cells: ['-**e**', '-**es**', '-**e**', '-**ons**', '-**ez**', '-**ent**'],
      },
      {
        title: 'jouer',
        cells: [
          'je jou**e**',
          'tu jou**es**',
          'il jou**e**',
          'nous jou**ons**',
          'vous jou**ez**',
          'ils jou**ent**',
        ],
      },
    ],
  },
  {
    kind: 'example',
    lines: [
      'je saut**e** ; tu prépar**es** ; elle rang**e**',
      'nous donn**ons** ; vous gagn**ez** ; ils conjugu**ent**',
    ],
  },
  'Devant une **voyelle** (a, e, i, o, u) ou un h muet, **je** devient **j’** : **j’**adore, **j’**habite.',
  'Je fais **attention au son** avec les verbes en **-ger** et **-cer** : devant -ons, je garde le son.',
  {
    kind: 'example',
    lines: [
      'manger → nous mang**e**ons (sans le e, on lirait « mangon »)',
      'commencer → nous commen**ç**ons (sans le ç, on lirait « commenkon »)',
    ],
  },
];

// La lettre A, d'après ORTHO 7 et la fiche de la dictée 7 de la classe.
const LETTRE_A_LESSON: LessonBlock[] = [
  'Toute seule, la lettre **a** fait le son **[a]**, même avec un accent :',
  {
    kind: 'table',
    columns: A_LESSON_GROUPS.slice(0, 3).map(({ label, words }) => ({
      title: label,
      color: A_COLORS.a.color,
      cells: words.map((w) => w.replace(/[aâà]/, (m) => `**${m}**`)),
    })),
  },
  'Avec d’autres lettres, elle fait **d’autres sons** :',
  {
    kind: 'list',
    items: [
      '**au**, **eau** font [o] : un pré**au**, **au**ssi, un agn**eau**',
      '**ai** fait [è] : **ai**mer, du l**ai**t, une m**ai**son',
      '**ail**, **aille** font [aj] : un port**ail**, du trav**ail**, une bat**aille**',
      '**an**, **am** font [an] : m**an**ger, bl**an**c, une **am**poule',
      '**ain**, **aim** font [in] : du p**ain**, une m**ain**, la f**aim**',
    ],
  },
  'Devant **m**, **b** et **p**, on écrit **am** : une **am**poule, une j**am**be, une l**am**pe.',
];

// La lettre E, d'après ORTHO 8.
const LETTRE_E_LESSON: LessonBlock[] = [
  'La lettre **e** fait plusieurs sons. Toute seule ou avec un accent :',
  {
    kind: 'table',
    columns: [
      { title: '[e]', color: E_COLORS.e.color, cells: ['le r**e**nard'] },
      {
        title: '[é]',
        color: E_COLORS.é.color,
        cells: ['le march**é**', 'ch**ez**', 'chant**er**'],
      },
      {
        title: '[è]',
        color: E_COLORS.è.color,
        cells: ['la f**è**ve, la f**ê**te', 'No**ë**l', 'la n**ei**ge, le robin**et**'],
      },
      { title: 'muet', color: E_COLORS.muet.color, cells: ['la laitu**e**'] },
    ],
  },
  'Avec d’autres lettres, elle fait **d’autres sons** :',
  {
    kind: 'list',
    items: [
      '**eau** fait [o] : b**eau**',
      '**en**, **em** font [an] : l**en**t, **em**baller',
      '**eu**, **œu** font [eu] : le f**eu**, un **œu**f',
      '**ein** fait [in] : pl**ein**',
    ],
  },
  'Pour le son [é] à la fin d’un mot : **-er** pour un verbe à l’infinitif (il faut chant**er**), **-ez** avec vous (vous chant**ez**).',
  'Devant **m**, **b** et **p**, on écrit **em** : **em**baller, le t**em**ps, **em**porter.',
];

// Trouver le verbe conjugué dans une phrase : la forme négative et le changement de temps.
const TROUVER_VERBE_LESSON: LessonBlock[] = [
  'Je peux utiliser plusieurs techniques pour **identifier le verbe** dans une phrase.',
  '**Mettre la phrase à la forme négative.** Le verbe est entre « **ne** » et « **pas** », comme entre des **lunettes** :',
  { kind: 'example', lines: ['Le chat dort. → Le chat **ne** __dort__ **pas**.'] },
  'Devant une voyelle, « ne » devient « n’ » : *Léa n’aime pas le chocolat.*',
  '**Changer le temps de la phrase.** Le verbe est le mot qui **change** :',
  { kind: 'example', lines: ['Le chat __dort__. → Le chat __dormira__.'] },
  'Je peux utiliser les indicateurs de temps pour changer le temps de la phrase : **hier**, **demain**, **aujourd’hui**.',
  {
    kind: 'example',
    lines: [
      'Le chat __dort__ sur le coussin.',
      '**Hier**, le chat __dormait__ sur le coussin.',
      '**Demain**, le chat __dormira__ sur le coussin.',
    ],
  },
];

// Le verbe aller au présent (dictée 7 : « la classe va, les enfants vont »).
const ALLER_LESSON: LessonBlock[] = [
  'Le verbe **aller** finit par -er, mais il ne se conjugue **pas** comme les verbes du 1er groupe :',
  {
    kind: 'table',
    columns: [
      { title: 'personne', cells: ['je', 'tu', 'il, elle, on', 'nous', 'vous', 'ils, elles'] },
      {
        title: 'aller',
        color: MOMENT_COLOR.present,
        cells: ['**vais**', '**vas**', '**va**', '**allons**', '**allez**', '**vont**'],
      },
    ],
  },
  'Pour choisir entre **va** et **vont**, je regarde le **sujet** : un seul → **va**, plusieurs → **vont**.',
  {
    kind: 'example',
    lines: [
      'Lila **va** en Asie. (Lila → elle)',
      'Tao et Lila **vont** au Tibet. (Tao et Lila → ils)',
      'La classe **va** en voyage : *la classe*, c’est un seul groupe.',
    ],
  },
];

// Leçon CONJ 4 : le présent de l'indicatif des verbes être et avoir.
const ETRE_AVOIR_LESSON: LessonBlock[] = [
  'Les verbes **être** et **avoir** sont des verbes du **3e groupe**. Ils ne se conjuguent pas comme les verbes en -er : j’apprends leur conjugaison **par cœur**.',
  {
    kind: 'table',
    columns: [
      { title: 'personne', cells: ['je (j’)', 'tu', 'il, elle, on', 'nous', 'vous', 'ils, elles'] },
      {
        title: 'être',
        color: MOMENT_COLOR.present,
        cells: ETRE_AVOIR_FORMS.être.map((f) => `**${f}**`),
      },
      {
        title: 'avoir',
        color: MOMENT_COLOR.present,
        cells: ETRE_AVOIR_FORMS.avoir.map((f) => `**${f}**`),
      },
    ],
  },
  'Devant **ai**, **je** devient **j’** : **j’ai**.',
  'Attention à ne pas les confondre :',
  {
    kind: 'example',
    lines: [
      'tu **es** (être) / tu **as** (avoir)',
      'il **est** (être) / il **a** (avoir)',
      'ils **sont** (être) / ils **ont** (avoir)',
    ],
  },
];

// Fiche de lecture 1A « Apprendre à lire entre les lignes ».
const ENTRE_LES_LIGNES_LESSON: LessonBlock[] = [
  'Les **personnages** d’une scène, ce sont ceux qui sont **là**. Attention : on parle parfois de personnes qui ne sont **pas là** !',
  {
    kind: 'example',
    lines: [
      'Ludovic est à table avec sa maman et son papa : **3 personnages**.',
      '« Julie et Arthur t’attendent » : Julie et Arthur ne sont **pas** à table.',
    ],
  },
  'Dans un **dialogue**, le **tiret –** montre qu’un personnage parle. Des petits mots disent **qui parle** : *dit sa maman*, *ajoute son papa*, *demande Zoé*. Quand il n’y en a pas, c’est encore **le même personnage** qui parle, ou celui à qui on **répond**.',
  'Le texte ne dit **pas tout**. Pour **lire entre les lignes**, je cherche des **indices** et je réfléchis : que **pense** le personnage ? quelle est la **vraie raison** ?',
  {
    kind: 'example',
    lines: [
      'Ludovic dit : « J’ai mal au ventre ! »',
      'Mais le mardi, il doit relire la leçon **au tableau** → il a **peur** d’aller à l’école.',
    ],
  },
];

// Comprendre les questions : les mots-questions, puis une méthode pour répondre.
const QUESTIONS_LESSON: LessonBlock[] = [
  'Chaque **mot-question** cherche une **sorte de réponse**. Si je sais ce que je cherche, je trouve plus facilement la réponse !',
  {
    kind: 'table',
    columns: [
      { title: 'la question', cells: QWORDS.map((w) => `${Q[w].icon} **${Q[w].label}**`) },
      { title: 'je cherche…', cells: QWORDS.map((w) => Q[w].seek) },
      {
        title: 'par exemple',
        cells: [
          'Léo, le chat',
          'une pomme',
          'dans la cuisine',
          'hier soir',
          'à vélo, lentement',
          'parce qu’il a faim',
          'trois',
        ],
      },
    ],
  },
  'Pour répondre à une question, je fais **4 gestes** :',
  {
    kind: 'list',
    items: [
      '1. Je lis la question et je **repère le mot-question**.',
      '2. Je me demande **ce que je cherche** : une personne ? un lieu ? un moment ?',
      '3. Je **retrouve la phrase** du texte qui en parle.',
      '4. Je **réponds** avec le morceau de la phrase qui convient.',
    ],
  },
  {
    kind: 'example',
    lines: [
      '*Hier soir, Léo a mangé une pomme dans la cuisine.*',
      '📍 **Où** Léo a-t-il mangé une pomme ? → je cherche un lieu → **dans la cuisine**',
      '⏰ **Quand** Léo a-t-il mangé une pomme ? → je cherche un moment → **hier soir**',
    ],
  },
];

// Comprendre les questions, étape 3 : sur un petit texte, retrouver la phrase et les pronoms.
const QUESTIONS_TEXTE_LESSON: LessonBlock[] = [
  'Dans un texte, la réponse n’est pas toujours dans la première phrase. Je cherche **la phrase qui parle de la question**, puis le morceau qui répond.',
  'Les petits mots **il**, **elle**, **ils**, **elles** (et aussi **lui**, **le**) **remplacent** un personnage déjà nommé. Pour savoir **qui c’est**, je regarde **la phrase d’avant**.',
  {
    kind: 'example',
    lines: [
      '1. Ce matin, **Léo** arrive à la plage avec sa sœur **Lina**.',
      '2. **Il** construit un château de sable. → **il**, c’est Léo.',
      '3. **Elle** ramasse des coquillages. → **elle**, c’est Lina.',
    ],
  },
  {
    kind: 'example',
    lines: [
      '📦 **Que** construit Léo ? → je cherche une chose.',
      'La phrase 2 dit « il » : c’est Léo ! → **un château de sable**',
    ],
  },
];

// Comprendre les questions, étape 4 : des questions avec d'autres mots, des réponses à deviner.
const QUESTIONS_HISTOIRE_LESSON: LessonBlock[] = [
  'Les questions n’utilisent pas toujours **les mêmes mots** que le texte. Je cherche la phrase qui **veut dire la même chose**.',
  {
    kind: 'example',
    lines: [
      '*Biscuit **dévore** sa gamelle en deux minutes.*',
      'Comment Biscuit **mange**-t-il ? → **très vite** (dévorer = manger très vite)',
    ],
  },
  'Parfois, la réponse **n’est pas écrite** dans le texte. Je cherche des **indices** et je réfléchis.',
  {
    kind: 'example',
    lines: ['*Tom a le ventre qui gargouille.*', 'Pourquoi ? → **parce qu’il a faim**'],
  },
];

// Répondre à « pourquoi ? » : les petits mots qui montrent la raison.
const POURQUOI_LESSON: LessonBlock[] = [
  'Pour répondre à 💡 **Pourquoi ?**, je cherche une **raison**. Je commence souvent ma réponse par **parce que**.',
  'Des petits mots m’aident à trouver la raison :',
  {
    kind: 'list',
    items: [
      'Après **parce que**, **car**, **comme**, **à cause de**, **grâce à** → voici la **raison**.',
      'Avec **alors**, **donc**, **c’est pourquoi** → la raison est **AVANT** ! Après, c’est ce qui arrive ensuite.',
    ],
  },
  {
    kind: 'example',
    lines: [
      '*Tom prend son parapluie **parce qu’il pleut**.*',
      '*Comme il neige, l’école est fermée.* → l’école est fermée **parce qu’il neige**',
      '*Il fait très froid, **alors** Zoé met son bonnet.* → Pourquoi Zoé met-elle son bonnet ? → **parce qu’il fait très froid**',
    ],
  },
];

// Lire des syllabes et des mots (l'entraînement à la lecture des fiches de dictée).
const DECODER_LESSON: LessonBlock[] = [
  'Pour lire une syllabe, je regarde **chaque lettre**, de **gauche à droite**, et je les **assemble** :',
  {
    kind: 'example',
    lines: ['d + r + on → **dron**', 'd + o + b → **dob** ; b + o + d → **bod**'],
  },
  'Attention aux lettres qui se ressemblent : **b** et **d** (le ventre du b regarde à droite, celui du d à gauche), **p** et **q**, **m** et **n**.',
  'L’**ordre** des lettres compte : *dar* et *rad* ne se lisent pas pareil !',
];

const CONTRAIRES_LESSON: LessonBlock[] = [
  'Des **contraires** sont des mots qui veulent dire **l’inverse**.',
  { kind: 'example', lines: ['chaud ≠ froid ; ouvrir ≠ fermer ; le jour ≠ la nuit'] },
  'Parfois, on fait le contraire en ajoutant un petit mot devant : **in**-, **im**- (devant p, b, m), **dé**-, **mal**-, **mé**-.',
  {
    kind: 'example',
    lines: ['possible → **im**possible ; faire → **dé**faire ; heureux → **mal**heureux'],
  },
];

export const notions: Notion[] = [
  {
    id: 'francais.conjugaison.infinitif-conjugue',
    domain: 'francais.conjugaison',
    title: 'Verbe à l’infinitif ou conjugué',
    grades: ['CE1'],
    competence: 'Distinguer verbes à l’infinitif et verbes conjugués.',
    lesson: CONJ1_LESSON,
  },
  {
    id: TROUVER_VERBE_NOTION,
    domain: 'francais.conjugaison',
    title: 'Trouver le verbe : ne… pas et changer le temps',
    grades: ['CE1'],
    competence: 'Identifier le verbe conjugué grâce à la forme négative ou au changement de temps.',
    lesson: TROUVER_VERBE_LESSON,
  },
  {
    id: 'francais.conjugaison.verbe-conjugue-phrase',
    domain: 'francais.conjugaison',
    title: 'Le verbe conjugué dans la phrase',
    grades: ['CE1'],
    competence: 'Identifier le verbe conjugué dans une phrase.',
    lesson: CONJ1_LESSON,
  },
  {
    id: 'francais.conjugaison.donner-infinitif',
    domain: 'francais.conjugaison',
    title: 'Donner l’infinitif',
    grades: ['CE1'],
    competence: 'Donner l’infinitif d’un verbe conjugué.',
    lesson: CONJ1_LESSON,
  },
  {
    id: 'francais.conjugaison.passe-present-futur',
    domain: 'francais.conjugaison',
    title: 'Passé, présent, futur',
    grades: ['CE1'],
    competence: 'Savoir ce que sont le passé, le présent et le futur.',
    lesson: CONJ2_LESSON,
  },
  {
    id: 'francais.conjugaison.indicateurs-temps',
    domain: 'francais.conjugaison',
    title: 'Les indicateurs de temps',
    grades: ['CE1'],
    competence: 'Repérer les indicateurs de temps.',
    lesson: CONJ2_LESSON,
  },
  {
    id: 'francais.conjugaison.temps-du-verbe',
    domain: 'francais.conjugaison',
    title: 'Le temps du verbe conjugué',
    grades: ['CE1'],
    competence: 'Reconnaître le temps grâce au verbe conjugué.',
    lesson: CONJ2_LESSON,
  },
  {
    id: 'francais.conjugaison.bon-temps',
    domain: 'francais.conjugaison',
    title: 'Utiliser le bon temps',
    grades: ['CE1'],
    competence: 'Utiliser le bon temps dans une phrase.',
    lesson: CONJ2_LESSON,
  },
  {
    id: 'francais.conjugaison.premier-groupe',
    domain: 'francais.conjugaison',
    title: 'Les verbes du 1er groupe',
    grades: ['CE1'],
    competence: 'Reconnaître les verbes du 1er groupe (infinitif en -er).',
    lesson: PRESENT_ER_LESSON,
  },
  {
    id: 'francais.conjugaison.radical-terminaison',
    domain: 'francais.conjugaison',
    title: 'Le radical et la terminaison',
    grades: ['CE1'],
    competence: 'Repérer le radical et la terminaison d’un verbe.',
    lesson: PRESENT_ER_LESSON,
  },
  {
    id: 'francais.conjugaison.present-er',
    domain: 'francais.conjugaison',
    title: 'Le présent des verbes en -er',
    grades: ['CE1'],
    competence: 'Conjuguer au présent les verbes du 1er groupe.',
    lesson: PRESENT_ER_LESSON,
  },
  {
    id: ALLER_NOTION,
    domain: 'francais.conjugaison',
    title: 'Le verbe aller au présent',
    grades: ['CE1'],
    competence: 'Conjuguer le verbe aller au présent.',
    lesson: ALLER_LESSON,
  },
  {
    id: ETRE_AVOIR_NOTION,
    domain: 'francais.conjugaison',
    title: 'Être et avoir au présent',
    grades: ['CE1'],
    competence: 'Conjuguer les verbes être et avoir au présent de l’indicatif.',
    lesson: ETRE_AVOIR_LESSON,
  },
  {
    id: 'francais.grammaire.phrase',
    domain: 'francais.grammaire',
    title: 'Reconnaître une phrase',
    grades: ['CE1'],
    competence: 'Reconnaître une phrase : elle a un sens, une majuscule et un point.',
    lesson: PHRASE_LESSON,
  },
  {
    id: 'francais.grammaire.ordre-mots',
    domain: 'francais.grammaire',
    title: 'Remettre les mots dans l’ordre',
    grades: ['CE1'],
    competence: 'Remettre les mots d’une phrase dans l’ordre.',
    lesson: PHRASE_LESSON,
  },
  {
    id: 'francais.grammaire.ponctuation',
    domain: 'francais.grammaire',
    title: 'La ponctuation',
    grades: ['CE1'],
    competence: 'Utiliser le point, le point d’exclamation et le point d’interrogation.',
    lesson: PONCTUATION_LESSON,
  },
  {
    id: NOM_NOTION,
    domain: 'francais.grammaire',
    title: 'Le nom : propre ou commun',
    grades: ['CE1'],
    competence: 'Identifier les noms, et distinguer noms propres et noms communs.',
    lesson: NOM_LESSON,
  },
  {
    id: DETERMINANT_NOTION,
    domain: 'francais.grammaire',
    title: 'Le déterminant',
    grades: ['CE1'],
    competence: 'Identifier le déterminant et choisir le bon déterminant devant un nom.',
    lesson: DETERMINANT_LESSON,
  },
  {
    id: 'francais.vocabulaire.familles',
    domain: 'francais.vocabulaire',
    title: 'Les familles de mots',
    grades: ['CE1'],
    competence: 'Trouver les mots d’une même famille.',
    lesson: FAMILLES_LESSON,
  },
  ...Object.values(PAIRS).map(homophoneNotion),
  {
    id: 'francais.orthographe.pluriel',
    domain: 'francais.orthographe',
    title: 'Le singulier et le pluriel',
    grades: ['CE1'],
    competence: 'Distinguer le singulier et le pluriel, et écrire un nom au pluriel.',
    lesson: PLURIEL_LESSON,
  },
  {
    id: 'francais.orthographe.accord',
    domain: 'francais.orthographe',
    title: 'L’accord dans le groupe de mots',
    grades: ['CE1'],
    competence: 'Accorder le nom et l’adjectif dans le groupe nominal.',
    lesson: ACCORD_LESSON,
  },
  {
    id: 'francais.orthographe.dictee',
    domain: 'francais.orthographe',
    title: 'La dictée',
    grades: ['CE1'],
    competence: 'Écrire sous la dictée des mots et des phrases courtes.',
    lesson: DICTEE_LESSON,
  },
  {
    id: 'francais.vocabulaire.ordre-alphabetique',
    domain: 'francais.vocabulaire',
    title: 'L’ordre alphabétique',
    grades: ['CE1'],
    competence: 'Ranger des mots dans l’ordre alphabétique.',
    lesson: ALPHABET_LESSON,
  },
  {
    id: 'francais.vocabulaire.synonymes',
    domain: 'francais.vocabulaire',
    title: 'Les synonymes',
    grades: ['CE1'],
    competence: 'Trouver un mot de même sens et de même nature, pour éviter les répétitions.',
    lesson: SYNONYMES_LESSON,
  },
  {
    id: 'francais.vocabulaire.contraires',
    domain: 'francais.vocabulaire',
    title: 'Les contraires',
    grades: ['CE1'],
    competence: 'Trouver le contraire d’un mot.',
    lesson: CONTRAIRES_LESSON,
  },
  {
    id: 'francais.orthographe.lettre-t',
    domain: 'francais.orthographe',
    title: 'La lettre t',
    grades: ['CE1'],
    competence: 'Savoir que la lettre t fait [t], [s], ou ne s’entend pas.',
    lesson: LETTRE_T_LESSON,
  },
  {
    id: 'francais.orthographe.lettre-d',
    domain: 'francais.orthographe',
    title: 'La lettre d',
    grades: ['CE1'],
    competence: 'Savoir que la lettre d fait [d], ou ne s’entend pas à la fin du mot.',
    lesson: LETTRE_D_LESSON,
  },
  {
    id: P_NOTION,
    domain: 'francais.orthographe',
    title: 'La lettre p',
    grades: ['CE1'],
    competence: 'Repérer la lettre p et reconnaître p, pp, ph et p muet.',
    lesson: [
      'La lettre **p** fait presque toujours le son **[p]** : au début, au milieu, et même parfois à la fin du mot (*un slip, stop*).',
      'Je regarde les lettres qui l’entourent : **pp** fait aussi [p], mais **ph** fait le son **[f]**.',
      {
        kind: 'table',
        columns: P_LESSON_GROUPS.slice(0, 3).map(({ label, color, words }) => ({
          title: label,
          color,
          cells: words.slice(0, 4),
        })),
      },
      'Parfois, le **p** ne s’entend pas : il est **muet** devant un **t**, ou à la **fin** du mot.',
      {
        kind: 'table',
        columns: P_LESSON_GROUPS.slice(3).map(({ label, color, words }) => ({
          title: label,
          color,
          cells: words.slice(0, 3),
        })),
      },
      'J’entends le [p] dans *une loupe*, mais il est muet dans *un loup*.',
    ],
  },
  {
    id: A_NOTION,
    domain: 'francais.orthographe',
    title: 'La lettre a',
    grades: ['CE1'],
    competence: 'Savoir que la lettre a fait [a], ou un autre son avec d’autres lettres.',
    lesson: LETTRE_A_LESSON,
  },
  {
    id: E_NOTION,
    domain: 'francais.orthographe',
    title: 'La lettre e',
    grades: ['CE1'],
    competence:
      'Savoir que la lettre e fait [e], [é], [è], qu’elle peut être muette, ou faire un autre son avec d’autres lettres.',
    lesson: LETTRE_E_LESSON,
  },
  ...CLASS_DICTATIONS.map(classDictationNotion),
  {
    id: 'francais.oral.comprendre-histoire',
    domain: 'francais.oral',
    title: 'Comprendre une histoire écoutée',
    grades: ['CP', 'CE1', 'CE2'],
    competence: 'Écouter pour comprendre un texte lu par un adulte.',
    lesson: ECOUTE_LESSON,
  },
  {
    id: 'francais.lecture.decoder',
    domain: 'francais.lecture',
    title: 'Lire les syllabes et les mots',
    grades: ['CP', 'CE1'],
    competence: 'Déchiffrer des syllabes et des mots.',
    lesson: DECODER_LESSON,
  },
  {
    id: QUESTION_WORDS_NOTION,
    domain: 'francais.lecture',
    title: 'Les mots-questions',
    grades: ['CE1'],
    competence:
      'Savoir ce que cherche chaque mot-question : qui, quoi, où, quand, comment, pourquoi, combien.',
    lesson: QUESTIONS_LESSON,
  },
  {
    id: QUESTION_SENTENCE_NOTION,
    domain: 'francais.lecture',
    title: 'Répondre à une question sur une phrase',
    grades: ['CE1'],
    competence: 'Trouver dans une phrase le morceau qui répond à une question.',
    lesson: QUESTIONS_LESSON,
  },
  {
    id: QUESTION_TEXT_NOTION,
    domain: 'francais.lecture',
    title: 'Répondre à une question sur un petit texte',
    grades: ['CE1'],
    competence:
      'Retrouver la phrase qui répond à une question, et savoir qui remplacent il, elle, ils.',
    lesson: QUESTIONS_TEXTE_LESSON,
  },
  {
    id: WHY_NOTION,
    domain: 'francais.lecture',
    title: 'Répondre à « pourquoi ? »',
    grades: ['CE1'],
    competence: 'Trouver la raison grâce aux mots parce que, car, comme, alors, donc.',
    lesson: POURQUOI_LESSON,
  },
  {
    id: QUESTION_STORY_NOTION,
    domain: 'francais.lecture',
    title: 'Répondre aux questions sur un texte',
    grades: ['CE1'],
    competence:
      'Répondre à des questions posées avec d’autres mots que le texte, ou dont la réponse se devine.',
    lesson: QUESTIONS_HISTOIRE_LESSON,
  },
  {
    id: 'francais.lecture.comprendre-texte',
    domain: 'francais.lecture',
    title: 'Comprendre un texte lu seul',
    grades: ['CP', 'CE1', 'CE2'],
    competence: 'Lire et comprendre un texte.',
    lesson: LECTURE_LESSON,
  },
  {
    id: ENTRE_LES_LIGNES_NOTION,
    domain: 'francais.lecture',
    title: 'Lire entre les lignes',
    grades: ['CE1', 'CE2'],
    competence:
      'Repérer les personnages et qui parle, et comprendre ce que le texte ne dit pas (inférences).',
    lesson: ENTRE_LES_LIGNES_LESSON,
  },
];
