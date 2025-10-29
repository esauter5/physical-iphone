import React, { useState, useRef } from 'react';
import IOSKeyboard from './IOSKeyboard';
import './SafariApp.css';

interface SafariAppProps {
  onClose: () => void;
}

const SafariApp: React.FC<SafariAppProps> = ({ onClose }) => {
  const [history, setHistory] = useState<string[]>(['https://en.wikipedia.org']);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [urlInput, setUrlInput] = useState('https://en.wikipedia.org');
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const currentUrl = history[currentIndex];

  const canGoBack = currentIndex > 0;
  const canGoForward = currentIndex < history.length - 1;

  const navigateToUrl = (url: string) => {
    // Add https:// if no protocol specified
    let finalUrl = url.trim();
    if (!finalUrl.match(/^https?:\/\//i)) {
      // Check if it looks like a domain
      if (finalUrl.includes('.') || finalUrl.startsWith('localhost')) {
        finalUrl = 'https://' + finalUrl;
      } else {
        // Treat as search query
        finalUrl = `https://www.google.com/search?q=${encodeURIComponent(finalUrl)}`;
      }
    }

    setIsLoading(true);
    
    // Update history
    const newHistory = history.slice(0, currentIndex + 1);
    newHistory.push(finalUrl);
    setHistory(newHistory);
    setCurrentIndex(newHistory.length - 1);
    setUrlInput(finalUrl);
  };

  const handleBack = () => {
    if (canGoBack) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      setUrlInput(history[newIndex]);
      setIsLoading(true);
    }
  };

  const handleForward = () => {
    if (canGoForward) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      setUrlInput(history[newIndex]);
      setIsLoading(true);
    }
  };

  const handleRefresh = () => {
    if (iframeRef.current) {
      setIsLoading(true);
      iframeRef.current.src = currentUrl;
    }
  };

  const handleUrlBarClick = () => {
    setShowKeyboard(true);
  };

  const handleKeyboardSubmit = (text: string) => {
    setShowKeyboard(false);
    if (text.trim()) {
      navigateToUrl(text);
    }
  };

  const handleKeyboardCancel = () => {
    setShowKeyboard(false);
    setUrlInput(currentUrl);
  };

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  return (
    <div className="safari-app">
      <div className="safari-nav-bar">
        {/* URL bar with navigation */}
        <div className="safari-url-bar">
          <button
            className="safari-nav-button"
            onClick={handleBack}
            disabled={!canGoBack}
            title="Back"
          >
            ←
          </button>
          <button
            className="safari-nav-button"
            onClick={handleForward}
            disabled={!canGoForward}
            title="Forward"
          >
            →
          </button>
          <div
            className={`safari-url-input-wrapper ${showKeyboard ? 'focused' : ''}`}
            onClick={handleUrlBarClick}
          >
            <span className={`safari-url-text ${!urlInput ? 'placeholder' : ''}`}>
              {urlInput || 'Enter URL or search'}
            </span>
          </div>
          <button
            className="safari-nav-button safari-refresh-button"
            onClick={handleRefresh}
            title="Refresh"
          >
            ↻
          </button>
        </div>
      </div>

      {/* Content area */}
      <div className="safari-content">
        {isLoading && <div className="safari-loading" />}
        <iframe
          ref={iframeRef}
          className="safari-iframe"
          src={currentUrl}
          title="Safari Browser"
          onLoad={handleIframeLoad}
          sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
        />
      </div>

      {/* iOS Keyboard */}
      {showKeyboard && (
        <IOSKeyboard
          initialValue={urlInput}
          onSubmit={handleKeyboardSubmit}
          onCancel={handleKeyboardCancel}
        />
      )}
    </div>
  );
};

export default SafariApp;

