import { z } from 'zod';
import { isValidKenyanPhone } from '@/utils/kenyanPhone';
import { validateFile } from '@/utils/fileValidation';

export const nameSchema = z
  .string()
  .trim()
  .min(1, 'Enter a name.')
  .max(120, 'Use 120 characters or fewer.');

export const emailSchema = z
  .string()
  .trim()
  .email('Enter a valid email address.')
  .max(254, 'Email address is too long.');

export const passwordSchema = z
  .string()
  .min(8, 'Use at least 8 characters.')
  .max(128, 'Use 128 characters or fewer.')
  .regex(/[a-z]/, 'Include a lowercase letter.')
  .regex(/[A-Z]/, 'Include an uppercase letter.')
  .regex(/\d/, 'Include a number.');

export const passwordConfirmationSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .superRefine((values, context) => {
    if (values.password !== values.confirmPassword) {
      context.addIssue({
        code: 'custom',
        path: ['confirmPassword'],
        message: 'Passwords do not match.',
      });
    }
  });

export const kenyanPhoneSchema = z
  .string()
  .trim()
  .refine(isValidKenyanPhone, 'Enter a valid Kenyan mobile number.');

export const positiveAmountSchema = z
  .number({ error: 'Enter an amount.' })
  .finite('Enter a valid amount.')
  .positive('Amount must be greater than zero.');

export const nonNegativeQuantitySchema = z
  .number({ error: 'Enter a quantity.' })
  .finite('Enter a valid quantity.')
  .nonnegative('Quantity cannot be negative.');

export const dateSchema = z.union([
  z.date(),
  z.iso.date(),
  z.iso.datetime({ offset: true }),
]);

export const urlSchema = z.string().trim().url('Enter a valid URL.');

export function textLengthSchema(min: number, max: number) {
  return z
    .string()
    .trim()
    .min(min, `Enter at least ${min} characters.`)
    .max(max, `Use ${max} characters or fewer.`);
}

export function fileSchema(options: {
  accept?: readonly string[];
  maxSizeBytes?: number;
}) {
  return z
    .instanceof(File, { message: 'Choose a file.' })
    .refine(
      (file) => validateFile(file, options) === null,
      'Choose a permitted file that does not exceed the size limit.',
    );
}
