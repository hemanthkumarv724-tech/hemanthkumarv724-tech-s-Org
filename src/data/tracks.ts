/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Track, Playlist } from '../types';

export const TRACKS: Track[] = [
  // --- 🌟 LATEST & TRENDING ---
  {
    id: 'track-1',
    title: 'Midnight Pulse',
    artist: 'Lazerhawk',
    album: 'Neon Horizons',
    coverUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: 372,
    genre: 'Melody',
    category: 'Melody',
    era: 'Latest',
    language: 'English',
    singer: 'Lazerhawk',
    actor: 'Keanu Reeves',
    year: 2024,
    downloadPermitted: true,
    spotifyUrl: 'https://open.spotify.com/search/Lazerhawk%20Midnight%20Pulse',
    artistSpotifyUrl: 'https://open.spotify.com/artist/lazerhawk',
    playsCount: 245000,
    lyrics: [
      { time: 0, text: '🎵 [Synth Instrumental Intro - Slow Ambient Build] 🎵' },
      { time: 15, text: 'Cruising through the neon rain' },
      { time: 30, text: 'Reflections dancing on the concrete pane' },
      { time: 45, text: 'The city breathes in violet and blue' },
      { time: 60, text: 'Searching for a signal that leads back to you' },
      { time: 75, text: '⚡ [Pulsing synth rhythm kicks in] ⚡' },
      { time: 90, text: 'Midnight pulse, burning in my veins' },
      { time: 105, text: 'Breaking free from all the digital chains' },
      { time: 120, text: 'In the static hum of the grid we glow' },
      { time: 135, text: 'Taking it fast, but feeling it slow' }
    ]
  },
  {
    id: 'track-2',
    title: 'Grid Runner',
    artist: 'Kavinsky',
    album: 'OutRun 2099',
    coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: 425,
    genre: 'Pop',
    category: 'Hip Hop',
    era: 'Latest',
    language: 'English',
    singer: 'Kavinsky',
    actor: 'Keanu Reeves',
    year: 2023,
    downloadPermitted: true,
    spotifyUrl: 'https://open.spotify.com/search/Kavinsky%20OutRun',
    artistSpotifyUrl: 'https://open.spotify.com/artist/kavinsky',
    playsCount: 189000,
    lyrics: [
      { time: 0, text: '🚗 [Engine roaring, tires screeching, heavy bassline] 🚗' },
      { time: 12, text: 'Grid runner, racing on the chrome' },
      { time: 24, text: 'Thousands of lightyears away from home' },
      { time: 36, text: 'Laser beam headlights cutting the dark' },
      { time: 48, text: 'In the heart of the grid, we leave a spark' }
    ]
  },

  // --- 🌺 DEVOTIONAL SONGS ---
  {
    id: 'track-devo-1',
    title: 'Namo Namo Shankara (Cosmic Flute)',
    artist: 'Amit Trivedi',
    album: 'Kedarnath Divine Trance',
    coverUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    duration: 330,
    genre: 'Classical',
    category: 'Devotional',
    era: 'Latest',
    language: 'Hindi',
    singer: 'Amit Trivedi',
    actor: 'Sushant Singh Rajput',
    year: 2018,
    downloadPermitted: true,
    spotifyUrl: 'https://open.spotify.com/search/Namo%20Namo%20Amit%20Trivedi',
    artistSpotifyUrl: 'https://open.spotify.com/artist/amit-trivedi',
    playsCount: 520000,
    lyrics: [
      { time: 0, text: '🕉️ [Conch Shell Echo & Temple Bells] 🕉️' },
      { time: 12, text: 'Jai ho jai ho Shankara... Bholenath Shankara' },
      { time: 24, text: 'Aadi dev Shankara... Hey Shivay Shankara' },
      { time: 36, text: 'Tere jaap ke bina chole na ye shwaas' },
      { time: 48, text: 'Hey Kripalu Bholenath... Tu hi sabka aash' },
      { time: 60, text: 'Namo Namo ji Shankara, Bholenath Shankara!' }
    ]
  },
  {
    id: 'track-devo-2',
    title: 'Hanuman Chalisa (Sacred Synth Chants)',
    artist: 'Hariharan & Gulshan Kumar',
    album: 'Divine Astral Beats',
    coverUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    duration: 410,
    genre: 'Classical',
    category: 'Devotional',
    era: '2000\'s',
    language: 'Hindi',
    singer: 'Hariharan',
    year: 2005,
    downloadPermitted: true,
    spotifyUrl: 'https://open.spotify.com/search/Hanuman%20Chalisa%20Hariharan',
    playsCount: 940000,
    lyrics: [
      { time: 0, text: '🔔 [Pure temple brass bells & sitar prelude] 🔔' },
      { time: 15, text: 'Shree Guru Charan Saroj Raj, Nij Man Mukuru Sudhari' },
      { time: 30, text: 'Barnau Raghuvar Bimal Jasu, Jo Dayaku Phal Chari' },
      { time: 45, text: 'Jai Hanuman Gyan Gun Sagar, Jai Kapis Tihun Lok Ujagar' },
      { time: 60, text: 'Ram Doot Atulit Bal Dhama, Anjani Putra Pavan Sut Nama' }
    ]
  },

  // --- 📼 90'S SONGS (CLASSIC ERA) ---
  {
    id: 'track-90s-1',
    title: 'Chaiyya Chaiyya (90s Train Rhythms)',
    artist: 'A.R. Rahman & Sukhwinder Singh',
    album: 'Dil Se (1998 Master)',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
    duration: 390,
    genre: 'Folk',
    category: 'Folk',
    era: "90's",
    language: 'Hindi',
    singer: 'Sukhwinder Singh',
    actor: 'Shah Rukh Khan',
    year: 1998,
    downloadPermitted: true,
    spotifyUrl: 'https://open.spotify.com/search/Chaiyya%20Chaiyya%20Rahman',
    playsCount: 780000,
    lyrics: [
      { time: 0, text: '🚂 [Train chugging percussion & Sufi beats] 🚂' },
      { time: 14, text: 'Jinke sar ho ishq ki chhaaon' },
      { time: 26, text: 'Paaon ke neeche jannat hogi' },
      { time: 38, text: 'Chal chaiyya chaiyya chaiyya chaiyya!' },
      { time: 50, text: 'Saare ishq ki chhaon chal chaiyya chaiyya!' }
    ]
  },
  {
    id: 'track-90s-2',
    title: 'Urvashi Urvashi (Retro 90s Groove)',
    artist: 'A.R. Rahman & Suresh Peters',
    album: 'Kadhalan (1994 Golden Hits)',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
    duration: 340,
    genre: 'Pop',
    category: 'Pop',
    era: "90's",
    language: 'Tamil',
    singer: 'A.R. Rahman',
    actor: 'Prabhu Deva',
    year: 1994,
    downloadPermitted: true,
    spotifyUrl: 'https://open.spotify.com/search/Urvashi%20Urvashi%20Rahman',
    playsCount: 650000,
    lyrics: [
      { time: 0, text: '🕶️ [90s Funk slap bass & electric keyboard] 🕶️' },
      { time: 12, text: 'Urvashi Urvashi Take it easy policy' },
      { time: 24, text: 'Kedi kaadhalikku kavalaigal enathukku' },
      { time: 36, text: 'Take it easy policy!' }
    ]
  },

  // --- 💿 2000'S NOSTALGIA HITS ---
  {
    id: 'track-2000s-1',
    title: 'Roop Tera Mastana (2000s Re-Drop)',
    artist: 'Kishore Kumar & DJ Aqeel',
    album: 'Retro Millennium Club',
    coverUrl: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
    duration: 310,
    genre: 'Romantic',
    category: 'Romantic',
    era: "2000's",
    language: 'Hindi',
    singer: 'Kishore Kumar',
    actor: 'Rajesh Khanna',
    year: 2002,
    downloadPermitted: true,
    spotifyUrl: 'https://open.spotify.com/search/Roop%20Tera%20Mastana',
    playsCount: 420000,
    lyrics: [
      { time: 0, text: '🎷 [Sensual saxophone riff with deep lounge bass] 🎷' },
      { time: 15, text: 'Roop tera mastana, pyaar mera deewana' },
      { time: 30, text: 'Bhool koi humse na ho jaaye' },
      { time: 45, text: 'Raat nasheeli, mast sama hai!' }
    ]
  },
  {
    id: 'track-2000s-2',
    title: 'Aankhein Khuli (2000s Anthem)',
    artist: 'Lata Mangeshkar & Udit Narayan',
    album: 'Mohabbatein (2000 Classics)',
    coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
    duration: 360,
    genre: 'Romantic',
    category: 'Romantic',
    era: "2000's",
    language: 'Hindi',
    singer: 'Udit Narayan',
    actor: 'Shah Rukh Khan',
    year: 2000,
    downloadPermitted: true,
    spotifyUrl: 'https://open.spotify.com/search/Aankhein%20Khuli%20Mohabbatein',
    playsCount: 810000,
    lyrics: [
      { time: 0, text: '🎻 [Grand Orchestral Strings & Dholak Beats] 🎻' },
      { time: 14, text: 'Aankhein khuli ho ya ho band' },
      { time: 26, text: 'Deedaar unka hota hai' },
      { time: 38, text: 'Kaise kahoon main o yaara ye pyaar kaise hota hai!' }
    ]
  },

  // --- ⚡ TOP TELUGU SONGS ---
  {
    id: 'track-telugu-1',
    title: 'Naatu Naatu (Oscar Edition)',
    artist: 'M.M. Keeravani, Rahul Sipligunj & Kaala Bhairava',
    album: 'RRR (Original Motion Picture)',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: 215,
    genre: 'Folk',
    category: 'Folk',
    era: 'Latest',
    language: 'Telugu',
    singer: 'M.M. Keeravani',
    actor: 'Ram Charan',
    year: 2022,
    downloadPermitted: true,
    spotifyUrl: 'https://open.spotify.com/search/Naatu%20Naatu%20Keeravani',
    artistSpotifyUrl: 'https://open.spotify.com/artist/keeravani',
    playsCount: 1450000,
    lyrics: [
      { time: 0, text: '🥁 [Heavy Telugu Folk Drums Intro] 🥁' },
      { time: 10, text: 'Poleramma Jathara lo Moginattu' },
      { time: 20, text: 'Kirru Serru Cheppulu Vesukoni Kurrallu Dookinattu' },
      { time: 30, text: 'Nee Paatam Vinnattu... Naatu Naatu!' },
      { time: 40, text: 'Naatu Naatu Naatu Veera Naatu!' },
      { time: 50, text: 'Dance like the energy is rushing through your bones!' }
    ]
  },
  {
    id: 'track-telugu-2',
    title: 'Pranam (Heartstrings Melody)',
    artist: 'Sid Sriram',
    album: 'Janatha Garage Melodies',
    coverUrl: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    duration: 280,
    genre: 'Melody',
    category: 'Romantic',
    era: 'Latest',
    language: 'Telugu',
    singer: 'Sid Sriram',
    actor: 'Prabhas',
    year: 2021,
    downloadPermitted: true,
    spotifyUrl: 'https://open.spotify.com/search/Sid%20Sriram%20Pranam',
    playsCount: 680000,
    lyrics: [
      { time: 0, text: '🎻 [Beautiful Violin & Flute Prelude] 🎻' },
      { time: 15, text: 'Pranamila neeku dharaposthunna' },
      { time: 30, text: 'Nee sanihithame nenu koruthunna' },
      { time: 45, text: 'Kanti reppa venaka dache kalave nuvvu' }
    ]
  },
  {
    id: 'track-telugu-3',
    title: 'Srivalli (Aura Remix)',
    artist: 'Sid Sriram & Devi Sri Prasad',
    album: 'Pushpa: The Rise',
    coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    duration: 220,
    genre: 'Melody',
    category: 'Romantic',
    era: 'Latest',
    language: 'Telugu',
    singer: 'Sid Sriram',
    actor: 'Allu Arjun',
    year: 2022,
    downloadPermitted: true,
    spotifyUrl: 'https://open.spotify.com/search/Srivalli%20Sid%20Sriram',
    playsCount: 1200000,
    lyrics: [
      { time: 0, text: '🎸 [Charming acoustic prelude with a cyber-shehnai] 🎸' },
      { time: 10, text: 'Choope bangaramayene srivalli' },
      { time: 20, text: 'Maate manikyamaayene' },
      { time: 30, text: 'Nee kaali thulonunna matti...' }
    ]
  },

  // --- 🇮🇳 TOP HINDI SONGS ---
  {
    id: 'track-hindi-1',
    title: 'Kesariya (Acoustic Soul)',
    artist: 'Arijit Singh & Pritam',
    album: 'Brahmastra',
    coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    duration: 260,
    genre: 'Romantic',
    category: 'Romantic',
    era: 'Latest',
    language: 'Hindi',
    singer: 'Arijit Singh',
    actor: 'Ranbir Kapoor',
    year: 2022,
    downloadPermitted: true,
    spotifyUrl: 'https://open.spotify.com/search/Kesariya%20Arijit%20Singh',
    playsCount: 2100000,
    lyrics: [
      { time: 0, text: '🎸 [Soft Acoustic Guitar Strumming] 🎸' },
      { time: 12, text: 'Mujhko itna bata de koi' },
      { time: 24, text: 'Kaise tujhse dil na lagaye koi' },
      { time: 36, text: 'Rabba ne tujhko banane mein' },
      { time: 48, text: 'Kardi hai husn ki khaali tijoriyan' },
      { time: 60, text: 'Kesariya tera ishq hai piya!' }
    ]
  },
  {
    id: 'track-hindi-2',
    title: 'Tum Hi Ho (Lofi Echoes)',
    artist: 'Arijit Singh & Mithoon',
    album: 'Aashiqui 2 (Remastered)',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    duration: 290,
    genre: 'Classical',
    category: 'Melody',
    era: '2000\'s',
    language: 'Hindi',
    singer: 'Arijit Singh',
    actor: 'Ranbir Kapoor',
    year: 2013,
    downloadPermitted: true,
    spotifyUrl: 'https://open.spotify.com/search/Tum%20Hi%20Ho%20Arijit',
    playsCount: 1850000,
    lyrics: [
      { time: 0, text: '🎹 [Lofi Piano with Soft Rain Background] 🎹' },
      { time: 15, text: 'Hum tere bin ab reh nahi sakte' },
      { time: 30, text: 'Tere bina kya wajood mera' },
      { time: 45, text: 'Kyunki tum hi ho, ab tum hi ho' }
    ]
  },

  // --- 🌴 TOP TAMIL SONGS ---
  {
    id: 'track-tamil-1',
    title: 'Aradhya (Synthwave Tamil)',
    artist: 'Anirudh Ravichander',
    album: 'Kushi (Tamil Soundtrack)',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    duration: 310,
    genre: 'Pop',
    category: 'Romantic',
    era: 'Latest',
    language: 'Tamil',
    singer: 'Anirudh Ravichander',
    actor: 'Vijay',
    year: 2023,
    downloadPermitted: true,
    spotifyUrl: 'https://open.spotify.com/search/Aradhya%20Anirudh',
    playsCount: 920000,
    lyrics: [
      { time: 0, text: '⚡ [Retro Tamil Synth Beats] ⚡' },
      { time: 12, text: 'En Kannamma un kural thaan en sangeetham' },
      { time: 24, text: 'Intha ulagathil un vizhi thaan en prabanjam' },
      { time: 36, text: 'Aradhya... Nee thaan en devadhai' }
    ]
  },

  // --- 🌲 TOP KANNADA SONGS ---
  {
    id: 'track-kannada-1',
    title: 'Singara Siriye (Sacred Forest Mix)',
    artist: 'Vijay Prakash & Ananya Bhat',
    album: 'Kantara Echoes',
    coverUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    duration: 275,
    genre: 'Classical',
    category: 'Folk',
    era: 'Latest',
    language: 'Kannada',
    singer: 'Vijay Prakash',
    actor: 'Yash',
    year: 2022,
    downloadPermitted: true,
    spotifyUrl: 'https://open.spotify.com/search/Singara%20Siriye%20Kantara',
    playsCount: 1100000,
    lyrics: [
      { time: 0, text: '🪘 [Traditional Kannada Drums & Folk Flute] 🪘' },
      { time: 15, text: 'Singara siriye, kangaala madhuye' },
      { time: 30, text: 'Besarade nanna kooda nee koodu' },
      { time: 45, text: 'Kavana thara nanna jeeva thumba bandhe nuvvu' }
    ]
  },

  // --- 🌊 TOP MALAYALAM SONGS ---
  {
    id: 'track-malayalam-1',
    title: 'Malare (Pure Acoustic Serenade)',
    artist: 'Vijay Yesudas & Rajesh Murugesan',
    album: 'Premam Waves',
    coverUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    duration: 320,
    genre: 'Melody',
    category: 'Melody',
    era: '2000\'s',
    language: 'Malayalam',
    singer: 'Vijay Yesudas',
    actor: 'Dulquer Salmaan',
    year: 2015,
    downloadPermitted: true,
    spotifyUrl: 'https://open.spotify.com/search/Malare%20Premam',
    playsCount: 1340000,
    lyrics: [
      { time: 0, text: '🎸 [Soft classical guitar and strings] 🎸' },
      { time: 15, text: 'Malare ninne kaanathirunnal' },
      { time: 30, text: 'Mizhiyil niranja mownam njan ariyave' },
      { time: 45, text: 'Ennil nirayunnu nin sughandha swasangal' }
    ]
  }
];

export const PRESETS_PLAYLISTS: Playlist[] = [
  {
    id: 'playlist-featured',
    name: 'Cyberpunk Chillout',
    description: 'Immersive electronic tracks to code and dream in the neon light.',
    coverColor: 'from-purple-600 to-indigo-900',
    coverUrl: 'https://images.unsplash.com/photo-1515462277126-270d878326e5?w=500&auto=format&fit=crop&q=80',
    trackIds: ['track-1', 'track-2', 'track-telugu-1']
  },
  {
    id: 'playlist-energy',
    name: 'Retrowave Grid Speed',
    description: 'High-octane outrun and retro synthwave tunes to speed up your focus.',
    coverColor: 'from-pink-600 to-rose-950',
    coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&auto=format&fit=crop&q=80',
    trackIds: ['track-2', 'track-90s-1', 'track-hindi-1']
  },
  {
    id: 'playlist-liked',
    name: 'Liked Songs',
    description: 'Your personal collection of ultimate cosmic vibing tracks.',
    coverColor: 'from-cyan-600 to-blue-900',
    coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=500&auto=format&fit=crop&q=80',
    trackIds: []
  }
];
