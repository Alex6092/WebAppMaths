// Fichier généré par scripts/gen-registry.ts : ne pas modifier à la main.
import type { AnyPlugin, Domain, Notion } from '@app/core';

import plugin0 from './anglais/ecoute/histoires/plugin';
import plugin1 from './anglais/ecoute/salutations/plugin';
import plugin2 from './anglais/vocabulaire/animaux/plugin';
import plugin3 from './anglais/vocabulaire/couleurs/plugin';
import plugin4 from './anglais/vocabulaire/ecris-nombre/plugin';
import plugin5 from './anglais/vocabulaire/famille/plugin';
import plugin6 from './anglais/vocabulaire/jours/plugin';
import plugin7 from './anglais/vocabulaire/nombres/plugin';
import plugin8 from './emc/vie-classe/missions-delegues/plugin';
import plugin9 from './francais/conjugaison/analyse-verbe/plugin';
import plugin10 from './francais/conjugaison/change-temps/plugin';
import plugin11 from './francais/conjugaison/choisis-verbe/plugin';
import plugin12 from './francais/conjugaison/classe-etre-avoir/plugin';
import plugin13 from './francais/conjugaison/coche-temps/plugin';
import plugin14 from './francais/conjugaison/colorie-indicateurs/plugin';
import plugin15 from './francais/conjugaison/colorie-premier-groupe/plugin';
import plugin16 from './francais/conjugaison/colorie-verbes/plugin';
import plugin17 from './francais/conjugaison/complete-indicateur/plugin';
import plugin18 from './francais/conjugaison/complete-terminaison/plugin';
import plugin19 from './francais/conjugaison/conjugue-present/plugin';
import plugin20 from './francais/conjugaison/definition-temps/plugin';
import plugin21 from './francais/conjugaison/donne-infinitif/plugin';
import plugin22 from './francais/conjugaison/entoure-indicateur/plugin';
import plugin23 from './francais/conjugaison/etre-avoir-present/plugin';
import plugin24 from './francais/conjugaison/mets-negation/plugin';
import plugin25 from './francais/conjugaison/nous-ger-cer/plugin';
import plugin26 from './francais/conjugaison/present-ils-elles/plugin';
import plugin27 from './francais/conjugaison/radical-terminaison/plugin';
import plugin28 from './francais/conjugaison/range-indicateurs/plugin';
import plugin29 from './francais/conjugaison/reecris-temps/plugin';
import plugin30 from './francais/conjugaison/relie-etre-avoir/plugin';
import plugin31 from './francais/conjugaison/relie-indicateur/plugin';
import plugin32 from './francais/conjugaison/souligne-verbe-negation/plugin';
import plugin33 from './francais/conjugaison/souligne-verbe/plugin';
import plugin34 from './francais/conjugaison/va-vont/plugin';
import plugin35 from './francais/conjugaison/vrai-faux-temps/plugin';
import plugin36 from './francais/grammaire/choisis-determinant/plugin';
import plugin37 from './francais/grammaire/choisis-point/plugin';
import plugin38 from './francais/grammaire/colorie-determinants/plugin';
import plugin39 from './francais/grammaire/colorie-noms/plugin';
import plugin40 from './francais/grammaire/est-ce-une-phrase/plugin';
import plugin41 from './francais/grammaire/genre-nombre/plugin';
import plugin42 from './francais/grammaire/majuscule-nom-propre/plugin';
import plugin43 from './francais/grammaire/nom-designe/plugin';
import plugin44 from './francais/grammaire/remets-ordre/plugin';
import plugin45 from './francais/grammaire/type-phrase/plugin';
import plugin46 from './francais/lecture/colorie-reponses/plugin';
import plugin47 from './francais/lecture/comprendre-texte/plugin';
import plugin48 from './francais/lecture/dans-quelle-phrase/plugin';
import plugin49 from './francais/lecture/documentaire-loup/plugin';
import plugin50 from './francais/lecture/ecoute-touche-p/plugin';
import plugin51 from './francais/lecture/ecoute-touche/plugin';
import plugin52 from './francais/lecture/entre-les-lignes/plugin';
import plugin53 from './francais/lecture/qui-est-ce/plugin';
import plugin54 from './francais/lecture/range-reponses/plugin';
import plugin55 from './francais/lecture/relie-mot-question/plugin';
import plugin56 from './francais/lecture/reponds-petit-texte/plugin';
import plugin57 from './francais/lecture/reponds-question/plugin';
import plugin58 from './francais/lecture/reponds-texte/plugin';
import plugin59 from './francais/lecture/trouve-question/plugin';
import plugin60 from './francais/lecture/trouve-raison/plugin';
import plugin61 from './francais/oral/histoires/plugin';
import plugin62 from './francais/oral/ordre-histoire/plugin';
import plugin63 from './francais/orthographe/a-a/plugin';
import plugin64 from './francais/orthographe/accorde/plugin';
import plugin65 from './francais/orthographe/complete-lettre-a/plugin';
import plugin66 from './francais/orthographe/complete-lettre-e/plugin';
import plugin67 from './francais/orthographe/complete-lettre-p/plugin';
import plugin68 from './francais/orthographe/d-muet/plugin';
import plugin69 from './francais/orthographe/dictee-4/plugin';
import plugin70 from './francais/orthographe/dictee-5/plugin';
import plugin71 from './francais/orthographe/dictee-6/plugin';
import plugin72 from './francais/orthographe/dictee-7/plugin';
import plugin73 from './francais/orthographe/dictee-mots/plugin';
import plugin74 from './francais/orthographe/dictee-phrases/plugin';
import plugin75 from './francais/orthographe/ecris-pluriel/plugin';
import plugin76 from './francais/orthographe/et-est/plugin';
import plugin77 from './francais/orthographe/lettre-a-colorie/plugin';
import plugin78 from './francais/orthographe/lettre-d-classe/plugin';
import plugin79 from './francais/orthographe/lettre-e-colorie/plugin';
import plugin80 from './francais/orthographe/lettre-p-classe/plugin';
import plugin81 from './francais/orthographe/lettre-p-colorie/plugin';
import plugin82 from './francais/orthographe/lettre-p-devinettes/plugin';
import plugin83 from './francais/orthographe/lettre-p-entends/plugin';
import plugin84 from './francais/orthographe/lettre-t-classe/plugin';
import plugin85 from './francais/orthographe/lettre-t-colorie/plugin';
import plugin86 from './francais/orthographe/on-ont/plugin';
import plugin87 from './francais/orthographe/pluriel-groupe/plugin';
import plugin88 from './francais/orthographe/singulier-pluriel/plugin';
import plugin89 from './francais/orthographe/son-sont/plugin';
import plugin90 from './francais/orthographe/t-muet/plugin';
import plugin91 from './francais/orthographe/t-ou-d/plugin';
import plugin92 from './francais/vocabulaire/avant-apres/plugin';
import plugin93 from './francais/vocabulaire/classe-familles/plugin';
import plugin94 from './francais/vocabulaire/coche-radical/plugin';
import plugin95 from './francais/vocabulaire/contraire-prefixe/plugin';
import plugin96 from './francais/vocabulaire/deux-familles/plugin';
import plugin97 from './francais/vocabulaire/ecris-radical/plugin';
import plugin98 from './francais/vocabulaire/evite-repetition/plugin';
import plugin99 from './francais/vocabulaire/intrus-famille/plugin';
import plugin100 from './francais/vocabulaire/meme-famille/plugin';
import plugin101 from './francais/vocabulaire/range-alphabetique/plugin';
import plugin102 from './francais/vocabulaire/relie-contraires/plugin';
import plugin103 from './francais/vocabulaire/relie-familles/plugin';
import plugin104 from './francais/vocabulaire/relie-synonymes/plugin';
import plugin105 from './francais/vocabulaire/synonymes-nature/plugin';
import plugin106 from './francais/vocabulaire/trouve-contraire/plugin';
import plugin107 from './francais/vocabulaire/trouve-synonyme/plugin';
import plugin108 from './maths/calcul/addition-posee/plugin';
import plugin109 from './maths/calcul/calcul-mental/plugin';
import plugin110 from './maths/calcul/complete-maison-12-13/plugin';
import plugin111 from './maths/calcul/complete-maison/plugin';
import plugin112 from './maths/calcul/range-maisons-12-13/plugin';
import plugin113 from './maths/calcul/range-maisons/plugin';
import plugin114 from './maths/calcul/relie-maisons-12-13/plugin';
import plugin115 from './maths/calcul/relie-maisons/plugin';
import plugin116 from './maths/calcul/soustraction-posee/plugin';
import plugin117 from './maths/calcul/tables/plugin';
import plugin118 from './maths/geometrie/alignes-oui-non/plugin';
import plugin119 from './maths/geometrie/entoure-milieu/plugin';
import plugin120 from './maths/geometrie/entoure-segments/plugin';
import plugin121 from './maths/geometrie/longueurs-milieu/plugin';
import plugin122 from './maths/geometrie/milieu-oui-non/plugin';
import plugin123 from './maths/geometrie/nomme-segment/plugin';
import plugin124 from './maths/geometrie/place-alignes/plugin';
import plugin125 from './maths/geometrie/place-milieu/plugin';
import plugin126 from './maths/geometrie/relie-alignes/plugin';
import plugin127 from './maths/geometrie/trace-alignes/plugin';
import plugin128 from './maths/geometrie/trace-segment-milieu/plugin';
import plugin129 from './maths/geometrie/vocabulaire-segment/plugin';
import plugin130 from './maths/mesures/compare-longueurs/plugin';
import plugin131 from './maths/mesures/compte-argent/plugin';
import plugin132 from './maths/mesures/convertis-longueur/plugin';
import plugin133 from './maths/mesures/dans-combien/plugin';
import plugin134 from './maths/mesures/heure-en-mots/plugin';
import plugin135 from './maths/mesures/lis-heure/plugin';
import plugin136 from './maths/mesures/mesure-segment/plugin';
import plugin137 from './maths/mesures/moins-de-pieces/plugin';
import plugin138 from './maths/mesures/paie/plugin';
import plugin139 from './maths/mesures/quelle-horloge/plugin';
import plugin140 from './maths/mesures/qui-a-le-plus/plugin';
import plugin141 from './maths/mesures/regle-horloge/plugin';
import plugin142 from './maths/mesures/rendre-monnaie/plugin';
import plugin143 from './maths/mesures/unites-duree/plugin';
import plugin144 from './maths/nombres/comparer-signe/plugin';
import plugin145 from './maths/nombres/decomposer/plugin';
import plugin146 from './maths/nombres/ecrire-chiffres/plugin';
import plugin147 from './maths/nombres/ecrire-lettres/plugin';
import plugin148 from './maths/nombres/encadrer/plugin';
import plugin149 from './maths/nombres/lire-nombre/plugin';
import plugin150 from './maths/nombres/ranger/plugin';
import plugin151 from './maths/problemes/enonce-question/plugin';
import plugin152 from './maths/problemes/mot-qui-regroupe/plugin';
import plugin153 from './maths/problemes/parmi-les/plugin';
import plugin154 from './maths/problemes/phrase-reponse/plugin';
import plugin155 from './maths/problemes/quelle-operation/plugin';
import plugin156 from './maths/problemes/relie-enonce/plugin';
import plugin157 from './maths/problemes/resous-probleme/plugin';
import plugin158 from './musique/ecoute/grave-aigu/plugin';
import plugin159 from './musique/ecoute/monte-descend/plugin';
import plugin160 from './musique/ecoute/quelle-portee/plugin';
import plugin161 from './musique/instruments/piano-nom/plugin';
import plugin162 from './musique/instruments/piano-touche/plugin';
import plugin163 from './musique/instruments/violon/plugin';
import plugin164 from './musique/lecture/cle-de-fa/plugin';
import plugin165 from './musique/lecture/cle-de-sol/plugin';
import plugin166 from './musique/lecture/deux-cles/plugin';
import plugin167 from './musique/lecture/place-note/plugin';
import plugin168 from './musique/lecture/reperer/plugin';
import plugin169 from './musique/rythme/combien-de-temps/plugin';
import plugin170 from './musique/rythme/complete-mesure/plugin';
import plugin171 from './musique/rythme/figures/plugin';
import plugin172 from './qlm/matiere/change-etat/plugin';
import plugin173 from './qlm/matiere/solide-liquide/plugin';
import plugin174 from './qlm/temps/compte-calendrier/plugin';
import plugin175 from './qlm/temps/jour-calendrier/plugin';
import plugin176 from './qlm/temps/quel-jour/plugin';
import plugin177 from './qlm/temps/quel-mois/plugin';
import plugin178 from './qlm/temps/range-jours/plugin';
import plugin179 from './qlm/temps/range-mois/plugin';
import plugin180 from './qlm/temps/range-moments/plugin';
import plugin181 from './qlm/temps/range-saisons/plugin';
import plugin182 from './qlm/temps/saison-du-mois/plugin';
import plugin183 from './qlm/vivant/aliments-transformes/plugin';
import plugin184 from './qlm/vivant/associe-role-aliment/plugin';
import plugin185 from './qlm/vivant/besoins-plante/plugin';
import plugin186 from './qlm/vivant/classe-animaux/plugin';
import plugin187 from './qlm/vivant/classe-familles-aliments/plugin';
import plugin188 from './qlm/vivant/cycle-vie/plugin';
import plugin189 from './qlm/vivant/famille-aliment/plugin';
import plugin190 from './qlm/vivant/lis-tableau-nutriments/plugin';
import plugin191 from './qlm/vivant/origine-aliments/plugin';
import plugin192 from './qlm/vivant/parties-plante/plugin';
import plugin193 from './qlm/vivant/petit-animal/plugin';
import plugin194 from './qlm/vivant/provenance-aliments/plugin';
import plugin195 from './qlm/vivant/quel-sens/plugin';
import plugin196 from './qlm/vivant/relie-sens/plugin';
import plugin197 from './qlm/vivant/vivant-ou-pas/plugin';
import * as domains0 from './anglais/domains';
import * as domains1 from './emc/domains';
import * as domains2 from './francais/domains';
import * as domains3 from './maths/domains';
import * as domains4 from './musique/domains';
import * as domains5 from './qlm/domains';

export const plugins: AnyPlugin[] = [
  plugin0,
  plugin1,
  plugin2,
  plugin3,
  plugin4,
  plugin5,
  plugin6,
  plugin7,
  plugin8,
  plugin9,
  plugin10,
  plugin11,
  plugin12,
  plugin13,
  plugin14,
  plugin15,
  plugin16,
  plugin17,
  plugin18,
  plugin19,
  plugin20,
  plugin21,
  plugin22,
  plugin23,
  plugin24,
  plugin25,
  plugin26,
  plugin27,
  plugin28,
  plugin29,
  plugin30,
  plugin31,
  plugin32,
  plugin33,
  plugin34,
  plugin35,
  plugin36,
  plugin37,
  plugin38,
  plugin39,
  plugin40,
  plugin41,
  plugin42,
  plugin43,
  plugin44,
  plugin45,
  plugin46,
  plugin47,
  plugin48,
  plugin49,
  plugin50,
  plugin51,
  plugin52,
  plugin53,
  plugin54,
  plugin55,
  plugin56,
  plugin57,
  plugin58,
  plugin59,
  plugin60,
  plugin61,
  plugin62,
  plugin63,
  plugin64,
  plugin65,
  plugin66,
  plugin67,
  plugin68,
  plugin69,
  plugin70,
  plugin71,
  plugin72,
  plugin73,
  plugin74,
  plugin75,
  plugin76,
  plugin77,
  plugin78,
  plugin79,
  plugin80,
  plugin81,
  plugin82,
  plugin83,
  plugin84,
  plugin85,
  plugin86,
  plugin87,
  plugin88,
  plugin89,
  plugin90,
  plugin91,
  plugin92,
  plugin93,
  plugin94,
  plugin95,
  plugin96,
  plugin97,
  plugin98,
  plugin99,
  plugin100,
  plugin101,
  plugin102,
  plugin103,
  plugin104,
  plugin105,
  plugin106,
  plugin107,
  plugin108,
  plugin109,
  plugin110,
  plugin111,
  plugin112,
  plugin113,
  plugin114,
  plugin115,
  plugin116,
  plugin117,
  plugin118,
  plugin119,
  plugin120,
  plugin121,
  plugin122,
  plugin123,
  plugin124,
  plugin125,
  plugin126,
  plugin127,
  plugin128,
  plugin129,
  plugin130,
  plugin131,
  plugin132,
  plugin133,
  plugin134,
  plugin135,
  plugin136,
  plugin137,
  plugin138,
  plugin139,
  plugin140,
  plugin141,
  plugin142,
  plugin143,
  plugin144,
  plugin145,
  plugin146,
  plugin147,
  plugin148,
  plugin149,
  plugin150,
  plugin151,
  plugin152,
  plugin153,
  plugin154,
  plugin155,
  plugin156,
  plugin157,
  plugin158,
  plugin159,
  plugin160,
  plugin161,
  plugin162,
  plugin163,
  plugin164,
  plugin165,
  plugin166,
  plugin167,
  plugin168,
  plugin169,
  plugin170,
  plugin171,
  plugin172,
  plugin173,
  plugin174,
  plugin175,
  plugin176,
  plugin177,
  plugin178,
  plugin179,
  plugin180,
  plugin181,
  plugin182,
  plugin183,
  plugin184,
  plugin185,
  plugin186,
  plugin187,
  plugin188,
  plugin189,
  plugin190,
  plugin191,
  plugin192,
  plugin193,
  plugin194,
  plugin195,
  plugin196,
  plugin197,
];

/** Identifiant attendu de chaque plugin, déduit de son dossier. */
export const pluginPathIds: string[] = [
  'anglais.ecoute.histoires',
  'anglais.ecoute.salutations',
  'anglais.vocabulaire.animaux',
  'anglais.vocabulaire.couleurs',
  'anglais.vocabulaire.ecris-nombre',
  'anglais.vocabulaire.famille',
  'anglais.vocabulaire.jours',
  'anglais.vocabulaire.nombres',
  'emc.vie-classe.missions-delegues',
  'francais.conjugaison.analyse-verbe',
  'francais.conjugaison.change-temps',
  'francais.conjugaison.choisis-verbe',
  'francais.conjugaison.classe-etre-avoir',
  'francais.conjugaison.coche-temps',
  'francais.conjugaison.colorie-indicateurs',
  'francais.conjugaison.colorie-premier-groupe',
  'francais.conjugaison.colorie-verbes',
  'francais.conjugaison.complete-indicateur',
  'francais.conjugaison.complete-terminaison',
  'francais.conjugaison.conjugue-present',
  'francais.conjugaison.definition-temps',
  'francais.conjugaison.donne-infinitif',
  'francais.conjugaison.entoure-indicateur',
  'francais.conjugaison.etre-avoir-present',
  'francais.conjugaison.mets-negation',
  'francais.conjugaison.nous-ger-cer',
  'francais.conjugaison.present-ils-elles',
  'francais.conjugaison.radical-terminaison',
  'francais.conjugaison.range-indicateurs',
  'francais.conjugaison.reecris-temps',
  'francais.conjugaison.relie-etre-avoir',
  'francais.conjugaison.relie-indicateur',
  'francais.conjugaison.souligne-verbe-negation',
  'francais.conjugaison.souligne-verbe',
  'francais.conjugaison.va-vont',
  'francais.conjugaison.vrai-faux-temps',
  'francais.grammaire.choisis-determinant',
  'francais.grammaire.choisis-point',
  'francais.grammaire.colorie-determinants',
  'francais.grammaire.colorie-noms',
  'francais.grammaire.est-ce-une-phrase',
  'francais.grammaire.genre-nombre',
  'francais.grammaire.majuscule-nom-propre',
  'francais.grammaire.nom-designe',
  'francais.grammaire.remets-ordre',
  'francais.grammaire.type-phrase',
  'francais.lecture.colorie-reponses',
  'francais.lecture.comprendre-texte',
  'francais.lecture.dans-quelle-phrase',
  'francais.lecture.documentaire-loup',
  'francais.lecture.ecoute-touche-p',
  'francais.lecture.ecoute-touche',
  'francais.lecture.entre-les-lignes',
  'francais.lecture.qui-est-ce',
  'francais.lecture.range-reponses',
  'francais.lecture.relie-mot-question',
  'francais.lecture.reponds-petit-texte',
  'francais.lecture.reponds-question',
  'francais.lecture.reponds-texte',
  'francais.lecture.trouve-question',
  'francais.lecture.trouve-raison',
  'francais.oral.histoires',
  'francais.oral.ordre-histoire',
  'francais.orthographe.a-a',
  'francais.orthographe.accorde',
  'francais.orthographe.complete-lettre-a',
  'francais.orthographe.complete-lettre-e',
  'francais.orthographe.complete-lettre-p',
  'francais.orthographe.d-muet',
  'francais.orthographe.dictee-4',
  'francais.orthographe.dictee-5',
  'francais.orthographe.dictee-6',
  'francais.orthographe.dictee-7',
  'francais.orthographe.dictee-mots',
  'francais.orthographe.dictee-phrases',
  'francais.orthographe.ecris-pluriel',
  'francais.orthographe.et-est',
  'francais.orthographe.lettre-a-colorie',
  'francais.orthographe.lettre-d-classe',
  'francais.orthographe.lettre-e-colorie',
  'francais.orthographe.lettre-p-classe',
  'francais.orthographe.lettre-p-colorie',
  'francais.orthographe.lettre-p-devinettes',
  'francais.orthographe.lettre-p-entends',
  'francais.orthographe.lettre-t-classe',
  'francais.orthographe.lettre-t-colorie',
  'francais.orthographe.on-ont',
  'francais.orthographe.pluriel-groupe',
  'francais.orthographe.singulier-pluriel',
  'francais.orthographe.son-sont',
  'francais.orthographe.t-muet',
  'francais.orthographe.t-ou-d',
  'francais.vocabulaire.avant-apres',
  'francais.vocabulaire.classe-familles',
  'francais.vocabulaire.coche-radical',
  'francais.vocabulaire.contraire-prefixe',
  'francais.vocabulaire.deux-familles',
  'francais.vocabulaire.ecris-radical',
  'francais.vocabulaire.evite-repetition',
  'francais.vocabulaire.intrus-famille',
  'francais.vocabulaire.meme-famille',
  'francais.vocabulaire.range-alphabetique',
  'francais.vocabulaire.relie-contraires',
  'francais.vocabulaire.relie-familles',
  'francais.vocabulaire.relie-synonymes',
  'francais.vocabulaire.synonymes-nature',
  'francais.vocabulaire.trouve-contraire',
  'francais.vocabulaire.trouve-synonyme',
  'maths.calcul.addition-posee',
  'maths.calcul.calcul-mental',
  'maths.calcul.complete-maison-12-13',
  'maths.calcul.complete-maison',
  'maths.calcul.range-maisons-12-13',
  'maths.calcul.range-maisons',
  'maths.calcul.relie-maisons-12-13',
  'maths.calcul.relie-maisons',
  'maths.calcul.soustraction-posee',
  'maths.calcul.tables',
  'maths.geometrie.alignes-oui-non',
  'maths.geometrie.entoure-milieu',
  'maths.geometrie.entoure-segments',
  'maths.geometrie.longueurs-milieu',
  'maths.geometrie.milieu-oui-non',
  'maths.geometrie.nomme-segment',
  'maths.geometrie.place-alignes',
  'maths.geometrie.place-milieu',
  'maths.geometrie.relie-alignes',
  'maths.geometrie.trace-alignes',
  'maths.geometrie.trace-segment-milieu',
  'maths.geometrie.vocabulaire-segment',
  'maths.mesures.compare-longueurs',
  'maths.mesures.compte-argent',
  'maths.mesures.convertis-longueur',
  'maths.mesures.dans-combien',
  'maths.mesures.heure-en-mots',
  'maths.mesures.lis-heure',
  'maths.mesures.mesure-segment',
  'maths.mesures.moins-de-pieces',
  'maths.mesures.paie',
  'maths.mesures.quelle-horloge',
  'maths.mesures.qui-a-le-plus',
  'maths.mesures.regle-horloge',
  'maths.mesures.rendre-monnaie',
  'maths.mesures.unites-duree',
  'maths.nombres.comparer-signe',
  'maths.nombres.decomposer',
  'maths.nombres.ecrire-chiffres',
  'maths.nombres.ecrire-lettres',
  'maths.nombres.encadrer',
  'maths.nombres.lire-nombre',
  'maths.nombres.ranger',
  'maths.problemes.enonce-question',
  'maths.problemes.mot-qui-regroupe',
  'maths.problemes.parmi-les',
  'maths.problemes.phrase-reponse',
  'maths.problemes.quelle-operation',
  'maths.problemes.relie-enonce',
  'maths.problemes.resous-probleme',
  'musique.ecoute.grave-aigu',
  'musique.ecoute.monte-descend',
  'musique.ecoute.quelle-portee',
  'musique.instruments.piano-nom',
  'musique.instruments.piano-touche',
  'musique.instruments.violon',
  'musique.lecture.cle-de-fa',
  'musique.lecture.cle-de-sol',
  'musique.lecture.deux-cles',
  'musique.lecture.place-note',
  'musique.lecture.reperer',
  'musique.rythme.combien-de-temps',
  'musique.rythme.complete-mesure',
  'musique.rythme.figures',
  'qlm.matiere.change-etat',
  'qlm.matiere.solide-liquide',
  'qlm.temps.compte-calendrier',
  'qlm.temps.jour-calendrier',
  'qlm.temps.quel-jour',
  'qlm.temps.quel-mois',
  'qlm.temps.range-jours',
  'qlm.temps.range-mois',
  'qlm.temps.range-moments',
  'qlm.temps.range-saisons',
  'qlm.temps.saison-du-mois',
  'qlm.vivant.aliments-transformes',
  'qlm.vivant.associe-role-aliment',
  'qlm.vivant.besoins-plante',
  'qlm.vivant.classe-animaux',
  'qlm.vivant.classe-familles-aliments',
  'qlm.vivant.cycle-vie',
  'qlm.vivant.famille-aliment',
  'qlm.vivant.lis-tableau-nutriments',
  'qlm.vivant.origine-aliments',
  'qlm.vivant.parties-plante',
  'qlm.vivant.petit-animal',
  'qlm.vivant.provenance-aliments',
  'qlm.vivant.quel-sens',
  'qlm.vivant.relie-sens',
  'qlm.vivant.vivant-ou-pas',
];

export const domainModules: { domains: Domain[]; notions: Notion[] }[] = [
  domains0,
  domains1,
  domains2,
  domains3,
  domains4,
  domains5,
];
