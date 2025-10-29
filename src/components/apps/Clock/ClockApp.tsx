import React, { useState } from 'react';
import TabBar from './components/TabBar';
import WorldClock from './components/WorldClock';
import Alarm from './components/Alarm';
import Stopwatch from './components/Stopwatch';
import Timer from './components/Timer';
import './styles/clock.css';

type TabType = 'world' | 'alarm' | 'stopwatch' | 'timer';

interface ClockAppProps {
  onClose?: () => void;
}

const ClockApp: React.FC<ClockAppProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<TabType>('world');

  const tabs = [
    { id: 'world' as TabType, label: 'World Clock' },
    { id: 'alarm' as TabType, label: 'Alarm' },
    { id: 'stopwatch' as TabType, label: 'Stopwatch' },
    { id: 'timer' as TabType, label: 'Timer' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'world':
        return <WorldClock />;
      case 'alarm':
        return <Alarm />;
      case 'stopwatch':
        return <Stopwatch />;
      case 'timer':
        return <Timer />;
      default:
        return <WorldClock />;
    }
  };

  return (
    <div className="clock-screen">
      <div className="clock-app">
        <div className="clock-nav-bar">
          <h1 className="clock-nav-title">Clock</h1>
        </div>
        <div className="clock-content">{renderContent()}</div>
        <TabBar tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
};

export default ClockApp;

