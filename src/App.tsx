/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AuthProvider } from './context/AuthContext';
import { DashboardTab } from './components/DashboardTab';
import { PrayersTab } from './components/PrayersTab';
import { CalendarTab } from './components/CalendarTab';
import { SaintsTab } from './components/SaintsTab';
import { BibleTab } from './components/BibleTab';
import { MezmurTab } from './components/MezmurTab';
import { ProfileTab } from './components/ProfileTab';
import { SplashScreen } from './components/SplashScreen';
import { AuthModal } from './components/AuthModal';
import { motion, AnimatePresence } from 'motion/react';
import { Home, BookOpen, Calendar, Music, User, Shield, Info, Heart, Award, Sparkles } from 'lucide-react';

function AppContent() {
  const { language, setLanguage, activeTab, setActiveTab, t } = useApp();
  const [showSplash, setShowSplash] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  // Navigation states to pass parameters across tabs
  const [selectedPrayerId, setSelectedPrayerId] = useState<string | null>(null);
  const [selectedSaintId, setSelectedSaintId] = useState<string | null>(null);

  const handleSelectPrayer = (prayerId: string) => {
    setSelectedPrayerId(prayerId);
    setActiveTab('prayers');
  };

  const handleSelectSaint = (saintId: string) => {
    setSelectedSaintId(saintId);
    setActiveTab('saints');
  };

  const handleClearSelectedPrayer = () => {
    setSelectedPrayerId(null);
  };

  const handleClearSelectedSaint = () => {
    setSelectedSaintId(null);
  };

  // Nav items configuration
  const navItems = [
    { id: 'dashboard', labelEn: 'Dashboard', labelAm: 'ዋና ገጽ', icon: Home },
    { id: 'prayers', labelEn: 'Prayers', labelAm: 'ጸሎት', icon: Shield },
    { id: 'calendar', labelEn: 'Calendar', labelAm: 'ካላንደር', icon: Calendar },
    { id: 'saints', labelEn: 'Synaxarium', labelAm: 'ስንክሳር', icon: Award },
    { id: 'scriptures', labelEn: 'Bible', labelAm: 'መጽሐፍ', icon: BookOpen },
    { id: 'mezmur', labelEn: 'Mezmur', labelAm: 'መዝሙር', icon: Music },
    { id: 'profile', labelEn: 'Settings', labelAm: 'ቅንብር', icon: User },
  ];

  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardTab 
            onNavigate={setActiveTab} 
            onSelectPrayer={handleSelectPrayer} 
            onSelectSaint={handleSelectSaint} 
          />
        );
      case 'prayers':
        return (
          <PrayersTab 
            selectedPrayerId={selectedPrayerId} 
            onClearSelectedPrayer={handleClearSelectedPrayer} 
          />
        );
      case 'calendar':
        return <CalendarTab />;
      case 'saints':
        return (
          <SaintsTab 
            selectedSaintId={selectedSaintId} 
            onClearSelectedSaint={handleClearSelectedSaint} 
          />
        );
      case 'scriptures':
        return <BibleTab />;
      case 'mezmur':
        return <MezmurTab />;
      case 'profile':
        return (
          <ProfileTab 
            onSelectPrayer={handleSelectPrayer} 
            onSelectSaint={handleSelectSaint} 
            onNavigate={setActiveTab}
            onOpenAuthModal={() => setShowAuthModal(true)}
          />
        );
      default:
        return <DashboardTab onNavigate={setActiveTab} onSelectPrayer={handleSelectPrayer} onSelectSaint={handleSelectSaint} />;
    }
  };

  return (
    <>
      {/* Splash Screen Overlay */}
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      {/* Main App Layout */}
      <div className="min-h-screen bg-warm-ivory text-dark-brown font-sans flex flex-col md:flex-row pb-20 md:pb-0 transition-colors duration-300">
      
      {/* 1. Desktop Sidebar Navigation */}
      <aside className="hidden md:flex flex-col w-64 bg-soft-cream border-r border-gold-500/20 min-h-screen sticky top-0 flex-shrink-0 justify-between py-6">
        <div className="space-y-6">
          {/* Logo / Header Branding */}
          <div className="px-6 flex items-center space-x-3 border-b border-gold-500/20 pb-5">
            <div className="w-10 h-10 rounded-xl bg-burgundy-700 border-2 border-gold-500 flex items-center justify-center font-serif text-gold-300 font-bold shadow-sm">
              ኪ
            </div>
            <div>
              <h1 className="font-serif text-xl font-bold tracking-tight text-burgundy-900">
                Kidane
              </h1>
              <span className="text-[10px] font-mono tracking-widest text-gold-600 font-bold uppercase">
                ኪዳን • Companion
              </span>
            </div>
          </div>

          {/* Nav menu links */}
          <nav className="px-3 space-y-1">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all relative ${
                    isActive
                      ? 'bg-burgundy-700 text-soft-cream shadow border-l-4 border-l-gold-500'
                      : 'text-dark-brown/70 hover:bg-burgundy-100/50 hover:text-burgundy-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-gold-300' : 'text-dark-brown/60 group-hover:text-burgundy-700'}`} />
                  <span className="font-serif">
                    {t("nav." + item.id)}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer branding */}
        <div className="px-6 border-t border-gold-500/20 pt-4 text-center">
          <p className="text-[10px] font-mono text-dark-brown/40">
            Kidane App v1.2.0
          </p>
          <p className="text-[8px] font-mono text-dark-brown/30 mt-0.5">
            Tewahedo Orthodox Spiritual Guide
          </p>
        </div>
      </aside>

      {/* 2. Mobile Header Branding */}
      <header className="md:hidden bg-soft-cream border-b border-gold-500/20 sticky top-0 z-30 px-5 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-burgundy-700 border border-gold-500 flex items-center justify-center font-serif text-gold-300 text-sm font-bold">
            ኪ
          </div>
          <div>
            <h1 className="font-serif text-lg font-bold text-burgundy-900 leading-none">
              Kidane
            </h1>
            <span className="text-[8px] font-mono tracking-wider text-gold-600 font-bold uppercase">
              ኪዳን • Companion
            </span>
          </div>
        </div>

        {/* Quick Language Toggle */}
        <div className="flex bg-warm-ivory p-0.5 rounded-lg border border-dark-brown/10 text-[10px] font-bold">
          <button
            onClick={() => setLanguage('en')}
            className={`px-2 py-1 rounded transition-colors ${language === 'en' ? 'bg-burgundy-700 text-soft-cream' : 'text-dark-brown/60'}`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('am')}
            className={`px-2 py-1 rounded transition-colors ${language === 'am' ? 'bg-burgundy-700 text-soft-cream' : 'text-dark-brown/60'}`}
          >
            አማ
          </button>
          <button
            onClick={() => setLanguage('ge')}
            className={`px-2 py-1 rounded transition-colors ${language === 'ge' ? 'bg-burgundy-700 text-soft-cream' : 'text-dark-brown/60'}`}
          >
            ግዕ
          </button>
        </div>
      </header>

      {/* 3. Main Workspace Area */}
      <main className="flex-grow p-4 md:p-8 max-w-6xl mx-auto w-full overflow-hidden">
        {/* Dynamic transition layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {renderActiveTabContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 4. Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-soft-cream border-t border-gold-500/20 py-1.5 px-3 z-40 shadow-[0_-4px_12px_rgba(0,0,0,0.05)] flex justify-between">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center flex-1 py-1 rounded-xl transition-all relative ${
                isActive ? 'text-burgundy-700 font-bold' : 'text-dark-brown/65'
              }`}
            >
              <Icon className={`w-4 h-4 mb-0.5 ${isActive ? 'text-burgundy-700' : 'text-dark-brown/50'}`} />
              <span className="text-[9px] font-serif tracking-tight truncate max-w-[50px]">
                {t("nav." + item.id)}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeMobileTabIndicator"
                  className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-8 h-1 bg-burgundy-700 rounded-b-full"
                />
              )}
            </button>
          );
        })}
      </nav>

      </div>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => {
          setShowAuthModal(false);
        }}
      />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}
