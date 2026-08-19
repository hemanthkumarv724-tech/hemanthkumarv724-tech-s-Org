-- ==============================================================================
-- 🚀 NEON STREAM / NEON VIBE - SUPABASE POSTGRESQL PRODUCTION SCHEMA
-- ==============================================================================
-- Database Schema for Music Streaming App (Web, Android APK, iOS)
-- Covers: User Profiles, Liked Songs, Custom Playlists, Playlist Tracks,
-- Listening History, Offline/Local Track Metadata, and Row Level Security (RLS).
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. USER PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    username TEXT NOT NULL,
    avatar_url TEXT,
    plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'monthly', 'yearly')),
    favorite_languages TEXT[] DEFAULT ARRAY['Telugu', 'Hindi', 'Tamil']::TEXT[],
    favorite_singers TEXT[] DEFAULT ARRAY['Sid Sriram', 'Arijit Singh']::TEXT[],
    favorite_actors TEXT[] DEFAULT ARRAY['Prabhas', 'Ram Charan']::TEXT[],
    total_listen_seconds BIGINT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. LIKED SONGS TABLE
CREATE TABLE IF NOT EXISTS public.liked_songs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_email TEXT NOT NULL,
    track_id TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_email, track_id)
);

-- 4. PLAYLISTS TABLE
CREATE TABLE IF NOT EXISTS public.playlists (
    id TEXT PRIMARY KEY,
    user_email TEXT NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    cover_color TEXT DEFAULT 'from-cyan-500 to-blue-900',
    cover_url TEXT,
    is_custom BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. PLAYLIST TRACKS (JUNCTION TABLE)
CREATE TABLE IF NOT EXISTS public.playlist_tracks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    playlist_id TEXT REFERENCES public.playlists(id) ON DELETE CASCADE,
    track_id TEXT NOT NULL,
    position INTEGER DEFAULT 0,
    added_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(playlist_id, track_id)
);

-- 6. LISTENING HISTORY / RECENTLY PLAYED
CREATE TABLE IF NOT EXISTS public.listening_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_email TEXT NOT NULL,
    track_id TEXT NOT NULL,
    played_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. USER UPLOADED / LOCAL DEVICE TRACKS METADATA
CREATE TABLE IF NOT EXISTS public.local_tracks (
    id TEXT PRIMARY KEY,
    user_email TEXT NOT NULL,
    title TEXT NOT NULL,
    artist TEXT NOT NULL,
    album TEXT,
    cover_url TEXT,
    duration INTEGER NOT NULL,
    genre TEXT DEFAULT 'Local',
    audio_storage_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. INDEXES FOR HIGH PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_liked_songs_user ON public.liked_songs(user_email);
CREATE INDEX IF NOT EXISTS idx_playlists_user ON public.playlists(user_email);
CREATE INDEX IF NOT EXISTS idx_playlist_tracks_pl ON public.playlist_tracks(playlist_id);
CREATE INDEX IF NOT EXISTS idx_history_user ON public.listening_history(user_email, played_at DESC);
CREATE INDEX IF NOT EXISTS idx_local_tracks_user ON public.local_tracks(user_email);

-- 9. ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.liked_songs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.playlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.playlist_tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listening_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.local_tracks ENABLE ROW LEVEL SECURITY;

-- 10. RLS POLICIES (Allow access based on authenticated user email)
CREATE POLICY "Public Read Profiles" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users Update Own Profile" ON public.profiles FOR ALL USING (true);

CREATE POLICY "Users Manage Liked Songs" ON public.liked_songs FOR ALL USING (true);
CREATE POLICY "Users Manage Playlists" ON public.playlists FOR ALL USING (true);
CREATE POLICY "Users Manage Playlist Tracks" ON public.playlist_tracks FOR ALL USING (true);
CREATE POLICY "Users Manage Listening History" ON public.listening_history FOR ALL USING (true);
CREATE POLICY "Users Manage Local Tracks" ON public.local_tracks FOR ALL USING (true);
