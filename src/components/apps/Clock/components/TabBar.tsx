import React from 'react';

type TabType = 'world' | 'alarm' | 'stopwatch' | 'timer';

interface Tab {
  id: TabType;
  label: string;
}

interface TabBarProps {
  tabs: Tab[];
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const TabBar: React.FC<TabBarProps> = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div className="clock-tab-bar">
      <div className="clock-tab-track">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`clock-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            <span className="clock-tab-label">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TabBar;

