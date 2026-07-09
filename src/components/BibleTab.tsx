/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { BIBLE_READINGS } from '../data/bible';
import { ScriptureReading, Language } from '../types';
import { BookOpen, Bookmark, Type, Eye, Check, BookmarkMinus, BookmarkPlus } from 'lucide-react';
import { motion } from 'motion/react';

export const BibleTab: React.FC = () => {
  const { 
    language, 
    fontSize, 
    setFontSize, 
    themeMode, 
    setThemeMode, 
    bookmarks, 
    toggleBookmark,
    t
  } = useApp();

  const [activeReading, setActiveReading] = useState<ScriptureReading>(BIBLE_READINGS[0]);
  const [readingLang, setReadingLang] = useState<Language>(language);

  // Sync reading language with settings on initial load
  useEffect(() => {
    setReadingLang(language);
  }, [language]);

  const isBookmarked = bookmarks.includes(activeReading.id);

  // Font size multiplier class mapping
  const getFontSizeClass = () => {
    switch (fontSize) {
      case 'sm': return 'text-sm leading-relaxed';
      case 'lg': return 'text-xl leading-loose';
      case 'xl': return 'text-2xl leading-loose';
      case 'md':
      default:
        return 'text-lg leading-relaxed';
    }
  };

  return (
    <div className="space-y-6" id="bible-tab">
      {/* Introduction Banner */}
      <div className="bg-soft-cream rounded-3xl p-6 shadow-sm border border-gold-500/20 space-y-2">
        <h1 className="font-serif text-2xl font-bold text-burgundy-900 flex items-center space-x-2">
          <BookOpen className="w-6 h-6 text-burgundy-700" />
          <span>{t("bible.title")}</span>
        </h1>
        <p className="text-sm text-dark-brown/80 leading-relaxed">
          {t("bible.subtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 1. Scripture Menu Column (1 col on large screen) */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="font-serif font-bold text-base text-burgundy-900 px-1">
            {language === 'en' ? 'Available Scriptures' : language === 'am' ? 'ምንባባትን ምረጥ' : 'መጻሕፍት ዘለዉ'}
          </h3>
          <div className="space-y-2.5">
            {BIBLE_READINGS.map(item => {
              const isActive = activeReading.id === item.id;
              const isBook = bookmarks.includes(item.id);

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveReading(item)}
                  className={`w-full text-left p-4 rounded-2xl transition-all border flex flex-col justify-between items-start gap-1 relative overflow-hidden ${
                    isActive
                      ? 'bg-burgundy-700 text-soft-cream border-burgundy-700 shadow-md'
                      : 'bg-soft-cream text-dark-brown border-burgundy-900/5 hover:bg-burgundy-100/50 hover:border-gold-500/20'
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className={`text-[9px] uppercase tracking-wider font-mono font-bold ${isActive ? 'text-gold-300' : 'text-burgundy-700 bg-burgundy-100/50 px-2 py-0.5 rounded'}`}>
                      {item.category}
                    </span>
                    {isBook && (
                      <Bookmark className={`w-3.5 h-3.5 ${isActive ? 'text-gold-300 fill-gold-300' : 'text-burgundy-700 fill-burgundy-700'}`} />
                    )}
                  </div>
                  <h4 className="font-serif text-sm font-bold mt-1">
                    {language === 'en' ? item.reference.en : language === 'am' ? item.reference.am : item.reference.ge}
                  </h4>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Scripture Reading Display Column (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          {/* Controls Bar */}
          <div className="bg-soft-cream rounded-2xl p-4 shadow-sm border border-gold-500/20 flex flex-col sm:flex-row justify-between items-center gap-4">
            
            {/* Font Size Adjusters */}
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono text-dark-brown/50 mr-1 flex items-center space-x-1">
                <Type className="w-3.5 h-3.5" />
                <span>{t("bible.fontSize")} :</span>
              </span>
              {(['sm', 'md', 'lg', 'xl'] as const).map(sz => (
                <button
                  key={sz}
                  onClick={() => setFontSize(sz)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition-all border ${
                    fontSize === sz
                      ? 'bg-burgundy-700 text-soft-cream border-burgundy-700'
                      : 'bg-warm-ivory text-dark-brown border-gold-500/20 hover:bg-gold-500/10'
                  }`}
                >
                  {sz.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Reading Theme Toggle */}
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono text-dark-brown/50 mr-1 flex items-center space-x-1">
                <Eye className="w-3.5 h-3.5" />
                <span>{t("bible.themeMode")} :</span>
              </span>
              {(['light', 'dark', 'sepia'] as const).map(thm => (
                <button
                  key={thm}
                  onClick={() => setThemeMode(thm)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all border ${
                    themeMode === thm
                      ? 'bg-burgundy-700 text-soft-cream border-burgundy-700'
                      : 'bg-warm-ivory text-dark-brown border-gold-500/20 hover:bg-gold-500/10'
                  }`}
                >
                  {t("bible." + thm)}
                </button>
              ))}
            </div>

            {/* Bookmark Toggle */}
            <button
              onClick={() => toggleBookmark(activeReading.id)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                isBookmarked
                  ? 'bg-burgundy-100 border-burgundy-100 text-burgundy-700'
                  : 'bg-warm-ivory border-gold-500/20 text-dark-brown/70 hover:bg-gold-500/10'
              }`}
            >
              {isBookmarked ? (
                <>
                  <BookmarkMinus className="w-4 h-4 text-burgundy-700" />
                  <span>{t("bible.bookmarked")}</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-4 h-4 text-dark-brown/50" />
                  <span>{t("bible.bookmark")}</span>
                </>
              )}
            </button>
          </div>

          {/* Reading Display Panel */}
          <div 
            className={`rounded-3xl p-6 md:p-10 shadow-lg border-2 border-gold-500/20 transition-all ${
              themeMode === 'dark'
                ? 'bg-zinc-900 text-zinc-100 border-zinc-800'
                : themeMode === 'sepia'
                  ? 'bg-sepia-bg text-amber-950 border-amber-900/10'
                  : 'bg-soft-cream text-dark-brown border-gold-500/20'
            }`}
          >
            {/* Header translation tab */}
            <div className="flex border-b border-gold-500/20 mb-6 justify-between items-center pb-2">
              <h2 className="font-serif text-lg font-bold text-burgundy-900">
                {language === 'en' ? activeReading.reference.en : language === 'am' ? activeReading.reference.am : activeReading.reference.ge}
              </h2>
              
              <div className="flex space-x-1">
                {(['en', 'am', 'ge'] as Language[]).map(lng => (
                  <button
                    key={lng}
                    onClick={() => setReadingLang(lng)}
                    className={`px-3 py-1 font-serif text-xs font-bold rounded-lg border transition-all ${
                      readingLang === lng
                        ? 'bg-burgundy-700 text-soft-cream border-burgundy-700'
                        : 'bg-transparent text-dark-brown/50 border-transparent hover:border-dark-brown/10'
                    }`}
                  >
                    {lng === 'en' ? 'EN' : lng === 'am' ? 'አማ' : 'ግዕ'}
                  </button>
                ))}
              </div>
            </div>

            {/* Manuscript style ornaments */}
            <div className="flex justify-center items-center space-x-2 text-gold-500 opacity-60 mb-6 font-serif">
              <span>✦</span>
              <span>⚜</span>
              <span>✦</span>
            </div>

            {/* Actual scripture text */}
            <div className="prose prose-burgundy max-w-none">
              <div className={`${getFontSizeClass()} font-serif text-justify space-y-4`}>
                {activeReading.text[readingLang].split('\n').map((line, idx) => (
                  <p key={idx} className="leading-relaxed hover:bg-gold-500/5 px-2 py-0.5 rounded transition-colors">
                    {line}
                  </p>
                ))}
              </div>
            </div>

            {/* Manuscript style ornaments */}
            <div className="flex justify-center items-center space-x-2 text-gold-500 opacity-60 mt-10 font-serif">
              <span>✦</span>
              <span>⚜</span>
              <span>✦</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
