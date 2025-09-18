import { useState, useRef, useEffect } from 'react';

export interface AudioState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isLoading: boolean;
  progress: number;
}

export function useAudio(audioUrl?: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [state, setState] = useState<AudioState>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 1,
    isMuted: false,
    isLoading: false,
    progress: 0,
  });

  useEffect(() => {
    if (!audioUrl) return;

    // Create audio element
    const audio = new Audio(audioUrl);
    audioRef.current = audio;

    setState(prev => ({ ...prev, isLoading: true }));

    const handleLoadedData = () => {
      setState(prev => ({
        ...prev,
        duration: audio.duration,
        isLoading: false,
      }));
    };

    const handleTimeUpdate = () => {
      const currentTime = audio.currentTime;
      const progress = audio.duration > 0 ? currentTime / audio.duration : 0;
      
      setState(prev => ({
        ...prev,
        currentTime,
        progress,
      }));
    };

    const handleEnded = () => {
      setState(prev => ({
        ...prev,
        isPlaying: false,
        currentTime: 0,
        progress: 0,
      }));
    };

    const handleError = () => {
      setState(prev => ({ ...prev, isLoading: false }));
      console.error('Audio failed to load:', audioUrl);
    };

    audio.addEventListener('loadeddata', handleLoadedData);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('loadeddata', handleLoadedData);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.pause();
    };
  }, [audioUrl]);

  const play = async () => {
    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setState(prev => ({ ...prev, isPlaying: true }));
      } catch (error) {
        console.error('Failed to play audio:', error);
        throw error;
      }
    }
  };

  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setState(prev => ({ ...prev, isPlaying: false }));
    }
  };

  const togglePlayPause = () => {
    if (state.isPlaying) {
      pause();
    } else {
      play();
    }
  };

  const seek = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const seekByProgress = (progress: number) => {
    if (audioRef.current && audioRef.current.duration) {
      const time = progress * audioRef.current.duration;
      seek(time);
    }
  };

  const setVolume = (volume: number) => {
    if (audioRef.current) {
      audioRef.current.volume = Math.max(0, Math.min(1, volume));
      setState(prev => ({ ...prev, volume }));
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      const isMuted = !state.isMuted;
      audioRef.current.muted = isMuted;
      setState(prev => ({ ...prev, isMuted }));
    }
  };

  const skipTime = (seconds: number) => {
    if (audioRef.current) {
      const newTime = Math.max(0, Math.min(audioRef.current.duration, audioRef.current.currentTime + seconds));
      seek(newTime);
    }
  };

  return {
    ...state,
    play,
    pause,
    togglePlayPause,
    seek,
    seekByProgress,
    setVolume,
    toggleMute,
    skipTime,
  };
}
