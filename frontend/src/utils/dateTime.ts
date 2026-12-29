export interface DateTimeFormatOptions extends Intl.DateTimeFormatOptions {
  locale?: string;
  timeZone?: string;
}

function toValidDate(value: Date | string | number): Date | null {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDate(
  value: Date | string | number,
  options: DateTimeFormatOptions,
): string | null {
  const date = toValidDate(value);
  if (!date) {
    return null;
  }

  const {
    locale = 'en-KE',
    timeZone = 'Africa/Nairobi',
    ...formatOptions
  } = options;
  try {
    return new Intl.DateTimeFormat(locale, {
      timeZone,
      ...formatOptions,
    }).format(date);
  } catch {
    return null;
  }
}

export function formatDateOnly(
  value: Date | string | number,
  options: DateTimeFormatOptions = { dateStyle: 'medium' },
): string | null {
  return formatDate(value, options);
}

export function formatTimeOnly(
  value: Date | string | number,
  options: DateTimeFormatOptions = { timeStyle: 'short' },
): string | null {
  return formatDate(value, options);
}

export function formatDateTime(
  value: Date | string | number,
  options: DateTimeFormatOptions = {
    dateStyle: 'medium',
    timeStyle: 'short',
  },
): string | null {
  return formatDate(value, options);
}

export function formatRelativeTime(
  value: Date | string | number,
  now: Date = new Date(),
  locale = 'en-KE',
): string | null {
  const date = toValidDate(value);
  if (!date || Number.isNaN(now.getTime())) {
    return null;
  }

  const seconds = (date.getTime() - now.getTime()) / 1000;
  const intervals: Array<[Intl.RelativeTimeFormatUnit, number]> = [
    ['year', 31_536_000],
    ['month', 2_592_000],
    ['week', 604_800],
    ['day', 86_400],
    ['hour', 3_600],
    ['minute', 60],
    ['second', 1],
  ];

  try {
    const formatter = new Intl.RelativeTimeFormat(locale, {
      numeric: 'auto',
    });
    const [unit, interval] = intervals.find(
      ([, duration]) => Math.abs(seconds) >= duration,
    ) ?? ['second', 1];
    return formatter.format(Math.round(seconds / interval), unit);
  } catch {
    return null;
  }
}
