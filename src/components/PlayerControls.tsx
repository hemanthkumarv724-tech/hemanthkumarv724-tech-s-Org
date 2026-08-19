/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAudio } from './AudioContext';
import { 
  Play, Pause, SkipForward, SkipBack, Shuffle, Repeat, Repeat1,
  Volume2, VolumeX, Heart, ListMusic, Sparkles, AlertCircle, Maximize2 
} from 'lucide-react';

interface PlayerControlsProps {
  onToggleLyrics: () => void;
  showLyrics: boolean;
  onOpenFullScreen?: () => void;
}

export const PlayerControls: React.FC<PlayerControlsProps> = ({ 
  onToggleLyrics, 
  showLyrics,
  onOpenFullScreen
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
    theme
  } = useAudio();

  const [isHovered, setIsHovered] = useState(false);
  const isDark = theme === 'dark';

  // Format seconds to standard mm:ss
  const formatTime = (timeInSec: number) => {
    if (isNaN(timeInSec)) return '0:00';
    const m = Math.floor(timeInSec / 60);
    const s = Math.floor(timeInSec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleProgressBarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    seek(val);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    changeVolume(val);
  };

  // Skip rendering if no track is loaded yet
  if (!currentTrack) {
    return (
      <footer className={`h-20 shrink-0 border-t backdrop-blur-md flex items-center justify-center transition-all duration-300 ${
        isDark ? 'bg-neutral-950/40 border-neutral-900/60 text-gray-500' : 'bg-white/40 border-gray-200 text-gray-400'
      }`}>
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-center">
          <AlertCircle className="w-4 h-4 animate-pulse text-purple-400" /> Choose a frequency to activate the stream.
        </div>
      </footer>
    );
  }

  const isLiked = likedTrackIds.includes(currentTrack.id);

  return (
    <footer 
      className={`h-24 shrink-0 border-t backdrop-blur-xl flex flex-col justify-center px-6 transition-all duration-300 relative z-20 ${
        isDark 
          ? 'bg-neutral-950/80 border-neutral-900/60 text-white' 
          : 'bg-white/80 border-gray-200 text-neutral-900'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Absolute pulsing timeline visualizer */}
      {isPlaying && (
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-cyan-400/10 via-purple-500/30 to-pink-500/10 pointer-events-none" />
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 items-center justify-between gap-4 w-full">
        
        {/* Left: Song details */}
        <div className="flex items-center gap-3 truncate">
          {/* Cover Art with Rotation & Full Screen Launcher */}
          <div 
            onClick={onOpenFullScreen}
            className="relative shrink-0 select-none cursor-pointer group"
            title="Expand to Full-Screen Stage"
          >
            <motion.img
              src={currentTrack.coverUrl}
              alt={currentTrack.title}
              className={`w-12 h-12 rounded-full object-cover border border-white/10 group-hover:scale-105 transition-transform ${isPlaying ? 'animate-[spin_15s_linear_infinite]' : ''}`}
              style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
              referrerPolicy="no-referrer"
            />
            {/* Hover overlay hint */}
            <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <Maximize2 className="w-4 h-4 text-cyan-400" />
            </div>

            {/* Pulsing visual halo ring around spinning cover */}
            {isPlaying && (
              <div className="absolute -inset-1 rounded-full border border-purple-500/30 animate-[ping_2.5s_infinite] pointer-events-none" />
            )}
          </div>

          <div className="truncate pr-2 cursor-pointer" onClick={onOpenFullScreen}>
            <p className={`text-xs font-bold truncate hover:text-cyan-400 transition-colors ${isDark ? 'text-white' : 'text-neutral-950'}`}>
              {currentTrack.title}
            </p>
            <p className="font-mono text-[9px] text-gray-500 truncate">
              {currentTrack.artist}
            </p>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => toggleLike(currentTrack.id)}
              className={`p-1.5 rounded-lg border border-transparent transition-all duration-200 cursor-pointer ${
                isLiked 
                  ? 'text-pink-500 hover:scale-105' 
                  : 'text-gray-500 hover:text-white'
              }`}
              title={isLiked ? 'Remove from Liked' : 'Save to Liked'}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-pink-500' : ''}`} />
            </button>

            <button
              onClick={onToggleLyrics}
              className={`p-1.5 rounded-lg border transition-all duration-200 cursor-pointer ${
                showLyrics 
                  ? 'border-cyan-500/30 bg-cyan-500/5 text-cyan-400' 
                  : 'border-transparent text-gray-500 hover:text-white'
              }`}
              title="Toggle Live Synced Lyrics"
            >
              <ListMusic className="w-4 h-4" />
            </button>

            {onOpenFullScreen && (
              <button
                onClick={onOpenFullScreen}
                className="p-1.5 rounded-lg border border-transparent text-gray-500 hover:text-cyan-400 transition-colors cursor-pointer"
                title="Full-Screen Stage Mode"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Middle: Seek & Music Player controls */}
        <div className="flex flex-col items-center justify-center gap-1.5 w-full">
          
          {/* Controls Bar */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleShuffle}
              className={`p-1 rounded-lg transition-all cursor-pointer ${
                isShuffle ? 'text-cyan-400' : 'text-gray-500 hover:text-white'
              }`}
              title="Shuffle queue"
            >
              <Shuffle className="w-4 h-4" />
            </button>

            <button
              onClick={prevTrack}
              className="p-1 text-gray-500 hover:text-white transition-all cursor-pointer"
              title="Previous wave"
            >
              <SkipBack className="w-4 h-4 fill-current" />
            </button>

            {/* Glowing Big Play Button */}
            <motion.button
              onClick={togglePlay}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-white text-black hover:scale-105 shadow-lg shadow-purple-500/10 cursor-pointer"
              whileTap={{ scale: 0.93 }}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-black text-black" />
              ) : (
                <Play className="w-4 h-4 fill-black text-black ml-0.5" />
              )}
            </motion.button>

            <button
              onClick={nextTrack}
              className="p-1 text-gray-500 hover:text-white transition-all cursor-pointer"
              title="Next wave"
            >
              <SkipForward className="w-4 h-4 fill-current" />
            </button>

            <button
              onClick={toggleLoopMode}
              className={`p-1 rounded-lg transition-all cursor-pointer ${
                loopMode !== 'none' ? 'text-cyan-400' : 'text-gray-500 hover:text-white'
              }`}
              title={`Loop mode: ${loopMode}`}
            >
              {loopMode === 'one' ? <Repeat1 className="w-4 h-4" /> : <Repeat className="w-4 h-4" />}
            </button>
          </div>

          {/* Scroller Timeline Bar */}
          <div className="flex items-center gap-2.5 w-full max-w-md">
            <span className="font-mono text-[9px] text-gray-500 w-8 text-right select-none">
              {formatTime(progress)}
            </span>
            
            <div className="flex-1 relative group py-2">
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.1}
                value={progress}
                onChange={handleProgressBarChange}
                className="w-full h-1 bg-gray-800/80 rounded-lg appearance-none cursor-pointer accent-cyan-400 group-hover:bg-gray-700/80 outline-none transition-all"
              />
            </div>

            <span className="font-mono text-[9px] text-gray-500 w-8 text-left select-none">
              {formatTime(duration)}
            </span>
          </div>

        </div>

        {/* Right: Sound regulators */}
        <div className="flex items-center justify-end gap-3.5">
          <button
            onClick={toggleMute}
            className="p-1.5 text-gray-500 hover:text-white transition-all cursor-pointer"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4 text-rose-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-cyan-400" />
            )}
          </button>

          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="w-20 md:w-24 h-1 bg-gray-800/80 rounded-lg appearance-none cursor-pointer accent-cyan-400 outline-none"
          />
        </div>

      </div>
    </footer>
  );
};
