import React, { useState, useEffect, useRef } from 'react';

const Timer: React.FC = () => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 0) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeRemaining]);

  const handleStart = () => {
    if (timeRemaining === 0) {
      const totalSeconds = hours * 3600 + minutes * 60 + seconds;
      if (totalSeconds > 0) {
        setTimeRemaining(totalSeconds);
      }
    }
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleCancel = () => {
    setIsRunning(false);
    setTimeRemaining(0);
    setHours(0);
    setMinutes(0);
    setSeconds(0);
  };

  const formatTime = (totalSeconds: number): string => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    if (h > 0) {
      return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const displayTime = timeRemaining > 0 ? timeRemaining : hours * 3600 + minutes * 60 + seconds;
  const isTimerSet = displayTime > 0;

  return (
    <div className="timer-container">
      <div className="timer-display">
        <div className="timer-time">{formatTime(displayTime)}</div>
        {timeRemaining === 0 && isRunning && (
          <div className="timer-alert">Time's Up!</div>
        )}
      </div>

      {timeRemaining === 0 && (
        <div className="timer-picker">
          <div className="timer-picker-group">
            <div className="timer-picker-input">
              <label>Hours</label>
              <input
                type="number"
                min="0"
                max="23"
                value={hours}
                onChange={(e) => setHours(Math.max(0, Math.min(23, parseInt(e.target.value) || 0)))}
                disabled={isRunning}
              />
            </div>
            <div className="timer-picker-separator">:</div>
            <div className="timer-picker-input">
              <label>Minutes</label>
              <input
                type="number"
                min="0"
                max="59"
                value={minutes}
                onChange={(e) => setMinutes(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
                disabled={isRunning}
              />
            </div>
            <div className="timer-picker-separator">:</div>
            <div className="timer-picker-input">
              <label>Seconds</label>
              <input
                type="number"
                min="0"
                max="59"
                value={seconds}
                onChange={(e) => setSeconds(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
                disabled={isRunning}
              />
            </div>
          </div>
        </div>
      )}

      <div className="timer-controls">
        {isRunning ? (
          <button className="timer-btn timer-pause-btn" onClick={handlePause}>
            Pause
          </button>
        ) : (
          <>
            {isTimerSet && (
              <button className="timer-btn timer-cancel-btn" onClick={handleCancel}>
                Cancel
              </button>
            )}
            <button
              className="timer-btn timer-start-btn"
              onClick={handleStart}
              disabled={!isTimerSet && timeRemaining === 0}
            >
              Start
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Timer;

