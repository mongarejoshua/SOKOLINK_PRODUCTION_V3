export interface CurrencyFormatOptions {
  currency?: string;
  locale?: string;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
}

export function formatCurrency(
  amount: number,
  {
    currency = 'KES',
    locale = 'en-KE',
    minimumFractionDigits,
    maximumFractionDigits,
  }: CurrencyFormatOptions = {},
): string | null {
  if (!Number.isFinite(amount)) {
    return null;
  }

  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits,
      maximumFractionDigits,
    }).format(amount);
  } catch {
    return null;
  }
}
