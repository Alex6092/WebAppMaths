/**
 * La police emoji embarquée (scripts/gen-emoji.ts) est au format COLR v1 : Chrome, Edge et
 * Firefox la dessinent, mais pas Safari, ni aucun navigateur d'iPhone ou d'iPad (tous
 * utilisent le moteur de Safari) : les emoji y sortent pixelisés ou cassés. Là, on garde les
 * emoji d'Apple, complets et très lisibles.
 */
export function usesSystemEmoji(userAgent: string): boolean {
  return /AppleWebKit/.test(userAgent) && !/Chrome\/|Chromium\/|Edg\/|Android/.test(userAgent);
}

/** Avant le premier affichage : la police embarquée n'est alors même pas téléchargée. */
export function chooseEmojiFont(): void {
  if (usesSystemEmoji(navigator.userAgent)) document.documentElement.classList.add('system-emoji');
}
