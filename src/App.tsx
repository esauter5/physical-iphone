import { useState } from 'react';
import StatusBar from './components/ios/StatusBar';
import HomeScreen from './components/ios/HomeScreen';
import Dock from './components/ios/Dock';
import LockScreen from './components/ios/LockScreen';
import ClockIcon from './components/apps/Clock/ClockIcon';
import ClockApp from './components/apps/Clock/ClockApp';
import CalendarIcon from './components/apps/Calendar/CalendarIcon';
import Calendar from './components/apps/Calendar/Calendar';
import NotesIcon from './components/apps/Notes/NotesIcon';
import NotesApp from './components/apps/Notes/NotesApp';
import WeatherIcon from './components/apps/Weather/WeatherIcon';
import WeatherApp from './components/apps/Weather/WeatherApp';
import MessagesIcon from './components/apps/Messages/MessagesIcon';
import MessagesApp from './components/apps/Messages/MessagesApp';
import PhoneIcon from './components/apps/Phone/PhoneIcon';
import PhoneApp from './components/apps/Phone/PhoneApp';
import MusicIcon from './components/apps/Music/MusicIcon';
import MusicApp from './components/apps/Music/MusicApp';
import SafariIcon from './components/apps/Safari/SafariIcon';
import SafariApp from './components/apps/Safari/SafariApp';
import type { AppConfig } from './types';
import './styles/variables.css';
import './styles/ios6.css';

function App() {
  const [isLocked, setIsLocked] = useState(true);
  const [openApp, setOpenApp] = useState<AppConfig | null>(null);

  const homeApps: AppConfig[] = [
    { id: 'clock', name: 'Clock', icon: <ClockIcon /> },
    { id: 'calendar', name: 'Calendar', icon: <CalendarIcon /> },
    { id: 'notes', name: 'Notes', icon: <NotesIcon /> },
    { id: 'weather', name: 'Weather', icon: <WeatherIcon /> },
  ];

  const dockApps: AppConfig[] = [
    { id: 'phone', name: 'Phone', icon: <PhoneIcon /> },
    { id: 'messages', name: 'Messages', icon: <MessagesIcon /> },
    { id: 'safari', name: 'Safari', icon: <SafariIcon /> },
    { id: 'music', name: 'Music', icon: <MusicIcon /> },
  ];

  const handleAppClick = (app: AppConfig) => {
    setOpenApp(app);
  };

  const closeModal = () => {
    setOpenApp(null);
  };

  const handleUnlock = () => {
    setIsLocked(false);
  };

  const handleLock = () => {
    setIsLocked(true);
    setOpenApp(null);
  };

  const isHome = openApp === null;

  return (
    <div className="ios-device-stage">
      <div className="ios-device-shadow"></div>
      <div className="ios-device-frame">
        <div className="ios-device-bezel">
          <div className="ios-device-top">
            <div className="ios-device-earpiece"></div>
            <div className="ios-device-camera"></div>
          </div>
          <div className="ios-device-screen">
            {isLocked ? (
              <LockScreen onUnlock={handleUnlock} />
            ) : (
              <>
                <div className="ios-status-bar-container">
                  <StatusBar />
                </div>
                <div className="ios-screen-body">
                  {isHome ? (
                    <>
                      <HomeScreen apps={homeApps} onAppClick={handleAppClick} />
                      <Dock apps={dockApps} onAppClick={handleAppClick} />
                    </>
                  ) : (
                    <>
                      {openApp.id === 'calendar' ? (
                        <Calendar onClose={closeModal} />
                      ) : openApp.id === 'clock' ? (
                        <ClockApp onClose={closeModal} />
                      ) : openApp.id === 'notes' ? (
                        <NotesApp onClose={closeModal} />
                      ) : openApp.id === 'weather' ? (
                        <WeatherApp onClose={closeModal} />
                      ) : openApp.id === 'messages' ? (
                        <MessagesApp onClose={closeModal} />
                      ) : openApp.id === 'phone' ? (
                        <PhoneApp onClose={closeModal} />
                      ) : openApp.id === 'safari' ? (
                        <SafariApp onClose={closeModal} />
                      ) : openApp.id === 'music' ? (
                        <MusicApp onClose={closeModal} />
                      ) : (
                        <div className="ios-fullscreen-placeholder">
                          <div className="ios-fullscreen-placeholder-content">
                            <h2>{openApp.name}</h2>
                            <p>This app is coming soon!</p>
                            <button className="ios-modal-button" onClick={closeModal}>
                              Close
                            </button>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </>
            )}
          </div>
          <button 
            className="ios-home-button" 
            onClick={isHome ? handleLock : closeModal}
            disabled={isLocked}
            aria-label="Home"
            title={isHome ? "Press to lock" : "Press to go home"}
          >
            <div className="ios-home-button-indicator"></div>
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
