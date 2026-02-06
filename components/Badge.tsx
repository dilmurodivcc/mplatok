
import React from 'react';
import { cn } from '../lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'gold' | 'black' | 'white';
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ children, variant = 'gold', className }) => {
  const variants = {
    gold: 'bg-[#D4AF37] text-white',
    black: 'bg-black text-white',
    white: 'bg-white text-black border border-gray-200',
  };

  return (
    <span className={cn(
      "px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-sm",
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};

export default Badge;
