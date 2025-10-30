import React, { useState, useRef, useEffect } from 'react';
import StatusBar from './StatusBar';
import './LockScreen.css';

interface LockScreenProps {
  onUnlock: () => void;
}

const LockScreen: React.FC<LockScreenProps> = ({ onUnlock }) => {
  const [time, setTime] = useState(new Date());
  const [slidePosition, setSlidePosition] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format time
  const formatTime = (date: Date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const minutesStr = minutes < 10 ? '0' + minutes : minutes;
    return { time: `${hours}:${minutesStr}`, ampm };
  };

  // Format date
  const formatDate = (date: Date) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`;
  };

  const { time: timeStr, ampm } = formatTime(time);
  const dateStr = formatDate(time);

  // Handle touch/mouse start
  const handleStart = (clientX: number) => {
    setIsDragging(true);
  };

  // Handle touch/mouse move
  const handleMove = (clientX: number) => {
    if (!isDragging || !containerRef.current) return;

    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const maxSlide = rect.width - 60; // 60px is the slider button width
    
    let newPosition = clientX - rect.left - 30; // 30px is half the button width
    newPosition = Math.max(0, Math.min(newPosition, maxSlide));
    
    setSlidePosition(newPosition);

    // Unlock when slider reaches the end
    if (newPosition >= maxSlide * 0.9) {
      setIsDragging(false);
      onUnlock();
    }
  };

  // Handle touch/mouse end
  const handleEnd = () => {
    setIsDragging(false);
    setSlidePosition(0);
  };

  // Mouse events
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleStart(e.clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    handleEnd();
  };

  // Touch events
  const handleTouchStart = (e: React.TouchEvent) => {
    handleStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    handleEnd();
  };

  // Add/remove global listeners
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleTouchEnd);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isDragging]);

  return (
    <div className="lockscreen">
      <div className="lockscreen-background"></div>
      
      <div className="ios-status-bar-container">
        <StatusBar />
      </div>

      <div className="lockscreen-content">
        <div className="lockscreen-time-container">
          <div className="lockscreen-time">
            {timeStr}
            <span className="lockscreen-ampm">{ampm}</span>
          </div>
          <div className="lockscreen-date">{dateStr}</div>
        </div>

        <div className="lockscreen-slider-container" ref={containerRef}>
          <div className="lockscreen-slider-track">
            <div className="lockscreen-slider-text">
              slide to unlock
            </div>
            <div className="lockscreen-slider-chevrons">
              <span>›</span>
              <span>›</span>
              <span>›</span>
            </div>
          </div>
          
          <div
            ref={sliderRef}
            className={`lockscreen-slider-button ${isDragging ? 'dragging' : ''}`}
            style={{ transform: `translateX(${slidePosition}px)` }}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6z"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LockScreen;

