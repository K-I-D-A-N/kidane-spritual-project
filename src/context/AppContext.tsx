/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, UserProfile, Prayer, Saint, Mezmur } from '../types';
import enTranslations from '../locales/en.json';
import amTranslations from '../locales/am.json';
import gezTranslations from '../locales/gez.json';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  fontSize: 'sm' | 'md' | 'lg' | 'xl';
  setFontSize: (size: 'sm' | 'md' | 'lg' | 'xl') => void;
  themeMode: 'light' | 'dark' | 'sepia';
  setThemeMode: (theme: 'light' | 'dark' | 'sepia') => void;
  userName: string;
  setUserName: (name: string) => void;
  spiritualGoal: string;
  setSpiritualGoal: (goal: string) => void;
  streakCount: number;
  incrementStreak: () => void;
  resetStreak: () => void;
  completedPrayers: { [dateStr: string]: string[] };
  togglePrayerCompletion: (dateStr: string, prayerId: string) => void;
  favoritePrayers: string[];
  toggleFavoritePrayer: (id: string) => void;
  favoriteSaints: string[];
  toggleFavoriteSaint: (id: string) => void;
  favoriteMezmurs: string[];
  toggleFavoriteMezmur: (id: string) => void;
  bookmarks: string[];
  toggleBookmark: (id: string) => void;
  remindersEnabled: boolean;
  setRemindersEnabled: (enabled: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  prayerReminders: { [prayerId: string]: boolean };
  togglePrayerReminderSetting: (prayerId: string) => void;
  t: (key: string) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 1. Language State
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('kidase_language');
    return (saved as Language) || 'en';
  });

  // 2. Font Size State
  const [fontSize, setFontSizeState] = useState<'sm' | 'md' | 'lg' | 'xl'>(() => {
    const saved = localStorage.getItem('kidase_font_size');
    return (saved as 'sm' | 'md' | 'lg' | 'xl') || 'md';
  });

  // 3. Theme Mode State
  const [themeMode, setThemeModeState] = useState<'light' | 'dark' | 'sepia'>(() => {
    const saved = localStorage.getItem('kidase_theme_mode');
    return (saved as 'light' | 'dark' | 'sepia') || 'light';
  });

  // 4. User Profile Details
  const [userName, setUserNameState] = useState<string>(() => {
    const saved = localStorage.getItem('kidase_username');
    return saved || 'Believer';
  });

  const [spiritualGoal, setSpiritualGoalState] = useState<string>(() => {
    const saved = localStorage.getItem('kidase_spiritual_goal');
    return saved || 'Pray daily and read the Psalms';
  });

  const [streakCount, setStreakCountState] = useState<number>(() => {
    const saved = localStorage.getItem('kidase_streak_count');
    return saved ? parseInt(saved, 10) : 3; // initialized with 3 days as nice starting default
  });

  const [completedPrayers, setCompletedPrayersState] = useState<{ [dateStr: string]: string[] }>(() => {
    const saved = localStorage.getItem('kidase_completed_prayers');
    return saved ? JSON.parse(saved) : {};
  });

  // 5. Favorites lists
  const [favoritePrayers, setFavoritePrayersState] = useState<string[]>(() => {
    const saved = localStorage.getItem('kidase_fav_prayers');
    return saved ? JSON.parse(saved) : ['morning'];
  });

  const [favoriteSaints, setFavoriteSaintsState] = useState<string[]>(() => {
    const saved = localStorage.getItem('kidase_fav_saints');
    return saved ? JSON.parse(saved) : ['st-mary'];
  });

  const [favoriteMezmurs, setFavoriteMezmursState] = useState<string[]>(() => {
    const saved = localStorage.getItem('kidase_fav_mezmurs');
    return saved ? JSON.parse(saved) : ['mar-m-1'];
  });

  const [bookmarks, setBookmarksState] = useState<string[]>(() => {
    const saved = localStorage.getItem('kidase_bookmarks');
    return saved ? JSON.parse(saved) : ['psalm-23'];
  });

  // 6. Reminder Settings
  const [remindersEnabled, setRemindersEnabledState] = useState<boolean>(() => {
    const saved = localStorage.getItem('kidase_reminders_enabled');
    return saved ? saved === 'true' : true;
  });

  const [prayerReminders, setPrayerRemindersState] = useState<{ [prayerId: string]: boolean }>(() => {
    const saved = localStorage.getItem('kidase_prayer_reminders');
    return saved ? JSON.parse(saved) : {
      morning: true,
      'third-hour': false,
      'sixth-hour': true,
      'ninth-hour': false,
      evening: true,
      night: false,
      midnight: false
    };
  });

  // 7. Navigation/Active Tab
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Persistence triggers
  useEffect(() => {
    localStorage.setItem('kidase_language', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('kidase_font_size', fontSize);
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem('kidase_theme_mode', themeMode);
    // Apply styling to html tag for global tailwind support
    const root = window.document.documentElement;
    root.classList.remove('dark', 'sepia-theme');
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else if (themeMode === 'sepia') {
      root.classList.add('sepia-theme');
    }
  }, [themeMode]);

  useEffect(() => {
    localStorage.setItem('kidase_username', userName);
  }, [userName]);

  useEffect(() => {
    localStorage.setItem('kidase_spiritual_goal', spiritualGoal);
  }, [spiritualGoal]);

  useEffect(() => {
    localStorage.setItem('kidase_streak_count', streakCount.toString());
  }, [streakCount]);

  useEffect(() => {
    localStorage.setItem('kidase_completed_prayers', JSON.stringify(completedPrayers));
  }, [completedPrayers]);

  useEffect(() => {
    localStorage.setItem('kidase_fav_prayers', JSON.stringify(favoritePrayers));
  }, [favoritePrayers]);

  useEffect(() => {
    localStorage.setItem('kidase_fav_saints', JSON.stringify(favoriteSaints));
  }, [favoriteSaints]);

  useEffect(() => {
    localStorage.setItem('kidase_fav_mezmurs', JSON.stringify(favoriteMezmurs));
  }, [favoriteMezmurs]);

  useEffect(() => {
    localStorage.setItem('kidase_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem('kidase_reminders_enabled', remindersEnabled ? 'true' : 'false');
  }, [remindersEnabled]);

  useEffect(() => {
    localStorage.setItem('kidase_prayer_reminders', JSON.stringify(prayerReminders));
  }, [prayerReminders]);

  // Setters
  const setLanguage = (lang: Language) => setLanguageState(lang);
  const setFontSize = (size: 'sm' | 'md' | 'lg' | 'xl') => setFontSizeState(size);
  const setThemeMode = (theme: 'light' | 'dark' | 'sepia') => setThemeModeState(theme);
  const setUserName = (name: string) => setUserNameState(name);
  const setSpiritualGoal = (goal: string) => setSpiritualGoalState(goal);

  const incrementStreak = () => setStreakCountState(prev => prev + 1);
  const resetStreak = () => setStreakCountState(0);

  const togglePrayerCompletion = (dateStr: string, prayerId: string) => {
    setCompletedPrayersState(prev => {
      const dayPrayers = prev[dateStr] ? [...prev[dateStr]] : [];
      const index = dayPrayers.indexOf(prayerId);
      if (index > -1) {
        dayPrayers.splice(index, 1);
      } else {
        dayPrayers.push(prayerId);
      }
      return {
        ...prev,
        [dateStr]: dayPrayers
      };
    });

    // Automatically check and update streak if they completed a prayer today
    const todayStr = new Date().toISOString().split('T')[0];
    if (dateStr === todayStr) {
      // If adding a completed prayer and previous streak was 0, set to 1
      if (streakCount === 0) {
        setStreakCountState(1);
      }
    }
  };

  const toggleFavoritePrayer = (id: string) => {
    setFavoritePrayersState(prev =>
      prev.includes(id) ? prev.filter(pId => pId !== id) : [...prev, id]
    );
  };

  const toggleFavoriteSaint = (id: string) => {
    setFavoriteSaintsState(prev =>
      prev.includes(id) ? prev.filter(sId => sId !== id) : [...prev, id]
    );
  };

  const toggleFavoriteMezmur = (id: string) => {
    setFavoriteMezmursState(prev =>
      prev.includes(id) ? prev.filter(mId => mId !== id) : [...prev, id]
    );
  };

  const toggleBookmark = (id: string) => {
    setBookmarksState(prev =>
      prev.includes(id) ? prev.filter(bId => bId !== id) : [...prev, id]
    );
  };

  const setRemindersEnabled = (enabled: boolean) => setRemindersEnabledState(enabled);

  const togglePrayerReminderSetting = (prayerId: string) => {
    setPrayerRemindersState(prev => ({
      ...prev,
      [prayerId]: !prev[prayerId]
    }));
  };

  const t = (keyStr: string): string => {
    const keys = keyStr.split('.');
    let result: any = language === 'ge' ? gezTranslations : language === 'am' ? amTranslations : enTranslations;
    for (const key of keys) {
      if (result && result[key] !== undefined) {
        result = result[key];
      } else {
        let fallbackResult: any = enTranslations;
        for (const fKey of keys) {
          if (fallbackResult && fallbackResult[fKey] !== undefined) {
            fallbackResult = fallbackResult[fKey];
          } else {
            return keyStr;
          }
        }
        return fallbackResult;
      }
    }
    return typeof result === 'string' ? result : keyStr;
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        fontSize,
        setFontSize,
        themeMode,
        setThemeMode,
        userName,
        setUserName,
        spiritualGoal,
        setSpiritualGoal,
        streakCount,
        incrementStreak,
        resetStreak,
        completedPrayers,
        togglePrayerCompletion,
        favoritePrayers,
        toggleFavoritePrayer,
        favoriteSaints,
        toggleFavoriteSaint,
        favoriteMezmurs,
        toggleFavoriteMezmur,
        bookmarks,
        toggleBookmark,
        remindersEnabled,
        setRemindersEnabled,
        activeTab,
        setActiveTab,
        prayerReminders,
        togglePrayerReminderSetting,
        t
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
