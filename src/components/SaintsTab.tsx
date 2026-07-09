/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { SAINTS } from '../data/saints';
import { Saint, Language } from '../types';
import { Search, Heart, Award, ArrowLeft, ArrowRight, Star, BookMarked, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SaintsTabProps {
  selectedSaintId?: string | null;
  onClearSelectedSaint?: () => void;
}

export const SaintsTab: React.FC<SaintsTabProps> = ({ selectedSaintId, onClearSelectedSaint }) => {
  const { language, favoriteSaints, toggleFavoriteSaint, t } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSaint, setActiveSaint] = useState<Saint | null>(null);
  const [readingLang, setReadingLang] = useState<Language>(language);

  // External trigger (e.g. from Dashboard)
  useEffect(() => {
    if (selectedSaintId) {
      const s = SAINTS.find(item => item.id === selectedSaintId);
      if (s) {
        setActiveSaint(s);
      }
    }
  }, [selectedSaintId]);

  // Sync default reading language
  useEffect(() => {
    setReadingLang(language);
  }, [language]);

  const handleBack = () => {
    setActiveSaint(null);
    if (onClearSelectedSaint) onClearSelectedSaint();
  };

  const filteredSaints = SAINTS.filter(s => {
    const term = searchTerm.toLowerCase();
    return (
      s.name.en.toLowerCase().includes(term) ||
      s.name.am.includes(term) ||
      s.biography.en.toLowerCase().includes(term) ||
      s.biography.am.includes(term)
    );
  });

  // 1. Saint Detailed Reader View
  if (activeSaint) {
    const isFavorite = favoriteSaints.includes(activeSaint.id);

    return (
      <div className="space-y-6" id="saint-reader">
        {/* Navigation bar */}
        <div className="flex items-center justify-between">
          <button
            onClick={handleBack}
            className="flex items-center space-x-1 text-sm font-semibold text-burgundy-700 hover:text-gold-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t("saints.backToLibrary")}</span>
          </button>

          <button
            onClick={() => toggleFavoriteSaint(activeSaint.id)}
            className={`flex items-center space-x-1.5 px-4 py-1.5 rounded-full border text-xs font-semibold transition-all ${
              isFavorite
                ? 'bg-burgundy-100 border-burgundy-100 text-burgundy-700'
                : 'bg-soft-cream border-burgundy-900/10 text-dark-brown/50 hover:text-burgundy-700'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-burgundy-700' : ''}`} />
            <span>{isFavorite ? t("saints.inFavorites") : t("saints.addToFavorites")}</span>
          </button>
        </div>

        {/* Detailed Info Card */}
        <div className="bg-soft-cream rounded-3xl p-6 md:p-8 shadow-sm border border-gold-500/20 flex flex-col md:flex-row gap-6 items-start">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden bg-burgundy-900 flex-shrink-0 border-2 border-gold-500 flex items-center justify-center relative shadow-lg">
            <img 
              src="/src/assets/images/ethiopian_orthodox_cross_1783504957019.jpg" 
              alt="Intricate cross ornament" 
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <span className="text-gold-300 font-serif text-4xl z-10 font-bold">⛪</span>
          </div>

          <div className="space-y-3 flex-grow">
            <div className="flex flex-wrap gap-2">
              {activeSaint.feastDays.map((fd, idx) => (
                <span key={idx} className="bg-gold-100 text-gold-700 font-serif text-[10px] px-2.5 py-0.5 rounded-full font-bold border border-gold-500/10">
                  ✦ {fd}
                </span>
              ))}
            </div>
            <h1 className="font-serif text-2xl md:text-3xl font-bold text-burgundy-900 leading-tight">
              {activeSaint.name[readingLang]}
            </h1>
            <p className="text-xs text-dark-brown/50 font-mono tracking-wider uppercase font-semibold">
              {t("saints.lifeStruggle")}
            </p>
          </div>
        </div>

        {/* Language Tabs */}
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
                  layoutId="activeSaintLangTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-burgundy-700" 
                />
              )}
            </button>
          ))}
        </div>

        {/* Biography Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Main Biography Column (2 cols) */}
          <div className="bg-soft-cream rounded-3xl p-6 md:p-8 shadow-sm border border-gold-500/20 lg:col-span-2 space-y-6">
            <div className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-burgundy-900 border-b border-gold-500/20 pb-2">
                {t("saints.lifeStruggle")}
              </h2>
              <div className="prose prose-burgundy max-w-none">
                {activeSaint.biography[readingLang].split('\n\n').map((para, idx) => (
                  <p key={idx} className="font-serif text-base text-dark-brown/80 leading-relaxed text-justify mb-4">
                    {para}
                  </p>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-4">
              <h3 className="font-serif text-xl font-bold text-burgundy-900 border-b border-gold-500/20 pb-2">
                {t("saints.teachings")}
              </h3>
              <p className="font-serif text-base text-dark-brown/80 leading-relaxed text-justify italic">
                "{activeSaint.teachings[readingLang]}"
              </p>
            </div>
          </div>

          {/* Miracles Column (1 col) */}
          <div className="space-y-6">
            {activeSaint.miracles && activeSaint.miracles.length > 0 && (
              <div className="bg-gold-100/30 border border-gold-500/20 rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex items-center space-x-1.5 text-gold-600">
                  <Star className="w-5 h-5 text-gold-500 fill-gold-500" />
                  <h3 className="font-serif font-bold text-base text-burgundy-900">
                    {language === 'en' ? 'Miracles' : 'ድንቅ ታምራት'}
                  </h3>
                </div>
                <div className="space-y-4">
                  {activeSaint.miracles.map((m, idx) => (
                    <div key={idx} className="bg-soft-cream/60 p-4 rounded-xl border border-gold-500/10">
                      <p className="text-sm font-serif text-dark-brown/90 leading-relaxed">
                        {m[readingLang] || m['en']}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick prayers reference card */}
            <div className="bg-soft-cream rounded-3xl p-6 shadow-sm border border-gold-500/20 space-y-3">
              <h4 className="font-serif font-bold text-sm text-burgundy-900">
                {t("saints.relatedPrayers")}
              </h4>
              <p className="text-xs text-dark-brown/70 leading-relaxed">
                {language === 'en' 
                  ? 'Commemorate this Saint during Morning Prayer (Yenegat Tselot) or evening intercessions.'
                  : 'በዚህ በቅዱሳን በዓል ቀን በመንፈሳዊ ምስጋናና ትጋት ሆነው ይጸልዩ።'}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. Synaxarium List View
  return (
    <div className="space-y-6" id="saints-library">
      {/* Intro section */}
      <div className="bg-soft-cream rounded-3xl p-6 shadow-sm border border-gold-500/20 space-y-4 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h1 className="font-serif text-2xl font-bold text-burgundy-900">
            {t("saints.title")}
          </h1>
          <p className="text-sm text-dark-brown/80 leading-relaxed">
            {language === 'en'
              ? 'The Synaxarium is the collection of historical life achievements, martyrdom, and miracles of Holy Saints, Archangels, Prophets, and Church Fathers. Browse through the library to learn their sacred lives.'
              : 'ስንክሳር የቅዱሳን ነቢያት፣ ሐዋርያት፣ ሰማዕታትና ጻድቃን እንዲሁም የመላእክት ታሪክና ገድል የሚነገርበት ታላቅ የቤተ ክርስቲያን መጽሐፍ ነው።'}
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64 flex-shrink-0">
          <input
            type="text"
            placeholder={t("saints.search")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-warm-ivory text-dark-brown text-sm pl-10 pr-4 py-2.5 rounded-xl border border-dark-brown/10 focus:outline-none focus:border-burgundy-700/40"
          />
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-dark-brown/40" />
        </div>
      </div>

      {/* Grid of Saints */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSaints.map(s => {
          const isFav = favoriteSaints.includes(s.id);

          return (
            <div
              key={s.id}
              className="bg-soft-cream rounded-3xl p-5 shadow-sm border border-gold-500/20 hover:shadow-md hover:border-gold-500/30 transition-all flex gap-4 items-start relative overflow-hidden"
            >
              {/* Saint Thumbnail */}
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden bg-burgundy-900 flex-shrink-0 border border-gold-500 flex items-center justify-center relative">
                <img 
                  src="/src/assets/images/ethiopian_orthodox_cross_1783504957019.jpg" 
                  alt="Cross ornament" 
                  className="absolute inset-0 w-full h-full object-cover opacity-50"
                />
                <span className="text-gold-300 font-serif text-lg z-10 font-bold">⛪</span>
              </div>

              {/* Text info */}
              <div className="space-y-2 flex-grow">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-gold-600 font-mono uppercase font-bold">
                    {s.feastDays[0]}
                  </span>
                  
                  {/* Heart button */}
                  <button
                    onClick={() => toggleFavoriteSaint(s.id)}
                    className="text-dark-brown/30 hover:text-burgundy-700 transition-colors"
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-burgundy-700 text-burgundy-700' : ''}`} />
                  </button>
                </div>
                
                <div>
                  <h3 className="font-serif text-base font-bold text-burgundy-900">
                    {s.name[language] || s.name['en']}
                  </h3>
                  <p className="text-xs text-dark-brown/70 line-clamp-2 mt-1">
                    {s.biography[language] || s.biography['en']}
                  </p>
                </div>

                <button
                  onClick={() => setActiveSaint(s)}
                  className="text-xs font-bold text-burgundy-700 hover:text-gold-600 transition-colors flex items-center space-x-1 pt-1"
                >
                  <span>{t("saints.readBiography")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
