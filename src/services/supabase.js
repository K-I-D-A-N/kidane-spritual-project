import { createClient } from '@supabase/supabase-js';

// Get Supabase credentials from environment variables
// For Vite: use import.meta.env.VITE_*
// For Expo/React Native: use process.env.EXPO_PUBLIC_*
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

// Validate configuration
export const isSupabaseConfigured = !!(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'YOUR_SUPABASE_URL_HERE' && 
  supabaseAnonKey !== 'YOUR_SUPABASE_PUBLISHABLE_KEY'
);

// Initialize Supabase client
let supabase = null;

if (isSupabaseConfigured) {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
    console.log('✅ Supabase client initialized successfully');
    console.log('🔗 Connected to:', supabaseUrl);
  } catch (error) {
    console.error('❌ Error initializing Supabase client:', error.message);
  }
} else {
  console.warn('⚠️  Supabase is not configured');
  console.warn('Environment Variables Status:');
  console.warn('  - VITE_SUPABASE_URL:', supabaseUrl ? '✓ Set' : '✗ Not set');
  console.warn('  - VITE_SUPABASE_ANON_KEY:', supabaseAnonKey ? '✓ Set' : '✗ Not set');
  console.warn('');
  console.warn('To fix this:');
  console.warn('1. Update .env.local with your Supabase credentials');
  console.warn('2. Restart the development server (npm run dev)');
  console.warn('3. Ensure variables start with VITE_ prefix for Vite projects');
}

export { supabase };
export default supabase;
