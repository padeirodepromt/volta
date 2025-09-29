import React from 'react';
import { Button } from '@/components/ui/button';

const PlayIcon = () => (
  <div className="w-8 h-8 border-2 border-current rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
    <div 
      style={{
        width: 0,
        height: 0,
        borderTop: '8px solid transparent',
        borderBottom: '8px solid transparent',
        borderLeft: '12px solid currentColor',
        marginLeft: '4px'
      }}
    />
  </div>
);

const PauseIcon = () => (
  <div className="w-8 h-8 border-2 border-current rounded-full flex items-center justify-center gap-1.5 transition-transform group-hover:scale-110">
    <div className="w-1.5 h-4 bg-current" />
    <div className="w-1.5 h-4 bg-current" />
  </div>
);

export default function TheoryAudioPlayer({ audioUrl }) {
  const audioRef = React.useRef(null);
  const [isPlaying, setIsPlaying] = React.useState(false);

  React.useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => setIsPlaying(false);
    audio.addEventListener('ended', handleEnded);

    return () => {
      if (audio) {
        audio.removeEventListener('ended', handleEnded);
      }
    };
  }, [audioUrl]);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  if (!audioUrl) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 my-12">
        <Button
          disabled
          className="w-full h-20 bg-gray-200 text-gray-500 rounded-2xl pixel-font text-xl flex items-center justify-center gap-4"
        >
          <PlayIcon />
          <span>ÁUDIO INDISPONÍVEL</span>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 my-12">
      <audio ref={audioRef} src={audioUrl} preload="metadata" />
      <Button
        onClick={togglePlayPause}
        className="w-full h-20 bg-white border-2 border-gray-800 text-gray-800 rounded-2xl pixel-font text-2xl flex items-center justify-center gap-6 hover:bg-gray-800 hover:text-white group transition-all duration-300"
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
        <span>{isPlaying ? 'PAUSAR AULA' : 'OUVIR AULA'}</span>
      </Button>
    </div>
  );
}