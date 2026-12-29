import { createClient } from '@supabase/supabase-js';
import { supabaseCredentials } from '@/config/environment';

export const supabase = supabaseCredentials
  ? createClient(supabaseCredentials.url, supabaseCredentials.anonKey)
  : null;
