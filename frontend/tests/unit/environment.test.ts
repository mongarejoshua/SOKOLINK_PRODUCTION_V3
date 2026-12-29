import { describe, expect, it } from 'vitest';
import { loadEnvironment } from '@/config/environment';

describe('frontend environment validation', () => {
  it('uses development-safe defaults when Supabase is not configured', () => {
    expect(loadEnvironment({})).toMatchObject({
      VITE_APP_NAME: 'SokoLink',
      VITE_APP_URL: 'http://localhost:5173',
      VITE_SUPABASE_URL: '',
      VITE_SUPABASE_ANON_KEY: '',
      VITE_DEFAULT_LANGUAGE: 'en',
      VITE_DEFAULT_CURRENCY: 'KES',
      VITE_ENABLE_MOCK_SERVICES: 'false',
    });
  });

  it('rejects partial Supabase configuration and invalid currencies', () => {
    expect(() =>
      loadEnvironment({ VITE_SUPABASE_URL: 'https://example.supabase.co' }),
    ).toThrow(/must be provided together/i);
    expect(() => loadEnvironment({ VITE_DEFAULT_CURRENCY: 'KES1' })).toThrow(
      /VITE_DEFAULT_CURRENCY/,
    );
  });
});
