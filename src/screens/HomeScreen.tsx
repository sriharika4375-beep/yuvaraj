import {
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Keyboard,
  PhoneCall,
  AlertTriangle,
  CalendarDays,
  Droplets,
  CloudRain,
  ShieldCheck,
  MessageSquareText,
  FileText,
  Sprout,
  Camera,
  Store,
  CloudSun,
} from 'lucide-react';
import type { Language, QuickQuestion, ScreenId, UpdateItem, WeatherData } from '../types';
import { UI_STRINGS } from '../i18n/strings';
import { MicButton } from '../components/MicButton';
import { WeatherIcon } from '../components/WeatherIcon';
import { describeWeatherCode } from '../lib/weather';
import { buildWeatherAdvisories } from '../lib/weatherAdvisory';

interface HomeScreenProps {
  language: Language;
  isListening: boolean;
  speechSupported: boolean;
  speechError: string | null;
  liveTranscript: string;
  quickQuestions: QuickQuestion[];
  weather: WeatherData | null;
  updates: UpdateItem[];
  onMicClick: () => void;
  onQuickQuestion: (q: QuickQuestion) => void;
  onOpenTypeMode: () => void;
  onOpenWeather: () => void;
  onOpenScreen: (screen: ScreenId) => void;
}

export function HomeScreen({
  language,
  isListening,
  speechSupported,
  speechError,
  liveTranscript,
  quickQuestions,
  weather,
  updates,
  onMicClick,
  onQuickQuestion,
  onOpenTypeMode,
  onOpenWeather,
  onOpenScreen,
}: HomeScreenProps) {
  const featureCards: Array<{
    id: ScreenId;
    icon: typeof Sprout;
    title: string;
    desc: string;
    accent: string;
  }> = [
    {
      id: 'assistant',
      icon: MessageSquareText,
      title: UI_STRINGS.features.assistant.title[language],
      desc: UI_STRINGS.features.assistant.desc[language],
      accent: 'bg-farm-100 text-farm-800',
    },
    {
      id: 'schemes',
      icon: FileText,
      title: UI_STRINGS.features.schemes.title[language],
      desc: UI_STRINGS.features.schemes.desc[language],
      accent: 'bg-emerald-100 text-emerald-900',
    },
    {
      id: 'guidance',
      icon: Sprout,
      title: UI_STRINGS.features.guidance.title[language],
      desc: UI_STRINGS.features.guidance.desc[language],
      accent: 'bg-lime-100 text-lime-900',
    },
    {
      id: 'disease',
      icon: Camera,
      title: UI_STRINGS.features.disease.title[language],
      desc: UI_STRINGS.features.disease.desc[language],
      accent: 'bg-amber-100 text-amber-900',
    },
    {
      id: 'market',
      icon: Store,
      title: UI_STRINGS.features.market.title[language],
      desc: UI_STRINGS.features.market.desc[language],
      accent: 'bg-earth-100 text-earth-800',
    },
    {
      id: 'weather',
      icon: CloudSun,
      title: UI_STRINGS.features.weather.title[language],
      desc: UI_STRINGS.features.weather.desc[language],
      accent: 'bg-sky-100 text-sky-900',
    },
  ];

  const topAdvisory = weather ? buildWeatherAdvisories(weather)[0] : null;
  return (
    <div className="space-y-5">
      {/* Hero Voice Card */}
      <section className="rounded-3xl border border-farm-200 bg-gradient-to-b from-white via-farm-50/60 to-farm-50 p-6 text-center shadow-card">
        <h2 className="text-2xl font-extrabold tracking-tight text-farm-900 sm:text-3xl">
          {UI_STRINGS.home.welcome[language]}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-earth-700 sm:text-base">
          {UI_STRINGS.home.subtitle[language]}
        </p>

        <div className="mt-6 flex flex-col items-center">
          <MicButton
            isListening={isListening}
            language={language}
            size="large"
            onClick={onMicClick}
          />
        </div>

        {(isListening || liveTranscript) && (
          <div className="mx-auto mt-4 max-w-md rounded-2xl border border-farm-300 bg-white px-4 py-3 text-left shadow-sm">
            <p className="text-xs font-bold text-farm-700">
              {UI_STRINGS.assistant.transcriptLabel[language]}
            </p>
            <p className="mt-1 text-base font-medium text-earth-900">
              {liveTranscript || '...'}
            </p>
          </div>
        )}

        {(!speechSupported || speechError) && (
          <p className="mx-auto mt-4 max-w-md rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-950">
            {speechError === 'not-allowed' || speechError === 'service-not-allowed'
              ? UI_STRINGS.assistant.micDenied[language]
              : UI_STRINGS.assistant.noSpeechSupport[language]}
          </p>
        )}

        <button
          type="button"
          onClick={onOpenTypeMode}
          className="mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-2xl border border-earth-300 bg-white px-5 py-2.5 text-sm font-bold text-earth-800 shadow-sm transition hover:border-farm-400 hover:bg-farm-50"
        >
          <Keyboard className="h-4 w-4 text-farm-700" aria-hidden="true" />
          {UI_STRINGS.home.typeInstead[language]}
        </button>

        <p className="mt-4 flex items-center justify-center gap-1.5 text-xs font-medium text-earth-600">
          <ShieldCheck className="h-3.5 w-3.5 text-farm-700" aria-hidden="true" />
          {UI_STRINGS.safetyNoteShort[language]}
        </p>
      </section>

      {/* Feature Hub — Separate Cards for Each Feature */}
      <section>
        <h3 className="mb-2.5 px-1 text-base font-bold text-earth-900">
          {UI_STRINGS.features.sectionTitle[language]}
        </h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {featureCards.map(({ id, icon: Icon, title, desc, accent }) => (
            <button
              key={id}
              type="button"
              onClick={() => onOpenScreen(id)}
              className="flex min-h-[124px] flex-col items-start justify-between rounded-2xl border border-earth-200 bg-white p-3.5 text-left shadow-card transition hover:border-farm-400 hover:bg-farm-50/40 active:scale-[0.99]"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${accent}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="mt-2.5">
                <p className="text-sm font-bold leading-snug text-earth-900">{title}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-earth-600">{desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Quick Questions */}
      <section>
        <h3 className="mb-2.5 px-1 text-base font-bold text-earth-900">
          {UI_STRINGS.home.quickQuestionsTitle[language]}
        </h3>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {quickQuestions.map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => onQuickQuestion(q)}
              className="flex min-h-[54px] items-center justify-between gap-2 rounded-2xl border border-earth-200 bg-white px-4 py-3 text-left text-sm font-semibold text-earth-900 shadow-sm transition hover:border-farm-400 hover:bg-farm-50 active:scale-[0.99]"
            >
              <span>{q.label[language]}</span>
              <ArrowRight className="h-4 w-4 shrink-0 text-farm-700" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      {/* Weather Summary Card */}
      <section className="rounded-2xl border border-earth-200 bg-white p-4 shadow-card">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-earth-900">
              {UI_STRINGS.home.weatherSummaryTitle[language]}
            </h3>
            {weather && (
              <p className="text-xs font-medium text-earth-600">
                {weather.locationName[language]}
                {weather.isDemoFallback ? ` • ${UI_STRINGS.home.demoDataLabel[language]}` : ''}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onOpenWeather}
            className="inline-flex min-h-[40px] items-center gap-1 rounded-xl bg-farm-50 px-3 py-1.5 text-xs font-bold text-farm-800 hover:bg-farm-100"
          >
            {UI_STRINGS.home.viewForecast[language]}
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {weather ? (
          <div className="mt-3 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-earth-50 p-3.5">
              <div className="flex items-center gap-3">
                <WeatherIcon code={weather.weatherCode} className="h-10 w-10" />
                <div>
                  <p className="text-2xl font-extrabold text-earth-900">{weather.temperature}°C</p>
                  <p className="text-xs font-semibold text-earth-700">
                    {describeWeatherCode(weather.weatherCode).label[language]}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs font-semibold text-earth-700">
                <span className="inline-flex items-center gap-1">
                  <Droplets className="h-4 w-4 text-sky-600" aria-hidden="true" />
                  {weather.humidity}%
                </span>
                <span className="inline-flex items-center gap-1">
                  <CloudRain className="h-4 w-4 text-farm-700" aria-hidden="true" />
                  {weather.rainChance}%
                </span>
              </div>
            </div>
            {topAdvisory && (
              <div
                className={`rounded-xl px-3 py-2 text-xs font-semibold ${
                  topAdvisory.level === 'alert'
                    ? 'bg-red-50 text-red-900 ring-1 ring-red-200'
                    : topAdvisory.level === 'caution'
                      ? 'bg-amber-50 text-amber-950 ring-1 ring-amber-200'
                      : 'bg-farm-50 text-farm-900 ring-1 ring-farm-200'
                }`}
              >
                {topAdvisory.title[language]}
              </div>
            )}
          </div>
        ) : (
          <p className="mt-2 text-sm text-earth-600">{UI_STRINGS.weather.loading[language]}</p>
        )}
      </section>

      {/* Announcements & Updates */}
      <section>
        <h3 className="mb-2.5 px-1 text-base font-bold text-earth-900">
          {UI_STRINGS.home.updatesTitle[language]}
        </h3>
        <div className="space-y-2.5">
          {updates.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-earth-200 bg-white p-4 shadow-sm"
            >
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                {item.demo && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                    <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                    {UI_STRINGS.home.demoDataLabel[language]}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-xs text-earth-500">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.date}
                </span>
              </div>
              <h4 className="text-sm font-bold text-earth-900">{item.title[language]}</h4>
              <p className="mt-1 text-sm leading-relaxed text-earth-700">{item.summary[language]}</p>
              <div className="mt-2 flex items-center gap-2 text-xs text-farm-700">
                {item.sourceUrl ? (
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold underline underline-offset-2 hover:text-farm-900"
                  >
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    {item.sourceLabel[language]}
                  </a>
                ) : (
                  <span className="font-semibold text-earth-600">{item.sourceLabel[language]}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Helpline Footer Card */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-earth-300 bg-earth-100 p-4">
        <div>
          <p className="text-sm font-bold text-earth-900">
            {UI_STRINGS.home.helplineLabel[language]}
          </p>
          <p className="text-xs text-earth-700">{UI_STRINGS.home.helplineNote[language]}</p>
        </div>
        <a
          href="tel:18001801551"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-farm-700 px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-farm-800"
        >
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          1800-180-1551
        </a>
      </section>
    </div>
  );
}
