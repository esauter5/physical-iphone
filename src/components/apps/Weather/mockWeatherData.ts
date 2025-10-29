export interface WeatherData {
  temperature: number;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'partly-cloudy';
  location: string;
}

export const getMockWeatherData = (): WeatherData => {
  return {
    temperature: 72,
    condition: 'sunny',
    location: 'San Francisco, CA',
  };
};

export const getWeatherIcon = (condition: WeatherData['condition']): string => {
  const icons: Record<WeatherData['condition'], string> = {
    sunny: '☀️',
    cloudy: '☁️',
    rainy: '🌧️',
    'partly-cloudy': '⛅',
  };
  return icons[condition];
};

export const getWeatherConditionText = (condition: WeatherData['condition']): string => {
  const texts: Record<WeatherData['condition'], string> = {
    sunny: 'Sunny',
    cloudy: 'Cloudy',
    rainy: 'Rainy',
    'partly-cloudy': 'Partly Cloudy',
  };
  return texts[condition];
};

