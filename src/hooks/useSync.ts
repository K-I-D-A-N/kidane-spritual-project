import { useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import type { UserData } from '../services/supabase';

/**
 * Local storage keys for guest data
 */
export const STORAGE_KEYS = {
  LANGUAGE: 'kidase_language',
  FONT_SIZE: 'kidase_font_size',
  THEME_MODE: 'kidase_theme_mode',
  USERNAME: 'kidase_username',
  SPIRITUAL_GOAL: 'kidase_spiritual_goal',
  STREAK_COUNT: 'kidase_streak_count',
  COMPLETED_PRAYERS: 'kidase_completed_prayers',
  FAVORITE_PRAYERS: 'kidase_favorite_prayers',
  FAVORITE_SAINTS: 'kidase_favorite_saints',
  FAVORITE_MEZMURS: 'kidase_favorite_mezmurs',
  BOOKMARKS: 'kidase_bookmarks',
  REMINDERS_ENABLED: 'kidase_reminders_enabled',
  PRAYER_REMINDERS: 'kidase_prayer_reminders',
  LAST_SYNC: 'kidase_last_sync',
};

/**
 * Gather all local guest data from localStorage
 */
export const getLocalGuestData = (): Partial<UserData> => {
  try {
    return {
      userName: localStorage.getItem(STORAGE_KEYS.USERNAME) || 'Believer',
      spiritualGoal:
        localStorage.getItem(STORAGE_KEYS.SPIRITUAL_GOAL) || 'Pray daily and read the Psalms',
      streakCount: parseInt(localStorage.getItem(STORAGE_KEYS.STREAK_COUNT) || '0', 10),
      completedPrayers: JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPLETED_PRAYERS) || '{}'),
      favoritePrayers: JSON.parse(localStorage.getItem(STORAGE_KEYS.FAVORITE_PRAYERS) || '[]'),
      favoriteSaints: JSON.parse(localStorage.getItem(STORAGE_KEYS.FAVORITE_SAINTS) || '[]'),
      favoriteMezmurs: JSON.parse(localStorage.getItem(STORAGE_KEYS.FAVORITE_MEZMURS) || '[]'),
      bookmarks: JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKMARKS) || '[]'),
      remindersEnabled: localStorage.getItem(STORAGE_KEYS.REMINDERS_ENABLED) === 'true',
      prayerReminders: JSON.parse(localStorage.getItem(STORAGE_KEYS.PRAYER_REMINDERS) || '{}'),
      language:
        (localStorage.getItem(STORAGE_KEYS.LANGUAGE) as 'en' | 'am' | 'ge') || 'en',
      fontSize: parseInt(localStorage.getItem(STORAGE_KEYS.FONT_SIZE) || '16', 10),
      themeMode:
        (localStorage.getItem(STORAGE_KEYS.THEME_MODE) as 'light' | 'dark' | 'sepia') ||
        'light',
    };
  } catch (error) {
    console.error('Error reading local guest data:', error);
    return {};
  }
};

/**
 * Save guest data to localStorage
 */
export const saveLocalGuestData = (data: Partial<UserData>): void => {
  try {
    if (data.userName !== undefined)
      localStorage.setItem(STORAGE_KEYS.USERNAME, data.userName);
    if (data.spiritualGoal !== undefined)
      localStorage.setItem(STORAGE_KEYS.SPIRITUAL_GOAL, data.spiritualGoal);
    if (data.streakCount !== undefined)
      localStorage.setItem(STORAGE_KEYS.STREAK_COUNT, data.streakCount.toString());
    if (data.completedPrayers !== undefined)
      localStorage.setItem(STORAGE_KEYS.COMPLETED_PRAYERS, JSON.stringify(data.completedPrayers));
    if (data.favoritePrayers !== undefined)
      localStorage.setItem(STORAGE_KEYS.FAVORITE_PRAYERS, JSON.stringify(data.favoritePrayers));
    if (data.favoriteSaints !== undefined)
      localStorage.setItem(STORAGE_KEYS.FAVORITE_SAINTS, JSON.stringify(data.favoriteSaints));
    if (data.favoriteMezmurs !== undefined)
      localStorage.setItem(STORAGE_KEYS.FAVORITE_MEZMURS, JSON.stringify(data.favoriteMezmurs));
    if (data.bookmarks !== undefined)
      localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(data.bookmarks));
    if (data.remindersEnabled !== undefined)
      localStorage.setItem(STORAGE_KEYS.REMINDERS_ENABLED, data.remindersEnabled.toString());
    if (data.prayerReminders !== undefined)
      localStorage.setItem(STORAGE_KEYS.PRAYER_REMINDERS, JSON.stringify(data.prayerReminders));
    if (data.language !== undefined)
      localStorage.setItem(STORAGE_KEYS.LANGUAGE, data.language);
    if (data.fontSize !== undefined)
      localStorage.setItem(STORAGE_KEYS.FONT_SIZE, data.fontSize.toString());
    if (data.themeMode !== undefined)
      localStorage.setItem(STORAGE_KEYS.THEME_MODE, data.themeMode);
    localStorage.setItem(STORAGE_KEYS.LAST_SYNC, new Date().toISOString());
  } catch (error) {
    console.error('Error saving local guest data:', error);
  }
};

/**
 * Hook for syncing guest data to cloud when user signs in
 * Automatically migrates local data to cloud account
 */
export const useGuestToCloudMigration = () => {
  const { user, isGuest, migrateLocalDataToCloud } = useAuth();

  useEffect(() => {
    const performMigration = async () => {
      // Only migrate if user just logged in (not guest and first time)
      if (!isGuest && user) {
        try {
          const localData = getLocalGuestData();
          await migrateLocalDataToCloud(localData);

          // Optionally clear local storage after successful migration
          // to avoid confusion, but keep it for now as fallback
          console.log('Guest data successfully migrated to cloud');
        } catch (error) {
          console.error('Failed to migrate guest data:', error);
        }
      }
    };

    performMigration();
  }, [user, isGuest, migrateLocalDataToCloud]);
};

/**
 * Hook for periodic cloud sync while user is logged in
 */
export const useCloudSync = (data: Partial<UserData>, syncInterval: number = 30000) => {
  const { user, isGuest, syncToCloud } = useAuth();

  const performSync = useCallback(async () => {
    if (!isGuest && user && data) {
      try {
        await syncToCloud(data);
      } catch (error) {
        console.error('Cloud sync error:', error);
      }
    }
  }, [user, isGuest, syncToCloud, data]);

  useEffect(() => {
    // Sync immediately on data change
    performSync();

    // Set up periodic sync
    const interval = setInterval(performSync, syncInterval);
    return () => clearInterval(interval);
  }, [performSync, syncInterval]);
};
