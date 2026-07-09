/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'en' | 'am' | 'ge';

export interface Prayer {
  id: string;
  name: { [key in Language]: string };
  time: string; // e.g. "6:00 AM (12:00 Local)"
  hourDescription: string; // e.g. "Morning Prayer"
  theologicalSignificance: { [key in Language]: string };
  text: { [key in Language]: string };
  audioUrl?: string;
  duration: string;
}

export interface Saint {
  id: string;
  name: { [key in Language]: string };
  feastDays: string[]; // e.g. ["Ter 11", "Miyazya 21"]
  biography: { [key in Language]: string };
  teachings: { [key in Language]: string };
  miracles?: { [key in Language]: string }[];
  imageName?: string;
}

export interface ScriptureReading {
  id: string;
  category: 'Old Testament' | 'New Testament' | 'Psalms' | 'Gospel';
  reference: { [key in Language]: string };
  text: { [key in Language]: string };
}

export interface DailyDevotional {
  dateStr: string; // e.g. "Meskerem 1"
  saint: Saint;
  fastingStatus: {
    isFasting: boolean;
    name: { [key in Language]: string };
    type: string; // "Weekly", "Lent", "Prophets", etc.
  };
  scriptures: ScriptureReading[];
  quote: {
    text: { [key in Language]: string };
    author: { [key in Language]: string };
  };
}

export interface Mezmur {
  id: string;
  title: { [key in Language]: string };
  artist: { [key in Language]: string };
  category: 'Chant' | 'Modern' | 'Hymn' | 'Lent';
  lyrics: { [key in Language]: string };
  translation?: string;
  audioUrl: string;
  duration: string;
}

export interface UserProfile {
  name: string;
  spiritualGoal: string;
  streakCount: number;
  lastActiveDate?: string;
  favoriteSaints: string[]; // saint IDs
  favoritePrayers: string[]; // prayer IDs
  favoriteMezmurs: string[]; // mezmur IDs
  completedPrayers: { [dateStr: string]: string[] }; // { "2026-07-08": ["morning", "third-hour"] }
  fontSize: 'sm' | 'md' | 'lg' | 'xl';
  themeMode: 'light' | 'dark' | 'sepia';
  remindersEnabled: boolean;
  prayerReminders: { [prayerId: string]: boolean };
}
