import React from 'react';

interface LogoProps {
  variant?: 'full' | 'horizontal' | 'icon-only';
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'hero';
  className?: string;
  showBackgroundTile?: boolean;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  className = '',
  onClick,
}) => {
  const [customLogo, setCustomLogo] = React.useState<string | null>(() => {
    try {
      return localStorage.getItem('scco_custom_logo');
    } catch {
      return null;
    }
  });

  React.useEffect(() => {
    const handleStorage = () => {
      try {
        setCustomLogo(localStorage.getItem('scco_custom_logo'));
      } catch {
        // ignore
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const iconSizes = {
    sm: 'w-7 h-8',
    md: 'w-9 h-10 sm:w-10 sm:h-12',
    lg: 'w-11 h-13 sm:w-13 sm:h-15',
    xl: 'w-16 h-18 sm:w-18 sm:h-20',
    '2xl': 'w-22 h-25 sm:w-26 sm:h-29',
    hero: 'w-20 h-23 sm:w-24 sm:h-28 md:w-28 md:h-32',
  };

  const emblem = (
    <div
      className={`relative flex items-center justify-center shrink-0 bg-transparent overflow-hidden ${iconSizes[size]}`}
    >
      <img
        src={customLogo || '/logo.svg'}
        alt="Salem Canaan Charity Organization Emblem"
        className="w-full h-full object-contain select-none transition-transform duration-300 group-hover:scale-105 filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
        loading="eager"
        decoding="async"
      />
    </div>
  );

  if (variant === 'icon-only') {
    return (
      <div
        id="salem-canaan-emblem"
        onClick={onClick}
        className={`cursor-pointer inline-flex items-center justify-center transition-transform duration-300 hover:scale-[1.03] ${className}`}
        title="Salem Canaan Charity Organization (SCCO)"
      >
        {emblem}
      </div>
    );
  }

  if (variant === 'horizontal') {
    return (
      <div
        id="salem-canaan-logo-horizontal"
        onClick={onClick}
        className={`group flex items-center gap-3.5 sm:gap-4 cursor-pointer select-none transition-transform duration-300 hover:scale-[1.02] ${className}`}
      >
        {emblem}
        <div className="flex flex-col text-left justify-center">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-heading text-xl sm:text-2xl font-extrabold tracking-wide text-white group-hover:text-amber-300 transition-colors drop-shadow-[0_2px_8px_rgba(168,85,247,0.4)]">
              SALEM CANAAN
            </span>
            <span className="text-xs sm:text-sm font-extrabold px-1.5 py-0.5 rounded bg-pink-500/20 text-pink-300 border border-pink-500/30 font-mono tracking-normal">
              SCCO
            </span>
          </div>
          <span className="text-[10px] sm:text-xs tracking-[0.2em] font-bold text-amber-300 uppercase mt-0.5">
            “From Street To Strength!”
          </span>
          <span className="text-[9px] sm:text-[10px] tracking-[0.16em] font-semibold text-slate-300 uppercase">
            TRUST • FAITH • LOVE
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      id="salem-canaan-logo-full"
      onClick={onClick}
      className={`flex flex-col items-center text-center cursor-pointer select-none ${className}`}
    >
      {emblem}
      <div className="mt-4 flex flex-col items-center max-w-lg">
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-wide text-white drop-shadow-[0_4px_16px_rgba(168,85,247,0.5)] leading-tight">
          SALEM CANAAN CHARITY ORGANIZATION
        </h2>
        <span className="text-sm sm:text-base font-bold text-pink-400 font-mono mt-1">
          (SCCO) • REG. NO. 7455
        </span>
        <div className="mt-2 text-sm sm:text-base font-extrabold text-amber-300 tracking-wider italic">
          “From Street To Strength!”
        </div>
        <div className="mt-2 flex items-center gap-2.5 text-xs tracking-[0.25em] font-bold text-slate-300 uppercase">
          <span>TRUST</span>
          <span className="text-pink-400 font-bold">•</span>
          <span>FAITH</span>
          <span className="text-pink-400 font-bold">•</span>
          <span>LOVE</span>
        </div>
      </div>
    </div>
  );
};
