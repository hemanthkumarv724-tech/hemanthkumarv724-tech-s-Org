/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FlutterFile {
  path: string;
  name: string;
  category: 'core' | 'screens' | 'models' | 'services' | 'config' | 'android' | 'ios' | 'database';
  content: string;
}

export const FLUTTER_PROJECT_FILES: FlutterFile[] = [
  {
    path: 'pubspec.yaml',
    name: 'pubspec.yaml',
    category: 'config',
    content: `name: neon_vibe
description: "A production-ready world class AI Music Streaming Mobile App for Android & iOS with Material Design 3, Dark Mode, Supabase, and Synced Lyrics."
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.2.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  flutter_localizations:
    sdk: flutter

  # --- Audio Playback & Background Media Controls ---
  just_audio: ^0.9.36
  just_audio_background: ^0.0.1-beta.11
  audio_service: ^0.18.12
  audio_session: ^0.1.18

  # --- State Management & Architecture ---
  provider: ^6.1.1

  # --- Backend & Authentication ---
  supabase_flutter: ^2.3.4
  google_sign_in: ^6.2.1
  sign_in_with_apple: ^6.1.0

  # --- Local Audio & Storage ---
  on_audio_query: ^2.9.0
  file_picker: ^8.0.0
  shared_preferences: ^2.2.2
  path_provider: ^2.1.2

  # --- UI, Animation & Visuals ---
  flutter_animate: ^4.5.0
  cached_network_image: ^3.3.1
  lucide_icons: ^0.257.0
  google_fonts: ^6.1.0
  palette_generator: ^0.3.3+3

  # --- Web & API ---
  http: ^1.2.0
  url_launcher: ^6.2.4

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.1

flutter:
  uses-material-design: true
  assets:
    - assets/images/
    - assets/icons/
`
  },
  {
    path: 'lib/main.dart',
    name: 'main.dart',
    category: 'core',
    content: `import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:provider/provider.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:supabase_flutter/supabase_flutter.dart';
import 'package:just_audio_background/just_audio_background.dart';

import 'services/audio_player_service.dart';
import 'services/supabase_service.dart';
import 'services/local_music_service.dart';
import 'screens/home_screen.dart';
import 'screens/auth_screen.dart';
import 'screens/onboarding_screen.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  // Background Audio Service Initialization
  await JustAudioBackground.init(
    androidNotificationChannelId: 'com.neonvibe.audio.channel',
    androidNotificationChannelName: 'Neon Vibe Audio Playback',
    androidNotificationOngoing: true,
    androidStopForegroundOnPause: true,
  );

  // Supabase Database & Auth Initialization
  await Supabase.initialize(
    url: 'https://your-project.supabase.co',
    anonKey: 'your-anon-key',
  );

  // Status Bar Dark Styling
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.light,
      systemNavigationBarColor: Color(0xFF0A0A0C),
      systemNavigationBarIconBrightness: Brightness.light,
    ),
  );

  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AudioPlayerService()),
        ChangeNotifierProvider(create: (_) => SupabaseService()),
        ChangeNotifierProvider(create: (_) => LocalMusicService()),
      ],
      child: const NeonVibeApp(),
    ),
  );
}

class NeonVibeApp extends StatelessWidget {
  const NeonVibeApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Neon Vibe Music',
      debugShowCheckedModeBanner: false,
      themeMode: ThemeMode.dark,
      darkTheme: ThemeData(
        useMaterial3: true,
        brightness: Brightness.dark,
        scaffoldBackgroundColor: const Color(0xFF0A0A0C),
        colorScheme: const ColorScheme.dark(
          primary: Color(0xFF22D3EE),      // Neon Cyan
          secondary: Color(0xFFA855F7),    // Neon Purple
          tertiary: Color(0xFFEC4899),     // Neon Pink
          surface: Color(0xFF131318),
          background: Color(0xFF0A0A0C),
        ),
        textTheme: GoogleFonts.plusJakartaSansTextTheme(
          ThemeData.dark().textTheme,
        ),
      ),
      home: const RootNavigationGate(),
    );
  }
}

class RootNavigationGate extends StatelessWidget {
  const RootNavigationGate({super.key});

  @override
  Widget build(BuildContext context) {
    final supabaseService = Provider.of<SupabaseService>(context);

    if (!supabaseService.isAuthenticated) {
      return const AuthScreen();
    }

    if (supabaseService.needsOnboarding) {
      return const OnboardingScreen();
    }

    return const MainNavigationScreen();
  }
}
`
  },
  {
    path: 'lib/models/track.dart',
    name: 'track.dart',
    category: 'models',
    content: `class LyricLine {
  final double time;
  final String text;

  LyricLine({required this.time, required this.text});

  factory LyricLine.fromJson(Map<String, dynamic> json) {
    return LyricLine(
      time: (json['time'] as num).toDouble(),
      text: json['text'] as String,
    );
  }

  Map<String, dynamic> toJson() => {'time': time, 'text': text};
}

class Track {
  final String id;
  final String title;
  final String artist;
  final String album;
  final String coverUrl;
  final String audioUrl;
  final int duration;
  final String? genre;
  final String? category;
  final String? era;
  final String? language;
  final String? singer;
  final String? actor;
  final bool isLocal;
  final String? spotifyUrl;
  final List<LyricLine> lyrics;

  Track({
    required this.id,
    required this.title,
    required this.artist,
    required this.album,
    required this.coverUrl,
    required this.audioUrl,
    required this.duration,
    this.genre,
    this.category,
    this.era,
    this.language,
    this.singer,
    this.actor,
    this.isLocal = false,
    this.spotifyUrl,
    this.lyrics = const [],
  });

  factory Track.fromJson(Map<String, dynamic> json) {
    return Track(
      id: json['id'] as String,
      title: json['title'] as String,
      artist: json['artist'] as String,
      album: json['album'] as String? ?? 'Single',
      coverUrl: json['coverUrl'] as String? ?? 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe',
      audioUrl: json['audioUrl'] as String,
      duration: json['duration'] as int? ?? 180,
      genre: json['genre'] as String?,
      category: json['category'] as String?,
      era: json['era'] as String?,
      language: json['language'] as String?,
      singer: json['singer'] as String?,
      actor: json['actor'] as String?,
      isLocal: json['isLocal'] as bool? ?? false,
      spotifyUrl: json['spotifyUrl'] as String?,
      lyrics: (json['lyrics'] as List<dynamic>?)
              ?.map((e) => LyricLine.fromJson(e as Map<String, dynamic>))
              .toList() ??
          [],
    );
  }

  Map<String, dynamic> toJson() => {
        'id': id,
        'title': title,
        'artist': artist,
        'album': album,
        'coverUrl': coverUrl,
        'audioUrl': audioUrl,
        'duration': duration,
        'genre': genre,
        'category': category,
        'era': era,
        'language': language,
        'singer': singer,
        'actor': actor,
        'isLocal': isLocal,
        'spotifyUrl': spotifyUrl,
        'lyrics': lyrics.map((l) => l.toJson()).toList(),
      };
}
`
  },
  {
    path: 'lib/services/audio_player_service.dart',
    name: 'audio_player_service.dart',
    category: 'services',
    content: `import 'package:flutter/material.dart';
import 'package:just_audio/just_audio.dart';
import 'package:just_audio_background/just_audio_background.dart';
import '../models/track.dart';

enum LoopModeState { off, all, one }

class AudioPlayerService extends ChangeNotifier {
  final AudioPlayer _player = AudioPlayer();

  Track? _currentTrack;
  List<Track> _queue = [];
  int _currentIndex = -1;
  bool _isShuffle = false;
  LoopModeState _loopMode = LoopModeState.off;
  final Set<String> _likedTrackIds = {};
  final List<Track> _recentTracks = [];

  Track? get currentTrack => _currentTrack;
  bool get isPlaying => _player.playing;
  Duration get position => _player.position;
  Duration get duration => _player.duration ?? Duration.zero;
  List<Track> get queue => _queue;
  bool get isShuffle => _isShuffle;
  LoopModeState get loopMode => _loopMode;
  Set<String> get likedTrackIds => _likedTrackIds;
  List<Track> get recentTracks => _recentTracks;

  AudioPlayerService() {
    _initStreams();
  }

  void _initStreams() {
    _player.positionStream.listen((_) => notifyListeners());
    _player.playerStateStream.listen((_) => notifyListeners());
    _player.playbackEventStream.listen((event) {
      if (event.processingState == ProcessingState.completed) {
        _handleTrackEnded();
      }
    });
  }

  Future<void> playTrack(Track track, {List<Track>? newQueue}) async {
    _currentTrack = track;
    if (newQueue != null && newQueue.isNotEmpty) {
      _queue = List.from(newQueue);
      _currentIndex = _queue.indexWhere((t) => t.id == track.id);
    } else if (!_queue.any((t) => t.id == track.id)) {
      _queue.add(track);
      _currentIndex = _queue.length - 1;
    }

    _recentTracks.removeWhere((t) => t.id == track.id);
    _recentTracks.insert(0, track);
    if (_recentTracks.length > 20) _recentTracks.removeLast();

    try {
      final mediaItem = MediaItem(
        id: track.id,
        album: track.album,
        title: track.title,
        artist: track.artist,
        artUri: Uri.parse(track.coverUrl),
        duration: Duration(seconds: track.duration),
      );

      final audioSource = AudioSource.uri(
        Uri.parse(track.audioUrl),
        tag: mediaItem,
      );

      await _player.setAudioSource(audioSource);
      await _player.play();
    } catch (e) {
      debugPrint('Audio Playback Error: $e');
    }
    notifyListeners();
  }

  Future<void> togglePlay() async {
    if (_player.playing) {
      await _player.pause();
    } else {
      await _player.play();
    }
    notifyListeners();
  }

  Future<void> seek(Duration position) async {
    await _player.seek(position);
  }

  Future<void> next() async {
    if (_queue.isEmpty) return;
    int nextIdx = _currentIndex + 1;
    if (_isShuffle) {
      nextIdx = (DateTime.now().millisecond % _queue.length);
    } else if (nextIdx >= _queue.length) {
      if (_loopMode == LoopModeState.all) {
        nextIdx = 0;
      } else {
        await _player.pause();
        return;
      }
    }
    _currentIndex = nextIdx;
    await playTrack(_queue[_currentIndex]);
  }

  Future<void> previous() async {
    if (_player.position.inSeconds > 3) {
      await seek(Duration.zero);
      return;
    }
    if (_queue.isEmpty) return;
    int prevIdx = _currentIndex - 1;
    if (prevIdx < 0) {
      prevIdx = _loopMode == LoopModeState.all ? _queue.length - 1 : 0;
    }
    _currentIndex = prevIdx;
    await playTrack(_queue[_currentIndex]);
  }

  void toggleShuffle() {
    _isShuffle = !_isShuffle;
    notifyListeners();
  }

  void toggleLoop() {
    _loopMode = LoopModeState.values[(_loopMode.index + 1) % LoopModeState.values.length];
    notifyListeners();
  }

  void toggleLike(String trackId) {
    if (_likedTrackIds.contains(trackId)) {
      _likedTrackIds.remove(trackId);
    } else {
      _likedTrackIds.add(trackId);
    }
    notifyListeners();
  }

  void _handleTrackEnded() {
    if (_loopMode == LoopModeState.one) {
      seek(Duration.zero);
      _player.play();
    } else {
      next();
    }
  }

  @override
  void dispose() {
    _player.dispose();
    super.dispose();
  }
}
`
  },
  {
    path: 'lib/screens/fullscreen_player_screen.dart',
    name: 'fullscreen_player_screen.dart',
    category: 'screens',
    content: `import 'dart:math';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:cached_network_image/cached_network_image.dart';
import '../services/audio_player_service.dart';

class FullScreenPlayerScreen extends StatefulWidget {
  const FullScreenPlayerScreen({super.key});

  @override
  State<FullScreenPlayerScreen> createState() => _FullScreenPlayerScreenState();
}

class _FullScreenPlayerScreenState extends State<FullScreenPlayerScreen>
    with SingleTickerProviderStateMixin {
  late AnimationController _vinylRotationController;
  bool _showLyrics = false;
  final ScrollController _lyricsScrollController = ScrollController();

  @override
  void initState() {
    super.initState();
    _vinylRotationController = AnimationController(
      vsync: this,
      duration: const Duration(seconds: 20),
    )..repeat();
  }

  @override
  void dispose() {
    _vinylRotationController.dispose();
    _lyricsScrollController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final player = Provider.of<AudioPlayerService>(context);
    final track = player.currentTrack;

    if (track == null) return const SizedBox.shrink();

    // Pause vinyl rotation when audio is paused
    if (!player.isPlaying && _vinylRotationController.isAnimating) {
      _vinylRotationController.stop();
    } else if (player.isPlaying && !_vinylRotationController.isAnimating) {
      _vinylRotationController.repeat();
    }

    final isLiked = player.likedTrackIds.contains(track.id);

    return Scaffold(
      backgroundColor: const Color(0xFF0A0A0C),
      body: Stack(
        children: [
          // Dynamic Neon Ambient Glow
          Positioned(
            top: -100,
            left: -100,
            child: Container(
              width: 350,
              height: 350,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: const Color(0xFFA855F7).withOpacity(0.25),
              ),
            ),
          ),
          Positioned(
            bottom: -100,
            right: -100,
            child: Container(
              width: 350,
              height: 350,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: const Color(0xFF22D3EE).withOpacity(0.25),
              ),
            ),
          ),

          SafeArea(
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
              child: Column(
                children: [
                  // Top Bar (Minimize, Mode, Like)
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      IconButton(
                        icon: const Icon(LucideIcons.chevronDown, color: Colors.white70),
                        onPressed: () => Navigator.pop(context),
                      ),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
                        decoration: BoxDecoration(
                          color: Colors.white.withOpacity(0.08),
                          borderRadius: BorderRadius.circular(20),
                          border: Border.padTo(Border.all(color: Colors.white12)),
                        ),
                        child: Text(
                          _showLyrics ? 'SYNCED LYRICS' : 'NOW STREAMING',
                          style: const TextStyle(
                            fontSize: 10,
                            letterSpacing: 2,
                            fontWeight: FontWeight.bold,
                            color: Color(0xFF22D3EE),
                          ),
                        ),
                      ),
                      IconButton(
                        icon: Icon(
                          isLiked ? LucideIcons.heart : LucideIcons.heart,
                          color: isLiked ? Colors.pinkAccent : Colors.white70,
                        ),
                        onPressed: () => player.toggleLike(track.id),
                      ),
                    ],
                  ),

                  const Spacer(),

                  // Rotating Album Art Vinyl / Synced Lyrics View
                  if (!_showLyrics) ...[
                    Center(
                      child: Stack(
                        alignment: Alignment.center,
                        children: [
                          // Neon Aura Ring
                          Container(
                            width: 270,
                            height: 270,
                            decoration: BoxDecoration(
                              shape: BoxShape.circle,
                              boxShadow: [
                                BoxShadow(
                                  color: player.isPlaying
                                      ? const Color(0xFFA855F7).withOpacity(0.5)
                                      : Colors.transparent,
                                  blurRadius: 40,
                                  spreadRadius: 10,
                                ),
                              ],
                            ),
                          ),
                          // Rotating Vinyl Disc
                          AnimatedBuilder(
                            animation: _vinylRotationController,
                            builder: (context, child) {
                              return Transform.rotate(
                                angle: _vinylRotationController.value * 2 * pi,
                                child: child,
                              );
                            },
                            child: Container(
                              width: 250,
                              height: 250,
                              decoration: BoxDecoration(
                                shape: BoxShape.circle,
                                border: Border.all(color: Colors.white24, width: 3),
                                image: DecorationImage(
                                  image: CachedNetworkImageProvider(track.coverUrl),
                                  fit: BoxFit.cover,
                                ),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ] else ...[
                    // Synced Lyrics List Container
                    Expanded(
                      flex: 8,
                      child: track.lyrics.isEmpty
                          ? const Center(
                              child: Text(
                                'No synchronized telemetry for this frequency.',
                                style: TextStyle(color: Colors.white54),
                              ),
                            )
                          : ListView.builder(
                              controller: _lyricsScrollController,
                              itemCount: track.lyrics.length,
                              itemBuilder: (context, index) {
                                final line = track.lyrics[index];
                                final isCurrent = player.position.inSeconds >= line.time &&
                                    (index == track.lyrics.length - 1 ||
                                        player.position.inSeconds < track.lyrics[index + 1].time);

                                return Padding(
                                  padding: const EdgeInsets.symmetric(vertical: 8),
                                  child: GestureDetector(
                                    onTap: () => player.seek(Duration(seconds: line.time.toInt())),
                                    child: Text(
                                      line.text,
                                      textAlign: TextAlign.center,
                                      style: TextStyle(
                                        fontSize: isCurrent ? 20 : 16,
                                        fontWeight: isCurrent ? FontWeight.bold : FontWeight.w500,
                                        color: isCurrent ? const Color(0xFF22D3EE) : Colors.white38,
                                      ),
                                    ),
                                  ),
                                );
                              },
                            ),
                    ),
                  ],

                  const Spacer(),

                  // Song Details
                  Column(
                    children: [
                      Text(
                        track.title,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          fontSize: 22,
                          fontWeight: FontWeight.bold,
                          color: Colors.white,
                        ),
                      ),
                      const SizedBox(height: 6),
                      Text(
                        '\${track.artist} • \${track.album}',
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          fontSize: 14,
                          color: Colors.white54,
                        ),
                      ),
                    ],
                  ),

                  const SizedBox(height: 20),

                  // Progress Slider & Timers
                  Column(
                    children: [
                      SliderTheme(
                        data: SliderTheme.of(context).copyWith(
                          trackHeight: 3,
                          thumbShape: const RoundSliderThumbShape(enabledThumbRadius: 6),
                          activeTrackColor: const Color(0xFF22D3EE),
                          inactiveTrackColor: Colors.white12,
                          thumbColor: Colors.white,
                        ),
                        child: Slider(
                          value: player.position.inSeconds
                              .toDouble()
                              .clamp(0.0, max(1.0, player.duration.inSeconds.toDouble())),
                          max: max(1.0, player.duration.inSeconds.toDouble()),
                          onChanged: (val) => player.seek(Duration(seconds: val.toInt())),
                        ),
                      ),
                      Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 16),
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(
                              _formatTime(player.position),
                              style: const TextStyle(fontSize: 11, color: Colors.white38),
                            ),
                            Text(
                              _formatTime(player.duration),
                              style: const TextStyle(fontSize: 11, color: Colors.white38),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),

                  const SizedBox(height: 12),

                  // Media Action Controls (Shuffle, Prev, Play/Pause, Next, Lyrics)
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                    children: [
                      IconButton(
                        icon: Icon(
                          LucideIcons.shuffle,
                          color: player.isShuffle ? const Color(0xFF22D3EE) : Colors.white38,
                        ),
                        onPressed: player.toggleShuffle,
                      ),
                      IconButton(
                        icon: const Icon(LucideIcons.skipBack, size: 28, color: Colors.white),
                        onPressed: player.previous,
                      ),
                      GestureDetector(
                        onTap: player.togglePlay,
                        child: Container(
                          width: 64,
                          height: 64,
                          decoration: const BoxDecoration(
                            shape: BoxShape.circle,
                            color: Colors.white,
                            boxShadow: [
                              BoxShadow(
                                color: Color(0xFF22D3EE),
                                blurRadius: 20,
                                spreadRadius: -2,
                              ),
                            ],
                          ),
                          child: Icon(
                            player.isPlaying ? LucideIcons.pause : LucideIcons.play,
                            color: Colors.black,
                            size: 28,
                          ),
                        ),
                      ),
                      IconButton(
                        icon: const Icon(LucideIcons.skipForward, size: 28, color: Colors.white),
                        onPressed: player.next,
                      ),
                      IconButton(
                        icon: Icon(
                          LucideIcons.alignLeft,
                          color: _showLyrics ? const Color(0xFF22D3EE) : Colors.white38,
                        ),
                        onPressed: () {
                          setState(() => _showLyrics = !_showLyrics);
                        },
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  String _formatTime(Duration d) {
    final minutes = d.inMinutes.remainder(60).toString();
    final seconds = d.inSeconds.remainder(60).toString().padLeft(2, '0');
    return '\$minutes:\$seconds';
  }
}
`
  },
  {
    path: 'lib/screens/liked_songs_screen.dart',
    name: 'liked_songs_screen.dart',
    category: 'screens',
    content: `import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../services/audio_player_service.dart';
import '../models/track.dart';

class LikedSongsScreen extends StatelessWidget {
  const LikedSongsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final player = Provider.of<AudioPlayerService>(context);
    final likedIds = player.likedTrackIds;
    final likedTracks = player.recentTracks.where((t) => likedIds.contains(t.id)).toList();

    return Scaffold(
      backgroundColor: const Color(0xFF0A0A0C),
      appBar: AppBar(
        backgroundColor: Colors.transparent,
        elevation: 0,
        title: const Text(
          '❤️ Liked Songs',
          style: TextStyle(fontWeight: FontWeight.bold, fontSize: 18),
        ),
      ),
      body: CustomScrollView(
        slivers: [
          // Header Hero Banner
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.all(20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    height: 140,
                    width: double.infinity,
                    decoration: BoxDecoration(
                      gradient: const LinearGradient(
                        colors: [Color(0xFFEC4899), Color(0xFFA855F7)],
                        begin: Alignment.topLeft,
                        end: Alignment.bottomRight,
                      ),
                      borderRadius: BorderRadius.circular(24),
                    ),
                    padding: const EdgeInsets.all(20),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      mainAxisAlignment: MainAxisAlignment.end,
                      children: [
                        const Icon(LucideIcons.heart, size: 36, color: Colors.white),
                        const SizedBox(height: 8),
                        Text(
                          '\${likedIds.length} Liked Tracks',
                          style: const TextStyle(
                            fontSize: 20,
                            fontWeight: FontWeight.bold,
                            color: Colors.white,
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 16),
                  if (likedTracks.isNotEmpty)
                    Row(
                      children: [
                        ElevatedButton.icon(
                          onPressed: () => player.playTrack(likedTracks.first, newQueue: likedTracks),
                          icon: const Icon(LucideIcons.play, size: 18, color: Colors.black),
                          label: const Text('Play All', style: TextStyle(color: Colors.black, fontWeight: FontWeight.bold)),
                          style: ElevatedButton.styleFrom(
                            backgroundColor: const Color(0xFF22D3EE),
                            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
                          ),
                        ),
                        const SizedBox(width: 12),
                        OutlinedButton.icon(
                          onPressed: () {
                            if (!player.isShuffle) player.toggleShuffle();
                            player.playTrack(likedTracks.first, newQueue: likedTracks);
                          },
                          icon: const Icon(LucideIcons.shuffle, size: 18, color: Colors.white),
                          label: const Text('Shuffle Play', style: TextStyle(color: Colors.white)),
                          style: OutlinedButton.styleFrom(
                            side: const BorderSide(color: Colors.white24),
                            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
                          ),
                        ),
                      ],
                    ),
                ],
              ),
            ),
          ),

          // Liked Track Items
          if (likedTracks.isEmpty)
            const SliverFillRemaining(
              child: Center(
                child: Text(
                  'No liked songs yet. Tap heart on any song!',
                  style: TextStyle(color: Colors.white38),
                ),
              ),
            )
          else
            SliverList(
              delegate: SliverChildBuilderDelegate(
                (context, index) {
                  final track = likedTracks[index];
                  return ListTile(
                    leading: ClipRRect(
                      borderRadius: BorderRadius.circular(8),
                      child: Image.network(track.coverUrl, width: 48, height: 48, fit: BoxFit.cover),
                    ),
                    title: Text(track.title, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600)),
                    subtitle: Text(track.artist, style: const TextStyle(color: Colors.white54, fontSize: 12)),
                    trailing: IconButton(
                      icon: const Icon(LucideIcons.heart, color: Colors.pinkAccent),
                      onPressed: () => player.toggleLike(track.id),
                    ),
                    onTap: () => player.playTrack(track, newQueue: likedTracks),
                  );
                },
                childCount: likedTracks.length,
              ),
            ),
        ],
      ),
    );
  }
}
`
  },
  {
    path: 'lib/screens/local_songs_screen.dart',
    name: 'local_songs_screen.dart',
    category: 'screens',
    content: `import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../services/local_music_service.dart';
import '../services/audio_player_service.dart';

class LocalSongsScreen extends StatelessWidget {
  const LocalSongsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final localService = Provider.of<LocalMusicService>(context);
    final audioPlayer = Provider.of<AudioPlayerService>(context);

    return Scaffold(
      backgroundColor: const Color(0xFF0A0A0C),
      appBar: AppBar(
        backgroundColor: Colors.transparent,
        elevation: 0,
        title: const Text('📂 Local Music Library', style: TextStyle(fontWeight: FontWeight.bold)),
        actions: [
          IconButton(
            icon: const Icon(LucideIcons.scanLine, color: Color(0xFF22D3EE)),
            tooltip: 'Scan Device Storage',
            onPressed: () => localService.scanDeviceAudio(),
          ),
          IconButton(
            icon: const Icon(LucideIcons.folderPlus, color: Color(0xFFA855F7)),
            tooltip: 'Import Audio Files',
            onPressed: () => localService.importAudioFiles(),
          ),
        ],
      ),
      body: localService.isScanning
          ? const Center(child: CircularProgressIndicator(color: Color(0xFF22D3EE)))
          : localService.localTracks.isEmpty
              ? Center(
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      const Icon(LucideIcons.music, size: 64, color: Colors.white24),
                      const SizedBox(height: 16),
                      const Text(
                        'No local device music scanned yet',
                        style: TextStyle(color: Colors.white54, fontSize: 16),
                      ),
                      const SizedBox(height: 16),
                      ElevatedButton.icon(
                        onPressed: () => localService.scanDeviceAudio(),
                        icon: const Icon(LucideIcons.search, size: 18),
                        label: const Text('Scan Device Now'),
                        style: ElevatedButton.styleFrom(
                          backgroundColor: const Color(0xFF22D3EE),
                          foregroundColor: Colors.black,
                        ),
                      ),
                    ],
                  ),
                )
              : ListView.builder(
                  itemCount: localService.localTracks.length,
                  itemBuilder: (context, index) {
                    final track = localService.localTracks[index];
                    return ListTile(
                      leading: const CircleAvatar(
                        backgroundColor: Colors.white10,
                        child: Icon(LucideIcons.fileAudio, color: Color(0xFF22D3EE)),
                      ),
                      title: Text(track.title, style: const TextStyle(color: Colors.white)),
                      subtitle: Text(track.artist, style: const TextStyle(color: Colors.white54, fontSize: 12)),
                      trailing: PopupMenuButton<String>(
                        icon: const Icon(LucideIcons.moreVertical, color: Colors.white70),
                        onSelected: (val) {
                          if (val == 'play') {
                            audioPlayer.playTrack(track, newQueue: localService.localTracks);
                          } else if (val == 'like') {
                            audioPlayer.toggleLike(track.id);
                          } else if (val == 'delete') {
                            _showDeleteDialog(context, localService, track.id, track.title);
                          }
                        },
                        itemBuilder: (context) => [
                          const PopupMenuItem(value: 'play', child: Text('Play')),
                          const PopupMenuItem(value: 'like', child: Text('Like')),
                          const PopupMenuItem(value: 'delete', child: Text('Delete from Library', style: TextStyle(color: Colors.redAccent))),
                        ],
                      ),
                      onTap: () => audioPlayer.playTrack(track, newQueue: localService.localTracks),
                    );
                  },
                ),
    );
  }

  void _showDeleteDialog(BuildContext context, LocalMusicService service, String trackId, String title) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        backgroundColor: const Color(0xFF16161D),
        title: const Text('Delete Song?'),
        content: Text('Are you sure you want to remove "\$title" from your local music library?'),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
          TextButton(
            onPressed: () {
              service.deleteLocalTrack(trackId);
              Navigator.pop(context);
            },
            child: const Text('Delete', style: TextStyle(color: Colors.redAccent)),
          ),
        ],
      ),
    );
  }
}
`
  },
  {
    path: 'android/app/src/main/AndroidManifest.xml',
    name: 'AndroidManifest.xml',
    category: 'android',
    content: `<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.neonvibe.music">

    <!-- Permissions for Background Music Streaming and Device Storage Scanning -->
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.WAKE_LOCK" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />
    <uses-permission android:name="android.permission.READ_MEDIA_AUDIO" />

    <application
        android:label="Neon Vibe"
        android:name="\${applicationName}"
        android:icon="@mipmap/ic_launcher"
        android:usesCleartextTraffic="true">

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:launchMode="singleTop"
            android:theme="@style/LaunchTheme"
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|smallestScreenSize|locale|layoutDirection|fontScale|screenLayout|density|uiMode"
            android:hardwareAccelerated="true"
            android:windowSoftInputMode="adjustResize">
            
            <meta-data
              android:name="io.flutter.embedding.android.NormalTheme"
              android:resource="@style/NormalTheme" />

            <intent-filter>
                <action android:name="android.intent.action.MAIN"/>
                <category android:name="android.intent.category.LAUNCHER"/>
            </intent-filter>
        </activity>

        <!-- Background Audio Playback Service -->
        <service
            android:name="com.ryanheise.just_audio.AudioService"
            android:foregroundServiceType="mediaPlayback"
            android:exported="true">
            <intent-filter>
                <action android:name="android.media.browse.MediaBrowserService" />
            </intent-filter>
        </service>

        <meta-data
            android:name="flutterEmbedding"
            android:value="2" />
    </application>
</manifest>
`
  },
  {
    path: 'ios/Runner/Info.plist',
    name: 'Info.plist',
    category: 'ios',
    content: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>CFBundleDevelopmentRegion</key>
	<string>$(DEVELOPMENT_LANGUAGE)</string>
	<key>CFBundleDisplayName</key>
	<string>Neon Vibe</string>
	<key>CFBundleExecutable</key>
	<string>$(EXECUTABLE_NAME)</string>
	<key>CFBundleIdentifier</key>
	<string>$(PRODUCT_BUNDLE_IDENTIFIER)</string>
	<key>CFBundleInfoDictionaryVersion</key>
	<string>6.0</string>
	<key>CFBundleName</key>
	<string>neon_vibe</string>
	<key>CFBundlePackageType</key>
	<string>APPL</string>
	<key>CFBundleShortVersionString</key>
	<string>$(FLUTTER_BUILD_NAME)</string>
	<key>CFBundleSignature</key>
	<string>????</string>
	<key>CFBundleVersion</key>
	<string>$(FLUTTER_BUILD_NUMBER)</string>
	<key>LSRequiresIPhoneOS</key>
	<true/>
	
	<!-- Background Audio Playback Mode -->
	<key>UIBackgroundModes</key>
	<array>
		<string>audio</string>
		<string>fetch</string>
		<string>remote-notification</string>
	</array>

	<!-- Local Apple Music & Storage Permissions -->
	<key>NSAppleMusicUsageDescription</key>
	<string>Neon Vibe requires access to stream and scan your local music library.</string>

	<key>UILaunchStoryboardName</key>
	<string>LaunchScreen</string>
	<key>UIMainStoryboardFile</key>
	<string>Main</string>
	<key>UISupportedInterfaceOrientations</key>
	<array>
		<string>UIInterfaceOrientationPortrait</string>
	</array>
</dict>
</plist>
`
  }
];
