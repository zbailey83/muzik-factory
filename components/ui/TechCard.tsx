import React from 'react';

interface TechCardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
  active?: boolean;
  onClick?: () => void;
}

export const TechCard: React.FC<TechCardProps> = ({ 
  children, 
  className = '', 
  noPadding = false,
  active = false,
  onClick
}) => {
  return (
    <div 
      onClick={onClick}
      className={`
        relative group transition-all duration-300 ease-out
        bg-background-surface/30 backdrop-blur-sm
        border border-dashed 
        ${active ? 'border-tech-accent shadow-[0_0_20px_rgba(59,130,246,0.1)]' : 'border-zinc-700 hover:border-zinc-500'}
        rounded-xl overflow-hidden
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {/* Corner Brackets */}
      <div className={`absolute top-0 left-0 w-3 h-3 border-l-2 border-t-2 rounded-tl-sm transition-colors ${active ? 'border-tech-accent' : 'border-zinc-500 group-hover:border-zinc-300'}`} />
      <div className={`absolute top-0 right-0 w-3 h-3 border-r-2 border-t-2 rounded-tr-sm transition-colors ${active ? 'border-tech-accent' : 'border-zinc-500 group-hover:border-zinc-300'}`} />
      <div className={`absolute bottom-0 left-0 w-3 h-3 border-l-2 border-b-2 rounded-bl-sm transition-colors ${active ? 'border-tech-accent' : 'border-zinc-500 group-hover:border-zinc-300'}`} />
      <div className={`absolute bottom-0 right-0 w-3 h-3 border-r-2 border-b-2 rounded-br-sm transition-colors ${active ? 'border-tech-accent' : 'border-zinc-500 group-hover:border-zinc-300'}`} />
      
      {/* Content */}
      <div className={`${noPadding ? '' : 'p-5'}`}>
        {children}
      </div>
    </div>
  );
};