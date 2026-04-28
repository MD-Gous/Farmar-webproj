import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const isDemoMode = supabaseUrl === 'https://placeholder.supabase.co';

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  language_pref: 'en' | 'hi' | 'kn';
  created_at: string;
};
