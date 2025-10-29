import React, { useState } from 'react';
import './IOSKeyboard.css';

interface IOSKeyboardProps {
  initialValue: string;
  onSubmit: (value: string) => void;
  onCancel: () => void;
}

type KeyboardMode = 'letters' | 'numbers' | 'symbols';

const IOSKeyboard: React.FC<IOSKeyboardProps> = ({ initialValue, onSubmit, onCancel }) => {
  const [text, setText] = useState(initialValue);
  const [mode, setMode] = useState<KeyboardMode>('letters');
  const [shift, setShift] = useState(false);

  const letterKeys = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm']
  ];

  const numberKeys = [
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
    ['-', '/', ':', ';', '(', ')', '$', '&', '@', '"'],
    ['.', ',', '?', '!', "'"]
  ];

  const symbolKeys = [
    ['[', ']', '{', '}', '#', '%', '^', '*', '+', '='],
    ['_', '\\', '|', '~', '<', '>', '€', '£', '¥', '•'],
    ['.', ',', '?', '!', "'"]
  ];

  const handleKeyPress = (key: string) => {
    if (shift && mode === 'letters') {
      setText(text + key.toUpperCase());
      setShift(false);
    } else {
      setText(text + key);
    }
  };

  const handleDelete = () => {
    setText(text.slice(0, -1));
  };

  const handleSpace = () => {
    setText(text + ' ');
  };

  const handleShift = () => {
    setShift(!shift);
  };

  const handleModeSwitch = () => {
    if (mode === 'letters') {
      setMode('numbers');
    } else if (mode === 'numbers') {
      setMode('symbols');
    } else {
      setMode('letters');
    }
    setShift(false);
  };

  const handleDotCom = () => {
    setText(text + '.com');
  };

  const handleGo = () => {
    onSubmit(text);
  };

  const getCurrentKeys = () => {
    switch (mode) {
      case 'numbers':
        return numberKeys;
      case 'symbols':
        return symbolKeys;
      default:
        return letterKeys;
    }
  };

  const getModeButtonLabel = () => {
    if (mode === 'letters') return '123';
    if (mode === 'numbers') return '#+=';
    return 'ABC';
  };

  return (
    <div className="ios-keyboard-overlay">
      <div className="ios-keyboard">
        {/* Top bar with URL display and buttons */}
        <div className="ios-keyboard-top-bar">
          <button className="ios-keyboard-cancel" onClick={onCancel}>
            Cancel
          </button>
          <div className="ios-keyboard-url-display">
            {text || 'Enter URL'}
          </div>
          <button className="ios-keyboard-go" onClick={handleGo}>
            Go
          </button>
        </div>

        {/* Keyboard keys */}
        <div className="ios-keyboard-keys">
          {getCurrentKeys().map((row, rowIndex) => (
            <div key={rowIndex} className="ios-keyboard-row">
              {rowIndex === 2 && mode === 'letters' && (
                <button
                  className={`ios-key ios-key-shift ${shift ? 'active' : ''}`}
                  onClick={handleShift}
                >
                  ⇧
                </button>
              )}
              {row.map((key) => (
                <button
                  key={key}
                  className="ios-key"
                  onClick={() => handleKeyPress(key)}
                >
                  {mode === 'letters' && shift ? key.toUpperCase() : key}
                </button>
              ))}
              {rowIndex === 2 && (
                <button className="ios-key ios-key-delete" onClick={handleDelete}>
                  ⌫
                </button>
              )}
            </div>
          ))}
          
          {/* Bottom row with special keys */}
          <div className="ios-keyboard-row ios-keyboard-bottom-row">
            <button className="ios-key ios-key-mode" onClick={handleModeSwitch}>
              {getModeButtonLabel()}
            </button>
            {mode === 'letters' && (
              <button className="ios-key ios-key-dotcom" onClick={handleDotCom}>
                .com
              </button>
            )}
            <button className="ios-key ios-key-space" onClick={handleSpace}>
              space
            </button>
            {mode === 'letters' ? (
              <button className="ios-key ios-key-dotcom" onClick={() => handleKeyPress('.')}>
                .
              </button>
            ) : (
              <button className="ios-key ios-key-mode" onClick={() => setMode('letters')}>
                ABC
              </button>
            )}
            <button className="ios-key ios-key-go-bottom" onClick={handleGo}>
              Go
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IOSKeyboard;

