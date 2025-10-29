import React from 'react';

const MusicIcon: React.FC = () => {
  return (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="musicGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ff6b9d" />
          <stop offset="50%" stopColor="#ff3366" />
          <stop offset="100%" stopColor="#c9184a" />
        </linearGradient>
        <linearGradient id="musicGloss" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(255, 255, 255, 0.4)" />
          <stop offset="50%" stopColor="rgba(255, 255, 255, 0)" />
        </linearGradient>
      </defs>
      
      {/* Background */}
      <rect width="60" height="60" rx="13" fill="url(#musicGradient)" />
      
      {/* Glossy overlay */}
      <rect width="60" height="30" rx="13" fill="url(#musicGloss)" />
      
      {/* Musical note */}
      <g transform="translate(18, 12)">
        <path
          d="M22 8V30C22 32.21 20.21 34 18 34C15.79 34 14 32.21 14 30C14 27.79 15.79 26 18 26C18.73 26 19.41 26.21 20 26.56V12L8 15V32C8 34.21 6.21 36 4 36C1.79 36 0 34.21 0 32C0 29.79 1.79 28 4 28C4.73 28 5.41 28.21 6 28.56V13C6 11.89 6.74 10.93 7.82 10.61L21.82 6.61C23.2 6.21 24.5 7.26 24.5 8.71C24.5 8.71 22 8 22 8Z"
          fill="white"
          fillOpacity="0.95"
        />
      </g>
      
      {/* Subtle inner border */}
      <rect width="60" height="60" rx="13" fill="none" stroke="rgba(0, 0, 0, 0.1)" strokeWidth="0.5" />
    </svg>
  );
};

export default MusicIcon;

