import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function Logo({ className = '', size = 'md' }: LogoProps) {
  // Dimensions and styling based on size
  const sizes = {
    sm: { height: 'h-8', textTitle: 'text-lg', textSub: 'text-[7px]' },
    md: { height: 'h-12', textTitle: 'text-2xl', textSub: 'text-[9px]' },
    lg: { height: 'h-18', textTitle: 'text-4xl', textSub: 'text-[12px]' },
    xl: { height: 'h-24', textTitle: 'text-6xl', textSub: 'text-[18px]' }
  };

  const currentSize = sizes[size];

  return (
    <div className={`flex flex-col items-center justify-center font-display ${className}`} id="igra-logo-container">
      {/* IGRA Stylized Header */}
      <div className="flex items-baseline relative" id="igra-brand-text">
        {/* Custom IGRA rendering with golden glitter gradients */}
        <span className="font-extrabold tracking-tighter gold-text-gradient select-none" style={{
          fontSize: size === 'xl' ? '5.5rem' : size === 'lg' ? '3.5rem' : size === 'md' ? '2.2rem' : '1.5rem',
          lineHeight: '0.9',
          fontFamily: '"Syne", sans-serif',
          fontWeight: 900
        }}>
          IGRA
        </span>
      </div>
      
      {/* ESSENCE wide spacing */}
      <div className="mt-1" id="igra-essence-text">
        <span className="font-sans font-semibold tracking-[0.45em] text-white uppercase select-none" style={{
          fontSize: size === 'xl' ? '1.1rem' : size === 'lg' ? '0.75rem' : size === 'md' ? '0.55rem' : '0.45rem',
          lineHeight: '1'
        }}>
          ESSENCE
        </span>
      </div>
    </div>
  );
}
