import React from 'react';

interface TechButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  icon?: React.ReactNode;
}

export const TechButton: React.FC<TechButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  icon,
  ...props 
}) => {
  const baseStyles = "font-mono text-sm px-4 py-2 rounded-md transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-1 focus:ring-tech-accent";
  
  const variants = {
    primary: "bg-tech-accent text-white hover:bg-blue-600 shadow-lg shadow-blue-900/20 border border-transparent",
    secondary: "bg-transparent border border-tech-border text-tech-secondary hover:text-tech-primary hover:border-tech-primary hover:bg-white/5",
    danger: "bg-transparent border border-red-900/50 text-red-400 hover:bg-red-900/20 hover:border-red-500",
    ghost: "bg-transparent text-tech-secondary hover:text-tech-primary hover:bg-white/5"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {icon && <span className="w-4 h-4">{icon}</span>}
      {children}
    </button>
  );
};