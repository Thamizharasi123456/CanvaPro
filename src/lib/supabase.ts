
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const isValidUrl = (url: string) => {
  try {
    return url.startsWith('http://') || url.startsWith('https://');
  } catch {
    return false;
  }
}

// Fallback client to prevent app crash when env vars are missing
const fallbackClient = {
  from: () => ({
    insert: async () => {
      console.warn('Supabase not configured. Data was not saved.');
      return { error: 'Supabase not configured' };
    },
    select: () => ({
      eq: () => ({
        single: async () => ({ data: null, error: 'Supabase not configured' })
      })
    })
  })
} as any;

export const supabase = (isValidUrl(supabaseUrl) && supabaseAnonKey)
  ? createClient(supabaseUrl, supabaseAnonKey)
  : fallbackClient;

