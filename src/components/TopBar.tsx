/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAudio } from './AudioContext';
import { Search, Sun, Moon, Sparkles, LogOut, ChevronDown, Award, User as UserIcon, Smartphone } from 'lucide-react';
import { TRACKS } from '../data/tracks';

interface TopBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ searchQuery, setSearchQuery }) => {
  const { 
    user, 
    theme, 
    toggleTheme, 
    logoutUser, 
    activeTab, 
    setActiveTab, 
    playTrack,
    setSelectedPlaylistId,
    installPWA,
    isInstallable
  } = useAudio();

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState<typeof TRACKS>([]);
  const menuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const isDark = theme === 'dark';

  // --- Filter Search Suggestions Live ---
  useEffect(() => {
    if (searchQuery.trim().length === 0) {
      setFilteredSuggestions([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const matches = TRACKS.filter(t => 
      t.title.toLowerCase().includes(query) || 
      t.artist.toLowerCase().includes(query) ||
      t.album.toLowerCase().includes(query) ||
      (t.singer && t.singer.toLowerCase().includes(query)) ||
      (t.language && t.language.toLowerCase().includes(query))
    ).slice(0, 5);

    setFilteredSuggestions(matches);
  }, [searchQuery]);

  // --- Click outside to close menus ---
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    window.addEventListener('mousedown', handleClickOutside);
    return () => window.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchFocus = () => {
    if (activeTab !== 'search') {
      setActiveTab('search');
      setSelectedPlaylistId(null);
    }
    setShowSuggestions(true);
  };

  const handleSuggestionClick = (trackId: string) => {
    playTrack(trackId);
    setSearchQuery('');
    setShowSuggestions(false);
  };

  const handleProfileClick = () => {
    setActiveTab('profile');
    setSelectedPlaylistId(null);
    setShowProfileMenu(false);
  };

  const handleUpgradeClick = () => {
    setActiveTab('premium');
    setSelectedPlaylistId(null);
    setShowProfileMenu(false);
  };

  return (
    <header className={`h-16 shrink-0 flex items-center justify-between px-6 border-b backdrop-blur-md transition-all duration-300 relative z-30 ${
      isDark 
        ? 'bg-neutral-950/20 border-neutral-900/60' 
        : 'bg-white/20 border-gray-200'
    }`}>
      
      {/* Search Input Box */}
      <div ref={searchRef} className="relative w-full max-w-md">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-gray-500" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onFocus={handleSearchFocus}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search songs, singers, actors, eras, genres..."
          className={`block w-full pl-9 pr-4 py-1.5 text-xs rounded-xl border outline-none bg-transparent transition-all duration-300 ${
            isDark 
              ? 'text-white border-neutral-800/80 focus:border-cyan-500/80 focus:shadow-[0_0_10px_rgba(6,182,212,0.15)] bg-neutral-950/40' 
              : 'text-neutral-900 border-gray-300 focus:border-cyan-500 focus:shadow-[0_0_10px_rgba(6,182,212,0.1)] bg-white/70'
          }`}
        />

        {/* Suggestion Dropdown */}
        <AnimatePresence>
          {showSuggestions && filteredSuggestions.length > 0 && (
            <motion.div
              className={`absolute top-full left-0 right-0 mt-1.5 rounded-xl border p-2 shadow-xl backdrop-blur-xl ${
                isDark 
                  ? 'bg-neutral-950/95 border-neutral-800 shadow-black/80' 
                  : 'bg-white/95 border-gray-200 shadow-purple-950/5'
              }`}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
            >
              <div className="px-2 pb-1.5 border-b border-dashed border-gray-800/10 dark:border-gray-100/5 flex justify-between items-center">
                <span className="font-mono text-[9px] uppercase tracking-wider text-gray-500">
                  Live Search Matches
                </span>
                <span className="font-mono text-[8px] text-cyan-400">
                  Click to play
                </span>
              </div>
              
              <div className="space-y-0.5 pt-1.5">
                {filteredSuggestions.map((track, idx) => (
                  <button
                    key={`search-suggestion-${track.id}-${idx}`}
                    onClick={() => handleSuggestionClick(track.id)}
                    className={`w-full flex items-center gap-2.5 p-1.5 rounded-lg text-left transition-all duration-200 hover:scale-[1.01] cursor-pointer ${
                      isDark ? 'hover:bg-neutral-900/50' : 'hover:bg-gray-100/60'
                    }`}
                  >
                    <img
                      src={track.coverUrl}
                      alt={track.title}
                      className="w-8 h-8 rounded object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="truncate flex-1">
                      <p className={`text-xs font-semibold truncate ${isDark ? 'text-white' : 'text-neutral-900'}`}>
                        {track.title}
                      </p>
                      <p className={`font-mono text-[9px] text-gray-500 truncate`}>
                        {track.artist} {track.language && `• ${track.language}`}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Top right utility tools */}
      <div className="flex items-center gap-3">
        
        {/* PWA Install Action in TopBar */}
        <button
          onClick={installPWA}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 font-mono text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-cyan-500/5"
          title="Install App as Progressive Web App"
        >
          <Smartphone className="w-3.5 h-3.5" />
          Install App
        </button>

        {/* Dynamic theme switcher */}
        <motion.button
          onClick={toggleTheme}
          className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 relative overflow-hidden cursor-pointer ${
            isDark 
              ? 'border-neutral-800 text-cyan-400 bg-neutral-950/50 hover:border-neutral-700 hover:shadow-[0_0_10px_rgba(6,182,212,0.2)]' 
              : 'border-gray-200 text-amber-500 bg-white hover:border-gray-300 hover:shadow-[0_0_10px_rgba(245,158,11,0.2)]'
          }`}
          whileTap={{ scale: 0.9 }}
          title={isDark ? 'Luminous Light Mode' : 'Obsidian Dark Mode'}
        >
          <AnimatePresence mode="wait">
            {isDark ? (
              <motion.div
                key="moon"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Moon className="w-4 h-4" />
              </motion.div>
            ) : (
              <motion.div
                key="sun"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Sun className="w-4 h-4 animate-spin [animation-duration:12s]" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* User Profile dropdown */}
        <div ref={menuRef} className="relative">
          <button
            onClick={() => setShowProfileMenu(prev => !prev)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl border transition-all duration-300 cursor-pointer ${
              isDark 
                ? 'bg-neutral-950/50 border-neutral-800 text-white hover:border-neutral-700' 
                : 'bg-white border-gray-200 text-neutral-800 hover:border-gray-300'
            }`}
          >
            <img
              src={user?.avatarUrl}
              alt="Profile"
              className="w-6 h-6 rounded-full object-cover border border-purple-500/20"
              referrerPolicy="no-referrer"
            />
            <span className="font-mono text-[10px] max-w-[80px] truncate hidden md:inline">
              {user?.username}
            </span>
            <ChevronDown className={`w-3 h-3 text-gray-500 transition-transform duration-300 ${showProfileMenu && 'rotate-180'}`} />
          </button>

          {/* Expanded Profile Menu card */}
          <AnimatePresence>
            {showProfileMenu && (
              <motion.div
                className={`absolute top-full right-0 mt-1.5 w-56 rounded-2xl border p-3 shadow-2xl backdrop-blur-xl z-50 ${
                  isDark 
                    ? 'bg-neutral-950/95 border-neutral-800 text-white shadow-black/80' 
                    : 'bg-white/95 border-gray-200 text-neutral-900 shadow-purple-950/5'
                }`}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <div className="px-2 py-1.5 border-b border-gray-800/20 dark:border-gray-100/10 mb-2">
                  <p className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-bold">
                    Profile Identity
                  </p>
                  <p className="text-xs font-bold truncate">
                    {user?.username}
                  </p>
                  <p className="text-[9px] font-mono text-gray-400 truncate">
                    {user?.email}
                  </p>
                </div>

                <div className="space-y-1">
                  <button
                    onClick={handleProfileClick}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-left text-xs hover:bg-white/5 transition-colors cursor-pointer font-medium"
                  >
                    <UserIcon className="w-3.5 h-3.5 text-cyan-400" />
                    My Profile & Preferences
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab('flutter');
                      setSelectedPlaylistId(null);
                      setShowProfileMenu(false);
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-left text-xs hover:bg-purple-500/10 text-purple-300 transition-colors cursor-pointer font-medium"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-purple-400" />
                    Flutter Mobile Code Studio
                  </button>

                  <button
                    onClick={() => { installPWA(); setShowProfileMenu(false); }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-left text-xs hover:bg-white/5 transition-colors cursor-pointer font-medium"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                    Install Progressive Web App
                  </button>

                  {user?.plan === 'free' && (
                    <button
                      onClick={handleUpgradeClick}
                      className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-left text-xs text-amber-400 hover:bg-amber-500/10 transition-colors cursor-pointer font-medium"
                    >
                      <Award className="w-3.5 h-3.5" />
                      Upgrade to Pro (320kbps)
                    </button>
                  )}

                  <hr className={isDark ? 'border-neutral-800' : 'border-gray-200'} />

                  <button
                    onClick={logoutUser}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-left text-xs text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer font-medium"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Log Out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </header>
  );
};
