export function isSafeInternalDestination(
  value: string | null | undefined,
): value is string {
  if (!value) return false;
  if (!value.startsWith('/') || value.startsWith('//')) return false;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return false;
  if (value.includes('\n') || value.includes('\r')) return false;
  return true;
}

export function isDestinationAllowedForPortal(
  destination: string,
  portal: 'customer' | 'vendor' | 'rider' | 'admin',
): boolean {
  if (!isSafeInternalDestination(destination)) return false;
  if (destination === `/${portal}` || destination.startsWith(`/${portal}/`)) {
    return true;
  }
  if (portal !== 'admin' && destination === '/auth/session-expired') {
    return true;
  }
  return false;
}
