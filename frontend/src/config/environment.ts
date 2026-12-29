import { z } from 'zod';

const environmentSchema = z
  .object({
    VITE_APP_NAME: z.string().trim().min(1).default('SokoLink'),
    VITE_APP_URL: z.string().url().default('http://localhost:5173'),
    VITE_SUPABASE_URL: z.union([z.string().url(), z.literal('')]).default(''),
    VITE_SUPABASE_ANON_KEY: z.string().default(''),
    VITE_DEFAULT_LANGUAGE: z.enum(['en', 'sw']).default('en'),
    VITE_DEFAULT_CURRENCY: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .default('KES'),
    VITE_ENABLE_MOCK_SERVICES: z.enum(['true', 'false']).default('false'),
    VITE_MAP_TILE_URL: z.union([z.string().url(), z.literal('')]).optional(),
    VITE_MAP_ATTRIBUTION: z.string().default('© OpenStreetMap contributors'),
  })
  .superRefine((environment, context) => {
    const hasSupabaseUrl = environment.VITE_SUPABASE_URL.length > 0;
    const hasSupabaseKey = environment.VITE_SUPABASE_ANON_KEY.length > 0;

    if (hasSupabaseUrl !== hasSupabaseKey) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          'VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY must be provided together.',
        path: ['VITE_SUPABASE_URL'],
      });
    }
  });

export type SupportedLanguage = 'en' | 'sw';
export type Environment = z.infer<typeof environmentSchema>;

export function loadEnvironment(values: Record<string, unknown>): Environment {
  const result = environmentSchema.safeParse(values);

  if (!result.success) {
    const details = result.error.issues
      .map(
        (issue) => `${issue.path.join('.') || 'environment'}: ${issue.message}`,
      )
      .join('; ');
    throw new Error(`Invalid frontend environment: ${details}`);
  }

  return result.data;
}

export const environment = loadEnvironment(import.meta.env);

export const supabaseCredentials =
  environment.VITE_SUPABASE_URL && environment.VITE_SUPABASE_ANON_KEY
    ? {
        url: environment.VITE_SUPABASE_URL,
        anonKey: environment.VITE_SUPABASE_ANON_KEY,
      }
    : null;
