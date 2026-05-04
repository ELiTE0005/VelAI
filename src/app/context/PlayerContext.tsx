import { createContext, useContext, useState, useEffect, useRef, ReactNode } from 'react';

export interface Track {
  id: number;
  title: string;
  artist: string;
  img: string;
  duration: string;
  audioUrl?: string;
}

interface PlayerContextType {
  currentTrack: Track;
  isPlaying: boolean;
  progress: number;
  currentTime: number;
  duration: number;
  liked: boolean;
  volume: number;
  setPlaying: (v: boolean) => void;
  setProgress: (pct: number) => void;
  setTrack: (t: Track) => void;
  toggleLike: () => void;
  setVolume: (v: number) => void;
}

const defaultTrack: Track = {
  id: 1,
  title: 'Neon Dreams',
  artist: 'NOVA',
  img: 'https://images.unsplash.com/photo-1737302998863-6e7252d55a02?w=400&q=80',
  duration: '3:42',
  audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
};

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [currentTrack, setCurrentTrack] = useState<Track>(defaultTrack);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgressState] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [liked, setLiked] = useState(false);
  const [volume, setVolumeState] = useState(70);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Create the audio element once on mount
  useEffect(() => {
    const audio = new Audio();
    audio.volume = 0.7;
    audio.src = defaultTrack.audioUrl!;
    audioRef.current = audio;

    const onTimeUpdate = () => {
      if (audio.duration > 0) {
        setCurrentTime(audio.currentTime);
        setProgressState((audio.currentTime / audio.duration) * 100);
      }
    };
    const onLoaded = () => setDuration(audio.duration);
    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
      setProgressState(0);
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('ended', onEnded);
      audio.pause();
    };
  }, []);

  // Sync play/pause with audio element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying && audio.src) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  // Sync volume with audio element
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100;
  }, [volume]);

  const setTrack = (t: Track) => {
    const audio = audioRef.current;
    setCurrentTrack(t);
    setCurrentTime(0);
    setProgressState(0);
    setDuration(0);
    setIsPlaying(true);
    if (audio) {
      audio.src = t.audioUrl ?? '';
      if (t.audioUrl) {
        audio.play().catch(() => setIsPlaying(false));
      }
    }
  };

  const setProgress = (pct: number) => {
    const audio = audioRef.current;
    if (audio && audio.duration > 0) {
      audio.currentTime = (pct / 100) * audio.duration;
    }
    setProgressState(pct);
  };

  return (
    <PlayerContext.Provider value={{
      currentTrack,
      isPlaying,
      progress,
      currentTime,
      duration,
      liked,
      volume,
      setPlaying: setIsPlaying,
      setProgress,
      setTrack,
      toggleLike: () => setLiked(v => !v),
      setVolume: setVolumeState,
    }}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider');
  return ctx;
}
