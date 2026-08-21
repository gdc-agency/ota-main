import React from 'react';

export type LogoVariant = 'horizontal' | 'compact' | 'icon-only' | 'reversed' | 'dark' | 'laptop-icon';

interface BrandLogoProps {
  variant?: LogoVariant;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  onClick?: () => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'horizontal',
  className = '',
  size = 'md',
  showSubtitle = false,
  onClick
}) => {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg sm:text-xl',
    lg: 'text-xl sm:text-2xl',
    xl: 'text-2xl sm:text-3xl'
  };

  const isReversed = variant === 'reversed';
  const isDark = variant === 'dark';

  // The Chosen Winning Logo: The Celebrating Scholar Reaching for Star over the Open Academic Book
  // As featured in Logo Mockup Image 1 & 3
  const renderIcon = (customSize?: string) => (
    <div 
      className={`relative flex items-center justify-center shrink-0 rounded-2xl transition-all duration-200 group-hover:scale-105 ${customSize || iconSizes[size]} ${
        isReversed 
          ? 'bg-gradient-to-tr from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-900/40' 
          : isDark
            ? 'bg-slate-900 text-white shadow-md'
            : 'bg-gradient-to-tr from-blue-700 via-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/25'
      }`}
    >
      <svg 
        viewBox="0 0 48 48" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-[78%] h-[78%]"
      >
        {/* Open Book Base Wings */}
        <path 
          d="M8 36C14 31 20 31 24 35C28 31 34 31 40 36V22C34 18 28 18 24 21C20 18 14 18 8 22V36Z" 
          fill="currentColor" 
          fillOpacity="0.2"
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        
        {/* Dynamic V-Scholar Arms Reaching Upwards */}
        <path 
          d="M13 18L24 28L35 18" 
          stroke={isReversed ? '#ffffff' : '#e0f2fe'} 
          strokeWidth="3.2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />

        {/* Scholar Head / Graduation Mortarboard */}
        <path 
          d="M24 10L31 14L24 18L17 14L24 10Z" 
          fill="#fef08a" 
          stroke="currentColor" 
          strokeWidth="1.8" 
          strokeLinejoin="round" 
        />
        
        {/* Graduation Cap Tassel */}
        <path 
          d="M31 14V19" 
          stroke="#fef08a" 
          strokeWidth="1.8" 
          strokeLinecap="round" 
        />

        {/* Top Shining Excellence Star */}
        <path 
          d="M24 3L25.5 6.5L29 7L26.5 9.5L27 13L24 11.2L21 13L21.5 9.5L19 7L22.5 6.5L24 3Z" 
          fill="#38bdf8" 
        />
      </svg>
    </div>
  );

  // Variant: Icon Only
  if (variant === 'icon-only') {
    return (
      <div 
        className={`inline-flex items-center justify-center ${className} ${onClick ? 'cursor-pointer' : ''}`}
        onClick={onClick}
        title="Online Tutors Assist"
      >
        {renderIcon()}
      </div>
    );
  }

  // Variant: Compact Logo
  if (variant === 'compact') {
    return (
      <div 
        className={`inline-flex items-center space-x-2.5 group select-none ${className} ${onClick ? 'cursor-pointer' : ''}`}
        onClick={onClick}
      >
        {renderIcon()}
        <div className="flex flex-col">
          <span className={`font-extrabold tracking-tight font-['Plus_Jakarta_Sans',sans-serif] leading-none ${textSizes[size]} ${
            isReversed ? 'text-white' : 'text-slate-900'
          }`}>
            OTA<span className="text-blue-500">.</span>
          </span>
          <span className={`text-[10px] font-bold tracking-wider uppercase ${isReversed ? 'text-slate-400' : 'text-slate-500'}`}>
            Tutors Assist
          </span>
        </div>
      </div>
    );
  }

  // Default Horizontal Master Logo
  return (
    <div 
      className={`inline-flex items-center space-x-3 group select-none ${className} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      {renderIcon()}
      <div className="flex flex-col justify-center">
        <div className={`font-extrabold tracking-tight leading-none font-['Plus_Jakarta_Sans',sans-serif] ${textSizes[size]}`}>
          <span className={isReversed ? 'text-white' : 'text-[#0B192C]'}>
            Online
          </span>
          <span className="text-blue-600">
            Tutors
          </span>
          <span className={isReversed ? 'text-cyan-300' : 'text-[#0B192C]'}>
            Assist
          </span>
        </div>
        {showSubtitle ? (
          <span className={`text-[11px] font-semibold tracking-wide mt-1 ${
            isReversed ? 'text-cyan-200' : 'text-slate-500'
          }`}>
            Learn Better. Achieve More.
          </span>
        ) : (
          <span className={`text-[10px] font-semibold tracking-wider mt-0.5 ${
            isReversed ? 'text-slate-400' : 'text-slate-500'
          }`}>
            Your Success, Our Commitment
          </span>
        )}
      </div>
    </div>
  );
};
