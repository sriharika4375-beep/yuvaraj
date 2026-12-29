import type { APLocation, BilingualText, Language, WeatherData } from '../types';

export interface WeatherDescription {
  label: BilingualText;
  icon: 'sun' | 'cloud-sun' | 'cloud' | 'rain' | 'storm' | 'fog';
}

export function describeWeatherCode(code: number): WeatherDescription {
  if (code === 0) {
    return { label: { te: 'స్వచ్ఛమైన ఆకాశం', en: 'Clear sky' }, icon: 'sun' };
  }
  if (code === 1 || code === 2) {
    return { label: { te: 'పాక్షికంగా మేఘావృతం', en: 'Partly cloudy' }, icon: 'cloud-sun' };
  }
  if (code === 3) {
    return { label: { te: 'మేఘావృతం', en: 'Overcast' }, icon: 'cloud' };
  }
  if (code === 45 || code === 48) {
    return { label: { te: 'పొగమంచు', en: 'Foggy' }, icon: 'fog' };
  }
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return { label: { te: 'వర్షం / జల్లులు', en: 'Rain / Showers' }, icon: 'rain' };
  }
  if (code >= 95) {
    return { label: { te: 'ఉరుములతో కూడిన వర్షం', en: 'Thunderstorm' }, icon: 'storm' };
  }
  return { label: { te: 'సాధారణ వాతావరణం', en: 'Fair conditions' }, icon: 'cloud-sun' };
}

function buildDemoFallback(location: APLocation): WeatherData {
  const today = new Date();
  const daily = Array.from({ length: 5 }, (_, idx) => {
    const d = new Date(today);
    d.setDate(today.getDate() + idx);
    const iso = d.toISOString().slice(0, 10);
    return {
      date: iso,
      weatherCode: idx === 2 ? 61 : idx === 1 ? 2 : 0,
      tempMax: 30 + (idx % 3),
      tempMin: 21 + (idx % 2),
      rainChance: idx === 2 ? 60 : idx === 1 ? 25 : 10,
    };
  });

  return {
    locationId: location.id,
    locationName: location.name,
    temperature: 29,
    humidity: 64,
    rainChance: 20,
    windSpeed: 12,
    weatherCode: 1,
    fetchedAt: new Date().toISOString(),
    isDemoFallback: true,
    daily,
  };
}

export async function fetchWeatherForLocation(location: APLocation): Promise<WeatherData> {
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${encodeURIComponent(String(location.lat))}` +
    `&longitude=${encodeURIComponent(String(location.lon))}` +
    `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m` +
    `&hourly=precipitation_probability` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
    `&timezone=Asia%2FKolkata&forecast_days=5`;

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 7000);
    const res = await fetch(url, { signal: controller.signal });
    window.clearTimeout(timer);

    if (!res.ok) {
      throw new Error(`Open-Meteo HTTP ${res.status}`);
    }

    const data = await res.json();
    const dailyTimes: string[] = data.daily?.time ?? [];
    const daily = dailyTimes.slice(0, 5).map((date, idx) => ({
      date,
      weatherCode: Number(data.daily?.weather_code?.[idx] ?? 0),
      tempMax: Math.round(Number(data.daily?.temperature_2m_max?.[idx] ?? 30)),
      tempMin: Math.round(Number(data.daily?.temperature_2m_min?.[idx] ?? 22)),
      rainChance: Math.round(Number(data.daily?.precipitation_probability_max?.[idx] ?? 0)),
    }));

    const rainNow =
      daily[0]?.rainChance ?? Math.round(Number(data.hourly?.precipitation_probability?.[0] ?? 0));

    return {
      locationId: location.id,
      locationName: location.name,
      temperature: Math.round(Number(data.current?.temperature_2m ?? 28)),
      humidity: Math.round(Number(data.current?.relative_humidity_2m ?? 60)),
      rainChance: rainNow,
      windSpeed: Math.round(Number(data.current?.wind_speed_10m ?? 10)),
      weatherCode: Number(data.current?.weather_code ?? 0),
      fetchedAt: new Date().toISOString(),
      isDemoFallback: false,
      daily,
    };
  } catch {
    return buildDemoFallback(location);
  }
}

export function formatShortDate(isoDate: string, lang: Language): string {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  return date.toLocaleDateString(lang === 'te' ? 'te-IN' : 'en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}
