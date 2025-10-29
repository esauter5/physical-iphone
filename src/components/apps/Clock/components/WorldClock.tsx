import React, { useState, useEffect } from 'react';

const WorldClock: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [is24Hour, setIs24Hour] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (date: Date): string => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    if (is24Hour) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    } else {
      const hour12 = hours % 12 || 12;
      const ampm = hours >= 12 ? 'PM' : 'AM';
      return `${hour12.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} ${ampm}`;
    }
  };

  const formatDate = (date: Date): string => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    const day = days[date.getDay()];
    const month = months[date.getMonth()];
    const dayNum = date.getDate();
    const year = date.getFullYear();

    return `${day}, ${month} ${dayNum}, ${year}`;
  };

  return (
    <div className="world-clock">
      <div className="world-clock-display">
        <div className="world-clock-time">{formatTime(currentTime)}</div>
        <div className="world-clock-date">{formatDate(currentTime)}</div>
      </div>
      <div className="world-clock-controls">
        <button
          className={`world-clock-toggle ${is24Hour ? 'active' : ''}`}
          onClick={() => setIs24Hour(!is24Hour)}
        >
          {is24Hour ? '24-Hour' : '12-Hour'}
        </button>
      </div>
    </div>
  );
};

export default WorldClock;

