import React from 'react';
import { Activity } from 'lucide-react';

interface AudioVisualizerProps {
  isPlaying: boolean;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ isPlaying }) => {
  return (
    <div className="relative w-64 h-64 flex items-center justify-center mb-8">
      {/* Technical Reticle / Grid Lines */}
      <div className="absolute inset-0 rounded-full border border-zinc-800 border-dashed opacity-30 animate-[spin_20s_linear_infinite]" />
      <div className="absolute w-[120%] h-[1px] bg-zinc-800/50 top-1/2 left-[-10%]" />
      <div className="absolute h-[120%] w-[1px] bg-zinc-800/50 left-1/2 top-[-10%]" />
      
      {/* Outer Ring - fast pulse expansion when playing */}
      <div 
        className={`
            absolute inset-0 rounded-full bg-tech-accent/10 blur-2xl
            transition-all duration-500
            ${isPlaying ? 'animate-pulse opacity-100 scale-110' : 'opacity-0 scale-75'}
        `} 
      />
      
      {/* Secondary Blob Layer - offset morph */}
      <div 
        className={`
            absolute w-48 h-48 bg-tech-accent/20
            transition-all duration-700 ease-in-out
            mix-blend-screen
            ${isPlaying ? 'animate-morph scale-100' : 'scale-90 rounded-full opacity-20'}
        `}
        style={{ animationDelay: '-2s' }}
      />
      
      {/* Primary Core Blob */}
      <div 
        className={`
            relative w-32 h-32 bg-gradient-to-br from-tech-accent to-blue-600
            shadow-[0_0_50px_rgba(59,130,246,0.4)]
            flex items-center justify-center
            transition-all duration-500 ease-in-out
            ${isPlaying ? 'animate-morph-fast scale-110' : 'scale-100 rounded-full opacity-80'}
        `}
      >
         {/* Texture Overlay */}
         <div className="absolute inset-0 bg-black/10 mix-blend-overlay rounded-[inherit]" />
         
         {/* Icon */}
         <Activity className={`text-white w-12 h-12 opacity-90 transition-all duration-300 ${isPlaying ? 'scale-110' : 'scale-100'}`} />
      </div>

      {/* Status Text */}
      <div className="absolute -bottom-12 font-mono text-[10px] tracking-[0.2em] text-tech-accent/70">
          {isPlaying ? 'SIGNAL_DETECTED // PROCESSING' : 'AWAITING_INPUT'}
      </div>
    </div>
  );
};