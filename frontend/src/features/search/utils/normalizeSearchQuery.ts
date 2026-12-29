export function normalizeSearchQuery(input: string, maxLength = 120): string {
  const protectedInput = input
    .replaceAll('\u00b2', '__SOKOLINK_SUPERSCRIPT_2__')
    .replaceAll('\u00b3', '__SOKOLINK_SUPERSCRIPT_3__');
  const cleaned = Array.from(protectedInput.normalize('NFKC'))
    .join('')
    .replaceAll('__SOKOLINK_SUPERSCRIPT_2__', '\u00b2')
    .replaceAll('__SOKOLINK_SUPERSCRIPT_3__', '\u00b3');
  const normalized = Array.from(cleaned)
    .filter((character) => {
      const code = character.charCodeAt(0);
      return !(
        (code >= 0 && code <= 8) ||
        code === 11 ||
        code === 12 ||
        (code >= 14 && code <= 31) ||
        code === 127
      );
    })
    .join('')
    .trim()
    .replace(/\s+/gu, ' ');
  return normalized.slice(0, maxLength);
}

export function isValidSearchQuery(input: string): boolean {
  const normalized = normalizeSearchQuery(input);
  return normalized.length >= 1 && normalized.length <= 120;
}
