/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { convertGregorianToEthiopian, getFastingStatus, getDailyCommemoration, EthiopianDate } from '../utils/ethiopianCalendar';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, HelpCircle, Award, ShieldCheck, Bookmark } from 'lucide-react';

export const CalendarTab: React.FC = () => {
  const { language, t } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  // Helper: Get list of days in the current Gregorian month
  const getDaysInMonth = (date: Date): Date[] => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const days: Date[] = [];
    
    // Fill previous month padding cells to start from Sunday
    const startOfWeekDay = firstDay.getDay(); // 0 is Sunday
    for (let i = startOfWeekDay; i > 0; i--) {
      days.push(new Date(year, month, 1 - i));
    }
    
    // Fill current month cells
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }
    
    // Fill next month padding cells to complete full week rows (6 rows total for standard grid stability)
    const totalCellsNeeded = 42;
    const remainingCells = totalCellsNeeded - days.length;
    for (let i = 1; i <= remainingCells; i++) {
      days.push(new Date(year, month + 1, i));
    }
    
    return days;
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const daysGrid = getDaysInMonth(currentDate);

  // Format Selected Date info
  const selectedEthDate = convertGregorianToEthiopian(selectedDate);
  const selectedFasting = getFastingStatus(selectedEthDate, selectedDate);
  const selectedCommemoration = getDailyCommemoration(selectedEthDate.day);

  // Amharic numerals list for authentic calendar styling!
  const AMHARIC_NUMERALS = [
    '', '፩', '፪', '፫', '፬', '፭', '፮', '፯', '፰', '፱', '፲',
    '፲፩', '፲፪', '፲፫', '፲፬', '፲፭', '፲፮', '፲፯', '፲፰', '፲፱', '፳',
    '፳፩', '፳፪', '፳፫', '፳፬', '፳፭', '፳፮', '፳፯', '፳፰', '፳፱', '፴',
    '፴፩', '፴፪', '፴፫', '፴፬', '፴፭', '፴፮'
  ];

  return (
    <div className="space-y-6" id="calendar-tab">
      {/* Introduction Card */}
      <div className="bg-soft-cream rounded-3xl p-6 shadow-sm border border-gold-500/20 space-y-2">
        <h1 className="font-serif text-2xl font-bold text-burgundy-900 flex items-center space-x-2">
          <CalendarIcon className="w-6 h-6 text-burgundy-700" />
          <span>{t("calendar.title")}</span>
        </h1>
        <p className="text-sm text-dark-brown/80 leading-relaxed">
          {t("calendar.subtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 1. Monthly Calendar Grid (2 columns on wide) */}
        <div className="bg-soft-cream rounded-3xl p-5 md:p-6 shadow-sm border border-gold-500/20 lg:col-span-2 space-y-4">
          
          {/* Header Month Navigation */}
          <div className="flex items-center justify-between border-b border-gold-500/20 pb-4">
            <h2 className="font-serif font-bold text-lg text-burgundy-900">
              {currentDate.toLocaleString(language === 'en' ? 'en-US' : 'am-ET', { month: 'long', year: 'numeric' })}
            </h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={handlePrevMonth}
                className="p-1.5 rounded-full hover:bg-burgundy-100 text-burgundy-700 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setCurrentDate(new Date())}
                className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-gold-500/20 text-burgundy-700 hover:bg-gold-100 transition-colors"
              >
                {t("calendar.today")}
              </button>
              <button
                onClick={handleNextMonth}
                className="p-1.5 rounded-full hover:bg-burgundy-100 text-burgundy-700 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Weekday Names */}
          <div className="grid grid-cols-7 gap-1 text-center font-serif text-xs font-bold text-dark-brown/60 py-1">
            {language === 'en' 
              ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <span key={d}>{d}</span>)
              : ['እሑድ', 'ሰኞ', 'ማክሰ', 'ረቡዕ', 'ሐሙስ', 'ዓርብ', 'ቅዳሜ'].map(d => <span key={d}>{d}</span>)}
          </div>

          {/* Calendar Grid Cells */}
          <div className="grid grid-cols-7 gap-1">
            {daysGrid.map((dayDate, idx) => {
              const isSelected = selectedDate.toDateString() === dayDate.toDateString();
              const isToday = new Date().toDateString() === dayDate.toDateString();
              const isCurrentMonth = dayDate.getMonth() === currentDate.getMonth();

              // Ethiopian date details
              const ethD = convertGregorianToEthiopian(dayDate);
              const fasting = getFastingStatus(ethD, dayDate);

              return (
                <button
                  key={idx}
                  onClick={() => setSelectedDate(dayDate)}
                  className={`relative p-2 h-14 rounded-xl flex flex-col justify-between text-left transition-all ${
                    !isCurrentMonth ? 'opacity-30' : 'opacity-100'
                  } ${
                    isSelected 
                      ? 'bg-burgundy-700 text-soft-cream shadow border-2 border-gold-500 scale-[1.03] z-10' 
                      : isToday
                        ? 'bg-gold-500/15 border-2 border-gold-500 text-burgundy-900'
                        : 'bg-warm-ivory/50 text-dark-brown hover:bg-burgundy-100/50'
                  }`}
                >
                  {/* Top: Gregorian & Ethiopian Numerals */}
                  <div className="flex justify-between items-center w-full">
                    {/* Gregorian Date */}
                    <span className="font-mono text-xs font-semibold">{dayDate.getDate()}</span>
                    
                    {/* Ethiopian Amharic Numeral */}
                    <span className={`font-serif text-[10px] font-bold ${isSelected ? 'text-gold-300' : 'text-gold-600'}`}>
                      {AMHARIC_NUMERALS[ethD.day] || ethD.day}
                    </span>
                  </div>

                  {/* Bottom: Indicator dots for Fasting */}
                  <div className="flex justify-between items-end w-full">
                    {/* Fasting indicator */}
                    {fasting.isFasting ? (
                      <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-gold-400' : 'bg-burgundy-700'}`} title="Fasting" />
                    ) : (
                      <span className="w-1.5 h-1.5" />
                    )}

                    {/* Ethiopian Month abbreviation */}
                    <span className="text-[8px] uppercase tracking-wider font-mono opacity-60">
                      {ethD.monthNameEn.substring(0, 3)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Map Legends */}
          <div className="flex items-center space-x-6 text-xs font-medium pt-3 border-t border-gold-500/20">
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-burgundy-700 inline-block" />
              <span>{t("calendar.fastingDay")}</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full border border-gold-500 bg-gold-500/20 inline-block" />
              <span>{t("calendar.today")}</span>
            </div>
          </div>
        </div>

        {/* 2. Selected Day Details Panel (1 column) */}
        <div className="space-y-6">
          <div className="bg-soft-cream rounded-3xl p-6 shadow-sm border border-gold-500/20 space-y-4">
            <div className="border-b border-gold-500/20 pb-3">
              <span className="text-gold-600 font-mono text-xs uppercase tracking-widest font-bold">
                {t("calendar.selectedDay")}
              </span>
              <h2 className="font-serif text-xl font-bold text-burgundy-900 mt-1">
                {selectedEthDate.monthNameEn} {selectedEthDate.day}, {selectedEthDate.year} ዓ.ም
              </h2>
              <p className="text-xs text-dark-brown/60 mt-0.5 font-serif">
                {selectedEthDate.monthNameAm} {selectedEthDate.day} ቀን ፳፻፲፰ ዓ.ም | {selectedEthDate.dayOfWeekEn}
              </p>
            </div>

            {/* Commemoration detail */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-gold-600">
                <Award className="w-4 h-4 text-gold-500" />
                <span className="text-xs uppercase tracking-wider font-mono font-bold">
                  {t("calendar.feastDay")}
                </span>
              </div>
              <div className="bg-gold-100/40 p-4 rounded-xl border border-gold-500/15">
                <p className="font-serif text-base font-bold text-burgundy-900 leading-snug">
                  {language === 'en' ? selectedCommemoration.saintName.en : selectedCommemoration.saintName.am}
                </p>
                {selectedCommemoration.feasts.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {selectedCommemoration.feasts.map((f, idx) => (
                      <p key={idx} className="text-xs text-burgundy-800 font-medium font-serif">
                        ✦ {language === 'en' ? f.en : f.am}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Fasting detail */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-burgundy-700">
                <ShieldCheck className="w-4 h-4 text-burgundy-700" />
                <span className="text-xs uppercase tracking-wider font-mono font-bold">
                  {language === 'en' ? "Fasting Rule" : "የጾም መመሪያ"}
                </span>
              </div>
              <div className="bg-burgundy-100/30 p-4 rounded-xl border border-burgundy-700/10">
                <p className="text-xs font-mono uppercase tracking-wider text-burgundy-800 font-bold">
                  {selectedFasting.isFasting ? (language === 'en' ? 'REQUIRED' : 'መጾም አለበት') : (language === 'en' ? 'NOT REQUIRED' : 'ጾም የለም')}
                </p>
                <p className="font-serif text-sm font-bold text-burgundy-900 mt-1">
                  {language === 'en' ? selectedFasting.name.en : selectedFasting.name.am}
                </p>
                <p className="text-xs text-dark-brown/70 mt-1">
                  {selectedFasting.isFasting
                    ? (language === 'en' ? 'Complete fast (abstaining from animal products and food) until noon, followed by vegan food.' : 'ከቅቤ፣ ከወተትና ከስጋ መከልከል፥ እኩለ ቀን ድረስ መቆየት።')
                    : (language === 'en' ? 'General prayers and liturgical praises, feel free to consume food with thanksgiving.' : 'የምስጋናና የደስታ ጊዜ።')}
                </p>
              </div>
            </div>

            {/* General Gregorian reference */}
            <div className="bg-warm-ivory p-3 rounded-xl border border-gold-500/10 flex justify-between items-center text-xs font-medium text-dark-brown/70">
              <span>{t("calendar.gregDate")}</span>
              <span className="font-mono">
                {selectedDate.toLocaleDateString(language === 'en' ? 'en-US' : 'am-ET', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
