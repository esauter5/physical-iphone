import React, { useState, useRef, useEffect } from 'react';
import { getMockSong, getNextSong, getPreviousSong, type Song } from './mockMusicData';
import './MusicApp.css';

interface MusicAppProps {
  onClose: () => void;
}

const MusicApp: React.FC<MusicAppProps> = ({ onClose: _onClose }) => {
  const [currentSong, setCurrentSong] = useState<Song>(getMockSong());
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(75);
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState<'off' | 'all' | 'one'>('off');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Initialize audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, []);

  // Update audio source when song changes
  useEffect(() => {
    if (audioRef.current && currentSong.audioUrl) {
      audioRef.current.src = currentSong.audioUrl;
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(err => console.error('Playback error:', err));
      }
    }
  }, [currentSong]);

  // Handle time updates
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => {
      if (repeatMode === 'one') {
        audio.currentTime = 0;
        audio.play();
      } else if (repeatMode === 'all') {
        handleNext();
      } else {
        setIsPlaying(false);
      }
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [repeatMode]);

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  const formatTime = (seconds: number): string => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.error('Playback error:', err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handlePrevious = () => {
    const prevSong = getPreviousSong();
    setCurrentSong(prevSong);
    setIsPlaying(true);
  };

  const handleNext = () => {
    const nextSong = getNextSong();
    setCurrentSong(nextSong);
    setIsPlaying(true);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume / 100;
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current && duration > 0) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const percentage = clickX / rect.width;
      audioRef.current.currentTime = percentage * duration;
    }
  };

  const handleShuffle = () => {
    setIsShuffle(!isShuffle);
  };

  const handleRepeat = () => {
    const modes: Array<'off' | 'all' | 'one'> = ['off', 'all', 'one'];
    const currentIndex = modes.indexOf(repeatMode);
    const nextIndex = (currentIndex + 1) % modes.length;
    setRepeatMode(modes[nextIndex]);
  };

  return (
    <div className="music-screen">
      {/* Hidden audio element for playback */}
      <audio ref={audioRef} preload="metadata" />

      <div className="music-app">
        <div className="music-nav-bar">
          <h1 className="music-nav-title">Now Playing</h1>
        </div>

        <div className="music-content">
          {/* Album Artwork */}
          <div className="music-album-container">
            <div
              className="music-album-art"
              style={{ background: currentSong.albumArt }}
            >
              <div className="music-album-gloss"></div>
            </div>
            <div className="music-album-reflection"
              style={{ background: currentSong.albumArt }}
            ></div>
          </div>

          {/* Song Info */}
          <div className="music-info">
            <div className="music-title">{currentSong.title}</div>
            <div className="music-artist">{currentSong.artist}</div>
            <div className="music-album">{currentSong.album}</div>
          </div>

          {/* Progress Bar */}
          <div className="music-progress-container">
            <div
              className="music-progress-bar"
              onClick={handleProgressClick}
              style={{ cursor: 'pointer' }}
            >
              <div
                className="music-progress-fill"
                style={{ width: `${progressPercentage}%` }}
              ></div>
              <div
                className="music-progress-thumb"
                style={{ left: `${progressPercentage}%` }}
              ></div>
            </div>
            <div className="music-time">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Playback Controls */}
          <div className="music-controls">
            <button 
              className={`music-control-button music-shuffle ${isShuffle ? 'active' : ''}`}
              onClick={handleShuffle}
              aria-label="Shuffle"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>
              </svg>
            </button>
            
            <button 
              className="music-control-button"
              onClick={handlePrevious}
              aria-label="Previous"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
              </svg>
            </button>

            <button 
              className="music-control-button music-play-pause"
              onClick={handlePlayPause}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              )}
            </button>

            <button 
              className="music-control-button"
              onClick={handleNext}
              aria-label="Next"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
              </svg>
            </button>

            <button 
              className={`music-control-button music-repeat ${repeatMode !== 'off' ? 'active' : ''}`}
              onClick={handleRepeat}
              aria-label={`Repeat ${repeatMode}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
              </svg>
              {repeatMode === 'one' && <span className="music-repeat-one">1</span>}
            </button>
          </div>

          {/* Volume Control */}
          <div className="music-volume-container">
            <svg className="music-volume-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 9v6h4l5 5V4L7 9H3z"/>
            </svg>
            
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={handleVolumeChange}
              className="music-volume-slider"
              aria-label="Volume"
            />
            
            <svg className="music-volume-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MusicApp;

