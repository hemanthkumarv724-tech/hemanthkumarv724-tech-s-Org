/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, UploadCloud, Music } from 'lucide-react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { AudioProvider, useAudio } from './components/AudioContext';
import { BackgroundParticles } from './components/BackgroundParticles';
import { LoadingScreen } from './components/LoadingScreen';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { MainContent } from './components/MainContent';
import { PlayerControls } from './components/PlayerControls';
import { FullScreenPlayer } from './components/FullScreenPlayer';
import { LyricsPanel } from './components/LyricsPanel';
import { PlaylistModal } from './components/PlaylistModal';
import { LanguageOnboarding } from './components/LanguageOnboarding';

const AppContent: React.FC = () => {
  const { authView, theme, liveNotifications, dismissLiveNotification, uploadLocalTrack } = useAudio();
  const [showLoading, setShowLoading] = useState(true);
  const [showLyrics, setShowLyrics] = useState(false);
  const [isFullScreenOpen, setIsFullScreenOpen] = useState(false);
  const [isPlaylistModalOpen, setIsPlaylistModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const isDark = theme === 'dark';

  // --- Window Drag and Drop Event Listener ---
  useEffect(() => {
    let dragCounter = 0;

    const handleDragEnter = (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      dragCounter++;
      if (e.dataTransfer?.items && e.dataTransfer.items.length > 0) {
        setIsDraggingOver(true);
      }
    };

    const handleDragOver = (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
    };

    const handleDragLeave = (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      dragCounter--;
      if (dragCounter === 0) {
        setIsDraggingOver(false);
      }
    };

    const handleDrop = (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      dragCounter = 0;
      setIsDraggingOver(false);

      if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) {
        const files = Array.from(e.dataTransfer.files);
        const audioFiles = files.filter(f => f.type.startsWith('audio/') || /\.(mp3|wav|flac|aac|m4a|ogg)$/i.test(f.name));
        audioFiles.forEach(file => uploadLocalTrack(file));
      }
    };

    window.addEventListener('dragenter', handleDragEnter);
    window.addEventListener('dragover', handleDragOver);
    window.addEventListener('dragleave', handleDragLeave);
    window.addEventListener('drop', handleDrop);

    return () => {
      window.removeEventListener('dragenter', handleDragEnter);
      window.removeEventListener('dragover', handleDragOver);
      window.removeEventListener('dragleave', handleDragLeave);
      window.removeEventListener('drop', handleDrop);
    };
  }, [uploadLocalTrack]);

  return (
    <div className={`relative w-full h-screen overflow-hidden ${isDark ? 'dark bg-[#0a0a0c]' : 'bg-[#f8f9fa]'}`}>
      
      {/* Loading Sequence */}
      <AnimatePresence>
        {showLoading && (
          <LoadingScreen onComplete={() => setShowLoading(false)} />
        )}
      </AnimatePresence>

      {!showLoading && (
        <>
          {/* Reactive Background Layer */}
          <BackgroundParticles />

          {/* Root view routing based on Authentication view state */}
          <div className="relative w-full h-full flex flex-col z-10 overflow-hidden">
            <AnimatePresence mode="wait">
              {authView === 'landing' && (
                <motion.div
                  key="landing-page"
                  className="w-full h-full overflow-y-auto"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <LandingPage />
                </motion.div>
              )}

              {(authView === 'login' || authView === 'signup') && (
                <motion.div
                  key="auth-page"
                  className="w-full h-full flex items-center justify-center overflow-y-auto"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <AuthPage mode={authView} />
                </motion.div>
              )}

              {authView === 'app' && (
                <motion.div
                  key="app-dashboard"
                  className="w-full h-full flex flex-col overflow-hidden"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                  {/* Master dashboard structure */}
                  <div className="flex-1 flex overflow-hidden">
                    <Sidebar onCreatePlaylistClick={() => setIsPlaylistModalOpen(true)} />
                    
                    <div className="flex-1 flex flex-col overflow-hidden">
                      <TopBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
                      <MainContent 
                        searchQuery={searchQuery} 
                        setSearchQuery={setSearchQuery}
                        onCreatePlaylistClick={() => setIsPlaylistModalOpen(true)}
                      />
                    </div>

                    {/* Expandable Synced Lyrics Sidebar Panel */}
                    <AnimatePresence>
                      {showLyrics && (
                        <motion.div
                          initial={{ width: 0, opacity: 0 }}
                          animate={{ width: 320, opacity: 1 }}
                          exit={{ width: 0, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 350, damping: 32 }}
                          className="h-full overflow-hidden shrink-0 flex"
                        >
                          <LyricsPanel />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* HTML5 Player controls bottom bar */}
                  <PlayerControls 
                    onToggleLyrics={() => setShowLyrics(prev => !prev)} 
                    showLyrics={showLyrics}
                    onOpenFullScreen={() => setIsFullScreenOpen(true)}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Full Screen Interactive Player Modal */}
          <FullScreenPlayer 
            isOpen={isFullScreenOpen}
            onClose={() => setIsFullScreenOpen(false)}
            showLyrics={showLyrics}
            onToggleLyrics={() => setShowLyrics(prev => !prev)}
          />

          {/* Playlist creator form popup */}
          <PlaylistModal 
            isOpen={isPlaylistModalOpen} 
            onClose={() => setIsPlaylistModalOpen(false)} 
          />

          {/* Onboarding multi-select languages screen */}
          <LanguageOnboarding />

          {/* Live Alerts Overlay */}
          <div className="fixed bottom-24 right-6 z-50 pointer-events-none flex flex-col gap-3 max-w-sm w-full">
            <AnimatePresence>
              {liveNotifications.filter((notif, index, self) => self.findIndex(n => n.id === notif.id) === index).map(notif => (
                <motion.div
                  key={notif.id}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  className="pointer-events-auto backdrop-blur-xl bg-black/90 border border-purple-500/30 text-white rounded-2xl p-4 shadow-2xl flex items-start gap-3 relative overflow-hidden group"
                >
                  {/* Glowing subtle light indicator */}
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-purple-500 via-pink-500 to-cyan-400" />
                  
                  <div className="flex-1 space-y-1 text-left">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-400 font-bold">
                      {notif.title || 'Notification'}
                    </p>
                    <p className="text-xs text-gray-200 leading-relaxed font-sans font-medium">
                      {notif.message}
                    </p>
                  </div>

                  <button
                    onClick={() => dismissLiveNotification(notif.id)}
                    className="text-gray-500 hover:text-white transition-colors p-1 rounded-lg border border-transparent hover:border-gray-800 shrink-0 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Full Screen Drag & Drop Visual Overlay */}
          <AnimatePresence>
            {isDraggingOver && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl border-4 border-dashed border-cyan-400 flex flex-col items-center justify-center p-8 text-center pointer-events-none"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-white shadow-2xl shadow-cyan-400/40 mb-6 border border-white/20"
                >
                  <UploadCloud className="w-12 h-12 text-white" />
                </motion.div>
                <h2 className="font-display font-extrabold text-3xl text-white tracking-tight mb-2">
                  Drop Audio Files to Import
                </h2>
                <p className="font-mono text-xs uppercase tracking-widest text-cyan-400 mb-4 font-semibold">
                  Saved into IndexedDB Vault & Offline Library
                </p>
                <div className="flex items-center gap-2 text-xs text-gray-400 bg-white/5 border border-white/10 px-4 py-2 rounded-full">
                  <Music className="w-4 h-4 text-purple-400" /> Supports MP3, WAV, FLAC, AAC, M4A, OGG
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AudioProvider>
      <AppContent />
      <SpeedInsights />
    </AudioProvider>
  );
}
