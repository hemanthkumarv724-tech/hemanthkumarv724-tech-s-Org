/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAudio } from './AudioContext';
import { Plus, X, Music, Check } from 'lucide-react';

interface PlaylistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PlaylistModal: React.FC<PlaylistModalProps> = ({ isOpen, onClose }) => {
  const { createNewPlaylist, theme } = useAudio();
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [error, setError] = useState('');

  const isDark = theme === 'dark';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please provide a signature name for this soundscape.');
      return;
    }
    createNewPlaylist(name, desc);
    setName('');
    setDesc('');
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop Blur Layer */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Dialog Container */}
          <motion.div
            className={`relative w-full max-w-md rounded-2xl p-6 border shadow-2xl overflow-hidden z-10 transition-colors duration-300 ${
              isDark 
                ? 'bg-neutral-950/95 border-neutral-800 text-white shadow-black/80' 
                : 'bg-white/95 border-gray-200 text-neutral-900 shadow-purple-950/5'
            }`}
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -15 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          >
            {/* Glowing Top Lip */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-600" />

            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                  <Music className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-lg">
                  Assemble Custom Stream
                </h3>
              </div>
              <button
                onClick={onClose}
                className={`p-1 rounded-lg border transition-all duration-200 cursor-pointer ${
                  isDark 
                    ? 'border-neutral-800 text-gray-400 hover:text-white hover:bg-neutral-900' 
                    : 'border-gray-200 text-gray-500 hover:text-black hover:bg-gray-100'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-2 mb-3 rounded-lg border border-rose-500/15 bg-rose-500/5 text-rose-400 text-[10px] font-mono text-center">
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className={`block font-mono text-[9px] uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                  Soundscape Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Coding Cyber-Vibes"
                  maxLength={30}
                  className={`block w-full px-3.5 py-2 text-xs rounded-xl border outline-none bg-transparent transition-all duration-300 ${
                    isDark 
                      ? 'text-white border-neutral-800 focus:border-cyan-500 focus:shadow-[0_0_8px_rgba(6,182,212,0.15)] bg-neutral-900/40' 
                      : 'text-neutral-900 border-gray-300 focus:border-cyan-500 focus:shadow-[0_0_8px_rgba(6,182,212,0.1)] bg-white'
                  }`}
                />
              </div>

              <div className="space-y-1">
                <label className={`block font-mono text-[9px] uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                  Description (Optional)
                </label>
                <textarea
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Summarize the core mood of this frequency channel..."
                  maxLength={100}
                  rows={3}
                  className={`block w-full px-3.5 py-2 text-xs rounded-xl border outline-none bg-transparent transition-all duration-300 resize-none ${
                    isDark 
                      ? 'text-white border-neutral-800 focus:border-cyan-500 focus:shadow-[0_0_8px_rgba(6,182,212,0.15)] bg-neutral-900/40' 
                      : 'text-neutral-900 border-gray-300 focus:border-cyan-500 focus:shadow-[0_0_8px_rgba(6,182,212,0.1)] bg-white'
                  }`}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className={`flex-1 py-2.5 rounded-xl font-mono text-[10px] uppercase tracking-widest border transition-all duration-200 cursor-pointer ${
                    isDark 
                      ? 'border-neutral-800 text-gray-400 hover:text-white hover:bg-neutral-900/50' 
                      : 'border-gray-200 text-gray-600 hover:text-black hover:bg-gray-100'
                  }`}
                >
                  Cancel
                </button>
                
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl font-mono text-[10px] uppercase tracking-widest text-white bg-gradient-to-r from-cyan-500 to-purple-500 hover:opacity-90 shadow-[0_0_12px_rgba(168,85,247,0.35)] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  Assemble <Check className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
