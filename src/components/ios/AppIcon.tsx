import React from 'react';
import type { AppIconProps } from '../../types';

const AppIcon: React.FC<AppIconProps> = ({ app, onClick }) => {
  return (
    <div className="ios-app-icon" onClick={onClick}>
      <div className="ios-app-icon-image">
        {typeof app.icon === 'string' ? app.icon : app.icon}
      </div>
      <div className="ios-app-icon-label">{app.name}</div>
    </div>
  );
};

export default AppIcon;

