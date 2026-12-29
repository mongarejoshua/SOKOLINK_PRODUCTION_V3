import { describe, expect, it } from 'vitest';
import {
  emailSchema,
  dateSchema,
  kenyanPhoneSchema,
  nameSchema,
  passwordConfirmationSchema,
  passwordSchema,
  positiveAmountSchema,
} from '@/validation/schemas';
import { formatCurrency } from '@/utils/currency';
import {
  formatDateOnly,
  formatDateTime,
  formatRelativeTime,
  formatTimeOnly,
} from '@/utils/dateTime';
import { isValidKenyanPhone, normalizeKenyanPhone } from '@/utils/kenyanPhone';
import { validateFile } from '@/utils/fileValidation';
import {
  applicantRegistrationSchema,
  loginSchema,
  customerRegistrationSchema,
} from '@/features/authentication/schemas';
import {
  isDestinationAllowedForPortal,
  isSafeInternalDestination,
} from '@/features/authentication/redirect';
import { authService } from '@/features/authentication/service';

describe('shared form validation', () => {
  it('accepts names with punctuation and rejects blank names', () => {
    expect(nameSchema.safeParse("O'Neil Mwangi").success).toBe(true);
    expect(nameSchema.safeParse('   ').success).toBe(false);
  });

  it('validates email, strong passwords, and password confirmation', () => {
    expect(emailSchema.safeParse('person@example.ke').success).toBe(true);
    expect(passwordSchema.safeParse('Strongpass1').success).toBe(true);
    expect(
      passwordConfirmationSchema.safeParse({
        password: 'Strongpass1',
        confirmPassword: 'Mismatch1',
      }).success,
    ).toBe(false);
  });

  it('validates only positive finite amounts', () => {
    expect(positiveAmountSchema.safeParse(1).success).toBe(true);
    expect(positiveAmountSchema.safeParse(0).success).toBe(false);
    expect(positiveAmountSchema.safeParse(Number.NaN).success).toBe(false);
  });

  it('accepts ISO business dates and rejects ambiguous date strings', () => {
    expect(dateSchema.safeParse('2026-12-26').success).toBe(true);
    expect(dateSchema.safeParse('2026-12-26T12:30:00Z').success).toBe(true);
    expect(dateSchema.safeParse('Dec 26, 2026').success).toBe(false);
  });
});

describe('Kenyan phone normalization', () => {
  it.each([
    ['0712345678', '+254712345678'],
    ['0112345678', '+254112345678'],
    ['+254712345678', '+254712345678'],
    ['254112345678', '+254112345678'],
    ['+254 712 345 678', '+254712345678'],
    ['0712-345-678', '+254712345678'],
  ])('normalizes %s to E.164', (input, expected) => {
    expect(normalizeKenyanPhone(input)).toBe(expected);
    expect(isValidKenyanPhone(input)).toBe(true);
  });

  it.each([
    '071234567',
    '0812345678',
    '+25471234567',
    '2540712345678',
    '+254--712345678',
    '+25(4)712345678',
  ])('rejects malformed or unsupported number %s', (input) => {
    expect(normalizeKenyanPhone(input)).toBeNull();
    expect(kenyanPhoneSchema.safeParse(input).success).toBe(false);
  });
});

describe('shared formatters and file checks', () => {
  it('formats currency and safely rejects invalid input', () => {
    expect(formatCurrency(1234.5)).toContain('1,234.50');
    expect(formatCurrency(0)).toContain('0.00');
    expect(formatCurrency(Number.NaN)).toBeNull();
    expect(formatCurrency(5, { currency: 'NOT-A-CURRENCY' })).toBeNull();
  });

  it('formats dates in Nairobi time and returns null for invalid dates', () => {
    const instant = '2026-01-15T00:00:00.000Z';
    expect(formatDateOnly(instant)).toContain('15');
    expect(
      formatTimeOnly(instant, { hour: 'numeric', minute: '2-digit' }),
    ).toMatch(/3:00/);
    expect(formatDateTime(instant)).toBeTruthy();
    expect(formatRelativeTime(instant, new Date('2026-01-15T00:01:00Z'))).toBe(
      '1 minute ago',
    );
    expect(formatDateOnly('not-a-date')).toBeNull();
  });

  it('enforces permitted file types and size without claiming upload status', () => {
    const image = new File(['image'], 'photo.png', { type: 'image/png' });
    const wrongType = new File(['text'], 'notes.txt', { type: 'text/plain' });
    expect(
      validateFile(image, { accept: ['image/*'], maxSizeBytes: 20 }),
    ).toBeNull();
    expect(validateFile(wrongType, { accept: ['image/*'] })).toContain(
      'permitted formats',
    );
    expect(validateFile(image, { maxSizeBytes: 2 })).toContain('no larger');
  });
});

describe('F05 authentication validation', () => {
  it('validates customer registration and password confirmation', () => {
    const valid = {
      firstName: 'Amina',
      lastName: 'Mwangi',
      email: 'amina@example.ke',
      phone: '0712345678',
      password: 'Strongpass1',
      confirmPassword: 'Strongpass1',
      termsAccepted: true,
      privacyAccepted: true,
      marketingConsent: false,
    };
    expect(customerRegistrationSchema.safeParse(valid).success).toBe(true);
    expect(
      customerRegistrationSchema.safeParse({
        ...valid,
        confirmPassword: 'Mismatch1',
      }).success,
    ).toBe(false);
  });

  it('requires terms and rejects malformed login identifiers', () => {
    expect(
      customerRegistrationSchema.safeParse({
        firstName: 'Amina',
        lastName: 'Mwangi',
        email: 'amina@example.ke',
        phone: '0712345678',
        password: 'Strongpass1',
        confirmPassword: 'Strongpass1',
        termsAccepted: false,
        privacyAccepted: true,
        marketingConsent: false,
      }).success,
    ).toBe(false);
    expect(
      loginSchema.safeParse({
        identifier: 'invalid',
        password: 'x',
        rememberMe: false,
      }).success,
    ).toBe(false);
  });

  it('validates applicant forms without approving applications', () => {
    expect(
      applicantRegistrationSchema.safeParse({
        existingAccount: true,
        firstName: 'Amina',
        lastName: 'Mwangi',
        email: 'vendor@example.ke',
        phone: '0712345678',
        password: undefined,
        confirmPassword: undefined,
        termsAccepted: true,
      }).success,
    ).toBe(true);
  });

  it('rejects unsafe and cross-portal redirects', () => {
    expect(isSafeInternalDestination('/customer')).toBe(true);
    expect(isSafeInternalDestination('//evil.example')).toBe(false);
    expect(isSafeInternalDestination('https://evil.example')).toBe(false);
    expect(isDestinationAllowedForPortal('/admin', 'customer')).toBe(false);
    expect(isDestinationAllowedForPortal('/customer/orders', 'customer')).toBe(
      true,
    );
  });

  it('reports provider unavailable instead of creating an authentication success', async () => {
    const result = await authService.login({
      identifier: 'person@example.ke',
      password: 'not-a-real-session',
      rememberMe: false,
      portal: 'customer',
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.code).toBe('provider-unavailable');
    }
  });
});
