import {
  MapPin,
  Droplets,
  CloudRain,
  Wind,
  RefreshCw,
  LocateFixed,
  AlertTriangle,
  Sprout,
} from 'lucide-react';
import type { APLocation, Language, WeatherData } from '../types';
import { UI_STRINGS } from '../i18n/strings';
import { WeatherIcon } from '../components/WeatherIcon';
import { describeWeatherCode, formatShortDate } from '../lib/weather';
import { buildWeatherAdvisories } from '../lib/weatherAdvisory';

interface WeatherScreenProps {
  language: Language;
  locations: APLocation[];
  selectedLocation: APLocation;
  weather: WeatherData | null;
  loading: boolean;
  onSelectLocation: (loc: APLocation) => void;
  onUseGps: () => void;
  onRefresh: () => void;
}

export function WeatherScreen({
  language,
  locations,
  selectedLocation,
  weather,
  loading,
  onSelectLocation,
  onUseGps,
  onRefresh,
}: WeatherScreenProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-xl font-extrabold text-earth-900">
            {UI_STRINGS.weather.title[language]}
          </h2>
          <p className="mt-0.5 text-sm text-earth-600">{UI_STRINGS.weather.subtitle[language]}</p>
        </div>
        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-earth-300 bg-white px-3 py-2 text-xs font-bold text-earth-800 hover:bg-farm-50 disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
          {UI_STRINGS.weather.refresh[language]}
        </button>
      </div>

      {/* Location Picker */}
      <div className="rounded-2xl border border-earth-200 bg-white p-4 shadow-card">
        <label
          htmlFor="ap-location-select"
          className="mb-2 flex items-center gap-1.5 text-sm font-bold text-earth-900"
        >
          <MapPin className="h-4 w-4 text-farm-700" aria-hidden="true" />
          {UI_STRINGS.weather.selectLocation[language]}
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <select
            id="ap-location-select"
            value={selectedLocation.id}
            onChange={(e) => {
              const found = locations.find((l) => l.id === e.target.value);
              if (found) onSelectLocation(found);
            }}
            className="min-h-[48px] flex-1 rounded-xl border border-earth-300 bg-earth-50 px-3 text-base font-semibold text-earth-900 focus:border-farm-600 focus:outline-none focus:ring-2 focus:ring-farm-200"
          >
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name[language]} — {loc.district[language]}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={onUseGps}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-farm-700 px-4 py-2 text-sm font-bold text-white hover:bg-farm-800"
          >
            <LocateFixed className="h-4 w-4" aria-hidden="true" />
            {UI_STRINGS.weather.useMyLocation[language]}
          </button>
        </div>
      </div>

      {weather?.isDemoFallback && (
        <div className="flex items-start gap-2 rounded-2xl border border-amber-300 bg-amber-50 p-3 text-xs font-medium text-amber-950">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <span>{UI_STRINGS.weather.demoFallback[language]}</span>
        </div>
      )}

      {/* Current Weather */}
      {weather ? (
        <>
          <section className="rounded-3xl bg-gradient-to-br from-farm-700 to-farm-900 p-5 text-white shadow-card">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-farm-100">
                  {weather.locationName[language]}
                </p>
                <p className="mt-1 text-5xl font-extrabold tracking-tight">
                  {weather.temperature}°C
                </p>
                <p className="mt-1 text-base font-semibold text-farm-50">
                  {describeWeatherCode(weather.weatherCode).label[language]}
                </p>
              </div>
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15 ring-1 ring-white/25">
                <WeatherIcon code={weather.weatherCode} className="h-12 w-12" />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl bg-white/10 p-3 text-center">
                <Droplets className="mx-auto h-5 w-5 text-sky-200" aria-hidden="true" />
                <p className="mt-1 text-lg font-extrabold">{weather.humidity}%</p>
                <p className="text-[11px] font-medium text-farm-100">
                  {UI_STRINGS.weather.humidity[language]}
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 p-3 text-center">
                <CloudRain className="mx-auto h-5 w-5 text-sky-200" aria-hidden="true" />
                <p className="mt-1 text-lg font-extrabold">{weather.rainChance}%</p>
                <p className="text-[11px] font-medium text-farm-100">
                  {UI_STRINGS.weather.rainChance[language]}
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 p-3 text-center">
                <Wind className="mx-auto h-5 w-5 text-farm-100" aria-hidden="true" />
                <p className="mt-1 text-lg font-extrabold">{weather.windSpeed} km/h</p>
                <p className="text-[11px] font-medium text-farm-100">
                  {UI_STRINGS.weather.wind[language]}
                </p>
              </div>
            </div>
          </section>

          {/* Weather-Based Farming Recommendations */}
          <section className="rounded-2xl border border-earth-200 bg-white p-4 shadow-card">
            <h3 className="mb-2.5 flex items-center gap-2 text-base font-bold text-earth-900">
              <Sprout className="h-5 w-5 text-farm-700" aria-hidden="true" />
              {UI_STRINGS.weather.advisoryTitle[language]}
            </h3>
            <div className="space-y-2.5">
              {buildWeatherAdvisories(weather).map((item) => (
                <div
                  key={item.id}
                  className={`rounded-2xl border p-3.5 text-sm ${
                    item.level === 'alert'
                      ? 'border-red-200 bg-red-50 text-red-950'
                      : item.level === 'caution'
                        ? 'border-amber-200 bg-amber-50 text-amber-950'
                        : 'border-farm-200 bg-farm-50 text-farm-950'
                  }`}
                >
                  <p className="font-bold">{item.title[language]}</p>
                  <p className="mt-1 leading-relaxed">{item.advice[language]}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 5-Day Forecast */}
          <section className="rounded-2xl border border-earth-200 bg-white p-4 shadow-card">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-base font-bold text-earth-900">
                {UI_STRINGS.weather.forecastTitle[language]}
              </h3>
              <span className="text-[11px] font-semibold text-earth-500">
                {weather.isDemoFallback
                  ? UI_STRINGS.home.demoDataLabel[language]
                  : UI_STRINGS.weather.liveSource[language]}
              </span>
            </div>

            <div className="divide-y divide-earth-100">
              {weather.daily.map((day, idx) => (
                <div
                  key={day.date}
                  className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-earth-900">
                      {idx === 0
                        ? UI_STRINGS.weather.today[language]
                        : formatShortDate(day.date, language)}
                    </p>
                    <p className="truncate text-xs text-earth-600">
                      {describeWeatherCode(day.weatherCode).label[language]}
                    </p>
                  </div>
                  <WeatherIcon code={day.weatherCode} className="h-7 w-7 shrink-0" />
                  <span className="inline-flex w-14 shrink-0 items-center justify-end gap-1 text-xs font-bold text-sky-700">
                    <CloudRain className="h-3.5 w-3.5" aria-hidden="true" />
                    {day.rainChance}%
                  </span>
                  <span className="w-20 shrink-0 text-right text-sm font-extrabold text-earth-900">
                    {day.tempMax}° <span className="font-medium text-earth-500">/ {day.tempMin}°</span>
                  </span>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : (
        <div className="rounded-2xl border border-earth-200 bg-white p-8 text-center text-sm text-earth-600">
          {UI_STRINGS.weather.loading[language]}
        </div>
      )}
    </div>
  );
}
