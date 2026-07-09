/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { PRAYERS } from '../data/prayers';
import { SAINTS } from '../data/saints';
import { MEZMURS } from '../data/mezmurs';
import { User, Shield, Bell, Languages, Layout, Heart, Edit2, Check, Award, Flame, LogOut, Cloud, CloudOff, Clock, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ProfileTabProps {
  onSelectPrayer: (prayerId: string) => void;
  onSelectSaint: (saintId: string) => void;
  onNavigate: (tab: string) => void;
  onOpenAuthModal?: () => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({ onSelectPrayer, onSelectSaint, onNavigate, onOpenAuthModal }) => {
  const {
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
    favoritePrayers,
    favoriteSaints,
    favoriteMezmurs,
    remindersEnabled,
    setRemindersEnabled,
    t
  } = useApp();

  const { user, isGuest, userData, lastSyncTime, logOut, isSyncing } = useAuth();

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [tempName, setTempName] = useState(userName);
  const [tempGoal, setTempGoal] = useState(spiritualGoal);

  const handleSaveProfile = () => {
    setUserName(tempName);
    setSpiritualGoal(tempGoal);
    setIsEditingProfile(false);
  };

  // Get favorite items objects
  const favPrayersList = PRAYERS.filter(p => favoritePrayers.includes(p.id));
  const favSaintsList = SAINTS.filter(s => favoriteSaints.includes(s.id));
  const favMezmursList = MEZMURS.filter(m => favoriteMezmurs.includes(m.id));

  return (
    <div className="space-y-6" id="profile-tab">
      {/* Introduction Card */}
      <div className="bg-soft-cream rounded-3xl p-6 shadow-sm border border-gold-500/20 flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="flex items-center space-x-4 w-full md:w-auto">
          {/* Avatar with cross */}
          <div className="w-16 h-16 rounded-full bg-burgundy-900 flex items-center justify-center border-2 border-gold-500 shadow relative">
            <User className="w-8 h-8 text-gold-300" />
            <div className="absolute -bottom-1 -right-1 bg-gold-500 text-burgundy-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold border border-soft-cream">
              ✝
            </div>
          </div>

          <div className="space-y-1">
            <h1 className="font-serif text-xl font-bold text-burgundy-900">
              {userName}
            </h1>
            <p className="text-xs text-dark-brown/70 leading-relaxed font-sans max-w-md">
              🎯 {spiritualGoal}
            </p>
          </div>
        </div>

        {/* Streak Counter and Edit Button */}
        <div className="flex items-center space-x-3 w-full md:w-auto justify-end">
          <div className="bg-gold-500/15 border border-gold-500/30 text-burgundy-900 rounded-2xl px-4 py-2 flex items-center space-x-2 text-sm font-bold shadow-sm">
            <Flame className="w-5 h-5 text-gold-600 fill-gold-500" />
            <div>
              <p className="text-[10px] font-mono text-gold-600 uppercase tracking-wider font-bold leading-none">{t("dashboard.streak").toUpperCase()}</p>
              <p className="font-serif text-base font-bold mt-0.5">{streakCount} {language === 'en' ? 'Days' : 'ቀናት'}</p>
            </div>
          </div>

          <button
            onClick={() => {
              setTempName(userName);
              setTempGoal(spiritualGoal);
              setIsEditingProfile(!isEditingProfile);
            }}
            className="p-3 rounded-2xl bg-warm-ivory border border-gold-500/20 text-dark-brown hover:bg-gold-500/15 transition-colors"
          >
            {isEditingProfile ? <Check className="w-4 h-4 text-burgundy-700" /> : <Edit2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Editing Form */}
      {isEditingProfile && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gold-100/40 border border-gold-500/20 rounded-3xl p-6 shadow-inner space-y-4 max-w-2xl"
        >
          <h3 className="font-serif font-bold text-sm text-burgundy-900">
            {t("profile.editProfile")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase text-dark-brown/50">{t("profile.userName")} :</label>
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                className="w-full bg-soft-cream text-dark-brown text-sm px-4 py-2.5 rounded-xl border border-gold-500/20 focus:outline-none focus:border-burgundy-700"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase text-dark-brown/50">{t("profile.spiritualGoal")} :</label>
              <input
                type="text"
                value={tempGoal}
                onChange={(e) => setTempGoal(e.target.value)}
                className="w-full bg-soft-cream text-dark-brown text-sm px-4 py-2.5 rounded-xl border border-gold-500/20 focus:outline-none focus:border-burgundy-700"
              />
            </div>
          </div>
          <button
            onClick={handleSaveProfile}
            className="bg-burgundy-700 hover:bg-burgundy-800 text-soft-cream px-5 py-2 rounded-xl text-xs font-semibold transition-colors"
          >
            {t("profile.saveProfile")}
          </button>
        </motion.div>
      )}

      {/* Account & Sync Status Section */}
      <div className="bg-gradient-to-br from-burgundy-50 to-gold-50 rounded-3xl p-6 shadow-sm border border-gold-500/20">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Cloud className="w-5 h-5 text-burgundy-700" />
            <h2 className="font-serif font-bold text-lg text-burgundy-900">
              {language === 'en' ? 'Account & Cloud Sync' : 'ሂሳብ እና ደመና ማመሳሰያ'}
            </h2>
          </div>
        </div>

        {isGuest ? (
          <div className="space-y-4">
            <div className="p-4 bg-warm-ivory border border-gold-500/30 rounded-xl">
              <p className="text-sm text-dark-brown/80 mb-3">
                {language === 'en'
                  ? '👤 You are currently using Kidane as a Guest. Your progress is saved locally on this device.'
                  : '👤 በአሁኑ ጊዜ Kidane ን እንደ ጎብ ሃብተ-ወሪ ነበርክ። የእርስዎ እድገት በዚህ መሳሪያ ላይ ይቀመጣል።'}
              </p>
              <button
                onClick={onOpenAuthModal}
                className="w-full bg-burgundy-700 hover:bg-burgundy-800 text-soft-cream px-4 py-2.5 rounded-xl text-sm font-semibold transition-all"
              >
                {language === 'en' ? 'Create Account to Sync to Cloud' : 'ሂሳብ ይፍጠሩ'}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Account Info */}
            <div className="p-4 bg-soft-cream border border-gold-500/30 rounded-xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs font-mono uppercase text-dark-brown/50">
                    {language === 'en' ? 'Christian Name' : 'የክርስትና ስም'}
                  </p>
                  <p className="text-sm font-serif font-bold text-burgundy-900 mt-1">
                    {userData?.christianName || user?.displayName || 'Believer'}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-mono uppercase text-dark-brown/50">
                    {language === 'en' ? 'Email Address' : 'ኢሜይል አድራሻ'}
                  </p>
                  <p className="text-sm font-serif font-bold text-burgundy-900 mt-1">
                    {user?.email}
                  </p>
                </div>
              </div>

              {/* Sync Status */}
              <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-200 rounded-lg mb-4">
                <div className="flex items-center space-x-2">
                  <Cloud className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-semibold text-emerald-700">
                    {language === 'en' ? 'Cloud Synced' : 'ደመና ተመሳሰለ'}
                  </span>
                </div>
                {isSyncing && (
                  <div className="w-3 h-3 border-2 border-emerald-600/30 border-t-emerald-600 rounded-full animate-spin" />
                )}
                {!isSyncing && lastSyncTime && (
                  <span className="text-xs text-emerald-600 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {lastSyncTime.toLocaleTimeString()}
                  </span>
                )}
              </div>

              {/* Sign Out Button */}
              <button
                onClick={async () => {
                  await logOut();
                }}
                className="w-full bg-red-50 hover:bg-red-100 text-red-700 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all border border-red-200 flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                {language === 'en' ? 'Sign Out' : 'ወጣ'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Profile Settings split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Settings column (2 cols on large screen) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-soft-cream rounded-3xl p-6 shadow-sm border border-gold-500/20 space-y-6">
            <h2 className="font-serif font-bold text-lg text-burgundy-900 border-b border-gold-500/20 pb-2">
              {t("profile.title")}
            </h2>

            {/* Language Settings */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-gold-500/10 pb-4">
              <div className="space-y-0.5 flex items-start space-x-2.5">
                <Languages className="w-5 h-5 text-burgundy-700 mt-0.5" />
                <div>
                  <h4 className="font-serif text-sm font-bold text-dark-brown">
                    {t("profile.langSelection")}
                  </h4>
                  <p className="text-xs text-dark-brown/60">
                    {t("profile.langSub")}
                  </p>
                </div>
              </div>
              <div className="flex space-x-1.5">
                {[
                  { code: 'en', label: 'English' },
                  { code: 'am', label: 'አማርኛ' },
                  { code: 'ge', label: 'ግዕዝ' }
                ].map(langItem => (
                  <button
                    key={langItem.code}
                    onClick={() => setLanguage(langItem.code as any)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                      language === langItem.code
                        ? 'bg-burgundy-700 text-soft-cream border-burgundy-700 shadow-sm'
                        : 'bg-warm-ivory text-dark-brown border-gold-500/20 hover:bg-gold-500/10'
                    }`}
                  >
                    {langItem.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Theme Settings */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-gold-500/10 pb-4">
              <div className="space-y-0.5 flex items-start space-x-2.5">
                <Layout className="w-5 h-5 text-burgundy-700 mt-0.5" />
                <div>
                  <h4 className="font-serif text-sm font-bold text-dark-brown">
                    {t("profile.visualTheme")}
                  </h4>
                  <p className="text-xs text-dark-brown/60">
                    {t("profile.themeSub")}
                  </p>
                </div>
              </div>
              <div className="flex space-x-1.5">
                {[
                  { code: 'light', label: language === 'en' ? 'Light' : 'ብርሃን' },
                  { code: 'dark', label: language === 'en' ? 'Dark' : 'ጨለማ' },
                  { code: 'sepia', label: language === 'en' ? 'Sepia' : 'ወርቃማ' }
                ].map(thmItem => (
                  <button
                    key={thmItem.code}
                    onClick={() => setThemeMode(thmItem.code as any)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                      themeMode === thmItem.code
                        ? 'bg-burgundy-700 text-soft-cream border-burgundy-700 shadow-sm'
                        : 'bg-warm-ivory text-dark-brown border-gold-500/20 hover:bg-gold-500/10'
                    }`}
                  >
                    {thmItem.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Reminder Settings */}
            <div className="flex justify-between items-center pb-2">
              <div className="space-y-0.5 flex items-start space-x-2.5">
                <Bell className="w-5 h-5 text-burgundy-700 mt-0.5" />
                <div>
                  <h4 className="font-serif text-sm font-bold text-dark-brown">
                    {t("profile.reminders")}
                  </h4>
                  <p className="text-xs text-dark-brown/60">
                    {t("profile.remindersSub")}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setRemindersEnabled(!remindersEnabled)}
                className={`w-14 h-7 rounded-full p-1 transition-colors duration-300 ${
                  remindersEnabled ? 'bg-burgundy-700' : 'bg-gold-500/20'
                }`}
              >
                <div
                  className={`bg-soft-cream w-5 h-5 rounded-full shadow-md transform transition-transform duration-300 ${
                    remindersEnabled ? 'translate-x-7' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Favorites list (1 col on large) */}
        <div className="space-y-6">
          <div className="bg-soft-cream rounded-3xl p-6 shadow-sm border border-gold-500/20 space-y-4">
            <div className="flex items-center space-x-2 text-burgundy-700 border-b border-gold-500/20 pb-2">
              <Heart className="w-5 h-5 text-burgundy-700 fill-burgundy-700" />
              <h2 className="font-serif font-bold text-base text-dark-brown">
                {t("profile.savedFavorites")}
              </h2>
            </div>

            {/* Favorite Prayers */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-dark-brown/50 font-bold">
                {language === 'en' ? 'Prayers' : 'የተወደዱ ጸሎቶች'}
              </h4>
              {favPrayersList.length > 0 ? (
                <div className="space-y-1.5">
                  {favPrayersList.map(p => (
                    <button
                      key={p.id}
                      onClick={() => onSelectPrayer(p.id)}
                      className="w-full text-left p-2.5 rounded-xl bg-warm-ivory/50 hover:bg-gold-500/10 text-xs font-serif font-bold text-burgundy-900 border border-gold-500/15 transition-all block truncate"
                    >
                      ✦ {p.name[language] || p.name['en']}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-dark-brown/40 italic px-1">
                  {language === 'en' ? 'No prayers saved.' : 'ምንም የለም።'}
                </p>
              )}
            </div>

            {/* Favorite Saints */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-dark-brown/50 font-bold">
                {language === 'en' ? 'Saints' : 'የተወደዱ ቅዱሳን'}
              </h4>
              {favSaintsList.length > 0 ? (
                <div className="space-y-1.5">
                  {favSaintsList.map(s => (
                    <button
                      key={s.id}
                      onClick={() => onSelectSaint(s.id)}
                      className="w-full text-left p-2.5 rounded-xl bg-warm-ivory/50 hover:bg-gold-500/10 text-xs font-serif font-bold text-burgundy-900 border border-gold-500/15 transition-all block truncate"
                    >
                      ⛪ {s.name[language] || s.name['en']}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-dark-brown/40 italic px-1">
                  {language === 'en' ? 'No saints saved.' : 'ምንም የለም።'}
                </p>
              )}
            </div>

            {/* Favorite Mezmurs */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-dark-brown/50 font-bold">
                {language === 'en' ? 'Mezmurs' : 'የተወደዱ መዝሙራት'}
              </h4>
              {favMezmursList.length > 0 ? (
                <div className="space-y-1.5">
                  {favMezmursList.map(m => (
                    <button
                      key={m.id}
                      onClick={() => onNavigate('mezmur')}
                      className="w-full text-left p-2.5 rounded-xl bg-warm-ivory/50 hover:bg-gold-500/10 text-xs font-serif font-bold text-burgundy-900 border border-gold-500/15 transition-all block truncate"
                    >
                      🎶 {m.title[language] || m.title['en']}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-dark-brown/40 italic px-1">
                  {language === 'en' ? 'No hymns saved.' : 'ምንም የለም።'}
                </p>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
