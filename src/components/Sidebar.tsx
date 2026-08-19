/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { useAudio } from './AudioContext';
import { 
  Home, Search, Library, Crown, Plus, Music, Heart, 
  LogOut, Download, User as UserIcon, Smartphone, FileAudio, FolderHeart 
} from 'lucide-react';

interface SidebarProps {
  onCreatePlaylistClick: () => void;
}

interface NavItem {
  id: 'home' | 'search' | 'liked' | 'local' | 'library' | 'downloads' | 'flutter' | 'profile' | 'premium';
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ onCreatePlaylistClick }) => {
  const { 
    activeTab, 
    setActiveTab, 
    playlists, 
    selectedPlaylistId, 
    setSelectedPlaylistId,
    theme,
    logoutUser,
    user,
    isInstallable,
    installPWA,
    likedTrackIds
  } = useAudio();

  const isDark = theme === 'dark';

  const mainNavItems: NavItem[] = [
    { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
    { id: 'search', label: 'Search', icon: <Search className="w-5 h-5" /> },
    { id: 'liked', label: 'Liked Songs', icon: <Heart className="w-5 h-5 text-pink-500" />, badge: likedTrackIds.length > 0 ? likedTrackIds.length : undefined },
    { id: 'local', label: 'Local Music', icon: <FileAudio className="w-5 h-5 text-amber-400" /> },
    { id: 'library', label: 'Playlists', icon: <Library className="w-5 h-5" /> },
    { id: 'downloads', label: 'Offline Vault', icon: <Download className="w-5 h-5 text-emerald-400" /> },
    { id: 'flutter', label: 'Flutter Mobile', icon: <Smartphone className="w-5 h-5 text-cyan-400" /> },
    { id: 'profile', label: 'Profile', icon: <UserIcon className="w-5 h-5" /> },
    { id: 'premium', label: 'Premium', icon: <Crown className="w-5 h-5 text-amber-400" /> },
  ];

  const handleTabChange = (tabId: NavItem['id']) => {
    setActiveTab(tabId);
    setSelectedPlaylistId(null);
  };

  const handlePlaylistSelect = (playlistId: string) => {
    setSelectedPlaylistId(playlistId);
    setActiveTab('library');
  };

  return (
    <aside className={`w-64 shrink-0 flex flex-col justify-between h-full p-4 border-r backdrop-blur-md transition-all duration-300 ${
      isDark 
        ? 'bg-neutral-950/40 border-neutral-900/60 text-white' 
        : 'bg-white/40 border-gray-200 text-neutral-800'
    }`}>
      <div className="space-y-6">
        
        {/* Logo */}
        <div 
          onClick={() => handleTabChange('home')}
          className="flex items-center gap-2.5 px-3 py-1.5 cursor-pointer select-none"
        >
          <div className="w-7 h-7 rounded-full bg-gradient-to-r from-cyan-400 to-purple-600 flex items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.4)]">
            <Music className="w-3.5 h-3.5 text-white" />
          </div>
          <span className={`font-display text-md font-bold tracking-widest ${isDark ? 'text-white' : 'text-neutral-950'}`}>
            NEON STREAM
          </span>
          {user?.plan !== 'free' && (
            <span className="font-mono text-[8px] px-1.5 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-full font-bold uppercase tracking-widest">
              PRO
            </span>
          )}
        </div>

        {/* Main Navigation */}
        <nav className="space-y-1">
          {mainNavItems.map(item => {
            const isActive = activeTab === item.id && selectedPlaylistId === null;
            return (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider relative group transition-all duration-300 cursor-pointer ${
                  isActive 
                    ? 'text-white font-bold' 
                    : isDark 
                      ? 'text-gray-400 hover:text-white hover:bg-neutral-900/25' 
                      : 'text-gray-600 hover:text-black hover:bg-white/50'
                }`}
              >
                {/* Active Indicator Layer */}
                {isActive && (
                  <motion.div 
                    layoutId="sidebar-active-tab"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/10 border-l-2 border-cyan-400 rounded-xl"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                
                <span className={`relative z-10 transition-colors ${
                  isActive ? 'text-cyan-400' : isDark ? 'text-gray-400 group-hover:text-cyan-400' : 'text-gray-600 group-hover:text-cyan-600'
                }`}>
                  {item.icon}
                </span>
                <span className="relative z-10 font-medium flex-1 text-left">{item.label}</span>
                {item.badge !== undefined && (
                  <span className="relative z-10 font-mono text-[9px] px-1.5 py-0.5 rounded-full bg-pink-500/20 text-pink-400 font-bold border border-pink-500/30">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* PWA Install Button in Sidebar */}
        <button
          onClick={installPWA}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 font-mono text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer shadow-lg shadow-cyan-500/5"
        >
          <Smartphone className="w-3.5 h-3.5" />
          Install Mobile & Desktop PWA
        </button>

        <hr className={isDark ? 'border-neutral-900' : 'border-gray-200'} />

        {/* Playlists Title & Add Button */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-3">
            <span className={`font-mono text-[10px] uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
              My Soundscapes
            </span>
            <button
              onClick={onCreatePlaylistClick}
              className={`p-1 rounded-lg border transition-all duration-200 cursor-pointer ${
                isDark 
                  ? 'border-neutral-800 text-gray-400 hover:text-white hover:bg-neutral-900' 
                  : 'border-gray-300 text-gray-600 hover:text-black hover:bg-gray-100'
              }`}
              title="Create Custom Playlist"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Playlist navigation items */}
          <div className="space-y-1 max-h-[180px] overflow-y-auto scrollbar-thin pr-1">
            {playlists.map(pl => {
              const isSelected = selectedPlaylistId === pl.id;
              const isLiked = pl.id === 'playlist-liked';
              
              return (
                <button
                  key={pl.id}
                  onClick={() => handlePlaylistSelect(pl.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-xs transition-all duration-300 relative group cursor-pointer ${
                    isSelected
                      ? 'text-white font-bold bg-white/5'
                      : isDark
                        ? 'text-gray-400 hover:text-white hover:bg-neutral-900/15'
                        : 'text-gray-600 hover:text-black hover:bg-white/40'
                  }`}
                >
                  <div className={`w-6 h-6 rounded flex items-center justify-center shrink-0 ${
                    isLiked 
                      ? 'bg-gradient-to-br from-pink-500 to-purple-700' 
                      : `bg-gradient-to-br ${pl.coverColor}`
                  }`}>
                    {isLiked ? (
                      <Heart className="w-3 h-3 text-white fill-white" />
                    ) : (
                      <Music className="w-3 h-3 text-white" />
                    )}
                  </div>
                  <div className="truncate flex-1">
                    <p className={`font-medium truncate ${isSelected && 'text-cyan-400'}`}>
                      {pl.name}
                    </p>
                    <p className={`font-mono text-[8px] uppercase truncate ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                      {pl.trackIds.length} tracks
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* User profile footer link */}
      <div className={`pt-4 border-t ${isDark ? 'border-neutral-900' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between gap-3 px-2">
          <div 
            onClick={() => handleTabChange('profile')}
            className="flex items-center gap-2 truncate cursor-pointer group"
          >
            <img
              src={user?.avatarUrl}
              alt="Avatar"
              className="w-8 h-8 rounded-full border border-purple-500/40 object-cover shrink-0 group-hover:border-cyan-400 transition-colors"
              referrerPolicy="no-referrer"
            />
            <div className="truncate">
              <p className={`text-xs font-bold truncate group-hover:text-cyan-400 transition-colors ${isDark ? 'text-white' : 'text-neutral-900'}`}>
                {user?.username}
              </p>
              <p className={`text-[9px] font-mono tracking-wider truncate capitalize text-purple-400`}>
                {user?.plan} plan
              </p>
            </div>
          </div>
          <button
            onClick={logoutUser}
            className={`p-1.5 rounded-lg border transition-all duration-200 cursor-pointer shrink-0 ${
              isDark 
                ? 'border-neutral-800 text-gray-400 hover:text-rose-400 hover:bg-neutral-900' 
                : 'border-gray-300 text-gray-500 hover:text-rose-500 hover:bg-gray-100'
            }`}
            title="Log Out"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
};
