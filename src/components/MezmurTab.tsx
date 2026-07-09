/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { MEZMURS } from '../data/mezmurs';
import { Mezmur, Language } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Heart, Volume2, SkipForward, Music, FileText, Globe, VolumeX } from 'lucide-react';

export const MezmurTab: React.FC = () => {
  const { language, favoriteMezmurs, toggleFavoriteMezmur, t } = useApp();
  const [activeMezmur, setActiveMezmur] = useState<Mezmur>(MEZMURS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [showTranslation, setShowTranslation] = useState(false);

  // Web Audio Synth references
  const audioContextRef = useRef<AudioContext | null>(null);
  const synthIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const synthGainsRef = useRef<GainNode[]>([]);
  const synthOscillatorsRef = useRef<OscillatorNode[]>([]);

  // Simulation of timer progress when playing
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          const next = prev + 1;
          // Parse duration string like "3:45" into seconds
          const parts = activeMezmur.duration.split(':');
          const totalSecs = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
          
          if (next >= totalSecs) {
            setIsPlaying(false);
            return 0;
          }
          setProgressPercent((next / totalSecs) * 100);
          return next;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, activeMezmur]);

  // Handle playing actual Audio or fallback Synth
  const playOrPause = () => {
    if (isPlaying) {
      setIsPlaying(false);
      stopSynthChant();
    } else {
      setIsPlaying(true);
      startSynthChant();
    }
  };

  // Skip to next mezmur
  const handleSkip = () => {
    stopSynthChant();
    const idx = MEZMURS.findIndex(m => m.id === activeMezmur.id);
    const nextIdx = (idx + 1) % MEZMURS.length;
    setActiveMezmur(MEZMURS[nextIdx]);
    setCurrentTime(0);
    setProgressPercent(0);
    if (isPlaying) {
      setTimeout(() => startSynthChant(), 100);
    }
  };

  // Play a specific mezmur from list
  const handleSelectMezmur = (m: Mezmur) => {
    stopSynthChant();
    setActiveMezmur(m);
    setCurrentTime(0);
    setProgressPercent(0);
    setIsPlaying(true);
    setTimeout(() => startSynthChant(), 100);
  };

  // Beautiful synthetic church harp / lyre synthesizer using Web Audio API!
  // It synthesizes a traditional five-note (pentatonic scale) sacred melody loop.
  const startSynthChant = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioContextRef.current = ctx;

      // Traditional Orthodox Pentatonic scale frequencies: (e.g. A2, C3, D3, E3, G3, A3)
      const pentatonicScale = [220, 261.63, 293.66, 329.63, 392.00, 440.00];
      let step = 0;

      const playSynthStep = () => {
        if (!audioContextRef.current) return;
        const ctx = audioContextRef.current;

        // Create a gentle cathedral plucking harp sound
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // Pluck envelope: very fast attack, slow exponential decay
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

        // Mix triangle (warm) and sine (pure) characteristics
        osc.type = 'triangle';
        
        // Pick a note from the pentatonic scale based on a simple serene patterns
        const melodies = [0, 2, 3, 4, 3, 2, 5, 4, 3, 1, 2, 0];
        const noteIndex = melodies[step % melodies.length];
        const freq = pentatonicScale[noteIndex];

        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        
        // Detuning for chorus thickness
        osc.detune.setValueAtTime(Math.random() * 6 - 3, ctx.currentTime);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        synthOscillatorsRef.current.push(osc);
        synthGainsRef.current.push(gain);

        // Clean up oscillator after sound finishes
        setTimeout(() => {
          try { osc.stop(); } catch(e){}
        }, 1500);

        step++;
      };

      // Play initial chord notes right away for warm resonance
      playSynthStep();
      
      // Start looping melody step every 450ms (serene tempo)
      synthIntervalRef.current = setInterval(playSynthStep, 450);
    } catch (e) {
      console.error('Web Audio Synth failed to start', e);
    }
  };

  const stopSynthChant = () => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }

    synthGainsRef.current.forEach((g, idx) => {
      if (audioContextRef.current) {
        try {
          g.gain.setValueAtTime(g.gain.value, audioContextRef.current.currentTime);
          g.gain.linearRampToValueAtTime(0, audioContextRef.current.currentTime + 0.5);
        } catch(e){}
      }
    });

    setTimeout(() => {
      synthOscillatorsRef.current.forEach(o => {
        try { o.stop(); } catch(e){}
      });
      synthOscillatorsRef.current = [];
      synthGainsRef.current = [];
      if (audioContextRef.current) {
        try { audioContextRef.current.close(); } catch(e){}
        audioContextRef.current = null;
      }
    }, 600);
  };

  useEffect(() => {
    return () => {
      stopSynthChant();
    };
  }, []);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins}:${remaining.toString().padStart(2, '0')}`;
  };

  const categories = ['All', 'Hymn', 'Chant', 'Lent'];
  const filteredMezmurs = activeCategory === 'All' 
    ? MEZMURS 
    : MEZMURS.filter(m => m.category === activeCategory);

  const isFavorite = favoriteMezmurs.includes(activeMezmur.id);

  return (
    <div className="space-y-6" id="mezmur-tab">
      {/* Intro section */}
      <div className="bg-soft-cream rounded-3xl p-6 shadow-sm border border-gold-500/20 space-y-2">
        <h1 className="font-serif text-2xl font-bold text-burgundy-900 flex items-center space-x-2">
          <Music className="w-6 h-6 text-burgundy-700" />
          <span>{t("mezmur.title")}</span>
        </h1>
        <p className="text-sm text-dark-brown/80 leading-relaxed">
          {t("mezmur.subtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 1. Interactive Audio Player (Top / Left) */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-gradient-to-b from-burgundy-800 to-burgundy-900 rounded-3xl p-6 shadow-xl border-2 border-gold-500 text-soft-cream relative overflow-hidden flex flex-col justify-between min-h-[350px]">
            <div className="absolute inset-0 bg-[url('/src/assets/images/lalibela_church_1783504972668.jpg')] bg-cover bg-center opacity-10 pointer-events-none" />
            
            {/* Player Header */}
            <div className="flex justify-between items-center relative z-10">
              <span className="bg-gold-500/20 text-gold-300 border border-gold-500/20 text-[10px] font-mono px-2.5 py-0.5 rounded-full uppercase tracking-wider font-bold">
                {activeMezmur.category}
              </span>
              <button
                onClick={() => toggleFavoriteMezmur(activeMezmur.id)}
                className="text-soft-cream/80 hover:text-gold-400 transition-colors"
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-gold-500 text-gold-500' : ''}`} />
              </button>
            </div>

            {/* Core Artwork & Info */}
            <div className="text-center py-6 relative z-10 flex flex-col items-center">
              <div className={`w-28 h-28 rounded-full bg-soft-cream/10 border-2 border-gold-500 flex items-center justify-center relative shadow-lg ${isPlaying ? 'animate-spin [animation-duration:15s]' : ''}`}>
                <div className="w-24 h-24 rounded-full bg-burgundy-900 flex items-center justify-center">
                  <span className="text-3xl">⛪</span>
                </div>
              </div>
              <h2 className="font-serif text-lg font-bold text-soft-cream mt-4 line-clamp-1">
                {activeMezmur.title[language] || activeMezmur.title['en']}
              </h2>
              <p className="text-xs text-soft-cream/60 mt-1">
                {activeMezmur.artist[language] || activeMezmur.artist['en']}
              </p>
            </div>

            {/* Equalizer animation when playing */}
            {isPlaying && (
              <div className="flex justify-center items-end space-x-1 h-6 mb-4 relative z-10">
                {[...Array(6)].map((_, idx) => (
                  <motion.div
                    key={idx}
                    className="w-1 bg-gold-400 rounded-t"
                    animate={{ height: [4, 16, 8, 20, 6, 12, 4][idx % 7] }}
                    transition={{
                      repeat: Infinity,
                      repeatType: "reverse",
                      duration: 0.5 + (idx * 0.1),
                    }}
                    style={{ height: '4px' }}
                  />
                ))}
              </div>
            )}

            {/* Player Progress Controls */}
            <div className="space-y-3 relative z-10">
              <div className="space-y-1">
                <div className="w-full bg-soft-cream/10 h-1.5 rounded-full overflow-hidden relative cursor-pointer">
                  <div 
                    className="bg-gold-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-soft-cream/60">
                  <span>{formatTime(currentTime)}</span>
                  <span>{activeMezmur.duration}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-center items-center space-x-6 pb-2">
                <button
                  onClick={playOrPause}
                  className="w-14 h-14 rounded-full bg-gold-500 text-burgundy-900 flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all"
                >
                  {isPlaying ? <Pause className="w-6 h-6 fill-burgundy-900" /> : <Play className="w-6 h-6 fill-burgundy-900 ml-1" />}
                </button>
                <button
                  onClick={handleSkip}
                  className="p-2 text-soft-cream/80 hover:text-gold-400 transition-colors"
                  title="Skip to next"
                >
                  <SkipForward className="w-5 h-5 fill-soft-cream/10" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Lyrics & Library Selection Column (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Categories Tab Selector */}
          <div className="flex border-b border-gold-500/20">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-3 font-serif text-sm font-bold transition-all relative ${
                  activeCategory === cat ? 'text-burgundy-700 font-bold' : 'text-dark-brown/50 hover:text-burgundy-700'
                }`}
              >
                {cat === 'All' ? (language === 'en' ? 'All Songs' : language === 'am' ? 'ሁሉንም' : 'ኵሎሙ') : cat}
                {activeCategory === cat && (
                  <motion.div 
                    layoutId="activeCategoryTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-burgundy-700" 
                  />
                )}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Library list */}
            <div className="space-y-2.5 max-h-[350px] overflow-y-auto pr-1">
              {filteredMezmurs.map(m => {
                const isActive = activeMezmur.id === m.id;
                const isFav = favoriteMezmurs.includes(m.id);

                return (
                  <button
                    key={m.id}
                    onClick={() => handleSelectMezmur(m)}
                    className={`w-full text-left p-4 rounded-2xl transition-all border flex justify-between items-center gap-3 ${
                      isActive
                        ? 'bg-burgundy-700 text-soft-cream border-burgundy-700 shadow'
                        : 'bg-soft-cream text-dark-brown border-burgundy-900/5 hover:bg-burgundy-100/50 hover:border-gold-500/20'
                    }`}
                  >
                    <div className="flex items-center space-x-3 overflow-hidden">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${isActive ? 'bg-soft-cream/10 text-gold-300' : 'bg-burgundy-100 text-burgundy-700'}`}>
                        {isActive && isPlaying ? (
                          <span className="text-xs">🔊</span>
                        ) : (
                          <Music className="w-4 h-4" />
                        )}
                      </div>
                      <div className="overflow-hidden">
                        <h4 className="font-serif text-sm font-bold truncate">
                          {language === 'en' ? m.title.en : m.title.am}
                        </h4>
                        <p className={`text-[10px] truncate ${isActive ? 'text-soft-cream/70' : 'text-dark-brown/50'}`}>
                          {language === 'en' ? m.artist.en : m.artist.am}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-mono opacity-60 flex-shrink-0">{m.duration}</span>
                  </button>
                );
              })}
            </div>

            {/* Lyrics display */}
            <div className="bg-soft-cream rounded-3xl p-5 shadow-sm border border-gold-500/20 flex flex-col justify-between min-h-[300px]">
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-gold-500/20 pb-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-burgundy-800 font-bold flex items-center space-x-1">
                    <FileText className="w-3.5 h-3.5" />
                    <span>{t("mezmur.lyrics")}</span>
                  </span>
                  
                  {activeMezmur.translation && (
                    <button
                      onClick={() => setShowTranslation(!showTranslation)}
                      className={`flex items-center space-x-1 px-2 py-1 rounded border text-[10px] font-bold transition-all ${
                        showTranslation 
                          ? 'bg-burgundy-100 border-burgundy-100 text-burgundy-700' 
                          : 'bg-warm-ivory border-gold-500/20 text-dark-brown/60 hover:bg-gold-500/10'
                      }`}
                    >
                      <Globe className="w-3 h-3" />
                      <span>{showTranslation ? 'Show Native' : 'Show English Translation'}</span>
                    </button>
                  )}
                </div>

                <div className="max-h-[220px] overflow-y-auto pr-1">
                  {showTranslation && activeMezmur.translation ? (
                    <p className="font-serif text-sm text-dark-brown/85 leading-relaxed italic text-justify whitespace-pre-line">
                      {activeMezmur.translation}
                    </p>
                  ) : (
                    <p className="font-serif text-base text-burgundy-950 font-medium leading-loose text-center whitespace-pre-line">
                      {activeMezmur.lyrics[language] || activeMezmur.lyrics['en']}
                    </p>
                  )}
                </div>
              </div>

              <div className="bg-warm-ivory p-3 rounded-xl border border-gold-500/10 text-[10px] text-dark-brown/50 text-center font-mono mt-4">
                {language === 'en' 
                  ? '✦ Lift your voice and glorify the Holy Trinity ✦' 
                  : language === 'am' 
                    ? '✦ ድምፅዎን ከፍ አድርገው ቅድስት ሥላሴን ያመስግኑ ✦' 
                    : '✦ አልዕሉ ቃልክሙ ወሰብሕዎ ለቅድስት ሥላሴ ✦'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
