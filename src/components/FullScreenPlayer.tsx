/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAudio } from './AudioContext';
import { 
  Play, Pause, SkipForward, SkipBack, Shuffle, Repeat, Repeat1,
  Volume2, VolumeX, Heart, Download, Sparkles, ChevronDown, 
  ExternalLink, Check, Disc, Radio
} from 'lucide-react';

interface FullScreenPlayerProps {
  isOpen: boolean;
  onClose: () => void;
  showLyrics: boolean;
  onToggleLyrics: () => void;
}

export const FullScreenPlayer: React.FC<FullScreenPlayerProps> = ({
  isOpen,
  onClose,
  showLyrics,
  onToggleLyrics
}) => {
  const { 
    currentTrack, 
    isPlaying, 
    progress, 
    duration, 
    volume, 
    isMuted, 
    loopMode, 
    isShuffle,
    togglePlay, 
    seek, 
    changeVolume, 
    toggleMute, 
    nextTrack, 
    prevTrack, 
    toggleShuffle, 
    toggleLoopMode, 
    toggleLike,
    likedTrackIds,
    downloadTrack,
    downloadedTrackIds,
    downloadProgress
  } = useAudio();

  const [activeTab, setActiveTab] = useState<'visualizer' | 'lyrics'>('visualizer');

  if (!isOpen || !currentTrack) return null;

  const isLiked = likedTrackIds.includes(currentTrack.id);
  const isDownloaded = downloadedTrackIds.includes(currentTrack.id);
  const isDownloading = downloadProgress[currentTrack.id] !== undefined;

  const formatTime = (timeInSec: number) => {
    if (isNaN(timeInSec)) return '0:00';
    const m = Math.floor(timeInSec / 60);
    const s = Math.floor(timeInSec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleProgressBarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    seek(parseFloat(e.target.value));
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    changeVolume(parseFloat(e.target.value));
  };

  // Find currently active lyric line
  const currentLyricLine = currentTrack.lyrics?.reduce((acc, curr) => {
    if (progress >= curr.time) return curr.text;
    return acc;
  }, '');

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 40 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed inset-0 z-50 bg-[#0a0a0c] text-white flex flex-col justify-between p-4 sm:p-8 md:p-12 overflow-hidden select-none"
      >
        {/* Abstract Cinematic Visualizer Background Simulation */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div 
            className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full filter blur-[120px] opacity-40 bg-gradient-to-r from-purple-600 to-pink-600"
            animate={{
              scale: isPlaying ? [1, 1.25, 1] : 1,
              rotate: isPlaying ? [0, 180, 360] : 0,
              opacity: isPlaying ? [0.35, 0.55, 0.35] : 0.15
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div 
            className="absolute bottom-1/4 right-1/4 w-[550px] h-[550px] rounded-full filter blur-[140px] opacity-40 bg-gradient-to-r from-cyan-500 to-blue-700"
            animate={{
              scale: isPlaying ? [1.1, 0.9, 1.1] : 1,
              rotate: isPlaying ? [360, 180, 0] : 0,
              opacity: isPlaying ? [0.4, 0.6, 0.4] : 0.15
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="absolute inset-0 bg-[#0a0a0c]/75 backdrop-blur-3xl" />
        </div>

        {/* Top Header Controls */}
        <div className="relative z-10 flex items-center justify-between w-full">
          <button
            onClick={onClose}
            className="flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-lg"
          >
            <ChevronDown className="w-4 h-4 text-cyan-400" /> Minimize
          </button>

          {/* Stage / Synced Lyrics Mode Switch */}
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-xl">
            <button
              onClick={() => setActiveTab('visualizer')}
              className={`px-4 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                activeTab === 'visualizer' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'text-gray-400 hover:text-white'
              }`}
            >
              Stage Visualizer
            </button>
            <button
              onClick={() => setActiveTab('lyrics')}
              className={`px-4 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                activeTab === 'lyrics' ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/30 font-bold' : 'text-gray-400 hover:text-white'
              }`}
            >
              Synced Lyrics
            </button>
          </div>

          {/* Spotify & Shortcut Pill */}
          <div className="flex items-center gap-2">
            {currentTrack.spotifyUrl && (
              <a
                href={currentTrack.spotifyUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer"
              >
                <Radio className="w-3 h-3 text-emerald-400" /> Open on Spotify <ExternalLink className="w-2.5 h-2.5" />
              </a>
            )}
          </div>
        </div>

        {/* Center Section: Stage Visualizer OR Synced Lyrics */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center my-4 max-w-4xl mx-auto w-full text-center">
          {activeTab === 'visualizer' ? (
            <div className="flex flex-col items-center justify-center space-y-6 w-full">
              
              {/* Rotating Large Vinyl Cover with Dynamic Neon Aura */}
              <div className="relative group">
                <div 
                  className={`absolute -inset-6 rounded-full bg-gradient-to-r from-pink-500 via-purple-600 to-cyan-400 filter blur-2xl transition-all duration-700 ${
                    isPlaying ? 'opacity-90 animate-pulse' : 'opacity-20'
                  }`}
                />

                <motion.div
                  className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-84 md:h-84 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl p-1 bg-neutral-950"
                  animate={{ rotate: isPlaying ? 360 : 0 }}
                  transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                  style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
                >
                  <img
                    src={currentTrack.coverUrl}
                    alt={currentTrack.title}
                    className="w-full h-full object-cover rounded-full select-none"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Center Vinyl Spindle */}
                  <div className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-neutral-950 border-2 border-white/30 flex items-center justify-center shadow-2xl">
                    <div className="w-4 h-4 rounded-full bg-purple-500 border border-white/50" />
                  </div>
                </motion.div>
              </div>

              {/* Dynamic Audio Visualizer Bar Waveform */}
              <div className="flex items-end justify-center gap-1.5 h-8 w-48">
                {[0.4, 0.8, 0.6, 1, 0.5, 0.9, 0.7, 0.3, 0.85, 0.65, 0.95, 0.45].map((val, i) => (
                  <motion.span
                    key={i}
                    className="w-1.5 rounded-full bg-gradient-to-t from-cyan-500 to-purple-500"
                    animate={{
                      height: isPlaying ? [`${val * 30}%`, `${(1 - val * 0.4) * 100}%`, `${val * 30}%`] : '15%'
                    }}
                    transition={{
                      duration: 0.6 + (i % 3) * 0.2,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                  />
                ))}
              </div>

              {/* Title, Artist, Tags & Live Lyric */}
              <div className="space-y-2.5 max-w-2xl px-4">
                <div className="flex items-center justify-center gap-3">
                  <h1 className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                    {currentTrack.title}
                  </h1>
                </div>

                <p className="font-mono text-sm sm:text-base text-gray-300 font-medium flex items-center justify-center gap-2 flex-wrap">
                  <span className="text-white font-bold">{currentTrack.artist}</span>
                  <span className="text-gray-500">•</span>
                  <span className="text-cyan-400">{currentTrack.album}</span>
                  {currentTrack.language && (
                    <>
                      <span className="text-gray-500">•</span>
                      <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] text-purple-300 border border-white/10">
                        {currentTrack.language}
                      </span>
                    </>
                  )}
                  {currentTrack.era && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-[10px] text-amber-300 border border-amber-500/20">
                      {currentTrack.era}
                    </span>
                  )}
                </p>

                {/* Live synchronized single-line snippet */}
                {currentLyricLine && (
                  <motion.p 
                    key={currentLyricLine}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-mono text-xs sm:text-sm text-pink-300 italic bg-purple-950/40 border border-purple-500/30 px-5 py-2 rounded-full max-w-lg mx-auto backdrop-blur-md shadow-lg"
                  >
                    &ldquo;{currentLyricLine}&rdquo;
                  </motion.p>
                )}
              </div>

            </div>
          ) : (
            /* Dedicated Fullscreen Synced Lyrics View */
            <div className="w-full max-w-2xl h-80 sm:h-96 overflow-y-auto scrollbar-thin p-6 rounded-3xl backdrop-blur-2xl bg-white/5 border border-white/10 space-y-6 text-center shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-400 flex items-center gap-2 font-bold">
                  <Sparkles className="w-4 h-4" /> Live Synchronized Lyrics
                </h3>
                <span className="font-mono text-[10px] text-gray-400">Click any line to seek</span>
              </div>
              
              {currentTrack.lyrics && currentTrack.lyrics.length > 0 ? (
                <div className="space-y-4">
                  {currentTrack.lyrics.map((line, idx) => {
                    const isActive = currentLyricLine === line.text;
                    return (
                      <p
                        key={`fs-lyric-${line.time}-${idx}`}
                        onClick={() => seek(line.time)}
                        className={`text-sm sm:text-lg transition-all duration-300 cursor-pointer font-medium ${
                          isActive 
                            ? 'text-cyan-300 font-bold scale-105 drop-shadow-[0_0_15px_rgba(6,182,212,0.9)] bg-cyan-500/10 py-1.5 rounded-xl border border-cyan-500/30' 
                            : 'text-gray-500 hover:text-gray-300'
                        }`}
                      >
                        {line.text}
                      </p>
                    );
                  })}
                </div>
              ) : (
                <div className="py-16 text-gray-500 font-mono text-xs uppercase tracking-widest">
                  No lyric timestamps registered for this song yet.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom Immersive Player Deck */}
        <div className="relative z-10 space-y-4 max-w-3xl mx-auto w-full backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-5 sm:p-6 shadow-2xl">
          
          {/* Progress Bar & Timers */}
          <div className="space-y-1">
            <div className="flex items-center justify-between font-mono text-xs text-gray-400">
              <span className="text-cyan-400 font-semibold">{formatTime(progress)}</span>
              <span>{formatTime(duration)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.1}
              value={progress}
              onChange={handleProgressBarChange}
              className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 outline-none"
            />
          </div>

          {/* Player Buttons Matrix */}
          <div className="flex items-center justify-between">
            {/* Volume Control */}
            <div className="flex items-center gap-2 w-32">
              <button onClick={toggleMute} className="text-gray-400 hover:text-white cursor-pointer transition-colors">
                {isMuted || volume === 0 ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-20 h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 outline-none"
              />
            </div>

            {/* Core Playback Controls */}
            <div className="flex items-center gap-4 sm:gap-6">
              <button
                onClick={toggleShuffle}
                className={`p-2 rounded-xl transition-all cursor-pointer ${
                  isShuffle ? 'text-cyan-400 bg-cyan-500/10' : 'text-gray-400 hover:text-white'
                }`}
                title="Shuffle Queue"
              >
                <Shuffle className="w-5 h-5" />
              </button>

              <button
                onClick={prevTrack}
                className="p-2 text-gray-300 hover:text-white hover:scale-110 transition-all cursor-pointer"
                title="Previous Track (J key)"
              >
                <SkipBack className="w-6 h-6 fill-current" />
              </button>

              <motion.button
                onClick={togglePlay}
                className="w-14 h-14 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 text-black flex items-center justify-center shadow-[0_0_25px_rgba(34,211,238,0.5)] cursor-pointer"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                title="Play / Pause (Spacebar / K key)"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 fill-black text-black" />
                ) : (
                  <Play className="w-6 h-6 fill-black text-black ml-1" />
                )}
              </motion.button>

              <button
                onClick={nextTrack}
                className="p-2 text-gray-300 hover:text-white hover:scale-110 transition-all cursor-pointer"
                title="Next Track (L key)"
              >
                <SkipForward className="w-6 h-6 fill-current" />
              </button>

              <button
                onClick={toggleLoopMode}
                className={`p-2 rounded-xl transition-all cursor-pointer ${
                  loopMode !== 'none' ? 'text-cyan-400 bg-cyan-500/10' : 'text-gray-400 hover:text-white'
                }`}
                title={`Loop: ${loopMode}`}
              >
                {loopMode === 'one' ? <Repeat1 className="w-5 h-5" /> : <Repeat className="w-5 h-5" />}
              </button>
            </div>

            {/* Quick Actions: Like & Download */}
            <div className="flex items-center justify-end gap-2 w-32">
              <button
                onClick={() => downloadTrack(currentTrack.id)}
                disabled={isDownloaded || isDownloading}
                className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                  isDownloaded 
                    ? 'border-emerald-500/30 bg-emerald-500/20 text-emerald-400' 
                    : isDownloading
                    ? 'border-cyan-500/30 bg-cyan-500/20 text-cyan-400 animate-pulse'
                    : 'border-white/10 bg-white/5 text-gray-400 hover:text-white'
                }`}
                title="Download for Offline"
              >
                {isDownloaded ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
              </button>

              <button
                onClick={() => toggleLike(currentTrack.id)}
                className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                  isLiked 
                    ? 'border-pink-500/40 bg-pink-500/20 text-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.4)]' 
                    : 'border-white/10 bg-white/5 text-gray-400 hover:text-white'
                }`}
                title={isLiked ? 'Unlike' : 'Like'}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-pink-500' : ''}`} />
              </button>
            </div>

          </div>
        </div>

      </motion.div>
    </AnimatePresence>
  );
};
