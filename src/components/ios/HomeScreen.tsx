import React from 'react';
import AppIcon from './AppIcon';
import type { AppConfig } from '../../types';

interface HomeScreenProps {
  apps: AppConfig[];
  onAppClick: (app: AppConfig) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ apps, onAppClick }) => {
  return (
    <div className="ios-icon-grid">
      {apps.map((app) => (
        <AppIcon key={app.id} app={app} onClick={() => onAppClick(app)} />
      ))}
    </div>
  );
};

export default HomeScreen;

