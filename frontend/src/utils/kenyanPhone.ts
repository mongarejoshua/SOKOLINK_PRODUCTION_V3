const KENYAN_MOBILE_PATTERN = /^(?:\+?254|0)?([17]\d{8})$/;

export function normalizeKenyanPhone(value: string): string | null {
  const formatted = value.trim();
  if (!/^\+?\d+(?:[ -]\d+)*$/.test(formatted)) {
    return null;
  }
  const compact = formatted.replace(/[ -]/g, '');
  const match = KENYAN_MOBILE_PATTERN.exec(compact);

  return match?.[1] ? `+254${match[1]}` : null;
}

export function isValidKenyanPhone(value: string): boolean {
  return normalizeKenyanPhone(value) !== null;
}
