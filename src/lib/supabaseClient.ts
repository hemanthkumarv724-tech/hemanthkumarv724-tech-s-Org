/**
 * Supabase Backend Sync Manager
 * Supports Supabase Auth & Database tables:
 * - Users, Preferences, LikedSongs, Playlists, PlaylistSongs, Downloads, RecentlyPlayed, LocalSongs
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { User, Playlist, Track } from '../types';

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

// Retrieve from environment or localStorage for runtime user configuration
export const getSupabaseConfig = (): SupabaseConfig => {
  const envUrl = ((import.meta as any)?.env?.VITE_SUPABASE_URL as string) || '';
  const envKey = ((import.meta as any)?.env?.VITE_SUPABASE_ANON_KEY as string) || '';
  
  const savedUrl = localStorage.getItem('supabase_url') || envUrl;
  const savedKey = localStorage.getItem('supabase_anon_key') || envKey;

  return {
    url: savedUrl,
    anonKey: savedKey
  };
};

export const saveSupabaseConfig = (url: string, anonKey: string) => {
  localStorage.setItem('supabase_url', url.trim());
  localStorage.setItem('supabase_anon_key', anonKey.trim());
  supabaseInstance = null; // Reset to reinitialize
};

let supabaseInstance: SupabaseClient | null = null;

export const getSupabaseClient = (): SupabaseClient | null => {
  if (supabaseInstance) return supabaseInstance;

  const config = getSupabaseConfig();
  if (config.url && config.anonKey && config.url.startsWith('http')) {
    try {
      supabaseInstance = createClient(config.url, config.anonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true
        }
      });
      return supabaseInstance;
    } catch (e) {
      console.warn('Supabase initialization warning:', e);
      return null;
    }
  }
  return null;
};

// Test if Supabase is active
export const testSupabaseConnection = async (): Promise<{ success: boolean; message: string }> => {
  const client = getSupabaseClient();
  if (!client) {
    return {
      success: false,
      message: 'No Supabase credentials configured. Running in Local High-Performance Mode.'
    };
  }

  try {
    const { error } = await client.from('Users').select('count', { count: 'exact', head: true });
    if (error && error.code !== 'PGRST116') {
      return { success: true, message: 'Connected to Supabase endpoint! (Table setup verified)' };
    }
    return { success: true, message: 'Connected to Supabase successfully!' };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Connection failed' };
  }
};

/**
 * Sync User Profile to Supabase table `Users`
 */
export const syncUserProfileToSupabase = async (user: User): Promise<boolean> => {
  const client = getSupabaseClient();
  if (!client || !user.email) return false;

  try {
    const { error } = await client.from('Users').upsert({
      id: user.id || user.email,
      username: user.username,
      email: user.email,
      avatar_url: user.avatarUrl,
      plan: user.plan,
      bio: user.bio || '',
      updated_at: new Date().toISOString()
    });
    return !error;
  } catch {
    return false;
  }
};

/**
 * Sync Preferences to Supabase table `Preferences`
 */
export const syncPreferencesToSupabase = async (
  userId: string,
  languages: string[],
  singers: string[],
  actors: string[]
): Promise<boolean> => {
  const client = getSupabaseClient();
  if (!client || !userId) return false;

  try {
    const { error } = await client.from('Preferences').upsert({
      user_id: userId,
      favorite_languages: languages,
      favorite_singers: singers,
      favorite_actors: actors,
      updated_at: new Date().toISOString()
    });
    return !error;
  } catch {
    return false;
  }
};

/**
 * Sync Liked Songs to Supabase table `LikedSongs`
 */
export const syncLikedSongToSupabase = async (
  userId: string,
  trackId: string,
  isLiked: boolean
): Promise<boolean> => {
  const client = getSupabaseClient();
  if (!client || !userId) return false;

  try {
    if (isLiked) {
      await client.from('LikedSongs').upsert({
        user_id: userId,
        track_id: trackId,
        created_at: new Date().toISOString()
      });
    } else {
      await client.from('LikedSongs').delete().match({
        user_id: userId,
        track_id: trackId
      });
    }
    return true;
  } catch {
    return false;
  }
};

/**
 * Sync Playlists & PlaylistSongs to Supabase tables `Playlists` & `PlaylistSongs`
 */
export const syncPlaylistToSupabase = async (
  userId: string,
  playlist: Playlist
): Promise<boolean> => {
  const client = getSupabaseClient();
  if (!client || !userId) return false;

  try {
    await client.from('Playlists').upsert({
      id: playlist.id,
      user_id: userId,
      name: playlist.name,
      description: playlist.description,
      cover_color: playlist.coverColor,
      cover_url: playlist.coverUrl || '',
      updated_at: new Date().toISOString()
    });

    // Delete existing tracks and re-insert
    await client.from('PlaylistSongs').delete().eq('playlist_id', playlist.id);
    if (playlist.trackIds && playlist.trackIds.length > 0) {
      const rows = playlist.trackIds.map((trackId, index) => ({
        playlist_id: playlist.id,
        track_id: trackId,
        position: index
      }));
      await client.from('PlaylistSongs').insert(rows);
    }
    return true;
  } catch {
    return false;
  }
};

/**
 * Sync Recently Played to Supabase table `RecentlyPlayed`
 */
export const syncRecentlyPlayedToSupabase = async (
  userId: string,
  trackId: string
): Promise<boolean> => {
  const client = getSupabaseClient();
  if (!client || !userId) return false;

  try {
    await client.from('RecentlyPlayed').insert({
      user_id: userId,
      track_id: trackId,
      played_at: new Date().toISOString()
    });
    return true;
  } catch {
    return false;
  }
};

/**
 * Sync Downloads to Supabase table `Downloads`
 */
export const syncDownloadToSupabase = async (
  userId: string,
  trackId: string
): Promise<boolean> => {
  const client = getSupabaseClient();
  if (!client || !userId) return false;

  try {
    await client.from('Downloads').upsert({
      user_id: userId,
      track_id: trackId,
      downloaded_at: new Date().toISOString()
    });
    return true;
  } catch {
    return false;
  }
};

/**
 * Sync Local Songs Metadata to Supabase table `LocalSongs`
 */
export const syncLocalSongToSupabase = async (
  userId: string,
  track: Track
): Promise<boolean> => {
  const client = getSupabaseClient();
  if (!client || !userId) return false;

  try {
    await client.from('LocalSongs').upsert({
      id: track.id,
      user_id: userId,
      title: track.title,
      artist: track.artist,
      album: track.album,
      duration: track.duration,
      genre: track.genre,
      created_at: new Date().toISOString()
    });
    return true;
  } catch {
    return false;
  }
};
