import React from 'react';
import AppIcon from './AppIcon';
import type { AppConfig } from '../../types';

interface DockProps {
  apps: AppConfig[];
  onAppClick: (app: AppConfig) => void;
}

const Dock: React.FC<DockProps> = ({ apps, onAppClick }) => {
  return (
    <div className="ios-dock">
      {apps.map((app) => (
        <AppIcon key={app.id} app={app} onClick={() => onAppClick(app)} />
      ))}
    </div>
  );
};

export default Dock;

