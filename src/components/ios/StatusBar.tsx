import React from 'react';

const StatusBar: React.FC = () => {
  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const [time, setTime] = React.useState(getCurrentTime());

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTime(getCurrentTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="ios-status-bar">
      <div className="ios-status-bar-left">
        <span>{time}</span>
      </div>
      <div className="ios-status-bar-right">
        <span>🔋</span>
        <span>📶</span>
      </div>
    </div>
  );
};

export default StatusBar;

