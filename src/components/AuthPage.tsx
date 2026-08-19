/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAudio } from './AudioContext';
import { Mail, Lock, User as UserIcon, LogIn, Sparkles, Chrome, Apple, ArrowLeft } from 'lucide-react';

interface AuthPageProps {
  mode: 'login' | 'signup';
}

const AVATARS = [
  { id: 'av-1', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', label: 'Starlight' },
  { id: 'av-2', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', label: 'Vortex' },
  { id: 'av-3', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', label: 'Cyberpunk' },
  { id: 'av-4', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80', label: 'Cosmic DJ' },
];

export const AuthPage: React.FC<AuthPageProps> = ({ mode }) => {
  const { loginUser, signupUser, setAuthView, theme } = useAudio();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0].url);
  const [error, setError] = useState('');

  const isDark = theme === 'dark';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'signup' && !username) {
      setError('Please provide a username to begin your cosmic journey.');
      return;
    }
    if (!email) {
      setError('Please provide a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Frequency key (password) must be at least 6 characters.');
      return;
    }

    if (mode === 'signup') {
      signupUser(username, email);
    } else {
      loginUser(username || email.split('@')[0], email);
    }
  };

  const handleSocialLogin = (provider: string) => {
    // Simulated instant social login
    const randomName = provider === 'Google' ? 'Chrome Explorer' : 'Apple Resident';
    loginUser(randomName, `social_${provider.toLowerCase()}@neonsync.com`);
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center p-6 z-10">
      
      {/* Decorative Blur Spheres */}
      <div className="absolute w-[350px] h-[350px] rounded-full bg-purple-600/10 filter blur-[90px] pointer-events-none -top-10 -left-10" />
      <div className="absolute w-[350px] h-[350px] rounded-full bg-cyan-500/10 filter blur-[90px] pointer-events-none -bottom-10 -right-10" />

      <motion.div
        className={`w-full max-w-md backdrop-blur-xl rounded-3xl p-8 border shadow-2xl relative overflow-hidden transition-colors duration-300 ${
          isDark 
            ? 'bg-neutral-950/40 border-neutral-800/40 shadow-black/80' 
            : 'bg-white/40 border-white/50 shadow-purple-900/5'
        }`}
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: -15 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {/* Glow border bar */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500" />

        {/* Back navigation button */}
        <button
          onClick={() => setAuthView('landing')}
          className={`flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest mb-6 border rounded-full px-3 py-1 bg-transparent hover:scale-105 duration-200 transition-all ${
            isDark 
              ? 'text-gray-400 border-neutral-800 hover:text-white hover:border-neutral-700' 
              : 'text-gray-600 border-gray-300 hover:text-gray-900 hover:border-gray-400'
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Orbit
        </button>

        {/* Form Title */}
        <div className="text-center mb-6">
          <h2 className={`font-display text-2xl font-bold tracking-tight mb-2 ${
            isDark ? 'text-white' : 'text-neutral-900'
          }`}>
            {mode === 'signup' ? 'Create Cosmic Station' : 'Sync Your Identity'}
          </h2>
          <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {mode === 'signup' 
              ? 'Initiate a free personal link to the dynamic acoustic grid.' 
              : 'Restore connection to your synchronized playlists and favorites.'}
          </p>
        </div>

        {/* Action Error Message */}
        {error && (
          <motion.div 
            className="p-3 mb-4 rounded-xl border border-rose-500/20 bg-rose-500/10 text-rose-400 text-xs font-mono text-center"
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {error}
          </motion.div>
        )}

        {/* Main form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Avatar Selector for Sign Up */}
          {mode === 'signup' && (
            <div className="space-y-2">
              <label className={`block font-mono text-[10px] uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Choose Profile Beacon (Avatar)
              </label>
              <div className="flex justify-between gap-2.5 pt-1">
                {AVATARS.map(av => (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => setSelectedAvatar(av.url)}
                    className="relative group focus:outline-none"
                  >
                    <img 
                      src={av.url} 
                      alt={av.label} 
                      className={`w-12 h-12 rounded-full object-cover border-2 transition-all duration-300 hover:scale-105 ${
                        selectedAvatar === av.url 
                          ? 'border-purple-500 scale-105 ring-2 ring-purple-500/20 shadow-[0_0_10px_rgba(168,85,247,0.4)]' 
                          : 'border-transparent opacity-65 group-hover:opacity-100'
                      }`}
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 duration-150 font-mono text-[8px] tracking-tight bg-black px-1 rounded text-white whitespace-nowrap">
                      {av.label}
                    </span>
                  </button>
                ))}
              </div>
              <div className="h-4" /> {/* Spacer */}
            </div>
          )}

          {/* Username Field */}
          {mode === 'signup' && (
            <div className="space-y-1.5">
              <label className={`block font-mono text-[10px] uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Aura Nickname
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <UserIcon className="h-4 w-4 text-gray-500" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. SoundWave_99"
                  className={`block w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border outline-none bg-transparent transition-all duration-300 ${
                    isDark 
                      ? 'text-white border-neutral-800 focus:border-purple-500 focus:shadow-[0_0_10px_rgba(168,85,247,0.15)] bg-neutral-900/30' 
                      : 'text-neutral-900 border-gray-300 focus:border-purple-500 focus:shadow-[0_0_10px_rgba(168,85,247,0.1)] bg-white/50'
                  }`}
                />
              </div>
            </div>
          )}

          {/* Email Field */}
          <div className="space-y-1.5">
            <label className={`block font-mono text-[10px] uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Signal Coordinate (Email)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Mail className="h-4 w-4 text-gray-500" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@galaxy.com"
                className={`block w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border outline-none bg-transparent transition-all duration-300 ${
                  isDark 
                    ? 'text-white border-neutral-800 focus:border-purple-500 focus:shadow-[0_0_10px_rgba(168,85,247,0.15)] bg-neutral-900/30' 
                    : 'text-neutral-900 border-gray-300 focus:border-purple-500 focus:shadow-[0_0_10px_rgba(168,85,247,0.1)] bg-white/50'
                }`}
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <label className={`block font-mono text-[10px] uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Frequency Access Code (Password)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Lock className="h-4 w-4 text-gray-500" />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`block w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border outline-none bg-transparent transition-all duration-300 ${
                  isDark 
                    ? 'text-white border-neutral-800 focus:border-purple-500 focus:shadow-[0_0_10px_rgba(168,85,247,0.15)] bg-neutral-900/30' 
                    : 'text-neutral-900 border-gray-300 focus:border-purple-500 focus:shadow-[0_0_10px_rgba(168,85,247,0.1)] bg-white/50'
                }`}
              />
            </div>
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-mono text-xs font-semibold tracking-widest uppercase text-white bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 hover:opacity-95 shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all mt-6 cursor-pointer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {mode === 'signup' ? (
              <>
                Initialize Beacon <Sparkles className="w-4 h-4" />
              </>
            ) : (
              <>
                Establish Link <LogIn className="w-4 h-4" />
              </>
            )}
          </motion.button>
        </form>

        {/* Social Dividers */}
        <div className="flex items-center my-6">
          <div className={`flex-1 h-[1px] ${isDark ? 'bg-neutral-800' : 'bg-gray-300'}`} />
          <span className={`px-3 font-mono text-[9px] uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            Or Teleport Via
          </span>
          <div className={`flex-1 h-[1px] ${isDark ? 'bg-neutral-800' : 'bg-gray-300'}`} />
        </div>

        {/* Social Sign-in Buttons */}
        <div className="grid grid-cols-2 gap-3.5">
          <motion.button
            onClick={() => handleSocialLogin('Google')}
            className={`flex items-center justify-center gap-2 py-2 rounded-xl border text-xs font-mono transition-all duration-200 cursor-pointer ${
              isDark 
                ? 'bg-neutral-900/40 border-neutral-800 hover:bg-neutral-900 hover:border-neutral-700 text-gray-300' 
                : 'bg-white border-gray-300 hover:bg-gray-50 hover:border-gray-400 text-gray-700'
            }`}
            whileHover={{ y: -1 }}
            whileTap={{ y: 1 }}
          >
            <Chrome className="w-4 h-4 text-red-500" /> Google
          </motion.button>

          <motion.button
            onClick={() => handleSocialLogin('Apple')}
            className={`flex items-center justify-center gap-2 py-2 rounded-xl border text-xs font-mono transition-all duration-200 cursor-pointer ${
              isDark 
                ? 'bg-neutral-900/40 border-neutral-800 hover:bg-neutral-900 hover:border-neutral-700 text-gray-300' 
                : 'bg-white border-gray-300 hover:bg-gray-50 hover:border-gray-400 text-gray-700'
            }`}
            whileHover={{ y: -1 }}
            whileTap={{ y: 1 }}
          >
            <Apple className="w-4 h-4 text-gray-700 dark:text-white" /> Apple
          </motion.button>
        </div>

        {/* Switching Modes CTA */}
        <div className="text-center mt-6">
          <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {mode === 'signup' 
              ? 'Already registered on this node? ' 
              : 'New to the intergalactic network? '}
            <button
              onClick={() => setAuthView(mode === 'signup' ? 'login' : 'signup')}
              className="text-purple-500 font-semibold hover:underline"
            >
              {mode === 'signup' ? 'Sync Identity' : 'Create Beacon'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
