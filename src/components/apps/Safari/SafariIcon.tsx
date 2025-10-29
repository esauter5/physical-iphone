import React from 'react';

const SafariIcon: React.FC = () => {
  return (
    <svg width="100%" height="100%" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="safariBlue" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6FB1FC" />
          <stop offset="50%" stopColor="#4A90E2" />
          <stop offset="100%" stopColor="#2B5F9E" />
        </linearGradient>
        <radialGradient id="compass-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255, 255, 255, 0.3)" />
          <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
        </radialGradient>
      </defs>
      
      {/* Background */}
      <rect width="60" height="60" rx="12" fill="url(#safariBlue)" />
      
      {/* Compass glow */}
      <circle cx="30" cy="30" r="20" fill="url(#compass-glow)" />
      
      {/* Compass circle outline */}
      <circle cx="30" cy="30" r="18" fill="none" stroke="white" strokeWidth="2" opacity="0.9" />
      
      {/* Compass tick marks */}
      <line x1="30" y1="13" x2="30" y2="16" stroke="white" strokeWidth="1.5" opacity="0.8" />
      <line x1="30" y1="44" x2="30" y2="47" stroke="white" strokeWidth="1.5" opacity="0.8" />
      <line x1="47" y1="30" x2="44" y2="30" stroke="white" strokeWidth="1.5" opacity="0.8" />
      <line x1="16" y1="30" x2="13" y2="30" stroke="white" strokeWidth="1.5" opacity="0.8" />
      
      {/* Compass needle - red and white */}
      <g transform="rotate(45 30 30)">
        {/* North (red) part */}
        <path d="M 30 18 L 27 30 L 30 28 L 33 30 Z" fill="#FF3B30" opacity="0.95" />
        {/* South (white) part */}
        <path d="M 30 42 L 33 30 L 30 32 L 27 30 Z" fill="white" opacity="0.95" />
      </g>
      
      {/* Center dot */}
      <circle cx="30" cy="30" r="2" fill="white" opacity="0.9" />
    </svg>
  );
};

export default SafariIcon;

