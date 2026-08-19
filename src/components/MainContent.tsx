/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAudio } from './AudioContext';
import { 
  Play, Pause, Heart, Star, Plus, Trash2, Calendar, 
  Sparkles, CreditCard, CheckCircle, Disc, Volume2, Music,
  Download, Check, Upload, Globe, Mic, Film, Shuffle, ArrowRight, 
  Library as LibraryIcon, Radio, ExternalLink, Flame, Search as SearchIcon,
  FileAudio, ScanLine, FolderPlus, Smartphone, ListPlus
} from 'lucide-react';
import { TRACKS } from '../data/tracks';
import { Track, SpotifyTrack } from '../types';
import { UserProfile } from './UserProfile';
import { FlutterProjectStudio } from './FlutterProjectStudio';
import { searchSpotifyAPI } from '../lib/spotifyService';

interface MainContentProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onCreatePlaylistClick: () => void;
}

export const MainContent: React.FC<MainContentProps> = ({ 
  searchQuery, 
  setSearchQuery,
  onCreatePlaylistClick 
}) => {
  const { 
    activeTab, 
    setActiveTab,
    playlists, 
    selectedPlaylistId, 
    setSelectedPlaylistId, 
    likedTrackIds, 
    recentlyPlayedIds,
    currentTrack, 
    isPlaying, 
    playTrack, 
    togglePlay, 
    toggleLike,
    addTrackToPlaylist,
    removeTrackFromPlaylist,
    user,
    upgradePlan,
    theme,
    tracks,
    userLanguages,
    userSingers,
    userActors,
    downloadedTrackIds,
    downloadTrack,
    downloadProgress,
    uploadLocalTrack,
    removeTrack,
    toggleShuffle,
    isShuffle
  } = useAudio();

  const formatTime = (timeInSec?: number) => {
    if (!timeInSec || isNaN(timeInSec)) return '0:00';
    const m = Math.floor(timeInSec / 60);
    const s = Math.floor(timeInSec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const uploadedTracks = tracks.filter(t => t.isOffline);

  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedSearchLanguage, setSelectedSearchLanguage] = useState<string | null>(null);
  const [selectedSearchSinger, setSelectedSearchSinger] = useState<string | null>(null);
  const [selectedSearchActor, setSelectedSearchActor] = useState<string | null>(null);
  const [selectedSearchEra, setSelectedSearchEra] = useState<string | null>(null);
  const [showUpgradeSuccess, setShowUpgradeSuccess] = useState<string | null>(null);
  const [addingTrackToPlaylistId, setAddingTrackToPlaylistId] = useState<string | null>(null);
  const [trackToDelete, setTrackToDelete] = useState<Track | null>(null);

  // Spotify live search state
  const [searchSource, setSearchSource] = useState<'catalog' | 'spotify'>('catalog');
  const [spotifyResults, setSpotifyResults] = useState<SpotifyTrack[]>([]);
  const [isSpotifySearching, setIsSpotifySearching] = useState(false);

  const isDark = theme === 'dark';

  // Live Spotify Web Search
  useEffect(() => {
    if (searchSource === 'spotify' && searchQuery.trim().length > 0) {
      setIsSpotifySearching(true);
      const timer = setTimeout(async () => {
        const res = await searchSpotifyAPI(searchQuery);
        setSpotifyResults(res);
        setIsSpotifySearching(false);
      }, 300);
      return () => clearTimeout(timer);
    } else if (searchSource === 'spotify' && searchQuery.trim().length === 0) {
      setSpotifyResults([]);
    }
  }, [searchQuery, searchSource]);

  const renderDownloadButton = (trackId: string) => {
    const progress = downloadProgress[trackId];
    const isDownloaded = downloadedTrackIds.includes(trackId);

    if (isDownloaded) {
      return (
        <span className="p-1 text-emerald-400 bg-emerald-500/10 rounded-md font-mono text-[9px] flex items-center gap-0.5 border border-emerald-500/20 shrink-0">
          <Check className="w-3 h-3 stroke-[3px]" />
          <span className="hidden md:inline uppercase font-bold text-[8px]">Cached</span>
        </span>
      );
    }

    if (progress !== undefined) {
      return (
        <div className="flex items-center gap-1 font-mono text-[8px] text-purple-400 shrink-0 bg-purple-500/5 px-2 py-0.5 border border-purple-500/20 rounded-md">
          <span className="animate-pulse">↓ {progress}%</span>
        </div>
      );
    }

    return (
      <button
        onClick={(e) => {
          e.stopPropagation();
          downloadTrack(trackId);
        }}
        className="p-1.5 rounded-lg border border-transparent text-gray-500 hover:text-white hover:border-neutral-800 duration-150 cursor-pointer shrink-0"
        title="Download Track"
      >
        <Download className="w-3.5 h-3.5" />
      </button>
    );
  };

  // Helper track collection builder
  const getTracksByCategory = (category: string) => {
    const list = tracks.filter(t => t.category?.toLowerCase() === category.toLowerCase() || t.genre?.toLowerCase() === category.toLowerCase());
    return Array.from(new Map<string, Track>(list.map(s => [s.id, s])).values());
  };

  const getTracksByLanguage = (lang: string) => {
    const list = tracks.filter(t => t.language?.toLowerCase() === lang.toLowerCase());
    return Array.from(new Map<string, Track>(list.map(s => [s.id, s])).values());
  };

  const getTracksByEra = (era: string) => {
    const list = tracks.filter(t => t.era?.toLowerCase() === era.toLowerCase());
    return Array.from(new Map<string, Track>(list.map(s => [s.id, s])).values());
  };

  const likedTracks = Array.from(new Map<string, Track>(tracks.filter(t => likedTrackIds.includes(t.id)).map(s => [s.id, s])).values());
  const recentlyPlayedTracks = Array.from(new Set(recentlyPlayedIds)).map(id => tracks.find(t => t.id === id)).filter(Boolean) as Track[];
  const featuredTrack = tracks[0] || TRACKS[0];

  // Personalized sets
  const personalizedTracks = Array.from(new Map<string, Track>(tracks.filter(t => t.language && userLanguages.includes(t.language)).map(s => [s.id, s])).values());
  const personalizedSingers = Array.from(new Map<string, Track>(tracks.filter(t => t.singer && userSingers.includes(t.singer)).map(s => [s.id, s])).values());
  const personalizedActors = Array.from(new Map<string, Track>(tracks.filter(t => t.actor && userActors.includes(t.actor)).map(s => [s.id, s])).values());

  // --- Quick Horizontal Song Scroller Component ---
  const SongCarousel = ({ title, subtitle, icon, songs, badgeColor = 'cyan' }: { 
    title: string; 
    subtitle?: string; 
    icon?: React.ReactNode; 
    songs: Track[];
    badgeColor?: 'cyan' | 'purple' | 'pink' | 'amber' | 'emerald';
  }) => {
    // Deduplicate songs by ID
    const uniqueSongs = Array.from(new Map<string, Track>(songs.map(s => [s.id, s])).values());
    if (uniqueSongs.length === 0) return null;

    const badgeClasses = {
      cyan: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
      purple: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
      pink: 'text-pink-400 border-pink-500/30 bg-pink-500/10',
      amber: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
      emerald: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    }[badgeColor];

    return (
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {icon}
            <h3 className="font-display font-bold text-base sm:text-lg tracking-tight text-white">
              {title}
            </h3>
            {subtitle && (
              <span className={`font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${badgeClasses}`}>
                {subtitle}
              </span>
            )}
          </div>
          <span className="font-mono text-[10px] text-gray-500">{uniqueSongs.length} tracks</span>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2.5 snap-x scrollbar-thin">
          {uniqueSongs.map((track, idx) => {
            const isCurrent = currentTrack?.id === track.id;
            const isLiked = likedTrackIds.includes(track.id);

            return (
              <motion.div
                key={`${title}-${track.id}-${idx}`}
                className={`shrink-0 w-44 backdrop-blur-xl rounded-2xl p-3 border transition-all duration-300 relative group text-left cursor-pointer snap-start ${
                  isCurrent
                    ? 'bg-purple-500/15 border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.2)]'
                    : isDark 
                      ? 'bg-neutral-950/40 border-neutral-900/80 hover:bg-neutral-900/40 hover:border-neutral-700' 
                      : 'bg-white/40 border-gray-200 hover:bg-white/60'
                }`}
                whileHover={{ y: -4 }}
                onClick={() => playTrack(track.id, uniqueSongs.map(s => s.id))}
              >
                <div className="relative aspect-square mb-2.5 rounded-xl overflow-hidden shadow-md bg-neutral-950">
                  <img
                    src={track.coverUrl}
                    alt={track.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                    <div className="w-10 h-10 rounded-full bg-cyan-400 text-black flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                      {isCurrent && isPlaying ? (
                        <Pause className="w-5 h-5 fill-black" />
                      ) : (
                        <Play className="w-5 h-5 fill-black ml-0.5" />
                      )}
                    </div>
                  </div>

                  {/* Heart button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLike(track.id);
                    }}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 border border-white/10 text-gray-300 hover:text-pink-500 hover:scale-110 transition-all cursor-pointer"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-pink-500 text-pink-500' : ''}`} />
                  </button>

                  {/* Language or Era Badge */}
                  {(track.language || track.era) && (
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-[9px] font-mono text-cyan-300 border border-white/10">
                      {track.language || track.era}
                    </span>
                  )}
                </div>

                <p className={`text-xs font-bold truncate ${isCurrent ? 'text-cyan-400' : isDark ? 'text-white' : 'text-neutral-900'}`}>
                  {track.title}
                </p>
                <p className="font-mono text-[10px] text-gray-400 truncate mt-0.5">
                  {track.artist}
                </p>
                {track.singer && (
                  <p className="font-mono text-[9px] text-purple-400 truncate mt-0.5">
                    🎤 {track.singer}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  };

  // ==========================================
  // 1. HOME VIEW
  // ==========================================
  const renderHome = () => {
    const trendingSongs = Array.from(new Map<string, Track>(tracks.filter(t => t.category === 'Trending' || t.id.includes('track-1') || t.id.includes('track-2') || t.id.includes('track-7')).map(s => [s.id, s])).values());
    const newReleases = Array.from(new Map<string, Track>(tracks.filter(t => t.category === 'Latest' || t.era === '2020s' || t.category === 'Trending').map(s => [s.id, s])).values());
    const devotionalSongs = Array.from(new Map<string, Track>(tracks.filter(t => t.category === 'Devotional').map(s => [s.id, s])).values());
    const songs90s = Array.from(new Map<string, Track>(tracks.filter(t => t.era === '90s' || t.category === "90's").map(s => [s.id, s])).values());
    const songs2000s = Array.from(new Map<string, Track>(tracks.filter(t => t.era === '2000s' || t.category === "2000's").map(s => [s.id, s])).values());
    const melodySongs = Array.from(new Map<string, Track>(tracks.filter(t => t.category === 'Melody' || t.genre === 'Melody').map(s => [s.id, s])).values());
    const hiphopSongs = Array.from(new Map<string, Track>(tracks.filter(t => t.category === 'Hip-Hop' || t.genre === 'Hip-Hop').map(s => [s.id, s])).values());
    const classicalSongs = Array.from(new Map<string, Track>(tracks.filter(t => t.category === 'Classical' || t.genre === 'Classical').map(s => [s.id, s])).values());
    const romanticSongs = Array.from(new Map<string, Track>(tracks.filter(t => t.category === 'Romantic' || t.genre === 'Romantic').map(s => [s.id, s])).values());
    const folkSongs = Array.from(new Map<string, Track>(tracks.filter(t => t.category === 'Folk' || t.genre === 'Folk').map(s => [s.id, s])).values());

    // Language Tops
    const teluguSongs = getTracksByLanguage('Telugu');
    const tamilSongs = getTracksByLanguage('Tamil');
    const hindiSongs = getTracksByLanguage('Hindi');
    const kannadaSongs = getTracksByLanguage('Kannada');
    const malayalamSongs = getTracksByLanguage('Malayalam');

    return (
      <div className="space-y-10 pr-2">
        
        {/* Quick Launchpad Buttons Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {/* ❤️ Liked Songs Shortcut */}
          <motion.div
            onClick={() => {
              setSelectedPlaylistId('playlist-liked');
              setActiveTab('library');
            }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className={`backdrop-blur-xl border rounded-2xl p-3.5 flex items-center gap-3 cursor-pointer group transition-all ${
              isDark ? 'bg-neutral-950/20 border-neutral-900/60 hover:border-pink-500/40' : 'bg-white/40 border-gray-200'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-pink-500/20 text-pink-400 border border-pink-500/30 flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5 fill-pink-500" />
            </div>
            <div className="truncate flex-1">
              <p className={`text-xs font-bold truncate ${isDark ? 'text-white' : 'text-neutral-900'}`}>
                Liked Songs
              </p>
              <p className="font-mono text-[9px] text-gray-500 truncate">
                {likedTrackIds.length} saved
              </p>
            </div>
          </motion.div>

          {/* ⚡ Quick Search */}
          <motion.div
            onClick={() => {
              setSelectedPlaylistId(null);
              setActiveTab('search');
            }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className={`backdrop-blur-xl border rounded-2xl p-3.5 flex items-center gap-3 cursor-pointer group transition-all ${
              isDark ? 'bg-neutral-950/20 border-neutral-900/60 hover:border-cyan-500/40' : 'bg-white/40 border-gray-200'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="truncate flex-1">
              <p className={`text-xs font-bold truncate ${isDark ? 'text-white' : 'text-neutral-900'}`}>
                Explore Catalog
              </p>
              <p className="font-mono text-[9px] text-gray-500 truncate">
                Singers, Actors & Eras
              </p>
            </div>
          </motion.div>

          {/* 💾 Downloads & Offline */}
          <motion.div
            onClick={() => {
              setSelectedPlaylistId(null);
              setActiveTab('downloads');
            }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className={`backdrop-blur-xl border rounded-2xl p-3.5 flex items-center gap-3 cursor-pointer group transition-all ${
              isDark ? 'bg-neutral-950/20 border-neutral-900/60 hover:border-emerald-500/40' : 'bg-white/40 border-gray-200'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <Download className="w-5 h-5" />
            </div>
            <div className="truncate flex-1">
              <p className={`text-xs font-bold truncate ${isDark ? 'text-white' : 'text-neutral-900'}`}>
                Offline Vault
              </p>
              <p className="font-mono text-[9px] text-gray-500 truncate">
                {downloadedTrackIds.length} downloaded
              </p>
            </div>
          </motion.div>

          {/* ✨ Create Playlist Shortcut */}
          <motion.div
            onClick={onCreatePlaylistClick}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className={`backdrop-blur-xl border rounded-2xl p-3.5 flex items-center gap-3 cursor-pointer group transition-all ${
              isDark ? 'bg-neutral-950/20 border-neutral-900/60 hover:border-purple-500/40' : 'bg-white/40 border-gray-200'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center justify-center shrink-0">
              <Plus className="w-5 h-5" />
            </div>
            <div className="truncate flex-1">
              <p className={`text-xs font-bold truncate ${isDark ? 'text-white' : 'text-neutral-900'}`}>
                New Playlist
              </p>
              <p className="font-mono text-[9px] text-gray-500 truncate">
                Custom set builder
              </p>
            </div>
          </motion.div>
        </div>

        {/* Featured Spotlight Banner */}
        <motion.div 
          className="relative rounded-3xl overflow-hidden p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl border border-purple-500/20"
          style={{
            background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.2) 0%, rgba(6, 182, 212, 0.15) 100%)',
            backdropFilter: 'blur(20px)'
          }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="space-y-4 max-w-lg text-center md:text-left">
            <span className="font-mono text-[9px] uppercase tracking-widest px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full font-bold">
              ★ SPOTLIGHT FREQUENCY
            </span>
            <h2 className="font-display text-2xl md:text-4xl font-extrabold tracking-tight text-white">
              {featuredTrack.title}
            </h2>
            <p className="text-xs text-gray-300 leading-relaxed font-mono">
              Artist: <span className="text-white font-bold">{featuredTrack.artist}</span> • Album: <span className="text-cyan-400">{featuredTrack.album}</span>
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
              <button
                onClick={() => playTrack(featuredTrack.id)}
                className="flex items-center gap-2 px-6 py-2.5 rounded-full font-mono text-[10px] uppercase font-bold tracking-wider text-black bg-gradient-to-r from-cyan-400 to-purple-400 hover:opacity-90 shadow-lg shadow-cyan-400/20 cursor-pointer"
              >
                Stream Now <Play className="w-3.5 h-3.5 fill-black" />
              </button>
              <button
                onClick={() => toggleLike(featuredTrack.id)}
                className={`p-2.5 rounded-full border transition-all duration-200 cursor-pointer ${
                  likedTrackIds.includes(featuredTrack.id)
                    ? 'border-pink-500 text-pink-500 bg-pink-500/10'
                    : 'border-white/20 text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Heart className={`w-4 h-4 ${likedTrackIds.includes(featuredTrack.id) && 'fill-pink-500'}`} />
              </button>
            </div>
          </div>

          <div className="relative shrink-0">
            <motion.img
              src={featuredTrack.coverUrl}
              alt="Cover"
              className="w-36 h-36 md:w-44 md:h-44 rounded-2xl object-cover shadow-2xl border-2 border-white/20"
              animate={{ rotate: isPlaying && currentTrack?.id === featuredTrack.id ? 360 : 0 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        {/* 1. Trending Songs */}
        <SongCarousel 
          title="Trending Songs" 
          subtitle="Top Hits" 
          icon={<Flame className="w-5 h-5 text-amber-400 animate-pulse" />} 
          songs={trendingSongs.length > 0 ? trendingSongs : tracks.slice(0, 6)}
          badgeColor="amber"
        />

        {/* 2. Your Liked Songs */}
        {likedTracks.length > 0 && (
          <SongCarousel 
            title="Your Liked Songs" 
            subtitle="Personal Vault" 
            icon={<Heart className="w-5 h-5 text-pink-500 fill-pink-500" />} 
            songs={likedTracks}
            badgeColor="pink"
          />
        )}

        {/* 3. New Releases */}
        <SongCarousel 
          title="New Releases" 
          subtitle="Fresh Anthems" 
          icon={<Sparkles className="w-5 h-5 text-cyan-400" />} 
          songs={newReleases.length > 0 ? newReleases : tracks.slice(2, 8)}
          badgeColor="cyan"
        />

        {/* 4. Personalized Feed based on User Languages */}
        {personalizedTracks.length > 0 && (
          <SongCarousel 
            title={`Recommended for You (${userLanguages.join(', ')})`} 
            subtitle="AI Curated" 
            icon={<Globe className="w-5 h-5 text-purple-400" />} 
            songs={personalizedTracks}
            badgeColor="purple"
          />
        )}

        {/* 5. Top Telugu Songs */}
        {teluguSongs.length > 0 && (
          <SongCarousel 
            title="Top Telugu Songs" 
            subtitle="Tollywood Hits" 
            icon={<Music className="w-5 h-5 text-amber-400" />} 
            songs={teluguSongs}
            badgeColor="amber"
          />
        )}

        {/* 6. Top Tamil Songs */}
        {tamilSongs.length > 0 && (
          <SongCarousel 
            title="Top Tamil Songs" 
            subtitle="Kollywood Vibes" 
            icon={<Music className="w-5 h-5 text-cyan-400" />} 
            songs={tamilSongs}
            badgeColor="cyan"
          />
        )}

        {/* 7. Top Hindi Songs */}
        {hindiSongs.length > 0 && (
          <SongCarousel 
            title="Top Hindi Songs" 
            subtitle="Bollywood Anthems" 
            icon={<Music className="w-5 h-5 text-pink-400" />} 
            songs={hindiSongs}
            badgeColor="pink"
          />
        )}

        {/* 8. Devotional Songs */}
        {devotionalSongs.length > 0 && (
          <SongCarousel 
            title="Devotional Songs" 
            subtitle="Spiritual Frequencies" 
            icon={<Sparkles className="w-5 h-5 text-amber-300" />} 
            songs={devotionalSongs}
            badgeColor="amber"
          />
        )}

        {/* 9. 90's Songs */}
        {songs90s.length > 0 && (
          <SongCarousel 
            title="90's Golden Era" 
            subtitle="Vintage Retro" 
            icon={<Disc className="w-5 h-5 text-purple-400" />} 
            songs={songs90s}
            badgeColor="purple"
          />
        )}

        {/* 10. 2000's Songs */}
        {songs2000s.length > 0 && (
          <SongCarousel 
            title="2000's Millennial Classics" 
            subtitle="Nostalgia" 
            icon={<Disc className="w-5 h-5 text-cyan-400" />} 
            songs={songs2000s}
            badgeColor="cyan"
          />
        )}

        {/* 11. Melody & Romantic */}
        <SongCarousel 
          title="Melody & Romantic Songs" 
          subtitle="Soulful Waves" 
          icon={<Heart className="w-5 h-5 text-rose-400" />} 
          songs={Array.from(new Map<string, Track>([...melodySongs, ...romanticSongs].map(s => [s.id, s])).values())}
          badgeColor="pink"
        />

        {/* 12. Hip-Hop & Energetic */}
        {hiphopSongs.length > 0 && (
          <SongCarousel 
            title="Hip-Hop & Energetic Beats" 
            subtitle="High Energy" 
            icon={<Radio className="w-5 h-5 text-emerald-400" />} 
            songs={hiphopSongs}
            badgeColor="emerald"
          />
        )}

        {/* 13. Top Kannada & Malayalam */}
        {(kannadaSongs.length > 0 || malayalamSongs.length > 0) && (
          <SongCarousel 
            title="Kannada & Malayalam Waves" 
            subtitle="Regional Soundscapes" 
            icon={<Globe className="w-5 h-5 text-blue-400" />} 
            songs={Array.from(new Map<string, Track>([...kannadaSongs, ...malayalamSongs].map(s => [s.id, s])).values())}
            badgeColor="cyan"
          />
        )}

        {/* 14. Classical & Folk Songs */}
        {(classicalSongs.length > 0 || folkSongs.length > 0) && (
          <SongCarousel 
            title="Classical & Folk Heritage" 
            subtitle="Traditional Roots" 
            icon={<Sparkles className="w-5 h-5 text-amber-400" />} 
            songs={Array.from(new Map<string, Track>([...classicalSongs, ...folkSongs].map(s => [s.id, s])).values())}
            badgeColor="amber"
          />
        )}

        {/* All Master Catalog Table */}
        <div className="space-y-4 pt-6 border-t border-neutral-900">
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-xs uppercase tracking-widest text-gray-400">
              All Tracks Catalog
            </h3>
            <span className="font-mono text-[10px] text-gray-500">{tracks.length} registered</span>
          </div>

          <div className="space-y-2">
            {tracks.map((track, idx) => {
              const isCurrent = currentTrack?.id === track.id;
              const isLiked = likedTrackIds.includes(track.id);

              return (
                <div
                  key={`catalog-${track.id}-${idx}`}
                  className={`backdrop-blur-md rounded-xl p-2.5 border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                    isCurrent 
                      ? 'bg-purple-500/10 border-purple-500/40' 
                      : isDark 
                        ? 'bg-neutral-950/20 border-neutral-900/60 hover:bg-neutral-900/30' 
                        : 'bg-white/20 border-gray-200 hover:bg-white/40'
                  }`}
                  onClick={() => playTrack(track.id)}
                >
                  <div className="flex items-center gap-3.5 truncate">
                    <span className="font-mono text-[10px] text-gray-500 w-5 text-center shrink-0">
                      {isCurrent && isPlaying ? (
                        <span className="text-cyan-400 font-bold">▶</span>
                      ) : (
                        `0${idx + 1}`.slice(-2)
                      )}
                    </span>
                    <img
                      src={track.coverUrl}
                      alt="Cover"
                      className="w-10 h-10 rounded-lg object-cover shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="truncate text-left">
                      <p className={`text-xs font-bold truncate ${isCurrent ? 'text-cyan-400' : isDark ? 'text-white' : 'text-neutral-900'}`}>
                        {track.title}
                      </p>
                      <p className="font-mono text-[9px] text-gray-400 truncate">
                        {track.artist} {track.language && `• ${track.language}`} {track.era && `• ${track.era}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {track.category && (
                      <span className="hidden sm:inline font-mono text-[9px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-400 uppercase">
                        {track.category}
                      </span>
                    )}

                    {renderDownloadButton(track.id)}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLike(track.id);
                      }}
                      className="p-1.5 rounded-lg border border-transparent hover:border-white/10 transition-colors cursor-pointer"
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-pink-500 text-pink-500' : 'text-gray-400 hover:text-white'}`} />
                    </button>

                    <span className="font-mono text-[10px] text-gray-500 w-10 text-right shrink-0">
                      {Math.floor(track.duration / 60)}:{(track.duration % 60).toString().padStart(2, '0')}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    );
  };

  // ==========================================
  // 2. SEARCH VIEW (Catalog + Live Spotify Web API)
  // ==========================================
  const renderSearch = () => {
    // Filter local tracks
    const filteredTracks = tracks.filter(t => {
      const matchQuery = !searchQuery || 
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.album.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (t.singer && t.singer.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (t.actor && t.actor.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchCategory = !activeCategory || t.category?.toLowerCase() === activeCategory.toLowerCase();
      const matchLanguage = !selectedSearchLanguage || t.language?.toLowerCase() === selectedSearchLanguage.toLowerCase();
      const matchSinger = !selectedSearchSinger || t.singer?.toLowerCase() === selectedSearchSinger.toLowerCase();
      const matchActor = !selectedSearchActor || t.actor?.toLowerCase() === selectedSearchActor.toLowerCase();
      const matchEra = !selectedSearchEra || t.era?.toLowerCase() === selectedSearchEra.toLowerCase();

      return matchQuery && matchCategory && matchLanguage && matchSinger && matchActor && matchEra;
    });

    return (
      <div className="space-y-6 pr-2">
        {/* Search Mode Switcher Tabs (Catalog vs Spotify Web API) */}
        <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchSource('catalog')}
              className={`px-4 py-2 rounded-xl font-mono text-xs uppercase font-bold tracking-wider transition-all cursor-pointer ${
                searchSource === 'catalog'
                  ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20'
                  : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              Neon Catalog & Filter Search
            </button>

            <button
              onClick={() => setSearchSource('spotify')}
              className={`px-4 py-2 rounded-xl font-mono text-xs uppercase font-bold tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                searchSource === 'spotify'
                  ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                  : 'bg-white/5 text-emerald-400 hover:text-emerald-300 border border-emerald-500/30'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              Spotify Live Search
            </button>
          </div>

          <span className="font-mono text-[10px] text-gray-500 hidden sm:inline">
            {searchSource === 'catalog' ? `${filteredTracks.length} local results` : `${spotifyResults.length} Spotify matches`}
          </span>
        </div>

        {searchSource === 'catalog' ? (
          /* ================= CATALOG WITH ADVANCED FILTERS ================= */
          <div className="space-y-6">
            {/* Filter Matrix */}
            <div className="backdrop-blur-xl rounded-2xl p-5 border border-white/5 bg-neutral-950/40 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-400 font-bold">
                  ⚡ Advanced Multi-Vector Filters
                </span>
                {(selectedSearchLanguage || selectedSearchSinger || selectedSearchActor || selectedSearchEra || activeCategory) && (
                  <button
                    onClick={() => {
                      setSelectedSearchLanguage(null);
                      setSelectedSearchSinger(null);
                      setSelectedSearchActor(null);
                      setSelectedSearchEra(null);
                      setActiveCategory(null);
                    }}
                    className="font-mono text-[9px] uppercase text-pink-400 hover:underline cursor-pointer font-bold"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>

              {/* Language Chips */}
              <div className="space-y-1.5">
                <p className="font-mono text-[9px] text-gray-400 uppercase tracking-widest">Language</p>
                <div className="flex flex-wrap gap-1.5">
                  {['Telugu', 'Hindi', 'Tamil', 'Kannada', 'Malayalam', 'English'].map(lang => (
                    <button
                      key={lang}
                      onClick={() => setSelectedSearchLanguage(selectedSearchLanguage === lang ? null : lang)}
                      className={`px-3 py-1 rounded-full text-[10px] font-medium border duration-200 cursor-pointer ${
                        selectedSearchLanguage === lang 
                          ? 'bg-purple-500/30 border-purple-400 text-purple-300 shadow-md'
                          : 'bg-white/5 border-white/10 hover:border-white/20 text-gray-400'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* Singer Chips */}
              <div className="space-y-1.5">
                <p className="font-mono text-[9px] text-gray-400 uppercase tracking-widest">Singer</p>
                <div className="flex flex-wrap gap-1.5">
                  {['Sid Sriram', 'Arijit Singh', 'Anirudh Ravichander', 'Vijay Yesudas', 'M.M. Keeravani', 'Kavinsky'].map(singer => (
                    <button
                      key={singer}
                      onClick={() => setSelectedSearchSinger(selectedSearchSinger === singer ? null : singer)}
                      className={`px-3 py-1 rounded-full text-[10px] font-medium border duration-200 cursor-pointer ${
                        selectedSearchSinger === singer 
                          ? 'bg-cyan-500/30 border-cyan-400 text-cyan-300 shadow-md'
                          : 'bg-white/5 border-white/10 hover:border-white/20 text-gray-400'
                      }`}
                    >
                      🎤 {singer}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actor Chips */}
              <div className="space-y-1.5">
                <p className="font-mono text-[9px] text-gray-400 uppercase tracking-widest">Actor</p>
                <div className="flex flex-wrap gap-1.5">
                  {['Ram Charan', 'Allu Arjun', 'Shah Rukh Khan', 'Prabhas', 'Vijay', 'Yash', 'Ranbir Kapoor'].map(actor => (
                    <button
                      key={actor}
                      onClick={() => setSelectedSearchActor(selectedSearchActor === actor ? null : actor)}
                      className={`px-3 py-1 rounded-full text-[10px] font-medium border duration-200 cursor-pointer ${
                        selectedSearchActor === actor 
                          ? 'bg-pink-500/30 border-pink-400 text-pink-300 shadow-md'
                          : 'bg-white/5 border-white/10 hover:border-white/20 text-gray-400'
                      }`}
                    >
                      🎬 {actor}
                    </button>
                  ))}
                </div>
              </div>

              {/* Era Chips */}
              <div className="space-y-1.5">
                <p className="font-mono text-[9px] text-gray-400 uppercase tracking-widest">Era</p>
                <div className="flex flex-wrap gap-1.5">
                  {['90s', '2000s', '2010s', '2020s'].map(era => (
                    <button
                      key={era}
                      onClick={() => setSelectedSearchEra(selectedSearchEra === era ? null : era)}
                      className={`px-3 py-1 rounded-full text-[10px] font-medium border duration-200 cursor-pointer ${
                        selectedSearchEra === era 
                          ? 'bg-amber-500/30 border-amber-400 text-amber-300 shadow-md'
                          : 'bg-white/5 border-white/10 hover:border-white/20 text-gray-400'
                      }`}
                    >
                      ⏳ {era}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Catalog Results Grid */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs uppercase tracking-widest text-gray-400">
                  {searchQuery ? `Results for "${searchQuery}"` : 'Filtered Tracks'}
                </h3>
                <span className="font-mono text-[10px] text-gray-500">{filteredTracks.length} tracks</span>
              </div>

              {filteredTracks.length === 0 ? (
                <div className="text-center py-16 backdrop-blur-xl rounded-2xl border border-dashed border-white/10">
                  <Disc className="w-8 h-8 text-gray-500 mx-auto mb-3 animate-pulse" />
                  <p className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                    No songs match current search or filters.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filteredTracks.map((track, idx) => {
                    const isCurrent = currentTrack?.id === track.id;
                    const isLiked = likedTrackIds.includes(track.id);

                    return (
                      <div
                        key={`search-track-${track.id}-${idx}`}
                        onClick={() => playTrack(track.id, filteredTracks.map(t => t.id))}
                        className={`p-3 rounded-2xl border backdrop-blur-xl transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                          isCurrent
                            ? 'bg-purple-500/15 border-purple-500/50'
                            : 'bg-neutral-950/40 border-neutral-900 hover:bg-neutral-900/50'
                        }`}
                      >
                        <div className="flex items-center gap-3 truncate">
                          <img src={track.coverUrl} alt="Cover" className="w-12 h-12 rounded-xl object-cover shrink-0" referrerPolicy="no-referrer" />
                          <div className="truncate text-left">
                            <p className={`text-xs font-bold truncate ${isCurrent ? 'text-cyan-400' : 'text-white'}`}>
                              {track.title}
                            </p>
                            <p className="font-mono text-[9px] text-gray-400 truncate">
                              {track.artist}
                            </p>
                            <p className="font-mono text-[8px] text-purple-400 truncate">
                              {track.language || track.category} {track.singer && `• ${track.singer}`}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleLike(track.id);
                            }}
                            className="p-1.5 rounded-full hover:bg-white/10 text-gray-400 hover:text-pink-500 transition-colors"
                          >
                            <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-pink-500 text-pink-500' : ''}`} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* ================= SPOTIFY WEB API LIVE SEARCH ================= */
          <div className="space-y-6">
            <div className="backdrop-blur-xl rounded-2xl p-5 border border-emerald-500/30 bg-emerald-950/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-emerald-400 font-bold flex items-center gap-2">
                  <Radio className="w-4 h-4 text-emerald-400" /> Spotify Web API Live Stream
                </span>
                <span className="font-mono text-[10px] text-gray-400">Search 100M+ global songs</span>
              </div>
              <p className="text-xs text-gray-300">
                Type song names, artists, or albums in the top search bar to stream Spotify previews and launch on Spotify.
              </p>
            </div>

            {isSpotifySearching ? (
              <div className="text-center py-16 font-mono text-xs text-emerald-400 animate-pulse">
                Querying Spotify Web Services...
              </div>
            ) : spotifyResults.length === 0 ? (
              <div className="text-center py-16 backdrop-blur-xl rounded-2xl border border-dashed border-emerald-500/20 text-gray-400 font-mono text-xs">
                {searchQuery ? 'No Spotify tracks found for this query.' : 'Type a query above to search Spotify catalog.'}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {spotifyResults.map((sTrack, idx) => (
                  <div
                    key={`spotify-${sTrack.id}-${idx}`}
                    className="p-3.5 rounded-2xl border border-emerald-500/20 bg-neutral-950/60 backdrop-blur-xl flex flex-col justify-between space-y-3 group hover:border-emerald-500/50 transition-all"
                  >
                    <div className="flex items-center gap-3 truncate">
                      <img src={sTrack.coverUrl} alt="Cover" className="w-12 h-12 rounded-xl object-cover shrink-0" referrerPolicy="no-referrer" />
                      <div className="truncate text-left">
                        <p className="text-xs font-bold text-white truncate">{sTrack.title}</p>
                        <p className="font-mono text-[9px] text-gray-400 truncate">{sTrack.artist}</p>
                        <p className="font-mono text-[8px] text-emerald-400 truncate">{sTrack.album}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      {sTrack.previewUrl ? (
                        <button
                          onClick={() => {
                            // Play preview
                            playTrack(sTrack.id);
                          }}
                          className="px-3 py-1 rounded-full bg-emerald-500 text-black font-mono text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer hover:bg-emerald-400 transition-colors"
                        >
                          <Play className="w-3 h-3 fill-black" /> Preview 30s
                        </button>
                      ) : (
                        <span className="font-mono text-[8px] text-gray-500 uppercase">Preview Restricted</span>
                      )}

                      <a
                        href={sTrack.spotifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 text-emerald-400 border border-emerald-500/30 font-mono text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                      >
                        Spotify <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    );
  };

  // ==========================================
  // 3. LIBRARY VIEW
  // ==========================================
  const renderLibrary = () => {
    const activePlaylist = playlists.find(p => p.id === selectedPlaylistId);
    const activePlaylistTracks = activePlaylist ? activePlaylist.trackIds.map(id => tracks.find(t => t.id === id)).filter(Boolean) as Track[] : [];

    if (selectedPlaylistId && activePlaylist) {
      const isLikedList = selectedPlaylistId === 'playlist-liked';
      
      return (
        <div className="space-y-6 pr-2">
          {/* Header Banner */}
          <div className="flex flex-col md:flex-row items-center md:items-end gap-6 pb-6 border-b border-neutral-900 text-center md:text-left">
            <div className={`w-32 h-32 md:w-36 md:h-36 rounded-2xl flex items-center justify-center shrink-0 shadow-2xl relative group overflow-hidden ${
              isLikedList 
                ? 'bg-gradient-to-br from-pink-500 to-purple-700' 
                : `bg-gradient-to-br ${activePlaylist.coverColor}`
            }`}>
              {isLikedList ? (
                <Heart className="w-14 h-14 text-white fill-white animate-pulse" />
              ) : (
                <Music className="w-14 h-14 text-white" />
              )}
            </div>

            <div className="space-y-2 flex-1">
              <span className="font-mono text-[9px] uppercase tracking-widest text-cyan-400">
                Playable Soundscape
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white">
                {activePlaylist.name}
              </h2>
              <p className="text-xs text-gray-400">
                {activePlaylist.description || 'Custom personal linkage on the neon-streaming core.'}
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-1 font-mono text-[10px] text-gray-500">
                <span className="text-white bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full">
                  {user?.username}
                </span>
                <span>• {activePlaylistTracks.length} tracks</span>
                {activePlaylistTracks.length > 0 && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => playTrack(activePlaylistTracks[0].id, activePlaylist.trackIds)}
                      className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-black bg-cyan-400 hover:bg-cyan-300 duration-200 transition-all font-bold cursor-pointer shadow-lg shadow-cyan-400/20"
                    >
                      <Play className="w-3.5 h-3.5 fill-black" /> Play All
                    </button>
                    <button
                      onClick={() => {
                        if (!isShuffle) toggleShuffle();
                        const randomIndex = Math.floor(Math.random() * activePlaylistTracks.length);
                        playTrack(activePlaylistTracks[randomIndex].id, activePlaylist.trackIds);
                      }}
                      className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-white bg-white/10 hover:bg-white/20 border border-white/10 duration-200 transition-all font-bold cursor-pointer"
                    >
                      <Shuffle className="w-3.5 h-3.5" /> Shuffle
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Tracks List */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-gray-400">
              Playlist Waveforms
            </h3>

            {activePlaylistTracks.length === 0 ? (
              <div className="text-center py-12 backdrop-blur-md rounded-2xl border border-dashed border-white/10">
                <Music className="w-8 h-8 text-gray-600 mx-auto mb-3 animate-pulse" />
                <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-4">
                  This frequency channel is currently empty.
                </p>
                <button
                  onClick={() => setActiveTab('search')}
                  className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-black font-mono text-[10px] uppercase font-bold rounded-full cursor-pointer shadow-lg shadow-cyan-500/20 transition-all"
                >
                  Browse Tracks &amp; Add
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {activePlaylistTracks.map((track, idx) => {
                  const isCurrent = currentTrack?.id === track.id;
                  return (
                    <div
                      key={`playlist-track-${activePlaylist.id}-${track.id}-${idx}`}
                      className={`backdrop-blur-md rounded-xl p-2.5 border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                        isCurrent 
                          ? 'bg-purple-500/10 border-purple-500/40' 
                          : 'bg-neutral-950/20 border-neutral-900 hover:bg-neutral-900/40'
                      }`}
                      onClick={() => playTrack(track.id, activePlaylist.trackIds)}
                    >
                      <div className="flex items-center gap-3.5 truncate">
                        <span className="font-mono text-[10px] text-gray-500 w-4 text-center shrink-0">
                          {isCurrent && isPlaying ? '●' : idx + 1}
                        </span>
                        <img src={track.coverUrl} alt="Cover" className="w-10 h-10 rounded-lg object-cover shrink-0" referrerPolicy="no-referrer" />
                        <div className="truncate text-left">
                          <p className={`text-xs font-bold truncate ${isCurrent ? 'text-cyan-400' : 'text-white'}`}>
                            {track.title}
                          </p>
                          <p className="font-mono text-[9px] text-gray-500 truncate">
                            {track.artist}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        {renderDownloadButton(track.id)}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (isLikedList) {
                              toggleLike(track.id);
                            } else {
                              removeTrackFromPlaylist(activePlaylist.id, track.id);
                            }
                          }}
                          className="p-1.5 rounded-lg border border-transparent text-gray-500 hover:text-rose-500 duration-150 cursor-pointer"
                          title="Remove from playlist"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono text-[10px] text-gray-500 w-10 text-right shrink-0">
                          {Math.floor(track.duration / 60)}:{(track.duration % 60).toString().padStart(2, '0')}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-8 pr-2">
        <div className="flex items-center justify-between pb-6 border-b border-neutral-900">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white">
              Soundwave Library
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Curated playlists, custom audio vaults, and personalized collections.
            </p>
          </div>
          <button
            onClick={onCreatePlaylistClick}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono text-[10px] uppercase font-bold tracking-wider cursor-pointer shadow-lg shadow-purple-600/30 transition-all"
          >
            <Plus className="w-4 h-4" /> New Playlist
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {playlists.map(pl => {
            const isLiked = pl.id === 'playlist-liked';
            return (
              <motion.div
                key={pl.id}
                onClick={() => setSelectedPlaylistId(pl.id)}
                whileHover={{ scale: 1.02, y: -3 }}
                className="p-4 rounded-2xl border border-neutral-900 bg-neutral-950/40 backdrop-blur-xl flex items-center gap-4 cursor-pointer group hover:border-purple-500/40 transition-all"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 shadow-lg ${
                  isLiked ? 'bg-gradient-to-br from-pink-500 to-purple-700' : `bg-gradient-to-br ${pl.coverColor}`
                }`}>
                  {isLiked ? <Heart className="w-7 h-7 fill-white text-white" /> : <Music className="w-7 h-7 text-white" />}
                </div>
                <div className="truncate flex-1">
                  <h4 className="font-bold text-sm text-white group-hover:text-cyan-400 transition-colors truncate">
                    {pl.name}
                  </h4>
                  <p className="font-mono text-[10px] text-gray-400 truncate mt-0.5">
                    {pl.trackIds.length} tracks
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  };

  // ==========================================
  // 4. DOWNLOADS / OFFLINE VIEW
  // ==========================================
  const renderDownloads = () => {
    const downloadedTracksList = downloadedTrackIds.map(id => tracks.find(t => t.id === id)).filter(Boolean) as Track[];
    const uploadedTracksList = tracks.filter(t => t.id.startsWith('upload-'));

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        for (let i = 0; i < files.length; i++) {
          uploadLocalTrack(files[i]);
        }
      }
    };

    return (
      <div className="space-y-8 pr-2">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-neutral-900">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="font-mono text-[9px] uppercase tracking-widest text-cyan-400 px-2.5 py-0.5 bg-cyan-400/10 border border-cyan-400/30 rounded-full font-bold">
              Isolated Offline Vault
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white">
              My Offline Portal
            </h2>
            <p className="text-xs text-gray-400 max-w-md">
              Manage locally uploaded device tracks and cached streams for continuous listening without internet connectivity.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-center p-3.5 bg-neutral-950 rounded-2xl border border-neutral-900 font-mono">
              <p className="text-xl font-bold text-cyan-400">{downloadedTracksList.length}</p>
              <p className="text-[8px] text-gray-500 uppercase mt-0.5">Downloaded</p>
            </div>
            <div className="text-center p-3.5 bg-neutral-950 rounded-2xl border border-neutral-900 font-mono">
              <p className="text-xl font-bold text-purple-400">{uploadedTracksList.length}</p>
              <p className="text-[8px] text-gray-500 uppercase mt-0.5">Local Uploads</p>
            </div>
          </div>
        </div>

        {/* Drag and Drop Box */}
        <div className="relative rounded-2xl border-2 border-dashed border-neutral-800 hover:border-cyan-500/40 p-8 text-center bg-neutral-950/20 group transition-all">
          <input
            type="file"
            id="local-file-upload"
            multiple
            accept="audio/*"
            className="hidden"
            onChange={handleFileChange}
          />
          <label htmlFor="local-file-upload" className="cursor-pointer space-y-3 flex flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-400/20 group-hover:scale-110 duration-200 transition-transform">
              <Upload className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-white uppercase font-mono tracking-wide">
                Drag &amp; Drop audio files here
              </p>
              <p className="text-[10px] text-gray-500">
                or click to browse local device storage (MP3, WAV, FLAC, AAC, etc.)
              </p>
            </div>
          </label>
        </div>

        {/* Uploaded tracks */}
        <div className="space-y-4">
          <h3 className="font-mono text-xs uppercase tracking-widest text-purple-400">
            Local Device Vault
          </h3>
          {uploadedTracksList.length === 0 ? (
            <p className="font-mono text-[9px] text-gray-500 text-center py-6 border border-neutral-900 rounded-2xl">
              No files imported from your local storage yet.
            </p>
          ) : (
            <div className="space-y-2">
              {uploadedTracksList.map((track, idx) => (
                <div
                  key={`vault-upload-${track.id}-${idx}`}
                  className="backdrop-blur-md rounded-xl p-2.5 border border-neutral-900 bg-neutral-950/40 hover:bg-neutral-900/40 flex items-center justify-between group cursor-pointer"
                  onClick={() => playTrack(track.id, uploadedTracksList.map(t => t.id))}
                >
                  <div className="flex items-center gap-3.5 truncate">
                    <span className="font-mono text-[10px] text-gray-500 w-4 text-center">{idx + 1}</span>
                    <img src={track.coverUrl} alt="Cover" className="w-10 h-10 rounded-lg object-cover shrink-0" referrerPolicy="no-referrer" />
                    <div className="truncate text-left">
                      <p className="text-xs font-bold text-white truncate">{track.title}</p>
                      <p className="font-mono text-[9px] text-gray-500 truncate">Local Device Track • {track.artist}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setTrackToDelete(track);
                      }}
                      className="p-1.5 rounded-lg text-gray-500 hover:text-rose-500 cursor-pointer"
                      title="Delete track"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Downloaded Streams */}
        <div className="space-y-4">
          <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            Downloaded Cloud Streams
          </h3>
          {downloadedTracksList.length === 0 ? (
            <p className="font-mono text-[9px] text-gray-500 text-center py-6 border border-neutral-900 rounded-2xl">
              No cached cloud songs yet. Click the download icon on any track to save it offline.
            </p>
          ) : (
            <div className="space-y-2">
              {downloadedTracksList.map((track, idx) => (
                <div
                  key={`vault-download-${track.id}-${idx}`}
                  className="backdrop-blur-md rounded-xl p-2.5 border border-neutral-900 bg-neutral-950/40 hover:bg-neutral-900/40 flex items-center justify-between group cursor-pointer"
                  onClick={() => playTrack(track.id, downloadedTracksList.map(t => t.id))}
                >
                  <div className="flex items-center gap-3.5 truncate">
                    <span className="font-mono text-[10px] text-gray-500 w-4 text-center">{idx + 1}</span>
                    <img src={track.coverUrl} alt="Cover" className="w-10 h-10 rounded-lg object-cover shrink-0" referrerPolicy="no-referrer" />
                    <div className="truncate text-left">
                      <p className="text-xs font-bold text-cyan-400 truncate">{track.title}</p>
                      <p className="font-mono text-[9px] text-gray-500 truncate">Offline Cached • {track.artist}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setTrackToDelete(track);
                      }}
                      className="p-1.5 rounded-lg text-gray-500 hover:text-rose-500 cursor-pointer"
                      title="Delete cache"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  // ==========================================
  // 4.5. DEDICATED LIKED SONGS VIEW
  // ==========================================
  const renderLikedSongs = () => {
    const likedTracksList = tracks.filter(t => likedTrackIds.includes(t.id));
    const totalDurationSeconds = likedTracksList.reduce((acc, curr) => acc + (curr.duration || 0), 0);
    const totalMinutes = Math.floor(totalDurationSeconds / 60);

    return (
      <div className="space-y-6 pr-2">
        {/* Liked Songs Hero Header */}
        <div className="relative rounded-3xl overflow-hidden p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 shadow-2xl border border-pink-500/30 bg-gradient-to-br from-pink-600/30 via-purple-900/40 to-neutral-950">
          <div className="w-36 h-36 md:w-44 md:h-44 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-white shadow-2xl shadow-pink-500/40 shrink-0">
            <Heart className="w-20 h-20 fill-white" />
          </div>

          <div className="space-y-3 flex-1 text-center md:text-left">
            <span className="font-mono text-[9px] uppercase tracking-widest px-3 py-1 bg-pink-500/20 text-pink-400 border border-pink-500/40 rounded-full font-bold">
              ❤️ FAVORITES VAULT
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              Liked Songs
            </h1>
            <p className="font-mono text-xs text-gray-300">
              {likedTracksList.length} Tracks • {totalMinutes} Minutes • Synchronized to Supabase Cloud
            </p>

            {likedTracksList.length > 0 && (
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                <button
                  onClick={() => playTrack(likedTracksList[0].id, likedTracksList.map(t => t.id))}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full font-mono text-xs uppercase font-bold tracking-wider text-black bg-gradient-to-r from-pink-400 to-cyan-400 hover:opacity-90 shadow-lg shadow-pink-500/20 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-black" /> Play All
                </button>
                <button
                  onClick={() => {
                    const randomTrack = likedTracksList[Math.floor(Math.random() * likedTracksList.length)];
                    playTrack(randomTrack.id, likedTracksList.map(t => t.id));
                  }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs uppercase font-bold tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all cursor-pointer"
                >
                  <Shuffle className="w-4 h-4 text-pink-400" /> Shuffle Play
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Liked Songs List Table */}
        {likedTracksList.length === 0 ? (
          <div className="rounded-3xl border border-neutral-900 bg-neutral-950/40 p-12 text-center space-y-4">
            <Heart className="w-12 h-12 text-gray-700 mx-auto animate-pulse" />
            <h3 className="font-bold text-lg text-white">No Liked Songs Yet</h3>
            <p className="text-xs text-gray-400 max-w-sm mx-auto">
              Tap the heart icon on any song across the catalog, search results, or player to build your favorites list.
            </p>
            <button
              onClick={() => setActiveTab('home')}
              className="px-5 py-2 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-mono text-xs uppercase font-bold hover:bg-cyan-500/20 transition-all cursor-pointer"
            >
              Explore Music Catalog
            </button>
          </div>
        ) : (
          <div className="space-y-1">
            {likedTracksList.map((track, idx) => {
              const isCurrent = currentTrack?.id === track.id;
              const isDownloaded = downloadedTrackIds.includes(track.id);

              return (
                <div
                  key={`liked-screen-track-${track.id}-${idx}`}
                  onClick={() => playTrack(track.id, likedTracksList.map(t => t.id))}
                  className={`group flex items-center justify-between p-3 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    isCurrent
                      ? 'bg-pink-500/10 border-pink-500/40 text-pink-400'
                      : 'border-transparent hover:border-neutral-800 hover:bg-neutral-900/40 text-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="font-mono text-xs w-6 text-center text-gray-600 group-hover:hidden">
                      {idx + 1}
                    </span>
                    <button className="w-6 hidden group-hover:flex items-center justify-center text-white">
                      {isCurrent && isPlaying ? <Volume2 className="w-4 h-4 text-pink-400 animate-pulse" /> : <Play className="w-4 h-4" />}
                    </button>

                    <img
                      src={track.coverUrl}
                      alt={track.title}
                      className="w-10 h-10 rounded-xl object-cover shrink-0 border border-white/5"
                    />

                    <div className="min-w-0">
                      <p className={`font-bold text-xs truncate ${isCurrent ? 'text-pink-400' : 'text-white'}`}>
                        {track.title}
                      </p>
                      <p className="font-mono text-[10px] text-gray-400 truncate">
                        {track.artist} • {track.album}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {track.language && (
                      <span className="hidden md:inline-block font-mono text-[8px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/10">
                        {track.language}
                      </span>
                    )}

                    {track.spotifyUrl && (
                      <a
                        href={track.spotifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 rounded-lg text-gray-500 hover:text-emerald-400 transition-colors"
                        title="Open on Spotify"
                      >
                        <Radio className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        downloadTrack(track.id);
                      }}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isDownloaded ? 'text-emerald-400' : 'text-gray-500 hover:text-cyan-400'
                      }`}
                      title="Save for offline"
                    >
                      {isDownloaded ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLike(track.id);
                      }}
                      className="p-1.5 rounded-lg text-pink-500 hover:text-gray-400 transition-colors"
                      title="Remove from Liked"
                    >
                      <Heart className="w-4 h-4 fill-pink-500" />
                    </button>

                    <span className="font-mono text-xs text-gray-500 w-10 text-right">
                      {formatTime(track.duration)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  // ==========================================
  // 4.6. DEDICATED LOCAL MUSIC LIBRARY VIEW
  // ==========================================
  const [localSearch, setLocalSearch] = useState('');
  const [isScanningStorage, setIsScanningStorage] = useState(false);
  const [activeAddToPlaylistTrack, setActiveAddToPlaylistTrack] = useState<Track | null>(null);
  const localFileInputRef = useRef<HTMLInputElement | null>(null);

  const handleDeviceScan = () => {
    setIsScanningStorage(true);
    setTimeout(() => {
      // Load bundled sample songs into uploaded/local vault if empty
      const sampleFiles = [
        {
          title: 'Cyberpunk Skyline Beats',
          artist: 'Device Acoustic Engine',
          album: 'Device Internal Storage',
          duration: 210,
          coverUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80',
          audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
        },
        {
          title: 'Neon Drift Highway (Lossless)',
          artist: 'Mobile Soundcore',
          album: 'SD Card Audio',
          duration: 240,
          coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500&auto=format&fit=crop&q=80',
          audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
        }
      ];

      sampleFiles.forEach(sf => {
        const id = `local-scanned-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        const newTrack: Track = {
          id,
          title: sf.title,
          artist: sf.artist,
          album: sf.album,
          coverUrl: sf.coverUrl,
          audioUrl: sf.audioUrl,
          duration: sf.duration,
          genre: 'Local',
          category: 'Local',
          downloadPermitted: true,
          isOffline: true
        };
        uploadLocalTrack(new File([new Blob()], `${sf.title}.mp3`));
      });

      setIsScanningStorage(false);
    }, 1600);
  };

  const renderLocalMusic = () => {
    const filteredLocal = uploadedTracks.filter(t => 
      t.title.toLowerCase().includes(localSearch.toLowerCase()) ||
      t.artist.toLowerCase().includes(localSearch.toLowerCase()) ||
      t.album.toLowerCase().includes(localSearch.toLowerCase())
    );

    return (
      <div className="space-y-6 pr-2">
        {/* Hidden file input */}
        <input
          ref={localFileInputRef}
          type="file"
          multiple
          accept="audio/*"
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              Array.from(e.target.files).forEach(f => uploadLocalTrack(f));
            }
          }}
        />

        {/* Local Music Header */}
        <div className="relative rounded-3xl overflow-hidden p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 shadow-2xl border border-amber-500/30 bg-gradient-to-br from-amber-600/30 via-orange-950/40 to-neutral-950">
          <div className="w-36 h-36 md:w-44 md:h-44 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-2xl shadow-amber-500/40 shrink-0">
            <FileAudio className="w-20 h-20 text-white" />
          </div>

          <div className="space-y-3 flex-1 text-center md:text-left">
            <span className="font-mono text-[9px] uppercase tracking-widest px-3 py-1 bg-amber-500/20 text-amber-400 border border-amber-500/40 rounded-full font-bold">
              📂 DEVICE STORAGE &amp; VAULT
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              Local Music Library
            </h1>
            <p className="font-mono text-xs text-gray-300">
              {uploadedTracks.length} Local Audio Files • Saved to IndexedDB &amp; Device Storage
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <button
                onClick={handleDeviceScan}
                disabled={isScanningStorage}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs uppercase font-bold tracking-wider text-black bg-gradient-to-r from-amber-400 to-cyan-400 hover:opacity-90 shadow-lg shadow-amber-500/20 transition-all cursor-pointer disabled:opacity-50"
              >
                {isScanningStorage ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    Scanning Storage...
                  </>
                ) : (
                  <>
                    <ScanLine className="w-4 h-4" /> Scan Device Storage
                  </>
                )}
              </button>

              <button
                onClick={() => localFileInputRef.current?.click()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs uppercase font-bold tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all cursor-pointer"
              >
                <FolderPlus className="w-4 h-4 text-cyan-400" /> Import Audio Files
              </button>
            </div>
          </div>
        </div>

        {/* Local Search Filter */}
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <SearchIcon className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search local device songs by title or artist..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-neutral-900/60 border border-neutral-800 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
            />
          </div>
        </div>

        {/* Local Tracks List Table */}
        {filteredLocal.length === 0 ? (
          <div className="rounded-3xl border border-neutral-900 bg-neutral-950/40 p-12 text-center space-y-4">
            <Music className="w-12 h-12 text-gray-700 mx-auto" />
            <h3 className="font-bold text-lg text-white">No Local Songs Found</h3>
            <p className="text-xs text-gray-400 max-w-sm mx-auto">
              Scan your device or import your MP3, WAV, FLAC audio files to play them with zero internet.
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={handleDeviceScan}
                className="px-5 py-2 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 font-mono text-xs uppercase font-bold hover:bg-amber-500/20 transition-all cursor-pointer"
              >
                Scan Device Music
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-1">
            {filteredLocal.map((track, idx) => {
              const isCurrent = currentTrack?.id === track.id;
              const isLiked = likedTrackIds.includes(track.id);

              return (
                <div
                  key={`local-screen-track-${track.id}-${idx}`}
                  onClick={() => playTrack(track.id, filteredLocal.map(t => t.id))}
                  className={`group flex items-center justify-between p-3 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    isCurrent
                      ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                      : 'border-transparent hover:border-neutral-800 hover:bg-neutral-900/40 text-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="font-mono text-xs w-6 text-center text-gray-600 group-hover:hidden">
                      {idx + 1}
                    </span>
                    <button className="w-6 hidden group-hover:flex items-center justify-center text-white">
                      {isCurrent && isPlaying ? <Volume2 className="w-4 h-4 text-amber-400 animate-pulse" /> : <Play className="w-4 h-4" />}
                    </button>

                    <img
                      src={track.coverUrl}
                      alt={track.title}
                      className="w-10 h-10 rounded-xl object-cover shrink-0 border border-white/5"
                    />

                    <div className="min-w-0">
                      <p className={`font-bold text-xs truncate ${isCurrent ? 'text-amber-400' : 'text-white'}`}>
                        {track.title}
                      </p>
                      <p className="font-mono text-[10px] text-gray-400 truncate">
                        {track.artist} • {track.album}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLike(track.id);
                      }}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isLiked ? 'text-pink-500' : 'text-gray-500 hover:text-pink-400'
                      }`}
                      title={isLiked ? 'Liked' : 'Like'}
                    >
                      <Heart className={`w-4 h-4 ${isLiked ? 'fill-pink-500' : ''}`} />
                    </button>

                    {/* Add to Playlist Popup Menu Button */}
                    <div className="relative">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveAddToPlaylistTrack(activeAddToPlaylistTrack?.id === track.id ? null : track);
                        }}
                        className="p-1.5 rounded-lg text-gray-500 hover:text-purple-400 transition-colors"
                        title="Add to Playlist"
                      >
                        <ListPlus className="w-4 h-4" />
                      </button>

                      {/* Dropdown Menu */}
                      {activeAddToPlaylistTrack?.id === track.id && (
                        <div 
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-0 top-8 z-30 w-48 rounded-2xl bg-neutral-900 border border-neutral-700 shadow-2xl p-2 space-y-1"
                        >
                          <p className="font-mono text-[9px] uppercase tracking-wider text-gray-400 px-2 py-1">
                            Add to Playlist:
                          </p>
                          {playlists.filter(p => p.id !== 'playlist-liked').map(pl => (
                            <button
                              key={pl.id}
                              onClick={() => {
                                addTrackToPlaylist(pl.id, track.id);
                                setActiveAddToPlaylistTrack(null);
                              }}
                              className="w-full text-left font-mono text-xs px-2.5 py-1.5 rounded-lg hover:bg-purple-600/20 hover:text-purple-300 text-gray-200 truncate cursor-pointer transition-colors"
                            >
                              + {pl.name}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setTrackToDelete(track);
                      }}
                      className="p-1.5 rounded-lg text-gray-500 hover:text-rose-500 transition-colors"
                      title="Delete from Library"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <span className="font-mono text-xs text-gray-500 w-10 text-right">
                      {formatTime(track.duration)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  // ==========================================
  // 5. PREMIUM PLANS VIEW
  // ==========================================
  const renderPremium = () => {
    return (
      <div className="space-y-8 pr-2 max-w-4xl mx-auto py-4">
        <div className="text-center space-y-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-amber-400 px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full font-bold">
            ⚡ 320KBPS LOSSLESS UPGRADE
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Unlock Pure High-Fidelity Audio
          </h2>
          <p className="text-xs text-gray-400 max-w-lg mx-auto">
            Experience studio-grade spatial streaming, unlimited offline vault caching, and cross-device sync.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {/* Monthly */}
          <div className="rounded-3xl border border-neutral-800 bg-neutral-950/60 p-6 space-y-6 flex flex-col justify-between">
            <div className="space-y-3">
              <h3 className="font-bold text-xl text-white">Monthly Pro Pass</h3>
              <p className="text-3xl font-extrabold text-cyan-400">$4.99 <span className="text-xs text-gray-500 font-normal">/ month</span></p>
              <ul className="space-y-2.5 font-mono text-xs text-gray-300 pt-3">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Lossless 320kbps High Fidelity</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Unlimited Offline Storage</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Synced Lyrics Live Scrolling</li>
              </ul>
            </div>
            <button
              onClick={() => {
                upgradePlan('monthly');
                setShowUpgradeSuccess('monthly');
                setTimeout(() => setShowUpgradeSuccess(null), 4000);
              }}
              className="w-full py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-black font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              Activate Monthly Pro
            </button>
          </div>

          {/* Yearly */}
          <div className="rounded-3xl border border-amber-500/40 bg-neutral-950/80 p-6 space-y-6 flex flex-col justify-between relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 px-4 py-1 bg-amber-500 text-black font-mono text-[9px] uppercase font-bold rounded-bl-xl">
              Best Value (Save 40%)
            </div>
            <div className="space-y-3">
              <h3 className="font-bold text-xl text-white">Annual Master Pass</h3>
              <p className="text-3xl font-extrabold text-amber-400">$34.99 <span className="text-xs text-gray-500 font-normal">/ year</span></p>
              <ul className="space-y-2.5 font-mono text-xs text-gray-300 pt-3">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> All Monthly Pro Features Included</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Cross-device Cloud Supabase Sync</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Priority VIP Audio Encoding</li>
              </ul>
            </div>
            <button
              onClick={() => {
                upgradePlan('yearly');
                setShowUpgradeSuccess('yearly');
                setTimeout(() => setShowUpgradeSuccess(null), 4000);
              }}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:opacity-90 text-black font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-amber-500/20"
            >
              Activate Annual Master
            </button>
          </div>
        </div>

        {showUpgradeSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-center font-mono text-xs font-bold"
          >
            🎉 Congratulations! Your plan has been upgraded to {showUpgradeSuccess.toUpperCase()} PRO!
          </motion.div>
        )}
      </div>
    );
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 scrollbar-thin relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab + (selectedPlaylistId || '')}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
          {activeTab === 'home' && renderHome()}
          {activeTab === 'search' && renderSearch()}
          {activeTab === 'liked' && renderLikedSongs()}
          {activeTab === 'local' && renderLocalMusic()}
          {activeTab === 'library' && renderLibrary()}
          {activeTab === 'downloads' && renderDownloads()}
          {activeTab === 'flutter' && <FlutterProjectStudio />}
          {activeTab === 'premium' && renderPremium()}
          {activeTab === 'profile' && <UserProfile />}
        </motion.div>
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {trackToDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setTrackToDelete(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-neutral-950 border border-rose-500/30 rounded-3xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-500 flex items-center justify-center mx-auto">
                <Trash2 className="w-6 h-6" />
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display font-extrabold text-lg text-white">
                  Delete Song from Storage?
                </h3>
                <p className="font-mono text-[11px] text-gray-400 leading-relaxed">
                  Are you sure you want to delete <span className="text-rose-400 font-bold">&ldquo;{trackToDelete.title}&rdquo;</span>? It will be removed from your Library and IndexedDB cache.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 font-mono text-xs font-bold uppercase">
                <button
                  onClick={() => setTrackToDelete(null)}
                  className="py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-gray-300 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    removeTrack(trackToDelete.id);
                    setTrackToDelete(null);
                  }}
                  className="py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
