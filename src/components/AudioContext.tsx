/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Track, Playlist, User, LyricsLine } from '../types';
import { TRACKS, PRESETS_PLAYLISTS } from '../data/tracks';
import { saveLocalTrackToDB, getAllLocalTracksFromDB, deleteLocalTrackFromDB } from '../lib/indexedDb';
import { 
  syncUserProfileToSupabase,
  syncPreferencesToSupabase,
  syncLikedSongToSupabase,
  syncPlaylistToSupabase,
  syncRecentlyPlayedToSupabase,
  syncDownloadToSupabase,
  syncLocalSongToSupabase
} from '../lib/supabaseClient';

interface AudioContextType {
  // Songs & Playlists
  tracks: Track[];
  playlists: Playlist[];
  likedTrackIds: string[];
  recentlyPlayedIds: string[];
  
  // Auth
  user: User | null;
  authView: 'login' | 'signup' | 'app' | 'landing';
  setAuthView: (view: 'login' | 'signup' | 'app' | 'landing') => void;
  loginUser: (username: string, email: string) => void;
  signupUser: (username: string, email: string) => void;
  logoutUser: () => void;
  upgradePlan: (plan: 'free' | 'monthly' | 'yearly') => void;

  // Active Navigation
  activeTab: 'home' | 'search' | 'library' | 'downloads' | 'liked' | 'local' | 'flutter' | 'premium' | 'profile';
  setActiveTab: (tab: 'home' | 'search' | 'library' | 'downloads' | 'liked' | 'local' | 'flutter' | 'premium' | 'profile') => void;
  selectedPlaylistId: string | null;
  setSelectedPlaylistId: (id: string | null) => void;

  // Audio Playback State
  currentTrack: Track | null;
  isPlaying: boolean;
  progress: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  loopMode: 'none' | 'one' | 'all';
  isShuffle: boolean;
  
  // Controls
  playTrack: (trackId: string, contextTrackIds?: string[]) => void;
  togglePlay: () => void;
  seek: (seconds: number) => void;
  changeVolume: (volume: number) => void;
  toggleMute: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  toggleShuffle: () => void;
  toggleLoopMode: () => void;
  toggleLike: (trackId: string) => void;
  
  // Playlist Management
  createNewPlaylist: (name: string, description: string) => void;
  addTrackToPlaylist: (playlistId: string, trackId: string) => void;
  removeTrackFromPlaylist: (playlistId: string, trackId: string) => void;

  // Language & Offline Setup
  userLanguages: string[];
  setUserLanguages: (langs: string[]) => void;
  userSingers: string[];
  setUserSingers: (singers: string[]) => void;
  userActors: string[];
  setUserActors: (actors: string[]) => void;
  showOnboarding: boolean;
  setShowOnboarding: (show: boolean) => void;
  downloadedTrackIds: string[];
  downloadTrack: (trackId: string) => void;
  downloadProgress: Record<string, number>;
  uploadLocalTrack: (file: File) => void;
  removeTrack: (trackId: string) => void;

  // PWA Support
  isInstallable: boolean;
  installPWA: () => void;

  // Design Theme
  theme: 'dark' | 'light';
  toggleTheme: () => void;

  // Live Auto Updates
  liveNotifications: { id: string; message: string; title?: string }[];
  dismissLiveNotification: (id: string) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // --- Persistent LocalStorage Loading ---
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('music_user');
    return stored ? JSON.parse(stored) : null;
  });

  const [authView, setAuthView] = useState<'login' | 'signup' | 'app' | 'landing'>(() => {
    const storedUser = localStorage.getItem('music_user');
    return storedUser ? 'app' : 'landing';
  });

  const [playlists, setPlaylists] = useState<Playlist[]>(() => {
    const stored = localStorage.getItem('music_playlists');
    return stored ? JSON.parse(stored) : PRESETS_PLAYLISTS;
  });

  const [likedTrackIds, setLikedTrackIds] = useState<string[]>(() => {
    const stored = localStorage.getItem('music_liked_tracks');
    return stored ? JSON.parse(stored) : [];
  });

  const [recentlyPlayedIds, setRecentlyPlayedIds] = useState<string[]>(() => {
    const stored = localStorage.getItem('music_recently_played');
    return stored ? JSON.parse(stored) : [];
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const stored = localStorage.getItem('music_theme');
    return (stored as 'dark' | 'light') || 'dark';
  });

  // --- Language & Offline Setup States ---
  const [userLanguages, setUserLanguagesState] = useState<string[]>(() => {
    const stored = localStorage.getItem('music_user_languages');
    return stored ? JSON.parse(stored) : ['Telugu', 'Hindi', 'Tamil', 'English'];
  });

  const [userSingers, setUserSingersState] = useState<string[]>(() => {
    const stored = localStorage.getItem('music_user_singers');
    return stored ? JSON.parse(stored) : ['Sid Sriram', 'Arijit Singh', 'Anirudh Ravichander'];
  });

  const [userActors, setUserActorsState] = useState<string[]>(() => {
    const stored = localStorage.getItem('music_user_actors');
    return stored ? JSON.parse(stored) : ['Ram Charan', 'Allu Arjun', 'Shah Rukh Khan'];
  });

  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);

  const [downloadedTrackIds, setDownloadedTrackIds] = useState<string[]>(() => {
    const stored = localStorage.getItem('music_downloaded_tracks');
    return stored ? JSON.parse(stored) : [];
  });

  const [downloadProgress, setDownloadProgress] = useState<Record<string, number>>({});

  const [uploadedTracks, setUploadedTracks] = useState<Track[]>(() => {
    try {
      const stored = localStorage.getItem('music_uploaded_tracks');
      if (!stored) return [];
      const parsed: Track[] = JSON.parse(stored);
      const builtInIds = new Set(TRACKS.map(t => t.id));
      const seen = new Set<string>();
      return parsed.filter(t => t && t.id && !builtInIds.has(t.id) && !seen.has(t.id) && seen.add(t.id));
    } catch {
      return [];
    }
  });

  const [tracks, setTracks] = useState<Track[]>(() => {
    try {
      const storedUploads = localStorage.getItem('music_uploaded_tracks');
      const parsedUploads: Track[] = storedUploads ? JSON.parse(storedUploads) : [];
      const trackMap = new Map<string, Track>();
      for (const t of TRACKS) {
        if (t && t.id) trackMap.set(t.id, t);
      }
      for (const t of parsedUploads) {
        if (t && t.id && !trackMap.has(t.id)) {
          trackMap.set(t.id, t);
        }
      }
      return Array.from(trackMap.values());
    } catch {
      return TRACKS;
    }
  });

  // Sync combined tracks whenever uploadedTracks update
  useEffect(() => {
    const trackMap = new Map<string, Track>();
    for (const t of TRACKS) {
      if (t && t.id) trackMap.set(t.id, t);
    }
    const sanitizedUploads: Track[] = [];
    for (const t of uploadedTracks) {
      if (t && t.id && !trackMap.has(t.id)) {
        trackMap.set(t.id, t);
        sanitizedUploads.push(t);
      }
    }
    setTracks(Array.from(trackMap.values()));
    localStorage.setItem('music_uploaded_tracks', JSON.stringify(sanitizedUploads));
  }, [uploadedTracks]);

  // --- Navigation & Playback State ---
  const [activeTab, setActiveTab] = useState<'home' | 'search' | 'library' | 'downloads' | 'premium' | 'profile'>('home');
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);

  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(() => {
    const stored = localStorage.getItem('music_volume');
    return stored ? parseFloat(stored) : 0.8;
  });
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [loopMode, setLoopMode] = useState<'none' | 'one' | 'all'>('none');
  const [isShuffle, setIsShuffle] = useState<boolean>(false);

  const [queue, setQueue] = useState<string[]>([]);
  const [activeQueueIndex, setActiveQueueIndex] = useState<number>(0);

  // Live real-time notification alerts
  const [liveNotifications, setLiveNotifications] = useState<{ id: string; message: string; title?: string }[]>([]);

  // PWA Install prompt
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState<boolean>(false);

  // Audio Reference
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // --- PWA BeforeInstallPrompt Event Listener ---
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const installPWA = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult: any) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User installed Neon Stream PWA');
        }
        setDeferredPrompt(null);
        setIsInstallable(false);
      });
    } else {
      // Fallback instruction toast
      const notifId = `pwa-help-${Date.now()}`;
      setLiveNotifications(prev => [
        ...prev,
        {
          id: notifId,
          title: '📱 App Installation Ready',
          message: 'To install on Desktop/Mobile: Click browser address bar menu (⋮) and select "Install App" or "Add to Home Screen".'
        }
      ]);
      setTimeout(() => {
        setLiveNotifications(curr => curr.filter(n => n.id !== notifId));
      }, 6000);
    }
  };

  // --- Load IndexedDB Local Offline Tracks on Startup ---
  useEffect(() => {
    getAllLocalTracksFromDB().then(storedTracks => {
      if (storedTracks && storedTracks.length > 0) {
        const idbTracks: Track[] = storedTracks.map(st => ({
          id: st.id,
          title: st.title,
          artist: st.artist,
          album: st.album,
          coverUrl: st.coverUrl,
          audioUrl: URL.createObjectURL(st.blob),
          duration: st.duration,
          genre: 'Local',
          category: 'Local',
          isOffline: true
        }));

        setUploadedTracks(prev => {
          const builtInIds = new Set(TRACKS.map(t => t.id));
          const existingIds = new Set(prev.map(p => p.id));
          const newUnique = idbTracks.filter(t => !existingIds.has(t.id) && !builtInIds.has(t.id));
          return [...newUnique, ...prev];
        });
      }
    });
  }, []);

  // --- Save Persistence on Change ---
  useEffect(() => {
    localStorage.setItem('music_playlists', JSON.stringify(playlists));
  }, [playlists]);

  useEffect(() => {
    localStorage.setItem('music_liked_tracks', JSON.stringify(likedTrackIds));
  }, [likedTrackIds]);

  useEffect(() => {
    localStorage.setItem('music_recently_played', JSON.stringify(recentlyPlayedIds));
  }, [recentlyPlayedIds]);

  useEffect(() => {
    localStorage.setItem('music_downloaded_tracks', JSON.stringify(downloadedTrackIds));
  }, [downloadedTrackIds]);

  useEffect(() => {
    localStorage.setItem('music_theme', theme);
  }, [theme]);

  // Keep Liked Songs playlist track list synchronized with likedTrackIds
  useEffect(() => {
    setPlaylists(prev => 
      prev.map(pl => {
        if (pl.id === 'playlist-liked') {
          return { ...pl, trackIds: likedTrackIds };
        }
        return pl;
      })
    );
  }, [likedTrackIds]);

  // Dismiss live notification
  const dismissLiveNotification = (id: string) => {
    setLiveNotifications(prev => prev.filter(n => n.id !== id));
  };

  // --- Audio Element Initialization ---
  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;

    const handleTimeUpdate = () => {
      setProgress(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => handleTrackEnd();

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);

    audio.volume = isMuted ? 0 : volume;

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  // Update volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
    localStorage.setItem('music_volume', volume.toString());
  }, [volume, isMuted]);

  // --- Track Ended Handler ---
  const handleTrackEnd = () => {
    if (loopMode === 'one') {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(err => console.log('Audio autoplay note', err));
      }
    } else {
      nextTrack();
    }
  };

  // --- Audio Controls ---
  const playTrack = (trackId: string, contextTrackIds?: string[]) => {
    const targetTrack = tracks.find(t => t.id === trackId);
    if (!targetTrack) return;

    // Handle History (Recently Played)
    setRecentlyPlayedIds(prev => {
      const filtered = prev.filter(id => id !== trackId);
      return [trackId, ...filtered].slice(0, 15);
    });

    if (user?.email) {
      syncRecentlyPlayedToSupabase(user.email, trackId);
    }

    // Set Queue Context
    const newQueue = contextTrackIds && contextTrackIds.length > 0 
      ? contextTrackIds 
      : tracks.map(t => t.id);

    setQueue(newQueue);
    const index = newQueue.indexOf(trackId);
    setActiveQueueIndex(index !== -1 ? index : 0);

    setCurrentTrack(targetTrack);
    setProgress(0);

    if (audioRef.current) {
      audioRef.current.src = targetTrack.audioUrl;
      audioRef.current.load();
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(err => {
          console.log('Audio playback note:', err);
          setIsPlaying(false);
        });
    }
  };

  const togglePlay = () => {
    if (!currentTrack) {
      playTrack(tracks[0]?.id || TRACKS[0].id);
      return;
    }

    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch(err => {
            console.log('Play note:', err);
          });
      }
    }
  };

  const seek = (seconds: number) => {
    if (audioRef.current && currentTrack) {
      audioRef.current.currentTime = seconds;
      setProgress(seconds);
    }
  };

  const changeVolume = (val: number) => {
    const clamped = Math.max(0, Math.min(1, val));
    setVolume(clamped);
    if (clamped > 0) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    setIsMuted(prev => !prev);
  };

  const nextTrack = () => {
    if (queue.length === 0) return;

    let nextIndex = activeQueueIndex + 1;

    if (isShuffle) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else if (nextIndex >= queue.length) {
      if (loopMode === 'all') {
        nextIndex = 0;
      } else {
        setIsPlaying(false);
        return;
      }
    }

    setActiveQueueIndex(nextIndex);
    const nextTrackId = queue[nextIndex];
    if (nextTrackId) {
      const nextT = tracks.find(t => t.id === nextTrackId);
      if (nextT) {
        setCurrentTrack(nextT);
        setProgress(0);
        if (audioRef.current) {
          audioRef.current.src = nextT.audioUrl;
          audioRef.current.load();
          audioRef.current.play()
            .then(() => setIsPlaying(true))
            .catch(err => console.log('Autoplay note:', err));
        }
      }
    }
  };

  const prevTrack = () => {
    if (queue.length === 0) return;

    if (progress > 3) {
      seek(0);
      return;
    }

    let prevIndex = activeQueueIndex - 1;

    if (isShuffle) {
      prevIndex = Math.floor(Math.random() * queue.length);
    } else if (prevIndex < 0) {
      if (loopMode === 'all') {
        prevIndex = queue.length - 1;
      } else {
        prevIndex = 0;
      }
    }

    setActiveQueueIndex(prevIndex);
    const prevTrackId = queue[prevIndex];
    if (prevTrackId) {
      const prevT = tracks.find(t => t.id === prevTrackId);
      if (prevT) {
        setCurrentTrack(prevT);
        setProgress(0);
        if (audioRef.current) {
          audioRef.current.src = prevT.audioUrl;
          audioRef.current.load();
          audioRef.current.play()
            .then(() => setIsPlaying(true))
            .catch(err => console.log('Autoplay note:', err));
        }
      }
    }
  };

  const toggleShuffle = () => {
    setIsShuffle(prev => !prev);
  };

  const toggleLoopMode = () => {
    setLoopMode(prev => {
      if (prev === 'none') return 'all';
      if (prev === 'all') return 'one';
      return 'none';
    });
  };

  const toggleLike = (trackId: string) => {
    const wasLiked = likedTrackIds.includes(trackId);
    setLikedTrackIds(prev => {
      if (wasLiked) {
        return prev.filter(id => id !== trackId);
      } else {
        return [...prev, trackId];
      }
    });

    if (user?.email) {
      syncLikedSongToSupabase(user.email, trackId, !wasLiked);
    }
  };

  // --- Playlist Operations ---
  const createNewPlaylist = (name: string, description: string) => {
    const colors = [
      'from-fuchsia-600 to-indigo-950',
      'from-emerald-500 to-teal-950',
      'from-amber-500 to-orange-950',
      'from-cyan-500 to-blue-950',
      'from-rose-500 to-purple-950',
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newPlaylist: Playlist = {
      id: `playlist-${Date.now()}`,
      name,
      description,
      coverColor: randomColor,
      trackIds: [],
      isCustom: true,
      createdAt: Date.now()
    };

    setPlaylists(prev => [...prev, newPlaylist]);
    setSelectedPlaylistId(newPlaylist.id);
    setActiveTab('library');

    if (user?.email) {
      syncPlaylistToSupabase(user.email, newPlaylist);
    }
  };

  const addTrackToPlaylist = (playlistId: string, trackId: string) => {
    setPlaylists(prev =>
      prev.map(pl => {
        if (pl.id === playlistId) {
          if (pl.trackIds.includes(trackId)) return pl;
          const updated = { ...pl, trackIds: [...pl.trackIds, trackId] };
          if (user?.email) syncPlaylistToSupabase(user.email, updated);
          return updated;
        }
        return pl;
      })
    );
  };

  const removeTrackFromPlaylist = (playlistId: string, trackId: string) => {
    setPlaylists(prev =>
      prev.map(pl => {
        if (pl.id === playlistId) {
          const updated = { ...pl, trackIds: pl.trackIds.filter(id => id !== trackId) };
          if (user?.email) syncPlaylistToSupabase(user.email, updated);
          return updated;
        }
        return pl;
      })
    );
  };

  // --- Authentication ---
  const loginUser = (username: string, email: string) => {
    const newUser: User = {
      username: username || 'Cosmic Traveler',
      email: email || 'traveler@neonstream.ai',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      plan: 'free',
      favoriteLanguages: userLanguages,
      favoriteSingers: userSingers,
      favoriteActors: userActors,
      createdAt: Date.now()
    };
    setUser(newUser);
    localStorage.setItem('music_user', JSON.stringify(newUser));
    syncUserProfileToSupabase(newUser);
    setAuthView('app');
    setActiveTab('home');
  };

  const signupUser = (username: string, email: string) => {
    const newUser: User = {
      username: username || 'Retro Pioneer',
      email: email || 'pioneer@neonstream.ai',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      plan: 'free',
      favoriteLanguages: userLanguages,
      favoriteSingers: userSingers,
      favoriteActors: userActors,
      createdAt: Date.now()
    };
    setUser(newUser);
    localStorage.setItem('music_user', JSON.stringify(newUser));
    syncUserProfileToSupabase(newUser);
    setShowOnboarding(true);
    setAuthView('app');
    setActiveTab('home');
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem('music_user');
    setAuthView('landing');
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
    setCurrentTrack(null);
  };

  const upgradePlan = (plan: 'free' | 'monthly' | 'yearly') => {
    if (user) {
      const updatedUser: User = { ...user, plan };
      setUser(updatedUser);
      localStorage.setItem('music_user', JSON.stringify(updatedUser));
      syncUserProfileToSupabase(updatedUser);
    }
  };

  // --- Download Simulation & Offline Storage ---
  const downloadTrack = (trackId: string) => {
    const track = tracks.find(t => t.id === trackId);
    if (!track) return;

    if (downloadedTrackIds.includes(trackId)) {
      return;
    }

    setDownloadProgress(prev => ({ ...prev, [trackId]: 10 }));

    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        const current = prev[trackId] || 10;
        if (current >= 100) {
          clearInterval(interval);
          setDownloadedTrackIds(d => [...d, trackId]);
          
          if (user?.email) syncDownloadToSupabase(user.email, trackId);

          const notifId = `download-${Date.now()}`;
          setLiveNotifications(n => [
            ...n,
            {
              id: notifId,
              title: '💾 Song Download Complete',
              message: `"${track.title}" is saved in your Offline Downloads & IndexedDB cache.`
            }
          ]);
          setTimeout(() => {
            setLiveNotifications(curr => curr.filter(item => item.id !== notifId));
          }, 4500);

          const rest = { ...prev };
          delete rest[trackId];
          return rest;
        }
        return { ...prev, [trackId]: current + 25 };
      });
    }, 350);
  };

  const uploadLocalTrack = (file: File) => {
    const objectUrl = URL.createObjectURL(file);
    const id = `upload-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    
    const audio = new Audio();
    audio.src = objectUrl;
    audio.addEventListener('loadedmetadata', () => {
      const detectedDuration = Math.round(audio.duration || 180);
      const cleanTitle = file.name.replace(/\.[^/.]+$/, "");
      
      const newTrack: Track = {
        id,
        title: cleanTitle,
        artist: 'Local Artist',
        album: 'Local Storage Vault',
        coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=500&auto=format&fit=crop&q=80',
        audioUrl: objectUrl,
        duration: detectedDuration,
        genre: 'Local',
        category: 'Local',
        downloadPermitted: true,
        isOffline: true
      };
      
      setUploadedTracks(prev => [newTrack, ...prev]);

      saveLocalTrackToDB({
        id,
        title: newTrack.title,
        artist: newTrack.artist,
        album: newTrack.album,
        coverUrl: newTrack.coverUrl,
        blob: file,
        duration: detectedDuration,
        genre: 'Local',
        createdAt: Date.now()
      });

      if (user?.email) {
        syncLocalSongToSupabase(user.email, newTrack);
      }

      const notifId = `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      setLiveNotifications(prev => [
        ...prev,
        {
          id: notifId,
          title: '📁 Song Imported!',
          message: `"${newTrack.title}" added to Offline Vault & IndexedDB.`
        }
      ]);
      setTimeout(() => {
        setLiveNotifications(curr => curr.filter(n => n.id !== notifId));
      }, 5000);
    });
  };

  const removeTrack = (trackId: string) => {
    setUploadedTracks(prev => prev.filter(t => t.id !== trackId));
    setDownloadedTrackIds(prev => prev.filter(id => id !== trackId));
    deleteLocalTrackFromDB(trackId);

    if (currentTrack?.id === trackId) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setCurrentTrack(null);
      setIsPlaying(false);
    }
  };

  // --- Keyboard Shortcuts Listener (Spacebar, J, K, L) ---
  const togglePlayRef = useRef(togglePlay);
  togglePlayRef.current = togglePlay;
  const prevTrackRef = useRef(prevTrack);
  prevTrackRef.current = prevTrack;
  const nextTrackRef = useRef(nextTrack);
  nextTrackRef.current = nextTrack;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      const tagName = activeEl?.tagName.toLowerCase();
      const isEditable = activeEl?.getAttribute('contenteditable') === 'true';
      if (tagName === 'input' || tagName === 'textarea' || tagName === 'select' || isEditable) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        togglePlayRef.current();
      } else if (e.key === 'j' || e.key === 'J') {
        e.preventDefault();
        prevTrackRef.current();
      } else if (e.key === 'k' || e.key === 'K') {
        e.preventDefault();
        togglePlayRef.current();
      } else if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        nextTrackRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const setUserLanguages = (langs: string[]) => {
    setUserLanguagesState(langs);
    localStorage.setItem('music_user_languages', JSON.stringify(langs));
    if (user?.email) syncPreferencesToSupabase(user.email, langs, userSingers, userActors);
  };

  const setUserSingers = (singers: string[]) => {
    setUserSingersState(singers);
    localStorage.setItem('music_user_singers', JSON.stringify(singers));
    if (user?.email) syncPreferencesToSupabase(user.email, userLanguages, singers, userActors);
  };

  const setUserActors = (actors: string[]) => {
    setUserActorsState(actors);
    localStorage.setItem('music_user_actors', JSON.stringify(actors));
    if (user?.email) syncPreferencesToSupabase(user.email, userLanguages, userSingers, actors);
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <AudioContext.Provider
      value={{
        tracks,
        playlists,
        likedTrackIds,
        recentlyPlayedIds,
        user,
        authView,
        setAuthView,
        loginUser,
        signupUser,
        logoutUser,
        upgradePlan,
        activeTab,
        setActiveTab,
        selectedPlaylistId,
        setSelectedPlaylistId,
        currentTrack,
        isPlaying,
        progress,
        duration,
        volume,
        isMuted,
        loopMode,
        isShuffle,
        playTrack,
        togglePlay,
        seek,
        changeVolume,
        toggleMute,
        nextTrack,
        prevTrack,
        toggleShuffle,
        toggleLoopMode,
        toggleLike,
        createNewPlaylist,
        addTrackToPlaylist,
        removeTrackFromPlaylist,
        userLanguages,
        setUserLanguages,
        userSingers,
        setUserSingers,
        userActors,
        setUserActors,
        showOnboarding,
        setShowOnboarding,
        downloadedTrackIds,
        downloadTrack,
        downloadProgress,
        uploadLocalTrack,
        removeTrack,
        isInstallable,
        installPWA,
        theme,
        toggleTheme,
        liveNotifications,
        dismissLiveNotification,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
