import React from 'react';

const Voicemail: React.FC = () => {
  return (
    <div className="phone-placeholder">
      <div className="phone-placeholder-content">
        <p className="phone-placeholder-title">No Voicemail</p>
        <p className="phone-placeholder-text">
          Your voicemail messages will appear here.
        </p>
      </div>
    </div>
  );
};

export default Voicemail;

