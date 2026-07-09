import { createClient } from '@supabase/supabase-js';

// Get Supabase URL and Anon Key from environment variables
const rawUrl = import.meta.env.VITE_SUPABASE_URL;
const rawKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabaseUrl = rawUrl?.trim();
const supabaseAnonKey = rawKey?.trim();

// Detailed logging of environment variable status
console.log('🔍 Supabase Configuration Debug:');
console.log('  Raw URL type:', typeof rawUrl, 'value:', rawUrl ? `"${rawUrl}"` : 'undefined');
console.log('  Raw Key type:', typeof rawKey, 'value:', rawKey ? `"${rawKey.substring(0, 20)}..."` : 'undefined');
console.log('  Trimmed URL:', supabaseUrl ? `"${supabaseUrl}"` : 'undefined');
console.log('  Trimmed Key:', supabaseAnonKey ? `"${supabaseAnonKey.substring(0, 20)}..."` : 'undefined');

// Check if variables are set and not placeholders
const hasUrl = !!supabaseUrl && supabaseUrl !== 'YOUR_SUPABASE_URL_HERE';
const hasKey = !!supabaseAnonKey && supabaseAnonKey !== 'YOUR_SUPABASE_PUBLISHABLE_KEY';
console.log('  hasUrl:', hasUrl, '  hasKey:', hasKey);

// Create Supabase client with graceful fallback
let supabase: any = null;
export let isSupabaseConfigured = false;

if (hasUrl && hasKey) {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
    isSupabaseConfigured = true;
    console.log('✅ Supabase initialized successfully!');
    console.log('🔗 URL:', supabaseUrl);
  } catch (error: any) {
    console.error('❌ Error initializing Supabase:', error.message);
    isSupabaseConfigured = false;
    supabase = null;
  }
} else {
  console.warn('⚠️ Supabase is not configured');
  if (!hasUrl) console.warn('  ❌ VITE_SUPABASE_URL is missing or is a placeholder');
  if (!hasKey) console.warn('  ❌ VITE_SUPABASE_ANON_KEY is missing or is a placeholder');
  console.warn('Please update your .env.local with valid credentials and restart the server.');
}

export { supabase };

/**
 * Type definitions for Supabase tables
 */
export interface UserProfile {
  id: string; // UUID from auth.users
  email: string;
  christian_name: string;
  language: string;
  theme: 'light' | 'dark' | 'system';
  font_size: number;
  created_at: string;
  updated_at: string;
}

export interface PrayerProgress {
  id: string;
  user_id: string;
  prayer_id: string;
  completed_at: string;
  streak_count: number;
  last_completed: string;
  created_at: string;
  updated_at: string;
}

export interface Favorite {
  id: string;
  user_id: string;
  item_id: string;
  item_type: 'prayer' | 'saint' | 'mezmur' | 'hymn';
  created_at: string;
}

export interface Bookmark {
  id: string;
  user_id: string;
  prayer_id: string;
  note: string;
  created_at: string;
}

export interface UserPreferences {
  id: string;
  user_id: string;
  reminders_enabled: boolean;
  reminder_time: string;
  notifications_enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserData {
  id?: string;
  uid?: string;
  email?: string;
  christianName?: string;
  christian_name?: string;
  language?: string;
  theme?: 'light' | 'dark' | 'system';
  fontSize?: number;
  font_size?: number;
  streakCount?: number;
  completedPrayers?: { [dateStr: string]: string[] } | string[];
  favoritePrayers?: string[];
  favoriteSaints?: string[];
  favoriteMezmurs?: string[];
  bookmarks?: string[];
  reminderTime?: string;
  notificationsEnabled?: boolean;
  remindersEnabled?: boolean;
  userName?: string;
  spiritualGoal?: string;
  prayerReminders?: { [prayerId: string]: boolean };
  themeMode?: 'light' | 'dark' | 'sepia';
}
