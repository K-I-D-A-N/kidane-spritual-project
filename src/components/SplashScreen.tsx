import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3600);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="splash"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="fixed inset-0 z-50 bg-gradient-to-br from-burgundy-950 via-burgundy-900 to-dark-brown/90 flex items-center justify-center overflow-hidden"
      >
        {/* Spiritual Cross Background Accent */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-500 blur-3xl"></div>
        </div>

        {/* Main Content Container */}
        <div className="relative flex flex-col items-center justify-center z-10 px-6">
          {/* Outer Glow Ring */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.3 }}
            transition={{
              duration: 0.8,
              ease: 'easeOut',
              delay: 0.2,
            }}
            className="absolute w-80 h-80 rounded-full border-2 border-gold-500/40 blur-lg"
          ></motion.div>

          {/* Pulsing Aura Effect */}
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute w-72 h-72 rounded-full border border-gold-500/30 blur-md"
          ></motion.div>

          {/* Ge'ez Character Container - Golden Circle */}
          <motion.div
            initial={{ scale: 0, rotate: -20, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{
              duration: 0.9,
              ease: [0.34, 1.56, 0.64, 1],
              delay: 0.1,
            }}
            className="relative w-48 h-48 flex items-center justify-center"
          >
            {/* Golden Border Circle */}
            <div className="absolute inset-0 rounded-full border-4 border-gold-500 shadow-2xl shadow-gold-500/50 bg-gradient-to-br from-burgundy-900 to-burgundy-950"></div>

            {/* Inner Glow */}
            <div className="absolute inset-2 rounded-full border border-gold-300/40 blur-sm"></div>

            {/* Ge'ez Character */}
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="text-7xl font-bold text-gold-300 drop-shadow-2xl font-serif"
            >
              ኪ
            </motion.div>

            {/* Spiritual Cross Accent - Four Points */}
            <div className="absolute inset-0 opacity-40 pointer-events-none">
              {/* Vertical bar */}
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold-500 via-gold-300 to-transparent transform -translate-x-1/2 blur-sm"></div>
              {/* Horizontal bar */}
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-gold-500 via-gold-300 to-transparent transform -translate-y-1/2 blur-sm"></div>
            </div>
          </motion.div>

          {/* App Name with Fade-In */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: 'easeOut',
              delay: 0.6,
            }}
            className="mt-16 text-center space-y-2"
          >
            {/* Main Title */}
            <h1 className="text-5xl md:text-6xl font-bold font-serif tracking-tight">
              <span className="bg-gradient-to-r from-gold-300 via-gold-200 to-gold-300 bg-clip-text text-transparent drop-shadow-lg">
                Kidane
              </span>
            </h1>
            {/* Ge'ez Subtitle */}
            <p className="text-2xl md:text-3xl font-serif text-gold-400 tracking-wide">
              ኪዳን
            </p>
          </motion.div>

          {/* Sub Label */}
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: 'easeOut',
              delay: 0.8,
            }}
            className="mt-8 text-center space-y-1"
          >
            <p className="text-gold-300/90 text-lg md:text-xl font-light tracking-wide">
              Spiritual Companion
            </p>
            <p className="text-gold-300/70 text-sm md:text-base font-serif tracking-widest">
              መንፈሳዊ አጋዥ
            </p>
          </motion.div>

          {/* Loading Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.7,
              delay: 1.2,
            }}
            className="mt-12 flex gap-2"
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ scale: [1, 1.3, 1], opacity: [0.4, 1, 0.4] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
                className="w-2.5 h-2.5 rounded-full bg-gold-400/70"
              ></motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
