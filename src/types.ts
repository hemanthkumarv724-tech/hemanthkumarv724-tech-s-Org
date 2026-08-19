/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LyricsLine {
  time: number; // Time in seconds
  text: string;
}

export type MusicEra = "90's" | "2000's" | 'Latest' | 'Classic' | string;
export type MusicCategory = 'Devotional' | 'Melody' | 'Hip Hop' | 'Classical' | 'Romantic' | 'Folk' | 'Pop' | 'Local' | string;
export type MusicLanguage = 'Telugu' | 'Tamil' | 'Hindi' | 'Kannada' | 'Malayalam' | 'English' | string;

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  audioUrl: string;
  duration: number; // Duration in seconds
  genre: MusicCategory;
  category?: MusicCategory;
  era?: MusicEra;
  lyrics?: LyricsLine[];
  language?: MusicLanguage;
  singer?: string;
  actor?: string;
  year?: number;
  isOffline?: boolean; // True for user-uploaded/downloaded files
  downloadPermitted?: boolean;
  spotifyUrl?: string;
  artistSpotifyUrl?: string;
  albumSpotifyUrl?: string;
  playsCount?: number;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  coverUrl?: string;
  coverColor: string; // Gradient color CSS class or HEX
  trackIds: string[];
  isCustom?: boolean;
  createdAt?: number;
}

export interface UserStats {
  totalListenedMinutes: number;
  topGenre: string;
  favoriteArtist: string;
  streakDays: number;
}

export interface User {
  id?: string;
  username: string;
  avatarUrl: string;
  plan: 'free' | 'monthly' | 'yearly';
  email?: string;
  bio?: string;
  favoriteLanguages?: string[];
  favoriteSingers?: string[];
  favoriteActors?: string[];
  stats?: UserStats;
  createdAt?: number;
}

export interface PlaybackState {
  currentTrackId: string | null;
  isPlaying: boolean;
  progress: number; // in seconds
  volume: number; // 0 to 1
  isMuted: boolean;
  queue: string[]; // List of track IDs
  history: string[]; // List of track IDs recently played
  loopMode: 'none' | 'one' | 'all';
  isShuffle: boolean;
}

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: { name: string; external_urls?: { spotify?: string } }[];
  album: {
    name: string;
    images: { url: string }[];
    release_date?: string;
    external_urls?: { spotify?: string };
  };
  duration_ms: number;
  preview_url: string | null;
  external_urls: { spotify: string };
  popularity?: number;
}
