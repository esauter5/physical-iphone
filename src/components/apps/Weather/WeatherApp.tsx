import React from 'react';
import { getMockWeatherData, getWeatherIcon, getWeatherConditionText } from './mockWeatherData';
import './WeatherApp.css';

interface WeatherAppProps {
  onClose: () => void;
}

const WeatherApp: React.FC<WeatherAppProps> = ({ onClose }) => {
  const weatherData = getMockWeatherData();
  const weatherIcon = getWeatherIcon(weatherData.condition);
  const conditionText = getWeatherConditionText(weatherData.condition);

  return (
    <div className={`weather-app weather-${weatherData.condition}`}>
      <div className="weather-content">
        <div className="weather-card">
          <div className="weather-card-glow" aria-hidden="true"></div>
          <div className="weather-card-body">
            <div className="weather-location">{weatherData.location}</div>
            <div className="weather-divider"></div>
            <div className="weather-icon-large">{weatherIcon}</div>
            <div className="weather-temperature">{weatherData.temperature}°</div>
            <div className="weather-divider weather-divider-light"></div>
            <div className="weather-condition">{conditionText}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherApp;

