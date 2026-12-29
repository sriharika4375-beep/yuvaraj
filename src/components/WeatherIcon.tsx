import { Sun, CloudSun, Cloud, CloudRain, CloudLightning, CloudFog } from 'lucide-react';
import { describeWeatherCode } from '../lib/weather';

interface WeatherIconProps {
  code: number;
  className?: string;
}

export function WeatherIcon({ code, className = 'h-7 w-7' }: WeatherIconProps) {
  const { icon } = describeWeatherCode(code);
  switch (icon) {
    case 'sun':
      return <Sun className={`${className} text-amber-500`} aria-hidden="true" />;
    case 'cloud-sun':
      return <CloudSun className={`${className} text-amber-600`} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={`${className} text-slate-500`} aria-hidden="true" />;
    case 'rain':
      return <CloudRain className={`${className} text-sky-600`} aria-hidden="true" />;
    case 'storm':
      return <CloudLightning className={`${className} text-indigo-600`} aria-hidden="true" />;
    case 'fog':
      return <CloudFog className={`${className} text-slate-400`} aria-hidden="true" />;
  }
}
