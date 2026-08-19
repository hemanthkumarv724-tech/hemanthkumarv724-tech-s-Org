/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAudio } from './AudioContext';
import { Sparkles, Globe, Check, Music, User, Flame, ArrowRight, ArrowLeft } from 'lucide-react';

export const LanguageOnboarding: React.FC = () => {
  const { 
    userLanguages, 
    setUserLanguages, 
    userSingers,
    setUserSingers,
    userActors,
    setUserActors,
    showOnboarding, 
    setShowOnboarding, 
    theme 
  } = useAudio();

  const [step, setStep] = useState<number>(1);
  const [selectedLangs, setSelectedLangs] = useState<string[]>(userLanguages);
  const [selectedSingers, setSelectedSingers] = useState<string[]>(userSingers);
  const [selectedActors, setSelectedActors] = useState<string[]>(userActors);

  const isDark = theme === 'dark';

  const languages = [
    { name: 'Telugu', native: 'తెలుగు', desc: 'Symphonies & energetic folk beats', icon: '🎵' },
    { name: 'Hindi', native: 'हिन्दी', desc: 'Soulful melodies & Bollywood pop', icon: '✨' },
    { name: 'Tamil', native: 'தமிழ்', desc: 'Rhythmic percussions & synthwave', icon: '⚡' },
    { name: 'Kannada', native: 'ಕನ್ನಡ', desc: 'Roots melody & classical depth', icon: '🎻' },
    { name: 'Malayalam', native: 'മലയാളം', desc: 'Immersive acoustic & nature waves', icon: '🍃' },
    { name: 'English', native: 'English', desc: 'Global pop, synthwave & hip hop', icon: '🌌' },
  ];

  const singers = [
    { name: 'Sid Sriram', desc: 'Melody & Soul', genre: 'Melody', icon: '🎤', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=150&auto=format&fit=crop&q=80' },
    { name: 'Arijit Singh', desc: 'Romantic Anthems', genre: 'Melody', icon: '✨', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80' },
    { name: 'Anirudh Ravichander', desc: 'High-Energy Beats', genre: 'Pop', icon: '⚡', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=150&auto=format&fit=crop&q=80' },
    { name: 'Vijay Yesudas', desc: 'Soulful & Devotional', genre: 'Classical', icon: '🎻', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=150&auto=format&fit=crop&q=80' },
    { name: 'M.M. Keeravani', desc: 'Epic Blockbusters', genre: 'Pop', icon: '🥁', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80' },
    { name: 'Kavinsky', desc: 'Synthwave Pioneer', genre: 'Synth', icon: '🏎️', image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=150&auto=format&fit=crop&q=80' },
  ];

  const actors = [
    { name: 'Prabhas', desc: 'Rebel Star', industry: 'Tollywood', icon: '👑', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
    { name: 'Allu Arjun', desc: 'Stylish Star', industry: 'Tollywood', icon: '🔥', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
    { name: 'Ram Charan', desc: 'Mega Power Star', industry: 'Tollywood', icon: '⚡', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
    { name: 'Ranbir Kapoor', desc: 'Bollywood Icon', industry: 'Bollywood', icon: '🎭', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80' },
    { name: 'Vijay', desc: 'Thalapathy', industry: 'Kollywood', icon: '🦁', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80' },
    { name: 'Yash', desc: 'Rocking Star', industry: 'Sandalwood', icon: '💎', image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80' },
  ];

  if (!showOnboarding) return null;

  const toggleLanguage = (lang: string) => {
    setSelectedLangs(prev => 
      prev.includes(lang) ? prev.filter(l => l !== lang) : [...prev, lang]
    );
  };

  const toggleSinger = (singerName: string) => {
    setSelectedSingers(prev => 
      prev.includes(singerName) ? prev.filter(s => s !== singerName) : [...prev, singerName]
    );
  };

  const toggleActor = (actorName: string) => {
    setSelectedActors(prev => 
      prev.includes(actorName) ? prev.filter(a => a !== actorName) : [...prev, actorName]
    );
  };

  const handleNextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Complete Onboarding
      setUserLanguages(selectedLangs);
      setUserSingers(selectedSingers);
      setUserActors(selectedActors);
      setShowOnboarding(false);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-[#070709]/95 backdrop-blur-xl">
      {/* Floating neon light blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 filter blur-[120px] rounded-full animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 filter blur-[120px] rounded-full animate-pulse pointer-events-none" />

      {/* Content Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="relative w-full max-w-2xl bg-neutral-900/40 border border-purple-500/20 rounded-3xl p-6 md:p-10 text-white shadow-[0_0_50px_rgba(168,85,247,0.15)] overflow-hidden"
      >
        {/* Step Indicator Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-neutral-800">
          <motion.div 
            className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500"
            initial={{ width: '33.33%' }}
            animate={{ width: step === 1 ? '33.33%' : step === 2 ? '66.66%' : '100%' }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Header Block */}
        <div className="text-center space-y-3 relative z-10 pt-4">
          <span className="font-mono text-[9px] uppercase tracking-widest text-cyan-400 px-3 py-1 bg-cyan-400/5 border border-cyan-400/20 rounded-full">
            Acoustic Sync: Step {step} of 3
          </span>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1-title"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="space-y-2"
              >
                <h2 className="text-2xl md:text-3xl font-display font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-100 to-neutral-400">
                  Select Preferred Languages
                </h2>
                <p className="text-gray-400 text-xs md:text-sm max-w-md mx-auto">
                  Align Neon Stream to your favorite frequencies (Multi-select languages of interest).
                </p>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2-title"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="space-y-2"
              >
                <h2 className="text-2xl md:text-3xl font-display font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-100 to-neutral-400">
                  Select Favorite Singers
                </h2>
                <p className="text-gray-400 text-xs md:text-sm max-w-md mx-auto">
                  Select vocalists whose frequencies match your aesthetic aura.
                </p>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3-title"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="space-y-2"
              >
                <h2 className="text-2xl md:text-3xl font-display font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-100 to-neutral-400">
                  Select Favorite Actors
                </h2>
                <p className="text-gray-400 text-xs md:text-sm max-w-md mx-auto">
                  Personalize recommend streams based on actor filmographies and cinematic scores.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Main Step Grid Content */}
        <div className="mt-8 relative z-10 max-h-[350px] overflow-y-auto pr-1 scrollbar-thin">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="langs-grid"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {languages.map((lang) => {
                  const isSelected = selectedLangs.includes(lang.name);
                  return (
                    <button
                      key={lang.name}
                      onClick={() => toggleLanguage(lang.name)}
                      className={`flex items-start gap-4 p-4 rounded-2xl border text-left transition-all relative overflow-hidden group cursor-pointer ${
                        isSelected 
                          ? 'bg-purple-500/10 border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.1)]' 
                          : 'bg-neutral-950/40 border-neutral-800/80 hover:border-neutral-700'
                      }`}
                    >
                      <div className="text-2xl shrink-0 p-2 bg-neutral-900/60 rounded-xl">
                        {lang.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                            {lang.name}
                          </p>
                          <span className="font-mono text-[10px] text-gray-500">
                            {lang.native}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-400 mt-0.5 line-clamp-1">
                          {lang.desc}
                        </p>
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 duration-200 ${
                        isSelected ? 'bg-purple-500 border-purple-400 text-white' : 'border-neutral-700 bg-neutral-950/40'
                      }`}>
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="singers-grid"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {singers.map((singer) => {
                  const isSelected = selectedSingers.includes(singer.name);
                  return (
                    <button
                      key={singer.name}
                      onClick={() => toggleSinger(singer.name)}
                      className={`flex items-center gap-4 p-3 rounded-2xl border text-left transition-all relative overflow-hidden group cursor-pointer ${
                        isSelected 
                          ? 'bg-purple-500/10 border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.1)]' 
                          : 'bg-neutral-950/40 border-neutral-800/80 hover:border-neutral-700'
                      }`}
                    >
                      <img 
                        src={singer.image} 
                        alt={singer.name} 
                        className="w-12 h-12 rounded-full object-cover border border-neutral-800 group-hover:scale-105 duration-200"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors truncate">
                          {singer.name}
                        </p>
                        <p className="text-[10px] text-gray-400 truncate">
                          {singer.desc}
                        </p>
                        <span className="font-mono text-[8px] bg-cyan-400/10 text-cyan-400 border border-cyan-400/10 px-1.5 py-0.2 rounded mt-1 inline-block uppercase">
                          {singer.genre}
                        </span>
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 duration-200 ${
                        isSelected ? 'bg-purple-500 border-purple-400 text-white' : 'border-neutral-700 bg-neutral-950/40'
                      }`}>
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="actors-grid"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {actors.map((actor) => {
                  const isSelected = selectedActors.includes(actor.name);
                  return (
                    <button
                      key={actor.name}
                      onClick={() => toggleActor(actor.name)}
                      className={`flex items-center gap-4 p-3 rounded-2xl border text-left transition-all relative overflow-hidden group cursor-pointer ${
                        isSelected 
                          ? 'bg-purple-500/10 border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.1)]' 
                          : 'bg-neutral-950/40 border-neutral-800/80 hover:border-neutral-700'
                      }`}
                    >
                      <img 
                        src={actor.image} 
                        alt={actor.name} 
                        className="w-12 h-12 rounded-xl object-cover border border-neutral-800 group-hover:scale-105 duration-200"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors truncate">
                          {actor.name}
                        </p>
                        <p className="text-[10px] text-gray-400 truncate">
                          {actor.desc}
                        </p>
                        <span className="font-mono text-[8px] bg-purple-400/10 text-purple-400 border border-purple-400/10 px-1.5 py-0.2 rounded mt-1 inline-block uppercase">
                          {actor.industry}
                        </span>
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 duration-200 ${
                        isSelected ? 'bg-purple-500 border-purple-400 text-white' : 'border-neutral-700 bg-neutral-950/40'
                      }`}>
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Controls Footer */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-neutral-800/60 pt-6 relative z-10">
          <div className="flex items-center gap-2.5 text-xs text-gray-500 font-mono">
            {step === 1 && (
              <>
                <Globe className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>{selectedLangs.length} Language{selectedLangs.length !== 1 ? 's' : ''} preferred</span>
              </>
            )}
            {step === 2 && (
              <>
                <Music className="w-3.5 h-3.5 text-purple-400" />
                <span>{selectedSingers.length} Singer{selectedSingers.length !== 1 ? 's' : ''} liked</span>
              </>
            )}
            {step === 3 && (
              <>
                <User className="w-3.5 h-3.5 text-pink-400" />
                <span>{selectedActors.length} Actor{selectedActors.length !== 1 ? 's' : ''} selected</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {step > 1 && (
              <motion.button
                onClick={handlePrevStep}
                className="px-5 py-2.5 rounded-xl border border-neutral-800 hover:border-neutral-700 hover:bg-neutral-950/30 text-gray-300 font-mono text-xs uppercase flex items-center gap-1.5 cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </motion.button>
            )}

            <motion.button
              onClick={handleNextStep}
              className={`flex-1 sm:flex-initial px-8 py-2.5 rounded-xl font-bold font-mono uppercase text-xs tracking-wider transition-all duration-300 cursor-pointer shadow-lg flex items-center justify-center gap-1.5 ${
                (step === 1 && selectedLangs.length === 0)
                  ? 'bg-neutral-800 text-gray-500 border border-neutral-700 cursor-not-allowed'
                  : 'bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 text-black hover:opacity-95 hover:shadow-purple-500/20'
              }`}
              disabled={step === 1 && selectedLangs.length === 0}
              whileHover={(step === 1 && selectedLangs.length === 0) ? {} : { scale: 1.03 }}
              whileTap={(step === 1 && selectedLangs.length === 0) ? {} : { scale: 0.97 }}
            >
              {step === 3 ? (
                <>
                  Enter Neon Stream <Sparkles className="w-3.5 h-3.5 fill-black" />
                </>
              ) : (
                <>
                  Continue <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
