import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { getAyahAudioUrl, RECITERS_LIST } from '../data/reciters';
import { SURAHS_LIST } from '../data/quranMeta';

interface AudioContextType {
  isPlaying: boolean;
  isLoading: boolean;
  currentSurah: number;
  currentAyah: number;
  currentReciter: string;
  playbackSpeed: number;
  repeatMode: 'none' | 'ayah' | 'surah';
  currentTime: number;
  duration: number;
  volume: number;
  error: string | null;
  playAyah: (surah: number, ayah: number, reciterId?: string) => void;
  togglePlayPause: () => void;
  stopAudio: () => void;
  nextAyah: () => void;
  prevAyah: () => void;
  setReciter: (reciterId: string) => void;
  setSpeed: (speed: number) => void;
  setRepeatMode: (mode: 'none' | 'ayah' | 'surah') => void;
  seek: (seconds: number) => void;
  setVolume: (vol: number) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentSurah, setCurrentSurah] = useState<number>(1);
  const [currentAyah, setCurrentAyah] = useState<number>(1);
  const [currentReciter, setCurrentReciter] = useState<string>(() => {
    return localStorage.getItem('app_reciter') || 'alafasy';
  });
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [repeatMode, setRepeatMode] = useState<'none' | 'ayah' | 'surah'>('none');
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolumeState] = useState<number>(1);
  const [error, setError] = useState<string | null>(null);

  // Initialize Audio element once
  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;

    const onPlay = () => {
      setIsPlaying(true);
      setIsLoading(false);
      setError(null);
    };

    const onPause = () => {
      setIsPlaying(false);
    };

    const onWaiting = () => {
      setIsLoading(true);
    };

    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      setDuration(audio.duration || 0);
    };

    const onLoadedMetadata = () => {
      setDuration(audio.duration || 0);
      setIsLoading(false);
    };

    const onError = () => {
      setIsLoading(false);
      setIsPlaying(false);
      setError('تعذر تشغيل المقطع الصوتي، يرجى التحقق من الاتصال بالإنترنت.');
    };

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('error', onError);
    };
  }, []);

  // Handle track ended
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onEnded = () => {
      if (repeatMode === 'ayah') {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } else {
        // Next Ayah
        const surahMeta = SURAHS_LIST.find((s) => s.number === currentSurah);
        const totalAyahs = surahMeta ? surahMeta.ayahsCount : 7;

        if (currentAyah < totalAyahs) {
          playAyah(currentSurah, currentAyah + 1);
        } else if (repeatMode === 'surah') {
          playAyah(currentSurah, 1);
        } else if (currentSurah < 114) {
          // Proceed to next Surah Ayah 1
          playAyah(currentSurah + 1, 1);
        } else {
          setIsPlaying(false);
        }
      }
    };

    audio.addEventListener('ended', onEnded);
    return () => {
      audio.removeEventListener('ended', onEnded);
    };
  }, [currentSurah, currentAyah, repeatMode, currentReciter]);

  const playAyah = (surah: number, ayah: number, reciterId?: string) => {
    const activeReciter = reciterId || currentReciter;
    const url = getAyahAudioUrl(activeReciter, surah, ayah);

    setCurrentSurah(surah);
    setCurrentAyah(ayah);
    setError(null);
    setIsLoading(true);

    if (audioRef.current) {
      audioRef.current.src = url;
      audioRef.current.playbackRate = playbackSpeed;
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsLoading(false);
        })
        .catch((err) => {
          console.warn('Audio playback error:', err);
          setIsLoading(false);
          setIsPlaying(false);
          setError('حدث خطأ أثناء تشغيل التلاوة.');
        });
    }
  };

  const togglePlayPause = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      if (!audioRef.current.src) {
        playAyah(currentSurah, currentAyah);
      } else {
        audioRef.current.play().catch(() => {});
      }
    }
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
  };

  const nextAyah = () => {
    const surahMeta = SURAHS_LIST.find((s) => s.number === currentSurah);
    const totalAyahs = surahMeta ? surahMeta.ayahsCount : 7;

    if (currentAyah < totalAyahs) {
      playAyah(currentSurah, currentAyah + 1);
    } else if (currentSurah < 114) {
      playAyah(currentSurah + 1, 1);
    }
  };

  const prevAyah = () => {
    if (currentAyah > 1) {
      playAyah(currentSurah, currentAyah - 1);
    } else if (currentSurah > 1) {
      const prevSurahMeta = SURAHS_LIST.find((s) => s.number === currentSurah - 1);
      const prevTotal = prevSurahMeta ? prevSurahMeta.ayahsCount : 1;
      playAyah(currentSurah - 1, prevTotal);
    }
  };

  const setReciter = (reciterId: string) => {
    // Persist the selected reciter and immediately start the current ayah
    // with that voice, even when playback was previously stopped.
    setCurrentReciter(reciterId);
    localStorage.setItem('app_reciter', reciterId);
    playAyah(currentSurah, currentAyah, reciterId);
  };

  const setSpeed = (speed: number) => {
    setPlaybackSpeed(speed);
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  };

  const seek = (seconds: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = seconds;
      setCurrentTime(seconds);
    }
  };

  const setVolume = (vol: number) => {
    setVolumeState(vol);
    if (audioRef.current) {
      audioRef.current.volume = vol;
    }
  };

  return (
    <AudioContext.Provider
      value={{
        isPlaying,
        isLoading,
        currentSurah,
        currentAyah,
        currentReciter,
        playbackSpeed,
        repeatMode,
        currentTime,
        duration,
        volume,
        error,
        playAyah,
        togglePlayPause,
        stopAudio,
        nextAyah,
        prevAyah,
        setReciter,
        setSpeed,
        setRepeatMode,
        seek,
        setVolume,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) throw new Error('useAudio must be used within an AudioProvider');
  return context;
};
