/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAudio } from './AudioContext';
import { 
  User as UserIcon, Mail, Heart, ListMusic, Clock, Sparkles, 
  Settings, Check, Plus, X, Download, ShieldCheck, Database, 
  ExternalLink, Smartphone, RefreshCw, Edit3, Award, Radio, Play
} from 'lucide-react';
import { 
  getSupabaseConfig, 
  saveSupabaseConfig, 
  testSupabaseConnection,
  syncUserProfileToSupabase,
  syncPreferencesToSupabase
} from '../lib/supabaseClient';

const AVAILABLE_LANGUAGES = ['Telugu', 'Tamil', 'Hindi', 'Kannada', 'Malayalam', 'English'];
const SINGER_SUGGESTIONS = ['Arijit Singh', 'Sid Sriram', 'Anirudh Ravichander', 'A.R. Rahman', 'Hariharan', 'Vijay Yesudas', 'The Weeknd', 'Kishore Kumar'];
const ACTOR_SUGGESTIONS = ['Ram Charan', 'Shah Rukh Khan', 'Allu Arjun', 'Vijay', 'Prabhas', 'Yash', 'Ranbir Kapoor', 'Dulquer Salmaan'];

export const UserProfile: React.FC = () => {
  const { 
    user, 
    loginUser,
    likedTrackIds, 
    playlists, 
    recentlyPlayedIds, 
    tracks, 
    playTrack,
    userLanguages, 
    setUserLanguages, 
    userSingers, 
    setUserSingers, 
    userActors, 
    setUserActors,
    theme,
    toggleTheme,
    downloadedTrackIds,
    isInstallable,
    installPWA
  } = useAudio();

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editUsername, setEditUsername] = useState(user?.username || 'Cosmic Traveler');
  const [editEmail, setEditEmail] = useState(user?.email || 'traveler@neonstream.ai');
  const [editAvatar, setEditAvatar] = useState(user?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80');
  const [editBio, setEditBio] = useState(user?.bio || 'Music is the frequency of the universe. Streaming in 320kbps Lossless.');

  // Supabase Configuration State
  const [showSupabaseModal, setShowSupabaseModal] = useState(false);
  const [supabaseUrl, setSupabaseUrl] = useState(getSupabaseConfig().url);
  const [supabaseKey, setSupabaseKey] = useState(getSupabaseConfig().anonKey);
  const [syncStatus, setSyncStatus] = useState<string | null>(null);
  const [isTestingDb, setIsTestingDb] = useState(false);

  // Singer/Actor Input fields
  const [newSingerInput, setNewSingerInput] = useState('');
  const [newActorInput, setNewActorInput] = useState('');

  const isDark = theme === 'dark';
  const recentTracks = tracks.filter(t => recentlyPlayedIds.includes(t.id)).slice(0, 6);

  const handleSaveProfile = () => {
    loginUser(editUsername, editEmail);
    syncUserProfileToSupabase({
      username: editUsername,
      email: editEmail,
      avatarUrl: editAvatar,
      plan: user?.plan || 'free',
      bio: editBio
    });
    setIsEditingProfile(false);
  };

  const handleToggleLanguage = (lang: string) => {
    const next = userLanguages.includes(lang)
      ? userLanguages.filter(l => l !== lang)
      : [...userLanguages, lang];
    setUserLanguages(next);
    if (user?.email) syncPreferencesToSupabase(user.email, next, userSingers, userActors);
  };

  const handleAddSinger = (singer: string) => {
    if (singer && !userSingers.includes(singer)) {
      const next = [...userSingers, singer];
      setUserSingers(next);
      setNewSingerInput('');
      if (user?.email) syncPreferencesToSupabase(user.email, userLanguages, next, userActors);
    }
  };

  const handleRemoveSinger = (singer: string) => {
    const next = userSingers.filter(s => s !== singer);
    setUserSingers(next);
    if (user?.email) syncPreferencesToSupabase(user.email, userLanguages, next, userActors);
  };

  const handleAddActor = (actor: string) => {
    if (actor && !userActors.includes(actor)) {
      const next = [...userActors, actor];
      setUserActors(next);
      setNewActorInput('');
      if (user?.email) syncPreferencesToSupabase(user.email, userLanguages, userSingers, next);
    }
  };

  const handleRemoveActor = (actor: string) => {
    const next = userActors.filter(a => a !== actor);
    setUserActors(next);
    if (user?.email) syncPreferencesToSupabase(user.email, userLanguages, userSingers, next);
  };

  const handleSaveSupabase = async () => {
    setIsTestingDb(true);
    saveSupabaseConfig(supabaseUrl, supabaseKey);
    const res = await testSupabaseConnection();
    setSyncStatus(res.message);
    setIsTestingDb(false);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16">
      
      {/* Profile Header Hero Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`relative overflow-hidden rounded-3xl p-6 md:p-8 border backdrop-blur-2xl transition-all shadow-2xl ${
          isDark 
            ? 'bg-gradient-to-br from-neutral-950/80 via-purple-950/20 to-neutral-900/60 border-purple-500/20' 
            : 'bg-gradient-to-br from-white/90 via-purple-50 to-gray-50 border-gray-200'
        }`}
      >
        {/* Glow ambient background element */}
        <div className="absolute -right-10 -top-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-10 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            {/* Avatar with Pro Halo */}
            <div className="relative group">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 opacity-75 blur-sm group-hover:opacity-100 transition-opacity animate-pulse" />
              <img
                src={user?.avatarUrl || editAvatar}
                alt="User Avatar"
                className="relative w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-2 border-white/40 shadow-xl"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-emerald-500 border-2 border-neutral-900 flex items-center justify-center text-[10px] text-white font-bold" title="Active">
                ✓
              </span>
            </div>

            {/* User Meta */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-center sm:justify-start gap-2.5">
                <h1 className={`font-display text-2xl md:text-3xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-neutral-900'}`}>
                  {user?.username || 'Cyber Explorer'}
                </h1>
                <span className="font-mono text-[9px] uppercase tracking-widest px-2.5 py-0.5 rounded-full font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  {user?.plan ? `${user.plan.toUpperCase()} MEMBER` : 'FREE TIER'}
                </span>
              </div>
              <p className="font-mono text-xs text-gray-400 flex items-center justify-center sm:justify-start gap-1.5">
                <Mail className="w-3.5 h-3.5 text-cyan-400" /> {user?.email || 'explorer@neonstream.ai'}
              </p>
              <p className="text-xs text-gray-300 max-w-md italic pt-1">
                &ldquo;{user?.bio || editBio}&rdquo;
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={() => setIsEditingProfile(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider font-bold bg-white/10 hover:bg-white/20 border border-white/10 text-white transition-all cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5 text-cyan-400" /> Edit Profile
            </button>
            <button
              onClick={() => setShowSupabaseModal(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider font-bold bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 transition-all cursor-pointer shadow-lg shadow-emerald-500/10"
            >
              <Database className="w-3.5 h-3.5 text-emerald-400" /> Supabase Sync
            </button>
          </div>
        </div>
      </motion.div>

      {/* Listening Statistics Matrix */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className={`p-4 rounded-2xl border backdrop-blur-md space-y-1 ${
          isDark ? 'bg-neutral-950/40 border-neutral-800/80' : 'bg-white/60 border-gray-200'
        }`}>
          <div className="flex items-center justify-between text-pink-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Vault Songs</span>
            <Heart className="w-4 h-4 fill-pink-500" />
          </div>
          <p className="font-display text-2xl font-bold text-white">{likedTrackIds.length}</p>
          <p className="font-mono text-[9px] text-gray-500">Liked across sessions</p>
        </div>

        <div className={`p-4 rounded-2xl border backdrop-blur-md space-y-1 ${
          isDark ? 'bg-neutral-950/40 border-neutral-800/80' : 'bg-white/60 border-gray-200'
        }`}>
          <div className="flex items-center justify-between text-cyan-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Playlists</span>
            <ListMusic className="w-4 h-4" />
          </div>
          <p className="font-display text-2xl font-bold text-white">{playlists.length}</p>
          <p className="font-mono text-[9px] text-gray-500">Curated & Custom collections</p>
        </div>

        <div className={`p-4 rounded-2xl border backdrop-blur-md space-y-1 ${
          isDark ? 'bg-neutral-950/40 border-neutral-800/80' : 'bg-white/60 border-gray-200'
        }`}>
          <div className="flex items-center justify-between text-purple-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Offline Cache</span>
            <Download className="w-4 h-4" />
          </div>
          <p className="font-display text-2xl font-bold text-white">{downloadedTrackIds.length}</p>
          <p className="font-mono text-[9px] text-gray-500">Saved in IndexedDB</p>
        </div>

        <div className={`p-4 rounded-2xl border backdrop-blur-md space-y-1 ${
          isDark ? 'bg-neutral-950/40 border-neutral-800/80' : 'bg-white/60 border-gray-200'
        }`}>
          <div className="flex items-center justify-between text-amber-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Listening Stream</span>
            <Award className="w-4 h-4" />
          </div>
          <p className="font-display text-2xl font-bold text-white">320kbps</p>
          <p className="font-mono text-[9px] text-gray-500">Lossless Ultra-HD stream</p>
        </div>
      </div>

      {/* Preferences Section: Languages, Singers, Actors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Preferred Languages Card */}
        <div className={`p-6 rounded-3xl border backdrop-blur-xl space-y-4 ${
          isDark ? 'bg-neutral-950/40 border-neutral-800/80' : 'bg-white/60 border-gray-200'
        }`}>
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-400 font-bold flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Languages
            </h3>
            <span className="font-mono text-[10px] text-gray-500">{userLanguages.length} selected</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {AVAILABLE_LANGUAGES.map(lang => {
              const isSelected = userLanguages.includes(lang);
              return (
                <button
                  key={lang}
                  onClick={() => handleToggleLanguage(lang)}
                  className={`px-3 py-1.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSelected 
                      ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20' 
                      : 'bg-white/5 hover:bg-white/10 text-gray-400 border border-white/5'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 text-black" />}
                  {lang}
                </button>
              );
            })}
          </div>
        </div>

        {/* Favorite Singers Card */}
        <div className={`p-6 rounded-3xl border backdrop-blur-xl space-y-4 ${
          isDark ? 'bg-neutral-950/40 border-neutral-800/80' : 'bg-white/60 border-gray-200'
        }`}>
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-xs uppercase tracking-widest text-purple-400 font-bold flex items-center gap-2">
              <Radio className="w-4 h-4" /> Favorite Singers
            </h3>
            <span className="font-mono text-[10px] text-gray-500">{userSingers.length} added</span>
          </div>

          {/* Singer tags */}
          <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto scrollbar-thin">
            {userSingers.map(singer => (
              <span
                key={singer}
                className="px-2.5 py-1 rounded-full text-xs font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1.5"
              >
                {singer}
                <button onClick={() => handleRemoveSinger(singer)} className="hover:text-white cursor-pointer">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          {/* Quick singer adder */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Add singer..."
              value={newSingerInput}
              onChange={(e) => setNewSingerInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddSinger(newSingerInput)}
              className="flex-1 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-purple-400"
            />
            <button
              onClick={() => handleAddSinger(newSingerInput)}
              className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-mono font-bold cursor-pointer transition-all"
            >
              Add
            </button>
          </div>

          {/* Singer suggestions */}
          <div className="flex flex-wrap gap-1">
            {SINGER_SUGGESTIONS.filter(s => !userSingers.includes(s)).slice(0, 3).map(s => (
              <button
                key={s}
                onClick={() => handleAddSinger(s)}
                className="text-[10px] font-mono text-gray-400 hover:text-purple-300 bg-white/5 px-2 py-0.5 rounded-md cursor-pointer"
              >
                + {s}
              </button>
            ))}
          </div>
        </div>

        {/* Favorite Actors Card */}
        <div className={`p-6 rounded-3xl border backdrop-blur-xl space-y-4 ${
          isDark ? 'bg-neutral-950/40 border-neutral-800/80' : 'bg-white/60 border-gray-200'
        }`}>
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-xs uppercase tracking-widest text-pink-400 font-bold flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Favorite Actors
            </h3>
            <span className="font-mono text-[10px] text-gray-500">{userActors.length} added</span>
          </div>

          {/* Actor tags */}
          <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto scrollbar-thin">
            {userActors.map(actor => (
              <span
                key={actor}
                className="px-2.5 py-1 rounded-full text-xs font-mono bg-pink-500/20 text-pink-300 border border-pink-500/30 flex items-center gap-1.5"
              >
                {actor}
                <button onClick={() => handleRemoveActor(actor)} className="hover:text-white cursor-pointer">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          {/* Quick actor adder */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Add actor..."
              value={newActorInput}
              onChange={(e) => setNewActorInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddActor(newActorInput)}
              className="flex-1 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-pink-400"
            />
            <button
              onClick={() => handleAddActor(newActorInput)}
              className="px-3 py-1.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs font-mono font-bold cursor-pointer transition-all"
            >
              Add
            </button>
          </div>

          {/* Actor suggestions */}
          <div className="flex flex-wrap gap-1">
            {ACTOR_SUGGESTIONS.filter(a => !userActors.includes(a)).slice(0, 3).map(a => (
              <button
                key={a}
                onClick={() => handleAddActor(a)}
                className="text-[10px] font-mono text-gray-400 hover:text-pink-300 bg-white/5 px-2 py-0.5 rounded-md cursor-pointer"
              >
                + {a}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Account Settings & PWA Installation Manager */}
      <div className={`p-6 rounded-3xl border backdrop-blur-xl space-y-6 ${
        isDark ? 'bg-neutral-950/40 border-neutral-800/80' : 'bg-white/60 border-gray-200'
      }`}>
        <h3 className="font-mono text-xs uppercase tracking-widest text-gray-400 font-bold flex items-center gap-2">
          <Settings className="w-4 h-4 text-cyan-400" /> Account & App Settings
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* PWA Direct Installation Card */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Progressive Web App (PWA)</p>
                <p className="font-mono text-[10px] text-gray-400">Install to Desktop, Android, or iOS homescreen</p>
              </div>
            </div>

            <button
              onClick={installPWA}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-mono text-xs font-bold uppercase tracking-wider hover:scale-105 transition-transform cursor-pointer shrink-0 shadow-lg shadow-cyan-500/20"
            >
              Install App
            </button>
          </div>

          {/* Audio Quality Control */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
                <Radio className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Streaming Fidelity</p>
                <p className="font-mono text-[10px] text-gray-400">Ultra-High 320kbps Spatial Audio</p>
              </div>
            </div>

            <span className="font-mono text-xs text-emerald-400 font-bold px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
              LOSSLESS
            </span>
          </div>

        </div>
      </div>

      {/* Recently Played Section */}
      {recentTracks.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-400 font-bold flex items-center gap-2">
              <Clock className="w-4 h-4" /> Listening History
            </h3>
            <span className="font-mono text-[10px] text-gray-500">{recentTracks.length} recent sessions</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {recentTracks.map((track, idx) => (
              <div
                key={`user-profile-recent-${track.id}-${idx}`}
                onClick={() => playTrack(track.id)}
                className={`p-3 rounded-2xl border backdrop-blur-md flex items-center gap-3 cursor-pointer group hover:scale-[1.02] transition-all ${
                  isDark ? 'bg-neutral-950/40 border-neutral-800/80 hover:border-cyan-500/40' : 'bg-white/60 border-gray-200'
                }`}
              >
                <img
                  src={track.coverUrl}
                  alt={track.title}
                  className="w-12 h-12 rounded-xl object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="truncate flex-1">
                  <p className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors truncate">
                    {track.title}
                  </p>
                  <p className="font-mono text-[10px] text-gray-400 truncate">
                    {track.artist}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-cyan-500 group-hover:text-black text-gray-400 flex items-center justify-center transition-all shrink-0">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {isEditingProfile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setIsEditingProfile(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-neutral-950 border border-cyan-500/30 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl relative"
            >
              <h3 className="font-display font-extrabold text-xl text-white">Edit Profile Identity</h3>

              <div className="space-y-3 font-mono text-xs">
                <div>
                  <label className="text-gray-400 block mb-1">Username</label>
                  <input
                    type="text"
                    value={editUsername}
                    onChange={(e) => setEditUsername(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="text-gray-400 block mb-1">Email Address</label>
                  <input
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="text-gray-400 block mb-1">Avatar Image URL</label>
                  <input
                    type="text"
                    value={editAvatar}
                    onChange={(e) => setEditAvatar(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="text-gray-400 block mb-1">Bio / Cosmic Motto</label>
                  <textarea
                    rows={2}
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-cyan-400 resize-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 font-mono text-xs font-bold uppercase">
                <button
                  onClick={() => setIsEditingProfile(false)}
                  className="py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-gray-300 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveProfile}
                  className="py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-bold shadow-lg shadow-cyan-400/20 transition-all cursor-pointer"
                >
                  Save Identity
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Supabase Connection Modal */}
      <AnimatePresence>
        {showSupabaseModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setShowSupabaseModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-neutral-950 border border-emerald-500/30 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl relative"
            >
              <div className="flex items-center gap-2 text-emerald-400">
                <Database className="w-5 h-5" />
                <h3 className="font-display font-extrabold text-xl text-white">Supabase Cloud Database</h3>
              </div>

              <p className="font-mono text-xs text-gray-400 leading-relaxed">
                Connect your Supabase project to sync <span className="text-white">Users, Preferences, LikedSongs, Playlists, Downloads, and RecentlyPlayed</span> across devices.
              </p>

              <div className="space-y-3 font-mono text-xs">
                <div>
                  <label className="text-gray-400 block mb-1">SUPABASE_URL</label>
                  <input
                    type="text"
                    placeholder="https://your-project.supabase.co"
                    value={supabaseUrl}
                    onChange={(e) => setSupabaseUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>

                <div>
                  <label className="text-gray-400 block mb-1">SUPABASE_ANON_KEY</label>
                  <input
                    type="password"
                    placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6Ik..."
                    value={supabaseKey}
                    onChange={(e) => setSupabaseKey(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>
              </div>

              {syncStatus && (
                <p className="font-mono text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 p-2.5 rounded-xl">
                  {syncStatus}
                </p>
              )}

              <div className="grid grid-cols-2 gap-3 pt-2 font-mono text-xs font-bold uppercase">
                <button
                  onClick={() => setShowSupabaseModal(false)}
                  className="py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-gray-300 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={handleSaveSupabase}
                  disabled={isTestingDb}
                  className="py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold shadow-lg shadow-emerald-500/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {isTestingDb ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                  Test & Connect
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
