/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAudio } from './AudioContext';
import { Sparkles, Music, ChevronRight } from 'lucide-react';

export const LyricsPanel: React.FC = () => {
  const { currentTrack, progress, seek, isPlaying, theme } = useAudio();
  const lyricsContainerRef = useRef<HTMLDivElement>(null);

  const isDark = theme === 'dark';

  // Get current lyrics lines
  const lyrics = currentTrack?.lyrics || [];

  // Determine which line is currently active
  const activeLineIndex = lyrics.reduce((activeIndex, line, idx) => {
    if (progress >= line.time) {
      return idx;
    }
    return activeIndex;
  }, -1);

  // Smoothly scroll active line to the center of the lyrics container
  useEffect(() => {
    if (activeLineIndex !== -1 && lyricsContainerRef.current) {
      const activeElement = lyricsContainerRef.current.children[activeLineIndex] as HTMLElement;
      if (activeElement) {
        lyricsContainerRef.current.scrollTo({
          top: activeElement.offsetTop - lyricsContainerRef.current.clientHeight / 2 + activeElement.clientHeight / 2,
          behavior: 'smooth'
        });
      }
    }
  }, [activeLineIndex]);

  const handleLineClick = (time: number) => {
    seek(time);
  };

  return (
    <aside className={`w-80 shrink-0 border-l backdrop-blur-md transition-all duration-300 flex flex-col h-full relative z-10 overflow-hidden ${
      isDark 
        ? 'bg-neutral-950/40 border-neutral-900/60 text-white shadow-l' 
        : 'bg-white/40 border-gray-200 text-neutral-900 shadow-r'
    }`}>
      
      {/* Absolute glow halo */}
      <div className="absolute top-10 right-0 w-32 h-32 bg-purple-500/10 filter blur-3xl rounded-full pointer-events-none" />

      {/* Panel Header */}
      <div className="p-4 border-b border-gray-800/10 dark:border-gray-100/5 shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6.5 h-6.5 rounded-md bg-purple-500/10 flex items-center justify-center text-purple-400">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest font-bold text-gray-400">
            Synced Telemetry
          </span>
        </div>
        {isPlaying && (
          <span className="font-mono text-[8px] uppercase tracking-wider text-cyan-400 animate-pulse">
            Live Stream Feed
          </span>
        )}
      </div>

      {/* Sync Lyrics Body container */}
      <div 
        ref={lyricsContainerRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin relative scroll-smooth"
      >
        {lyrics.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-3 p-4">
            <Music className="w-8 h-8 text-gray-600 animate-bounce" />
            <p className="font-mono text-[10px] uppercase tracking-wider text-gray-500">
              Instrumental Wave Detected
            </p>
            <p className={`text-xs leading-normal ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
              No lyrics coordinate feed for this track. Keep floating on the pure acoustic soundwaves.
            </p>
          </div>
        ) : (
          lyrics.map((line, idx) => {
            const isActive = idx === activeLineIndex;
            const isPassed = idx < activeLineIndex;

            return (
              <motion.button
                key={`panel-lyric-${line.time}-${idx}`}
                onClick={() => handleLineClick(line.time)}
                className={`w-full text-left font-display font-medium text-sm md:text-base leading-relaxed tracking-tight py-1 px-2.5 rounded-lg border border-transparent transition-all duration-300 relative group cursor-pointer ${
                  isActive
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 font-extrabold scale-[1.03] shadow-[0_0_15px_rgba(168,85,247,0.05)] border-purple-500/10 bg-purple-500/5'
                    : isPassed
                      ? 'text-gray-500 dark:text-gray-600 opacity-60'
                      : isDark
                        ? 'text-gray-300 hover:text-white'
                        : 'text-gray-700 hover:text-black'
                }`}
                whileHover={{ x: isActive ? 0 : 3 }}
              >
                {/* Active Indicator Chevron */}
                {isActive && (
                  <motion.span 
                    layoutId="active-lyric-dot"
                    className="absolute left-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-cyan-400 hidden group-hover:inline-block"
                  />
                )}
                
                <span className={isActive ? 'pl-0' : 'group-hover:pl-3 duration-200 transition-all'}>
                  {line.text}
                </span>

                {/* Micro-hover timestamp shortcut */}
                <span className="absolute right-2.5 top-1/2 -translate-y-1/2 scale-0 group-hover:scale-100 font-mono text-[8px] bg-black/60 px-1.5 py-0.5 rounded text-gray-400 duration-150 border border-gray-800">
                  Seek to {Math.floor(line.time / 60)}:{(line.time % 60).toString().padStart(2, '0')}
                </span>
              </motion.button>
            );
          })
        )}
      </div>

      {/* Active playing song footer panel summary */}
      <div className={`p-3 border-t text-[10px] font-mono uppercase tracking-wider text-gray-500 bg-black/5 shrink-0 ${
        isDark ? 'border-neutral-900' : 'border-gray-200'
      }`}>
        <div className="flex items-center gap-2 truncate">
          <ChevronRight className="w-3.5 h-3.5 text-purple-400 shrink-0" />
          <span className="truncate">Feed: {currentTrack.artist} - {currentTrack.title}</span>
        </div>
      </div>
    </aside>
  );
};
