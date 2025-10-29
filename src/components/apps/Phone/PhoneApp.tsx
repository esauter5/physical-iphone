import React, { useState } from 'react';
import TabBar from './components/TabBar';
import Keypad from './components/Keypad';
import Favorites from './components/Favorites';
import Recents from './components/Recents';
import Contacts from './components/Contacts';
import Voicemail from './components/Voicemail';
import './Phone.css';

type TabType = 'favorites' | 'recents' | 'contacts' | 'keypad' | 'voicemail';

interface PhoneAppProps {
  onClose?: () => void;
}

const PhoneApp: React.FC<PhoneAppProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<TabType>('keypad');

  const tabs = [
    { id: 'favorites' as TabType, label: 'Favorites' },
    { id: 'recents' as TabType, label: 'Recents' },
    { id: 'contacts' as TabType, label: 'Contacts' },
    { id: 'keypad' as TabType, label: 'Keypad' },
    { id: 'voicemail' as TabType, label: 'Voicemail' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'favorites':
        return <Favorites />;
      case 'recents':
        return <Recents />;
      case 'contacts':
        return <Contacts />;
      case 'keypad':
        return <Keypad />;
      case 'voicemail':
        return <Voicemail />;
      default:
        return <Keypad />;
    }
  };

  return (
    <div className="phone-screen">
      <div className="phone-app">
        <div className="phone-nav-bar">
          <h1 className="phone-nav-title">Phone</h1>
        </div>
        <div className="phone-content">{renderContent()}</div>
        <TabBar tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
};

export default PhoneApp;

