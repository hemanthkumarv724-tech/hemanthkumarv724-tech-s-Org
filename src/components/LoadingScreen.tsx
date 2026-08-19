/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Radio } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Powering up hyper-frequency streams...');

  useEffect(() => {
    const statuses = [
      'Powering up hyper-frequency streams...',
      'Calibrating neon grids...',
      'Synthesizing space melodies...',
      'Synchronizing lyric channels...',
      'Preparing your personalized soundstage...',
      'Ready!'
    ];

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 400);
          return 100;
        }
        
        // Random incremental step
        const next = prev + Math.floor(Math.random() * 15) + 5;
        const bounded = Math.min(next, 100);

        // Update loading status text proportionally
        const statusIdx = Math.floor((bounded / 100) * (statuses.length - 1));
        setStatusText(statuses[statusIdx]);

        return bounded;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 bg-[#060608] z-[9999] flex flex-col items-center justify-center text-white"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
    >
      {/* Visual glowing backing sphere */}
      <div className="absolute w-[400px] h-[400px] rounded-full bg-purple-600/10 filter blur-[100px] pointer-events-none" />
      <div className="absolute w-[300px] h-[300px] rounded-full bg-cyan-500/10 filter blur-[80px] pointer-events-none translate-x-20 -translate-y-10" />

      {/* Main Container */}
      <div className="flex flex-col items-center justify-center max-w-sm px-6 text-center z-10">
        
        {/* Futuristic Icon Ring */}
        <motion.div
          className="relative flex items-center justify-center w-24 h-24 rounded-full border border-purple-500/30 bg-purple-950/20 mb-8"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Pulsing outer glowing aura */}
          <motion.div 
            className="absolute inset-0 rounded-full border-2 border-cyan-400"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div 
            className="absolute -inset-2 rounded-full border border-pink-500/30"
            animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          <Radio className="w-10 h-10 text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]" />
        </motion.div>

        {/* Title / Logo */}
        <motion.h1
          className="font-display text-4xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 mb-2 drop-shadow-[0_0_20px_rgba(168,85,247,0.3)]"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          NEON STREAM
        </motion.h1>
        
        <motion.p
          className="font-mono text-xs text-gray-400 tracking-wider uppercase mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.4 }}
        >
          Acoustic Space Module v2.0
        </motion.p>

        {/* Loading Progress Bar Container */}
        <div className="w-64 h-1.5 bg-gray-900/80 rounded-full overflow-hidden border border-gray-800 relative mb-4">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.6)]"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        {/* Status Text & Percentage */}
        <div className="h-6">
          <AnimatePresence mode="wait">
            <motion.p
              key={statusText}
              className="font-mono text-[10px] text-cyan-400/80 tracking-widest uppercase"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              {statusText} ({progress}%)
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
