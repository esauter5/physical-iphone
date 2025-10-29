import React, { useState } from 'react';

const Keypad: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState('');

  const keypadButtons = [
    { digit: '1', letters: '' },
    { digit: '2', letters: 'ABC' },
    { digit: '3', letters: 'DEF' },
    { digit: '4', letters: 'GHI' },
    { digit: '5', letters: 'JKL' },
    { digit: '6', letters: 'MNO' },
    { digit: '7', letters: 'PQRS' },
    { digit: '8', letters: 'TUV' },
    { digit: '9', letters: 'WXYZ' },
    { digit: '*', letters: '' },
    { digit: '0', letters: '+' },
    { digit: '#', letters: '' },
  ];

  const handleDigitPress = (digit: string) => {
    setPhoneNumber((prev) => prev + digit);
  };

  const handleBackspace = () => {
    setPhoneNumber((prev) => prev.slice(0, -1));
  };

  const handleCall = () => {
    if (phoneNumber) {
      alert('Call functionality is not available in this demo');
    }
  };

  return (
    <div className="keypad">
      <div className="keypad-display">
        <div className="keypad-number">{phoneNumber || 'Enter a number'}</div>
        {phoneNumber && (
          <button className="keypad-backspace" onClick={handleBackspace}>
            ⌫
          </button>
        )}
      </div>
      <div className="keypad-buttons">
        {keypadButtons.map((button) => (
          <button
            key={button.digit}
            className="keypad-button"
            onClick={() => handleDigitPress(button.digit)}
          >
            <span className="keypad-digit">{button.digit}</span>
            {button.letters && (
              <span className="keypad-letters">{button.letters}</span>
            )}
          </button>
        ))}
      </div>
      <div className="keypad-call-section">
        <button
          className="keypad-call-button"
          onClick={handleCall}
          disabled={!phoneNumber}
        >
          <span className="keypad-call-icon">📞</span>
        </button>
      </div>
    </div>
  );
};

export default Keypad;

