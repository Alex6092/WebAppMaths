import type { WordToken } from '@app/core';
import { startsWithVowel } from './conjugaison';
import { capitalize } from './indicateurs';
import type { Sentence } from './phrases';

/**
 * « Trouver le verbe conjugué dans une phrase » : à la forme négative, le verbe est entre
 * « ne » et « pas » (les lunettes du verbe) ; en changeant le temps, seul le verbe change.
 */

export const TROUVER_VERBE_NOTION = 'francais.conjugaison.trouver-verbe';

/** « Le chat ne dort pas sur le coussin. » : les jetons, avec n’ devant une voyelle. */
export function negativeTokens(s: Sentence): { tokens: WordToken[]; verbIndex: number } {
  const { subject, form, compl } = s.pieces;
  const tokens: WordToken[] = subject.split(' ').map((text) => ({ text }));
  tokens[0] = { text: capitalize(tokens[0]!.text) };
  if (startsWithVowel(form)) tokens.push({ text: 'n’' }, { text: form, glue: true });
  else tokens.push({ text: 'ne' }, { text: form });
  const verbIndex = tokens.length - 1;
  tokens.push({ text: 'pas' });
  for (const text of compl.split(' ').filter(Boolean)) tokens.push({ text });
  tokens.push({ text: '.', selectable: false, glue: true });
  return { tokens, verbIndex };
}

export const joinTokens = (tokens: readonly WordToken[]) =>
  tokens.map((t, i) => (i > 0 && !t.glue ? ' ' : '') + t.text).join('');
