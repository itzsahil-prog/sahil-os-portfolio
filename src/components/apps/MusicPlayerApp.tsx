import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  Volume2,
  VolumeX,
  Heart,
  Plus,
  Music,
  List,
  Radio,
} from 'lucide-react';
import { CyberCard } from '../ui/CyberCard';
import { CyberButton } from '../ui/CyberButton';
import { CyberBadge } from '../ui/CyberBadge';
import { CyberProgress } from '../ui/CyberProgress';

interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  cover: string;
  liked: boolean;
}

const PLAYLIST: Track[] = [
  {
    id: '1',
    title: 'Cyberpunk Dreams',
    artist: 'Neon Beats',
    album: 'Digital Future',
    duration: 243,
    cover: '🎵',
    liked: true,
  },
  {
    id: '2',
    title: 'Code & Coffee',
    artist: 'Dev Sounds',
    album: 'Programming Sessions',
    duration: 198,
    cover: '☕',
    liked: false,
  },
  {
    id: '3',
    title: 'Terminal Vibes',
    artist: 'Tech Rhythm',
    album: 'System Sounds',
    duration: 267,
    cover: '💻',
    liked: true,
  },
  {
    id: '4',
    title: 'React Flow',
    artist: 'Frontend FM',
    album: 'Component Library',
    duration: 221,
    cover: '⚛️',
    liked: false,
  },
  {
    id: '5',
    title: 'TypeScript Jam',
    artist: 'Type Beats',
    album: 'Strongly Typed',
    duration: 189,
    cover: '📘',
    liked: true,
  },
];

export function MusicPlayerApp() {
  const [currentTrack, setCurrentTrack] = useState<Track>(PLAYLIST[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(70);
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState<'off' | 'all' | 'one'>('off');
  const [view, setView] = useState<'player' | 'playlist'>('player');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= currentTrack.duration) {
            handleNext();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, currentTrack]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    const currentIndex = PLAYLIST.findIndex((t) => t.id === currentTrack.id);
    const nextIndex = isShuffled
      ? Math.floor(Math.random() * PLAYLIST.length)
      : (currentIndex + 1) % PLAYLIST.length;
    setCurrentTrack(PLAYLIST[nextIndex]);
    setCurrentTime(0);
  };

  const handlePrevious = () => {
    if (currentTime > 3) {
      setCurrentTime(0);
    } else {
      const currentIndex = PLAYLIST.findIndex((t) => t.id === currentTrack.id);
      const prevIndex = isShuffled
        ? Math.floor(Math.random() * PLAYLIST.length)
        : (currentIndex - 1 + PLAYLIST.length) % PLAYLIST.length;
      setCurrentTrack(PLAYLIST[prevIndex]);
      setCurrentTime(0);
    }
  };

  const handleSeek = (value: number) => {
    setCurrentTime(value);
  };

  const handleVolumeChange = (value: number) => {
    setVolume(value);
    setIsMuted(false);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const toggleRepeat = () => {
    setRepeatMode((prev) => {
      if (prev === 'off') return 'all';
      if (prev === 'all') return 'one';
      return 'off';
    });
  };

  const toggleLike = (trackId: string) => {
    const track = PLAYLIST.find((t) => t.id === trackId);
    if (track) {
      track.liked = !track.liked;
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (currentTime / currentTrack.duration) * 100;

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <Music className="w-6 h-6 text-purple-400" />
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Music Player
          </h1>
        </div>
        <div className="flex gap-2">
          <CyberButton
            variant={view === 'player' ? 'primary' : 'ghost'}
            onClick={() => setView('player')}
            className="gap-2"
          >
            <Radio className="w-4 h-4" />
            Player
          </CyberButton>
          <CyberButton
            variant={view === 'playlist' ? 'primary' : 'ghost'}
            onClick={() => setView('playlist')}
            className="gap-2"
          >
            <List className="w-4 h-4" />
            Playlist
          </CyberButton>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === 'player' ? (
          <motion.div
            key="player"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 flex items-center justify-center p-8"
          >
            <div className="w-full max-w-2xl space-y-8">
              {/* Album Art */}
              <div className="relative mx-auto w-80 h-80">
                <motion.div
                  animate={{
                    rotate: isPlaying ? 360 : 0,
                  }}
                  transition={{
                    duration: 10,
                    repeat: isPlaying ? Infinity : 0,
                    ease: 'linear',
                  }}
                  className="w-full h-full rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 flex items-center justify-center text-9xl shadow-2xl"
                >
                  {currentTrack.cover}
                </motion.div>
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/30 via-pink-500/30 to-cyan-500/30 blur-3xl -z-10" />
              </div>

              {/* Track Info */}
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-white">
                  {currentTrack.title}
                </h2>
                <p className="text-lg text-gray-400">{currentTrack.artist}</p>
                <p className="text-sm text-gray-500">{currentTrack.album}</p>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="relative">
                  <input
                    type="range"
                    min="0"
                    max={currentTrack.duration}
                    value={currentTime}
                    onChange={(e) => handleSeek(Number(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                    style={{
                      background: `linear-gradient(to right, rgb(168 85 247) 0%, rgb(168 85 247) ${progress}%, rgb(55 65 81) ${progress}%, rgb(55 65 81) 100%)`,
                    }}
                  />
                </div>
                <div className="flex justify-between text-sm text-gray-400">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(currentTrack.duration)}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-4">
                <CyberButton
                  variant="ghost"
                  onClick={() => setIsShuffled(!isShuffled)}
                  className={isShuffled ? 'text-purple-400' : ''}
                >
                  <Shuffle className="w-5 h-5" />
                </CyberButton>
                <CyberButton variant="ghost" onClick={handlePrevious}>
                  <SkipBack className="w-6 h-6" />
                </CyberButton>
                <CyberButton
                  variant="primary"
                  onClick={handlePlayPause}
                  className="w-16 h-16 rounded-full"
                >
                  {isPlaying ? (
                    <Pause className="w-8 h-8" />
                  ) : (
                    <Play className="w-8 h-8 ml-1" />
                  )}
                </CyberButton>
                <CyberButton variant="ghost" onClick={handleNext}>
                  <SkipForward className="w-6 h-6" />
                </CyberButton>
                <CyberButton
                  variant="ghost"
                  onClick={toggleRepeat}
                  className={repeatMode !== 'off' ? 'text-purple-400' : ''}
                >
                  <Repeat className="w-5 h-5" />
                  {repeatMode === 'one' && (
                    <span className="absolute -top-1 -right-1 text-[10px] font-bold">
                      1
                    </span>
                  )}
                </CyberButton>
              </div>

              {/* Volume Control */}
              <div className="flex items-center gap-4 max-w-xs mx-auto">
                <button onClick={toggleMute} className="text-gray-400 hover:text-white">
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-5 h-5" />
                  ) : (
                    <Volume2 className="w-5 h-5" />
                  )}
                </button>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                />
                <span className="text-sm text-gray-400 w-10 text-right">
                  {isMuted ? 0 : volume}%
                </span>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="playlist"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent p-6"
          >
            <div className="max-w-4xl mx-auto space-y-3">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white">Queue</h2>
                  <p className="text-sm text-gray-400">{PLAYLIST.length} tracks</p>
                </div>
                <CyberButton variant="primary" className="gap-2">
                  <Plus className="w-4 h-4" />
                  Add Track
                </CyberButton>
              </div>

              {PLAYLIST.map((track, index) => (
                <motion.button
                  key={track.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => {
                    setCurrentTrack(track);
                    setCurrentTime(0);
                    setView('player');
                  }}
                  className={`w-full flex items-center gap-4 p-4 rounded-lg border transition-all ${
                    currentTrack.id === track.id
                      ? 'bg-purple-900/30 border-purple-500'
                      : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
                  }`}
                >
                  <div className="text-4xl">{track.cover}</div>
                  <div className="flex-1 text-left min-w-0">
                    <h3 className="font-semibold text-white truncate">
                      {track.title}
                    </h3>
                    <p className="text-sm text-gray-400 truncate">{track.artist}</p>
                  </div>
                  <span className="text-sm text-gray-500">
                    {formatTime(track.duration)}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLike(track.id);
                    }}
                    className={`p-2 rounded-lg transition-colors ${
                      track.liked
                        ? 'text-pink-500 hover:text-pink-400'
                        : 'text-gray-500 hover:text-pink-500'
                    }`}
                  >
                    <Heart
                      className={`w-5 h-5 ${track.liked ? 'fill-current' : ''}`}
                    />
                  </button>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Now Playing Bar (Mini Player) */}
      {view === 'playlist' && (
        <div className="border-t border-gray-800 bg-gray-900/95 p-4">
          <div className="flex items-center gap-4">
            <div className="text-3xl">{currentTrack.cover}</div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-white text-sm truncate">
                {currentTrack.title}
              </h3>
              <p className="text-xs text-gray-400 truncate">{currentTrack.artist}</p>
            </div>
            <div className="flex items-center gap-2">
              <CyberButton variant="ghost" onClick={handlePrevious} className="p-2">
                <SkipBack className="w-4 h-4" />
              </CyberButton>
              <CyberButton variant="primary" onClick={handlePlayPause} className="p-2">
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </CyberButton>
              <CyberButton variant="ghost" onClick={handleNext} className="p-2">
                <SkipForward className="w-4 h-4" />
              </CyberButton>
            </div>
            <span className="text-sm text-gray-400">
              {formatTime(currentTime)} / {formatTime(currentTrack.duration)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
