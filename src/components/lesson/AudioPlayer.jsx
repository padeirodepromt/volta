import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw } from 'lucide-react';

export default function AudioPlayer({ audioUrl }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioUrl) return;

    const setAudioData = () => {
      setDuration(audio.duration);
      setCurrentTime(audio.currentTime);
    };
    const setAudioTime = () => setCurrentTime(audio.currentTime);
    
    audio.addEventListener('loadeddata', setAudioData);
    audio.addEventListener('timeupdate', setAudioTime);

    const handleEnded = () => setIsPlaying(false);
    audio.addEventListener('ended', handleEnded);

    return () => {
      if (audio) {
        audio.removeEventListener('loadeddata', setAudioData);
        audio.removeEventListener('timeupdate', setAudioTime);
        audio.removeEventListener('ended', handleEnded);
      }
    };
  }, [audioUrl]);

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio) return;
    const progressBar = e.currentTarget;
    const rect = progressBar.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const seekTime = (x / progressBar.clientWidth) * duration;
    audio.currentTime = seekTime;
  };

  const togglePlayPause = () => {
    if (!audioUrl) return;
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const replay = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
  };

  const formatTime = (timeInSeconds) => {
    if (isNaN(timeInSeconds) || timeInSeconds < 0) return '00:00';
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  if (!audioUrl) {
    return (
        <div className="border-t border-gray-200 mt-6 pt-6 text-center text-gray-500 body-text">
            Áudio da meditação será adicionado em breve.
        </div>
    )
  }

  return (
    <div className="border-t border-gray-200 mt-6 pt-6">
      {audioUrl && <audio ref={audioRef} src={audioUrl} preload="metadata" />}
      <div className="flex items-center gap-4">
        <Button
          onClick={togglePlayPause}
          size="icon"
          variant="ghost"
          className="w-10 h-10 rounded-full hover:bg-gray-200 flex-shrink-0"
        >
          {isPlaying ? <Pause className="w-5 h-5 text-gray-800" /> : <Play className="w-5 h-5 text-gray-800 ml-0.5" />}
        </Button>

        <div 
            className="relative h-1.5 bg-gray-200 rounded-full cursor-pointer group flex-grow" 
            onClick={handleSeek}
        >
            <div className="absolute h-1.5 bg-gray-800 rounded-full" style={{ width: `${progress}%` }}></div>
            <div 
                className="absolute w-3.5 h-3.5 bg-gray-800 rounded-full -top-1 transform -translate-x-1/2 cursor-pointer transition-transform" 
                style={{ left: `${progress}%` }}
            ></div>
        </div>
        
        <span className="body-text text-sm text-gray-500 w-12 text-right">{formatTime(duration)}</span>
      </div>
    </div>
  );
}