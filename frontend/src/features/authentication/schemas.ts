import { z } from 'zod';
import {
  emailSchema,
  kenyanPhoneSchema,
  passwordSchema,
} from '@/validation/schemas';

export const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, 'Enter an email address or Kenyan mobile number.')
    .max(254, 'Use 254 characters or fewer.')
    .refine(
      (value) =>
        emailSchema.safeParse(value).success ||
        kenyanPhoneSchema.safeParse(value).success,
      'Enter a valid email address or Kenyan mobile number.',
    ),
  password: z.string().min(1, 'Enter your password.'),
  rememberMe: z.boolean(),
});

export const customerRegistrationSchema = z
  .object({
    firstName: z.string().trim().min(1, 'Enter your first name.').max(80),
    lastName: z.string().trim().min(1, 'Enter your last name.').max(80),
    email: emailSchema,
    phone: kenyanPhoneSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
    termsAccepted: z.boolean(),
    privacyAccepted: z.boolean(),
    marketingConsent: z.boolean(),
  })
  .superRefine((values, context) => {
    if (!values.termsAccepted) {
      context.addIssue({
        code: 'custom',
        path: ['termsAccepted'],
        message: 'Accept the Terms and Conditions.',
      });
    }
    if (!values.privacyAccepted) {
      context.addIssue({
        code: 'custom',
        path: ['privacyAccepted'],
        message: 'Acknowledge the Privacy Policy.',
      });
    }
    if (values.password !== values.confirmPassword) {
      context.addIssue({
        code: 'custom',
        path: ['confirmPassword'],
        message: 'Passwords do not match.',
      });
    }
  });

export const applicantRegistrationSchema = z
  .object({
    existingAccount: z.boolean(),
    firstName: z.string().trim().min(1, 'Enter your first name.').max(80),
    lastName: z.string().trim().min(1, 'Enter your last name.').max(80),
    email: emailSchema,
    phone: kenyanPhoneSchema,
    password: z.string().optional(),
    confirmPassword: z.string().optional(),
    termsAccepted: z.boolean(),
    vehicleTypeId: z.string().optional(),
  })
  .superRefine((values, context) => {
    if (!values.termsAccepted) {
      context.addIssue({
        code: 'custom',
        path: ['termsAccepted'],
        message: 'Accept the Terms and Conditions.',
      });
    }
    if (!values.existingAccount) {
      const passwordResult = passwordSchema.safeParse(values.password ?? '');
      if (!passwordResult.success) {
        context.addIssue({
          code: 'custom',
          path: ['password'],
          message:
            passwordResult.error.issues[0]?.message ??
            'Enter a valid password.',
        });
      }
      if (values.password !== values.confirmPassword) {
        context.addIssue({
          code: 'custom',
          path: ['confirmPassword'],
          message: 'Passwords do not match.',
        });
      }
    }
  });

export const passwordRecoverySchema = z.object({
  email: emailSchema,
});

export const passwordResetSchema = z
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

export const verificationCodeSchema = z.object({
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, 'Enter the 6-digit verification code.'),
});
