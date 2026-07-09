/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { PRAYERS } from '../data/prayers';
import { Prayer, Language } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, CheckCircle2, Play, Pause, Bell, BellOff, ArrowLeft, Heart, Volume2, Award } from 'lucide-react';

interface PrayersTabProps {
  selectedPrayerId?: string | null;
  onClearSelectedPrayer?: () => void;
}

export const PrayersTab: React.FC<PrayersTabProps> = ({ selectedPrayerId, onClearSelectedPrayer }) => {
  const { 
    language, 
    completedPrayers, 
    togglePrayerCompletion, 
    favoritePrayers, 
    toggleFavoritePrayer,
    prayerReminders,
    togglePrayerReminderSetting,
    t
  } = useApp();

  const [activePrayer, setActivePrayer] = useState<Prayer | null>(null);
  const [readingLang, setReadingLang] = useState<Language>(language);
  const [isHumming, setIsHumming] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);

  // If a prayer was selected externally (e.g. from the dashboard), open it immediately
  useEffect(() => {
    if (selectedPrayerId) {
      const p = PRAYERS.find(item => item.id === selectedPrayerId);
      if (p) {
        setActivePrayer(p);
      }
    }
  }, [selectedPrayerId]);

  // Sync reading language with app settings by default
  useEffect(() => {
    setReadingLang(language);
  }, [language]);

  const dateStr = new Date().toISOString().split('T')[0];
  const completedToday = completedPrayers[dateStr] || [];

  // Web Audio API: Sacred background hum synthesizer!
  // Plays a beautiful, warm, sacred major/minor church drone using low frequency waves.
  const startSacredHum = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioContextRef.current = ctx;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 1.5); // soft fade in
      gain.connect(ctx.destination);
      gainNodeRef.current = gain;

      // Sacred orthodox pentatonic chanting chord: root, perfect fifth, octave, and a low third
      const baseFreq = 110; // A2
      const chords = [1, 1.5, 2, 2.5]; // A2, E3, A3, C#4

      oscillatorsRef.current = chords.map((ratio, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle'; // sine waves are pure, triangles add low warmth
        osc.frequency.setValueAtTime(baseFreq * ratio, ctx.currentTime);
        
        // Add a slight frequency detuning to create an organic, chorus choir effect
        osc.detune.setValueAtTime((idx - 1.5) * 8, ctx.currentTime);

        const oscGain = ctx.createGain();
        oscGain.gain.setValueAtTime(0.04, ctx.currentTime);
        
        // LFO simulation to modulate volume slightly (breathing sound effect)
        const lfo = ctx.createOscillator();
        lfo.frequency.setValueAtTime(0.15 + idx * 0.05, ctx.currentTime); // very slow oscillation
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(0.015, ctx.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(oscGain.gain);
        
        lfo.start();
        osc.connect(oscGain);
        oscGain.connect(gain);
        
        osc.start();
        return osc;
      });

      setIsHumming(true);
    } catch (e) {
      console.error('Web Audio API not supported or blocked by browser', e);
    }
  };

  const stopSacredHum = () => {
    if (gainNodeRef.current && audioContextRef.current) {
      const ctx = audioContextRef.current;
      gainNodeRef.current.gain.setValueAtTime(gainNodeRef.current.gain.value, ctx.currentTime);
      gainNodeRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.0); // smooth fade out
      
      setTimeout(() => {
        oscillatorsRef.current.forEach(osc => {
          try { osc.stop(); } catch(e){}
        });
        oscillatorsRef.current = [];
        try { ctx.close(); } catch(e){}
        audioContextRef.current = null;
        setIsHumming(false);
      }, 1100);
    } else {
      setIsHumming(false);
    }
  };

  const toggleSacredHum = () => {
    if (isHumming) {
      stopSacredHum();
    } else {
      startSacredHum();
    }
  };

  useEffect(() => {
    return () => {
      // Clean up audio on unmount
      oscillatorsRef.current.forEach(osc => {
        try { osc.stop(); } catch(e){}
      });
      if (audioContextRef.current) {
        try { audioContextRef.current.close(); } catch(e){}
      }
    };
  }, []);

  const handleBack = () => {
    if (isHumming) stopSacredHum();
    setActivePrayer(null);
    if (onClearSelectedPrayer) onClearSelectedPrayer();
  };

  // 1. Prayer Details Screen
  if (activePrayer) {
    const isCompleted = completedToday.includes(activePrayer.id);
    const isFavorite = favoritePrayers.includes(activePrayer.id);
    const reminderOn = prayerReminders[activePrayer.id] ?? false;

    return (
      <div className="space-y-6" id="prayer-reader">
        {/* Navigation & Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={handleBack}
            className="flex items-center space-x-1 text-sm font-semibold text-burgundy-700 hover:text-gold-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{language === 'en' ? 'Back to List' : language === 'am' ? 'ወደ ዝርዝር ተመለስ' : 'ግባእ ኀበ ዝርዝር'}</span>
          </button>

          <div className="flex items-center space-x-3">
            {/* Background Hum Toggle */}
            <button
              onClick={toggleSacredHum}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                isHumming
                  ? 'bg-gold-500 border-gold-500 text-burgundy-900 shadow animate-pulse'
                  : 'bg-soft-cream border-gold-500/20 text-burgundy-700 hover:bg-gold-100'
              }`}
            >
              <Volume2 className="w-4 h-4" />
              <span>{isHumming ? t("prayers.audioStop") : t("prayers.audioHum")}</span>
            </button>

            {/* Favorite Toggle */}
            <button
              onClick={() => toggleFavoritePrayer(activePrayer.id)}
              className={`p-2 rounded-full border transition-all ${
                isFavorite 
                  ? 'bg-burgundy-100 border-burgundy-100 text-burgundy-700' 
                  : 'bg-soft-cream border-gold-500/20 text-dark-brown/40 hover:text-burgundy-700'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-burgundy-700' : ''}`} />
            </button>
          </div>
        </div>

        {/* Prayer Banner */}
        <div className="bg-soft-cream rounded-3xl p-6 md:p-8 shadow-sm border border-gold-500/20 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-gold-600 font-mono text-xs uppercase tracking-widest block font-bold">
                {activePrayer.time} • {activePrayer.hourDescription}
              </span>
              <h1 className="font-serif text-2xl md:text-3xl font-bold text-burgundy-900">
                {activePrayer.name[readingLang]}
              </h1>
            </div>
            
            {/* Complete Toggle Button */}
            <button
              onClick={() => togglePrayerCompletion(dateStr, activePrayer.id)}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all shadow-sm ${
                isCompleted
                  ? 'bg-gold-500 text-burgundy-900 border border-gold-500'
                  : 'bg-burgundy-700 text-soft-cream hover:bg-burgundy-800 border border-burgundy-700'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? t("prayers.markTodo") : t("prayers.markCompleted")}</span>
            </button>
          </div>

          <div className="bg-warm-ivory p-4 rounded-xl border border-gold-500/10">
            <p className="text-xs font-mono uppercase tracking-wider text-burgundy-800 font-bold mb-1">
              {t("prayers.significance")}
            </p>
            <p className="text-sm text-dark-brown/80 leading-relaxed font-sans italic">
              {activePrayer.theologicalSignificance[readingLang]}
            </p>
          </div>
        </div>

        {/* Language Selection Tabs for Reading */}
        <div className="flex border-b border-gold-500/20">
          {(['en', 'am', 'ge'] as Language[]).map(lng => (
            <button
              key={lng}
              onClick={() => setReadingLang(lng)}
              className={`px-6 py-3 font-serif text-sm font-bold transition-all relative ${
                readingLang === lng 
                  ? 'text-burgundy-700' 
                  : 'text-dark-brown/50 hover:text-burgundy-700'
              }`}
            >
              {lng === 'en' ? 'English' : lng === 'am' ? 'አማርኛ' : 'ግዕዝ'}
              {readingLang === lng && (
                <motion.div 
                  layoutId="activePrayerLangTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-burgundy-700" 
                />
              )}
            </button>
          ))}
        </div>

        {/* Prayer Text Content Box */}
        <div className="bg-soft-cream rounded-[40px] p-6 md:p-10 shadow-sm border-2 border-gold-500/30 max-w-3xl mx-auto min-h-[400px]">
          {/* Liturgical Ornaments */}
          <div className="flex justify-center items-center space-x-2 text-gold-500 opacity-60 mb-6 font-serif">
            <span>✦</span>
            <span>⚜</span>
            <span>✦</span>
          </div>

          <div className="prose prose-burgundy max-w-none">
            {activePrayer.text[readingLang].split('\n\n').map((paragraph, index) => (
              <p 
                key={index} 
                className="font-serif text-lg text-dark-brown/90 leading-relaxed text-justify mb-6 first-letter:text-3xl first-letter:font-bold first-letter:text-burgundy-700 first-letter:mr-1"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="flex justify-center items-center space-x-2 text-gold-500 opacity-60 mt-10 font-serif">
            <span>✦</span>
            <span>⚜</span>
            <span>✦</span>
          </div>
        </div>
      </div>
    );
  }

  // 2. Prayer List Overview Screen
  return (
    <div className="space-y-6" id="prayers-list">
      {/* Prayers Introduction Card */}
      <div className="bg-soft-cream rounded-3xl p-6 shadow-sm border border-gold-500/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h1 className="font-serif text-2xl font-bold text-burgundy-900">
            {t("prayers.headerTitle")}
          </h1>
          <p className="text-sm text-dark-brown/80 leading-relaxed">
            {language === 'en' 
              ? 'Ethiopian Orthodox believers guard their souls by praying seven times a day, sanctifying each season and hour. Select any hour to read the sacred prayers, enable reminders, or mark completion.'
              : 'የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ አማኞች በቀን ሰባት ጊዜ በመጸለይ ሰዓታትንና ወቅቶችን ይቀድሳሉ፤ ነፍሳቸውን ይጠብቃሉ። ጸሎት ለማንበብ ሰዓቱን ይምረጡ።'}
          </p>
        </div>
        <div className="bg-gold-100 p-4 rounded-2xl border border-gold-500/20 text-center flex-shrink-0">
          <p className="text-xs font-mono uppercase text-gold-600 font-bold">{language === 'en' ? 'TODAY COMPLETED' : 'ትጋት ዛሬ'}</p>
          <p className="font-serif text-3xl font-bold text-burgundy-900 mt-1">{completedToday.length}/7</p>
          <p className="text-[10px] text-dark-brown/60 mt-0.5">
            {completedToday.length >= 3 ? '🌟 Excellent Triga' : '🕊 Stay Diligent'}
          </p>
        </div>
      </div>

      {/* Seven Prayers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PRAYERS.map((p, idx) => {
          const isCompleted = completedToday.includes(p.id);
          const isFavorite = favoritePrayers.includes(p.id);
          const reminderOn = prayerReminders[p.id] ?? false;

          return (
            <div
              key={p.id}
              className={`bg-soft-cream rounded-3xl p-5 shadow-sm border border-gold-500/15 transition-all hover:shadow-md hover:border-gold-500/30 flex justify-between items-center group relative overflow-hidden ${
                isCompleted ? 'border-l-4 border-l-gold-500' : 'border-l-4 border-l-burgundy-700'
              }`}
            >
              <div 
                className="absolute right-0 bottom-0 w-24 h-24 opacity-[0.02] pointer-events-none font-serif text-8xl font-bold text-burgundy-900 select-none"
              >
                {idx + 1}
              </div>

              <div className="space-y-2 z-10 flex-grow pr-4">
                <div className="flex items-center space-x-2">
                  <span className="bg-burgundy-100 text-burgundy-800 text-[10px] px-2 py-0.5 rounded-full font-semibold font-mono">
                    {p.time}
                  </span>
                  {isFavorite && (
                    <span className="text-burgundy-700 text-xs">♥</span>
                  )}
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-burgundy-900 group-hover:text-gold-600 transition-colors">
                    {language === 'en' ? p.name.en : p.name.am}
                  </h3>
                  <p className="text-xs text-dark-brown/60 font-medium">
                    {p.hourDescription} • {p.duration} read
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setActivePrayer(p)}
                    className="text-xs font-bold text-burgundy-700 hover:text-gold-600 transition-colors"
                  >
                    {language === 'en' ? 'Open Prayer →' : language === 'am' ? 'ጸሎቱን ክፈት →' : 'ክሥት ጸሎት →'}
                  </button>
                </div>
              </div>

              <div className="flex flex-col items-center space-y-3 z-10">
                {/* Complete Button Circle */}
                <button
                  onClick={() => togglePrayerCompletion(dateStr, p.id)}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                    isCompleted
                      ? 'bg-gold-500 text-burgundy-900 shadow-sm border border-gold-500'
                      : 'bg-gold-500/5 text-dark-brown/30 hover:bg-gold-500/20 hover:text-burgundy-700 border border-gold-500/25'
                  }`}
                  title={language === 'en' ? 'Toggle Completion' : 'የማጠናቀቂያ ምልክት'}
                >
                  <CheckCircle2 className="w-5 h-5" />
                </button>

                {/* Reminder Bell */}
                <button
                  onClick={() => togglePrayerReminderSetting(p.id)}
                  className={`p-1.5 rounded-full transition-all ${
                    reminderOn
                      ? 'text-gold-500 bg-gold-100/50 hover:text-gold-600'
                      : 'text-dark-brown/30 hover:text-burgundy-700'
                  }`}
                  title={language === 'en' ? 'Toggle Reminder' : 'የማንቂያ ደወል ቀይር'}
                >
                  {reminderOn ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
