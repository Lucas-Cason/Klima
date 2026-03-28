export type WeatherCondition = 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'stormy';

export interface DailyForecast {
  date: string;
  tempMax: number;
  tempMin: number;
  condition: WeatherCondition;
  conditionLabel: string;
}

export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  condition: WeatherCondition;
  conditionLabel: string;
  tempMax: number;
  tempMin: number;
  daily: DailyForecast[];
}

interface GeoResult {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  state?: string;
}

// WMO Weather interpretation codes to our conditions
function wmoToCondition(code: number): { condition: WeatherCondition; label: string } {
  if (code === 0 || code === 1) return { condition: 'sunny', label: 'Céu limpo' };
  if (code === 2) return { condition: 'cloudy', label: 'Parcialmente nublado' };
  if (code === 3) return { condition: 'cloudy', label: 'Nublado' };
  if (code >= 45 && code <= 48) return { condition: 'cloudy', label: 'Nevoeiro' };
  if (code >= 51 && code <= 57) return { condition: 'rainy', label: 'Garoa' };
  if (code >= 61 && code <= 67) return { condition: 'rainy', label: 'Chuva' };
  if (code >= 71 && code <= 77) return { condition: 'snowy', label: 'Neve' };
  if (code >= 80 && code <= 82) return { condition: 'rainy', label: 'Pancadas de chuva' };
  if (code >= 85 && code <= 86) return { condition: 'snowy', label: 'Neve forte' };
  if (code >= 95) return { condition: 'stormy', label: 'Tempestade' };
  return { condition: 'cloudy', label: 'Nublado' };
}

export async function searchCity(query: string): Promise<GeoResult[]> {
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=pt`
  );
  const data = await res.json();
  if (!data.results) return [];
  return data.results.map((r: any) => ({
    name: r.name,
    country: r.country ?? '',
    latitude: r.latitude,
    longitude: r.longitude,
    state: r.admin1 ?? '',
  }));
}

export async function fetchWeather(lat: number, lon: number, cityName: string, country: string): Promise<WeatherData> {
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`
  );
  const data = await res.json();
  const current = data.current;
  const daily = data.daily;
  const { condition, label } = wmoToCondition(current.weather_code);

  const dailyForecasts: DailyForecast[] = daily.time.map((date: string, i: number) => {
    const { condition: dc, label: dl } = wmoToCondition(daily.weather_code[i]);
    return {
      date,
      tempMax: Math.round(daily.temperature_2m_max[i]),
      tempMin: Math.round(daily.temperature_2m_min[i]),
      condition: dc,
      conditionLabel: dl,
    };
  });

  return {
    city: cityName,
    country,
    temperature: Math.round(current.temperature_2m),
    feelsLike: Math.round(current.apparent_temperature),
    humidity: current.relative_humidity_2m,
    windSpeed: Math.round(current.wind_speed_10m),
    condition,
    conditionLabel: label,
    tempMax: Math.round(daily.temperature_2m_max[0]),
    tempMin: Math.round(daily.temperature_2m_min[0]),
    daily: dailyForecasts,
  };
}
