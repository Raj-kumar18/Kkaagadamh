import React from 'react';
import { useMagneticHover } from '../../hooks/useMagneticHover';

const MagneticButton = ({ children, onClick, className = '' }) => {
  const magneticRef = useMagneticHover(0.35);

  return (
    <button
      ref={magneticRef}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center bg-[var(--color-copper-hot)] text-[var(--color-white-pure)] overflow-hidden transition-colors hover:bg-[var(--color-copper-mid)] ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:animate-[shimmer_1.5s_infinite]"></div>
    </button>
  );
};

export default MagneticButton;
