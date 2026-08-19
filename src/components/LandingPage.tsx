/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { useAudio } from './AudioContext';
import { Play, Sparkles, Shield, Disc, Volume2, Globe } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setAuthView, loginUser, theme } = useAudio();
  const isDark = theme === 'dark';

  const handleQuickPlay = () => {
    // Quick login as guest to get them listening instantly!
    loginUser('Guest Explorer', 'guest@neonsync.com');
  };

  const featureCards = [
    {
      icon: <Disc className="w-5 h-5 text-cyan-400" />,
      title: "Hyper-Fi Audio",
      desc: "Stream up to 320kbps uncompressed spatial soundscapes."
    },
    {
      icon: <Sparkles className="w-5 h-5 text-purple-400" />,
      title: "Reactive Lyrics",
      desc: "Lyrics synced line-by-line to interactive canvas pulses."
    },
    {
      icon: <Shield className="w-5 h-5 text-pink-400" />,
      title: "Zero Distractions",
      desc: "Completely ad-free, secure, cloud-synced local experience."
    }
  ];

  return (
    <div className="relative w-full min-h-screen flex flex-col justify-between p-6 md:p-12 z-10 select-none">
      
      {/* Absolute visual ambient halos */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-12 w-[600px] h-[300px] rounded-full bg-purple-600/10 filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] rounded-full bg-cyan-500/10 filter blur-[100px] pointer-events-none" />

      {/* HEADER SECTION */}
      <header className="flex items-center justify-between w-full max-w-7xl mx-auto">
        <motion.div 
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.5)]">
            <Disc className="w-4 h-4 text-white animate-spin [animation-duration:8s]" />
          </div>
          <span className={`font-display text-lg font-bold tracking-widest ${isDark ? 'text-white' : 'text-neutral-900'}`}>
            NEON
          </span>
        </motion.div>

        <motion.div 
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <button
            onClick={() => setAuthView('login')}
            className={`font-mono text-xs uppercase tracking-wider px-4 py-2 rounded-full border transition-all duration-300 cursor-pointer ${
              isDark 
                ? 'text-gray-300 border-neutral-800 hover:text-white hover:border-neutral-500 hover:bg-neutral-900/40' 
                : 'text-neutral-700 border-gray-300 hover:text-neutral-950 hover:border-gray-500 hover:bg-neutral-100/50'
            }`}
          >
            Log In
          </button>
          
          <button
            onClick={() => setAuthView('signup')}
            className="font-mono text-xs uppercase tracking-wider px-5 py-2 rounded-full text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-95 shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all cursor-pointer"
          >
            Sign Up
          </button>
        </motion.div>
      </header>

      {/* HERO SECTION */}
      <main className="flex-1 flex flex-col items-center justify-center text-center max-w-4xl mx-auto py-12 md:py-20">
        
        {/* Animated dynamic floating chip */}
        <motion.div
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full border mb-6 font-mono text-[9px] uppercase tracking-widest ${
            isDark 
              ? 'bg-neutral-950/50 border-neutral-800 text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.05)]' 
              : 'bg-white/50 border-gray-300 text-cyan-600'
          }`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" /> Acoustic Spatial Audio Stream
        </motion.div>

        {/* Hero title with animated colors */}
        <motion.h1
          className={`font-display text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6 max-w-3xl ${
            isDark ? 'text-white' : 'text-neutral-950'
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          The Future of{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 drop-shadow-[0_0_20px_rgba(168,85,247,0.25)]">
            Pure Melody
          </span>{' '}
          Is Neon.
        </motion.h1>

        {/* Hero description */}
        <motion.p
          className={`text-sm md:text-base max-w-xl mb-10 leading-relaxed ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Step into a synchronized universe of glowing tracks, responsive gradient backdrops, and interactive lyric timelines. No distractions, just rhythm.
        </motion.p>

        {/* Interactive CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-4 justify-center"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <motion.button
            onClick={handleQuickPlay}
            className="flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-mono text-xs font-bold tracking-widest uppercase text-white bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 hover:opacity-95 shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Listening <Play className="w-4 h-4 fill-white" />
          </motion.button>

          <motion.button
            onClick={() => setAuthView('signup')}
            className={`flex items-center justify-center gap-2 px-8 py-4 rounded-full font-mono text-xs font-bold tracking-widest uppercase border transition-all duration-300 cursor-pointer ${
              isDark 
                ? 'bg-neutral-900/30 border-neutral-800 text-gray-300 hover:border-neutral-500 hover:text-white hover:bg-neutral-900/50' 
                : 'bg-white/40 border-gray-300 text-gray-700 hover:border-gray-500 hover:text-gray-900'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Create Station Link
          </motion.button>
        </motion.div>

        {/* Features list cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mt-16 md:mt-24">
          {featureCards.map((card, idx) => (
            <motion.div
              key={idx}
              className={`backdrop-blur-md rounded-2xl p-5 border text-left flex gap-4 transition-all duration-300 ${
                isDark 
                  ? 'bg-neutral-950/20 border-neutral-900/40 hover:bg-neutral-950/40 hover:border-neutral-800/60' 
                  : 'bg-white/20 border-gray-200 hover:bg-white/40 hover:border-gray-300'
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + idx * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
            >
              <div className={`p-2.5 rounded-xl flex items-center justify-center shrink-0 ${
                isDark ? 'bg-neutral-900/50' : 'bg-white/80 border border-gray-100 shadow-sm'
              }`}>
                {card.icon}
              </div>
              <div className="space-y-1">
                <h3 className={`text-sm font-bold tracking-tight ${isDark ? 'text-white' : 'text-neutral-900'}`}>
                  {card.title}
                </h3>
                <p className={`text-xs leading-normal ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="w-full max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between border-t border-transparent pt-6 text-[10px] font-mono uppercase tracking-wider text-gray-500">
        <div className="flex items-center gap-1">
          <Globe className="w-3.5 h-3.5" /> Node coordinate: Earth Core
        </div>
        <div className="mt-2 sm:mt-0">
          NEON STREAM © 2026. ALL FREQUENCIES RESOLVED.
        </div>
      </footer>
    </div>
  );
};
