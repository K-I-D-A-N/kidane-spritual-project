/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { convertGregorianToEthiopian, getFastingStatus, getDailyCommemoration } from '../utils/ethiopianCalendar';
import { BIBLE_READINGS, INSPIRATIONAL_QUOTES } from '../data/bible';
import { PRAYERS } from '../data/prayers';
import { SAINTS } from '../data/saints';
import { motion } from 'motion/react';
import { Calendar, ShieldAlert, BookOpen, Clock, Heart, Award, ArrowRight, Volume2, BookMarked, User } from 'lucide-react';

interface DashboardTabProps {
  onNavigate: (tab: string) => void;
  onSelectPrayer: (prayerId: string) => void;
  onSelectSaint: (saintId: string) => void;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({ onNavigate, onSelectPrayer, onSelectSaint }) => {
  const { language, userName, completedPrayers, favoriteSaints, streakCount, t } = useApp();
  const [gDate, setGDate] = useState(new Date());
  const [countdownStr, setCountdownStr] = useState('');
  const [nextPrayerName, setNextPrayerName] = useState('');

  // Update current time
  useEffect(() => {
    const timer = setInterval(() => {
      setGDate(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const ethDate = convertGregorianToEthiopian(gDate);
  const fasting = getFastingStatus(ethDate, gDate);
  const commemoration = getDailyCommemoration(ethDate.day);

  // Find saint of the day object if it exists in the database
  const todaySaintId = ethDate.day === 21 || ethDate.day === 1 || ethDate.day === 16 ? 'st-mary' :
                       ethDate.day === 12 ? 'archangel-michael' :
                       ethDate.day === 23 ? 'st-george' :
                       ethDate.day === 24 ? 'tekle-haymanot' : 'tekle-haymanot'; // default / backup
  const todaySaint = SAINTS.find(s => s.id === todaySaintId) || SAINTS[0];

  // Calculate next prayer countdown
  useEffect(() => {
    const hours = gDate.getHours();
    const minutes = gDate.getMinutes();
    const seconds = gDate.getSeconds();

    const prayerSchedule = [
      { id: 'morning', targetHour: 6, labelEn: 'Morning Prayer', labelAm: 'የነጋት ጸሎት' },
      { id: 'third-hour', targetHour: 9, labelEn: 'Third Hour Prayer', labelAm: 'የሠልስት ጸሎት' },
      { id: 'sixth-hour', targetHour: 12, labelEn: 'Sixth Hour Prayer', labelAm: 'የቀትር ጸሎት' },
      { id: 'ninth-hour', targetHour: 15, labelEn: 'Ninth Hour Prayer', labelAm: 'የተሰዓት ጸሎት' },
      { id: 'evening', targetHour: 18, labelEn: 'Evening Prayer', labelAm: 'የምሽት ጸሎት' },
      { id: 'night', targetHour: 21, labelEn: 'Night Prayer', labelAm: 'የመኝታ ጸሎት' },
      { id: 'midnight', targetHour: 24, targetHour2: 0, labelEn: 'Midnight Prayer', labelAm: 'የመንፈቀ ሌሊት ጸሎት' }
    ];

    let next = prayerSchedule[0];
    let minDiff = 24 * 60; // large value in minutes

    prayerSchedule.forEach(p => {
      let diff = p.targetHour * 60 - (hours * 60 + minutes);
      if (diff <= 0) {
        diff += 24 * 60; // wraps to tomorrow
      }
      if (diff < minDiff) {
        minDiff = diff;
        next = p;
      }
    });

    setNextPrayerName(language === 'en' ? next.labelEn : next.labelAm);

    // Format countdown
    const hoursRemaining = Math.floor(minDiff / 60);
    const minutesRemaining = minDiff % 60;
    const secondsRemaining = 59 - seconds;

    const pad = (num: number) => num.toString().padStart(2, '0');
    setCountdownStr(`${pad(hoursRemaining)}:${pad(minutesRemaining)}:${pad(secondsRemaining)}`);
  }, [gDate, language]);

  // Today's scripture reading (cycle through mock readings based on day of month)
  const scriptureIndex = ethDate.day % BIBLE_READINGS.length;
  const scripture = BIBLE_READINGS[scriptureIndex] || BIBLE_READINGS[0];

  // Today's inspirational quote (cycle based on day)
  const quoteIndex = ethDate.day % INSPIRATIONAL_QUOTES.length;
  const quote = INSPIRATIONAL_QUOTES[quoteIndex] || INSPIRATIONAL_QUOTES[0];

  // Today's completion stats
  const dateStr = gDate.toISOString().split('T')[0];
  const completedToday = completedPrayers[dateStr] || [];
  const completedCount = completedToday.length;

  return (
    <div className="space-y-6" id="dashboard-tab">
      {/* 1. Header Greeting Card */}
      <div className="bg-gradient-to-r from-burgundy-800 to-burgundy-900 text-soft-cream rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden border-2 border-gold-500">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 pointer-events-none bg-[url('/src/assets/images/ethiopian_orthodox_cross_1783504957019.jpg')] bg-cover bg-center" />
        <div className="relative z-10 space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-gold-400 font-mono tracking-widest text-xs uppercase block mb-1">
                {t("dashboard.companion")}
              </span>
              <h1 className="font-serif text-3xl md:text-4xl text-soft-cream font-bold leading-tight">
                {t("dashboard.greeting") + (language === 'en' ? ', ' : '፥ ') + userName}
              </h1>
            </div>
            {streakCount > 0 && (
              <div className="bg-gold-500/20 border border-gold-500 text-gold-300 rounded-2xl px-3 py-1.5 flex items-center space-x-1.5 text-sm font-semibold">
                <span>🔥</span>
                <span>{streakCount} {t("dashboard.streak")}</span>
              </div>
            )}
          </div>

          {/* Quick Date Display */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-soft-cream/15">
            <div>
              <p className="text-soft-cream/70 text-xs uppercase tracking-wider font-sans">
                {t("dashboard.ethDateLabel")}
              </p>
              <p className="font-serif text-lg text-gold-300">
                {ethDate.dayOfWeekEn}, {ethDate.monthNameEn} {ethDate.day}, {ethDate.year} ዓ.ም
              </p>
              <p className="text-xs text-soft-cream/60 mt-0.5">
                {ethDate.dayOfWeekAm}፣ {ethDate.monthNameAm} {ethDate.day} ቀን {ethDate.year} ዓ.ም
              </p>
            </div>
            <div>
              <p className="text-soft-cream/70 text-xs uppercase tracking-wider font-sans">
                {t("dashboard.gregDateLabel")}
              </p>
              <p className="font-serif text-lg text-soft-cream">
                {gDate.toLocaleDateString(language === 'en' ? 'en-US' : 'am-ET', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
              <p className="text-xs text-soft-cream/60 mt-0.5">
                {gDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })} (UTC)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Fasting, Feasts and Countdown Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Fasting Widget */}
        <div className="bg-soft-cream rounded-3xl p-6 shadow-sm border border-gold-500/20 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-burgundy-700">
              <ShieldAlert className="w-5 h-5 text-burgundy-700" />
              <h2 className="font-serif font-bold text-lg text-dark-brown">
                {t("dashboard.fastingFeast")}
              </h2>
            </div>
            <div className="bg-burgundy-100/40 p-4 rounded-xl border border-burgundy-700/10">
              <p className="text-xs font-mono uppercase tracking-wider text-burgundy-800">
                {fasting.isFasting ? t("dashboard.fastingDay") : t("dashboard.feastDay")}
              </p>
              <p className="font-serif text-xl font-bold text-burgundy-900 mt-1">
                {language === 'en' ? fasting.name.en : language === 'am' ? fasting.name.am : fasting.name.ge}
              </p>
              <p className="text-xs text-dark-brown/70 mt-1">
                {fasting.isFasting ? t("dashboard.fastingRule") : t("dashboard.feastRule")}
              </p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('calendar')}
            className="flex items-center space-x-1.5 text-xs font-semibold text-burgundy-700 hover:text-gold-600 transition-colors mt-4 group self-start"
          >
            <span>{t("dashboard.viewCalendar")}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Prayer Countdown Widget */}
        <div className="bg-soft-cream rounded-3xl p-6 shadow-sm border border-gold-500/20 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-burgundy-700">
              <Clock className="w-5 h-5 text-gold-500" />
              <h2 className="font-serif font-bold text-lg text-dark-brown">
                {t("dashboard.nextPrayer")}
              </h2>
            </div>
            <div className="bg-gold-100/40 p-4 rounded-xl border border-gold-500/20">
              <p className="text-xs font-mono uppercase tracking-wider text-gold-600">
                {nextPrayerName}
              </p>
              <p className="font-mono text-3xl font-bold text-burgundy-900 tracking-wider mt-1">
                {countdownStr}
              </p>
              <p className="text-xs text-dark-brown/70 mt-1">
                {t("dashboard.prayerInstruction")}
              </p>
            </div>
          </div>

          {/* Mini Seven Prayers Completion Icons */}
          <div className="mt-4 pt-3 border-t border-gold-500/20">
            <p className="text-xs font-sans text-dark-brown/60 mb-2">
              {t("dashboard.prayerCompletion") + ` (${completedCount}/7 ` + (language === 'en' ? 'Today):' : '):')}
            </p>
            <div className="flex justify-between">
              {PRAYERS.map(p => {
                const isCompleted = completedToday.includes(p.id);
                return (
                  <button
                    key={p.id}
                    onClick={() => onSelectPrayer(p.id)}
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all relative group ${
                      isCompleted 
                        ? 'bg-gold-500 text-burgundy-900 shadow' 
                        : 'bg-dark-brown/5 text-dark-brown/40 border border-dark-brown/10 hover:bg-dark-brown/10'
                    }`}
                    title={language === 'en' ? p.name.en : p.name.am}
                  >
                    {p.id === 'morning' ? 'ነ' : p.id === 'third-hour' ? 'ሠ' : p.id === 'sixth-hour' ? 'ቀ' : p.id === 'ninth-hour' ? 'ተ' : p.id === 'evening' ? 'ሰ' : p.id === 'night' ? 'መ' : 'ለ'}
                    <span className="absolute bottom-full mb-1.5 left-1/2 -translate-x-1/2 bg-burgundy-900 text-soft-cream text-[10px] py-0.5 px-2 rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-30 shadow-lg border border-gold-500/20">
                      {language === 'en' ? p.name.en : p.name.am}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Saint of the Day & Scripture Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Saint of the Day (2 cols on large screen) */}
        <div className="bg-soft-cream rounded-3xl p-6 shadow-sm border border-gold-500/20 lg:col-span-2 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-burgundy-700">
                <Award className="w-5 h-5 text-gold-500" />
                <h2 className="font-serif font-bold text-lg text-dark-brown">
                  {t("dashboard.todaySaint")}
                </h2>
              </div>
              <span className="bg-gold-100 text-gold-600 font-serif text-xs px-2.5 py-0.5 rounded-full border border-gold-500/20">
                {language === 'en' ? `Day ${ethDate.day}` : language === 'am' ? `ቀን ${ethDate.day}` : `ዕለት ${ethDate.day}`}
              </span>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-start">
              {/* Saint Image / Cross placeholder */}
              <div className="w-24 h-24 rounded-xl overflow-hidden bg-burgundy-900 flex-shrink-0 border-2 border-gold-500 flex items-center justify-center relative shadow-inner">
                <img 
                  src="/src/assets/images/ethiopian_orthodox_cross_1783504957019.jpg" 
                  alt="Ethiopian Cross" 
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
                <span className="text-gold-300 font-serif text-2xl z-10 font-bold">⛪</span>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-gold-600 font-mono uppercase tracking-wider">
                  {t("dashboard.commemorated")}
                </p>
                <h3 className="font-serif text-xl font-bold text-burgundy-900">
                  {language === 'en' ? commemoration.saintName.en : language === 'am' ? commemoration.saintName.am : commemoration.saintName.ge}
                </h3>
                {commemoration.feasts.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {commemoration.feasts.map((f, idx) => (
                      <span key={idx} className="bg-burgundy-100 text-burgundy-800 text-[10px] px-2 py-0.5 rounded font-medium">
                        ✦ {language === 'en' ? f.en : f.am}
                      </span>
                    ))}
                  </div>
                )}
                <p className="text-sm text-dark-brown/80 line-clamp-3 pt-2">
                  {language === 'en' ? todaySaint.biography.en : language === 'am' ? todaySaint.biography.am : todaySaint.biography.ge}
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center mt-4 pt-3 border-t border-gold-500/20">
            <button
              onClick={() => onSelectSaint(todaySaint.id)}
              className="text-xs font-semibold text-burgundy-700 hover:text-gold-600 transition-colors flex items-center space-x-1"
            >
              <span>{t("dashboard.readBio")}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onNavigate('saints')}
              className="text-xs text-dark-brown/50 hover:text-burgundy-700 transition-colors"
            >
              {t("dashboard.browseLibrary")}
            </button>
          </div>
        </div>

        {/* Daily Scripture Widget */}
        <div className="bg-soft-cream rounded-3xl p-6 shadow-sm border border-gold-500/20 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-burgundy-700">
              <BookOpen className="w-5 h-5 text-burgundy-700" />
              <h2 className="font-serif font-bold text-lg text-dark-brown">
                {t("dashboard.dailyScripture")}
              </h2>
            </div>
            <div className="space-y-2">
              <span className="bg-burgundy-100 text-burgundy-800 text-[10px] px-2 py-0.5 rounded font-mono uppercase tracking-wider">
                {scripture.category}
              </span>
              <p className="font-serif text-base font-bold text-burgundy-900">
                {language === 'en' ? scripture.reference.en : language === 'am' ? scripture.reference.am : scripture.reference.ge}
              </p>
              <p className="text-sm text-dark-brown/80 line-clamp-5 italic">
                "{language === 'en' ? scripture.text.en : language === 'am' ? scripture.text.am : scripture.text.ge}"
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('scriptures')}
            className="flex items-center space-x-1.5 text-xs font-semibold text-burgundy-700 hover:text-gold-600 transition-colors mt-4 group self-start"
          >
            <span>{t("dashboard.openScriptures")}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* 4. Inspirational Orthodox Quote */}
      <div className="bg-gold-100/30 border border-gold-500/20 rounded-2xl p-6 shadow-inner relative overflow-hidden">
        <span className="absolute -right-4 -bottom-6 text-9xl text-gold-500/10 font-serif pointer-events-none">”</span>
        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-3">
          <p className="text-xs uppercase tracking-wider font-mono text-gold-600 font-bold">
            {t("dashboard.wisdom")}
          </p>
          <p className="font-serif text-lg text-burgundy-900 italic font-medium leading-relaxed">
            "{language === 'en' ? quote.text.en : language === 'am' ? quote.text.am : quote.text.ge}"
          </p>
          <p className="text-xs font-semibold text-dark-brown/70">
            — {language === 'en' ? quote.author.en : language === 'am' ? quote.author.am : quote.author.ge}
          </p>
        </div>
      </div>
    </div>
  );
};
