import React, { useState, useEffect, useRef } from 'react';

const Stopwatch: React.FC = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedTimeRef = useRef<number>(0);

  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = Date.now() - pausedTimeRef.current;
      intervalRef.current = setInterval(() => {
        setTime(Date.now() - startTimeRef.current);
      }, 10);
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
  }, [isRunning]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
    pausedTimeRef.current = time;
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    pausedTimeRef.current = 0;
    setLaps([]);
  };

  const handleLap = () => {
    if (isRunning) {
      setLaps([...laps, time]);
    }
  };

  const formatTime = (milliseconds: number): string => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const ms = Math.floor((milliseconds % 1000) / 10);

    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  const formatLapTime = (milliseconds: number, previousLap: number = 0): string => {
    const lapTime = milliseconds - previousLap;
    return formatTime(lapTime);
  };

  return (
    <div className="stopwatch-container">
      <div className="stopwatch-display">
        <div className="stopwatch-time">{formatTime(time)}</div>
      </div>
      
      <div className="stopwatch-controls">
        {!isRunning ? (
          <>
            <button className="stopwatch-btn stopwatch-reset-btn" onClick={handleReset}>
              Reset
            </button>
            <button className="stopwatch-btn stopwatch-start-btn" onClick={handleStart}>
              Start
            </button>
          </>
        ) : (
          <>
            <button className="stopwatch-btn stopwatch-lap-btn" onClick={handleLap}>
              Lap
            </button>
            <button className="stopwatch-btn stopwatch-pause-btn" onClick={handlePause}>
              Pause
            </button>
          </>
        )}
      </div>

      {laps.length > 0 && (
        <div className="stopwatch-laps">
          <div className="stopwatch-laps-header">Laps</div>
          {laps.map((lap, index) => {
            const previousLap = index > 0 ? laps[index - 1] : 0;
            return (
              <div key={index} className="stopwatch-lap-item">
                <span className="stopwatch-lap-number">Lap {index + 1}</span>
                <span className="stopwatch-lap-time">{formatLapTime(lap, previousLap)}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Stopwatch;

