import React, { useState, useEffect, useRef } from 'react';
import { MediaItem, MediaType } from '../types';
import { Loader2, AlertTriangle } from 'lucide-react';
import { AudioVisualizer } from './ui/AudioVisualizer';

interface MediaPlayerProps {
  item: MediaItem;
  autoPlay?: boolean;
}

export const MediaPlayer: React.FC<MediaPlayerProps> = ({ item, autoPlay = false }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Reset state when item changes
  useEffect(() => {
    setLoading(true);
    setError(null);
    setIsPlaying(false);
  }, [item]);

  useEffect(() => {
    if (!loading && autoPlay) {
      if (item.type === MediaType.LOCAL_VIDEO && videoRef.current) {
        videoRef.current.play().catch(() => console.log("Autoplay blocked"));
      }
      if (item.type === MediaType.LOCAL_AUDIO && audioRef.current) {
        audioRef.current.play().catch(() => console.log("Autoplay blocked"));
      }
    }
  }, [loading, autoPlay, item.type]);

  const handleLoaded = () => setLoading(false);
  const handleError = () => {
    setLoading(false);
    setError("Error loading media resource.");
  };

  if (item.type === MediaType.YOUTUBE) {
    return (
      <div className="w-full h-full relative bg-black flex items-center justify-center overflow-hidden rounded-lg">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-background-surface">
            <Loader2 className="w-8 h-8 text-tech-accent animate-spin" />
          </div>
        )}
        <iframe
          src={`https://www.youtube.com/embed/${getYouTubeID(item.url)}?autoplay=${autoPlay ? 1 : 0}&rel=0&modestbranding=1`}
          title={item.title}
          className="w-full h-full absolute top-0 left-0"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          onLoad={handleLoaded}
        />
      </div>
    );
  }

  if (item.type === MediaType.LOCAL_VIDEO) {
    return (
      <div className="w-full h-full relative bg-black flex items-center justify-center rounded-lg overflow-hidden">
        {error ? (
            <div className="text-tech-error flex flex-col items-center gap-2">
                <AlertTriangle className="w-8 h-8" />
                <span>{error}</span>
            </div>
        ) : (
             <video
                ref={videoRef}
                src={item.url}
                controls
                className="w-full h-full object-contain max-h-[60vh]"
                onLoadedData={handleLoaded}
                onError={handleError}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
            />
        )}
      </div>
    );
  }

  if (item.type === MediaType.LOCAL_AUDIO) {
    return (
      <div className="w-full h-full relative bg-background-surface/50 flex flex-col items-center justify-center rounded-lg p-8 overflow-hidden">
        {error ? (
            <div className="text-tech-error flex flex-col items-center gap-2">
                <AlertTriangle className="w-8 h-8" />
                <span>{error}</span>
            </div>
        ) : (
            <>
                <div className="relative z-10">
                  <AudioVisualizer isPlaying={isPlaying} />
                </div>
                
                <audio
                    ref={audioRef}
                    src={item.url}
                    controls
                    className="w-full max-w-md relative z-20"
                    onLoadedData={handleLoaded}
                    onError={handleError}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                />
            </>
        )}
      </div>
    );
  }

  return null;
};

function getYouTubeID(url: string): string {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : "";
}