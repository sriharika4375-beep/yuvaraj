import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Sprout,
  Loader2,
  Sparkles,
  BookOpen,
  Droplets,
  CalendarDays,
  MessageSquareText,
  AlertTriangle,
  Volume2,
  Square,
} from 'lucide-react';
import type {
  AnswerMode,
  APLocation,
  CropGuidanceResult,
  Language,
  Season,
  SoilType,
} from '../types';
import { UI_STRINGS } from '../i18n/strings';
import { getReferenceCropGuidance, SEASON_OPTIONS, SOIL_OPTIONS } from '../data/cropGuidanceRef';
import { requestCropGuidance } from '../lib/apiClient';

interface CropGuidanceScreenProps {
  language: Language;
  mode: AnswerMode;
  locations: APLocation[];
  defaultLocation: APLocation;
  speakingId: string | null;
  canSpeak: boolean;
  onSpeak: (id: string, text: string, lang: Language) => void;
  onStopAudio: () => void;
  onBackHome: () => void;
  onAskAssistant: (question: string) => void;
}

export function CropGuidanceScreen({
  language,
  mode,
  locations,
  defaultLocation,
  speakingId,
  canSpeak,
  onSpeak,
  onStopAudio,
  onBackHome,
  onAskAssistant,
}: CropGuidanceScreenProps) {
  const [selectedLocation, setSelectedLocation] = useState<APLocation>(defaultLocation);
  const [season, setSeason] = useState<Season>('kharif');
  const [soilType, setSoilType] = useState<SoilType>('black');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<CropGuidanceResult | null>(() =>
    getReferenceCropGuidance('kharif', 'black', language),
  );

  useEffect(() => {
    setResult((prev) =>
      prev?.source === 'reference' ? getReferenceCropGuidance(season, soilType, language) : prev,
    );
  }, [language, season, soilType]);

  const handleGetGuidance = async () => {
    setErrorMsg(null);
    if (mode !== 'live_ai') {
      setResult(getReferenceCropGuidance(season, soilType, language));
      return;
    }

    setLoading(true);
    const res = await requestCropGuidance({
      location: `${selectedLocation.name.en} (${selectedLocation.district.en}), Andhra Pradesh`,
      season,
      soilType,
      language,
    });
    setLoading(false);

    if (res.ok) {
      setResult(res.data);
    } else {
      setErrorMsg(
        res.notConfigured
          ? null
          : language === 'te'
            ? `లైవ్ AI లోపం (${res.error}). సాధారణ సూచనలు చూపుతున్నాము.`
            : `Live AI error (${res.error}). Showing general reference instead.`,
      );
      setResult(getReferenceCropGuidance(season, soilType, language));
    }
  };

  const handleSpeakResult = () => {
    if (!result) return;
    if (speakingId === 'crop-guidance') {
      onStopAudio();
      return;
    }
    const cropNames = result.crops.map((c) => c.name).join(', ');
    const text =
      language === 'te'
        ? `${selectedLocation.name.te} కోసం అనువైన పంటలు: ${cropNames}. నేల సూచన: ${result.soilTip}`
        : `Recommended crops for ${selectedLocation.name.en}: ${cropNames}. Soil tip: ${result.soilTip}`;
    onSpeak('crop-guidance', text, language);
  };

  const handleAskFollowup = () => {
    const seasonLabel = SEASON_OPTIONS.find((s) => s.value === season)?.label[language] ?? season;
    const soilLabel = SOIL_OPTIONS.find((s) => s.value === soilType)?.label[language] ?? soilType;
    const question =
      language === 'te'
        ? `${selectedLocation.name.te} ప్రాంతంలో ${seasonLabel} సీజన్‌లో ${soilLabel} నేలకు ఏ పంటలు మరియు సాగు సూచనలు మంచివి?`
        : `Which crops and cultivation practices suit ${soilLabel} in ${selectedLocation.name.en} during ${seasonLabel}?`;
    onAskAssistant(question);
  };

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2 text-sm font-bold text-farm-800 hover:bg-farm-50"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {UI_STRINGS.backHome[language]}
      </button>

      <div>
        <h2 className="text-xl font-extrabold text-earth-900">
          {UI_STRINGS.guidance.title[language]}
        </h2>
        <p className="mt-0.5 text-sm text-earth-600">{UI_STRINGS.guidance.subtitle[language]}</p>
      </div>

      {/* Input Card */}
      <section className="space-y-3 rounded-2xl border border-earth-200 bg-white p-4 shadow-card">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label
              htmlFor="guidance-location"
              className="mb-1.5 block text-xs font-bold text-earth-800"
            >
              {UI_STRINGS.guidance.locationLabel[language]}
            </label>
            <select
              id="guidance-location"
              value={selectedLocation.id}
              onChange={(e) => {
                const found = locations.find((l) => l.id === e.target.value);
                if (found) setSelectedLocation(found);
              }}
              className="min-h-[46px] w-full rounded-xl border border-earth-300 bg-earth-50 px-3 text-sm font-semibold text-earth-900 focus:border-farm-600 focus:outline-none"
            >
              {locations.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.name[language]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="guidance-season"
              className="mb-1.5 block text-xs font-bold text-earth-800"
            >
              {UI_STRINGS.guidance.seasonLabel[language]}
            </label>
            <select
              id="guidance-season"
              value={season}
              onChange={(e) => setSeason(e.target.value as Season)}
              className="min-h-[46px] w-full rounded-xl border border-earth-300 bg-earth-50 px-3 text-sm font-semibold text-earth-900 focus:border-farm-600 focus:outline-none"
            >
              {SEASON_OPTIONS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label[language]} ({s.months[language]})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="guidance-soil"
              className="mb-1.5 block text-xs font-bold text-earth-800"
            >
              {UI_STRINGS.guidance.soilLabel[language]}
            </label>
            <select
              id="guidance-soil"
              value={soilType}
              onChange={(e) => setSoilType(e.target.value as SoilType)}
              className="min-h-[46px] w-full rounded-xl border border-earth-300 bg-earth-50 px-3 text-sm font-semibold text-earth-900 focus:border-farm-600 focus:outline-none"
            >
              {SOIL_OPTIONS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label[language]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void handleGetGuidance()}
          disabled={loading}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-farm-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-farm-800 disabled:opacity-60 sm:w-auto"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              {UI_STRINGS.guidance.loading[language]}
            </>
          ) : (
            <>
              <Sprout className="h-4 w-4" aria-hidden="true" />
              {UI_STRINGS.guidance.getButton[language]}
            </>
          )}
        </button>
      </section>

      {errorMsg && (
        <div className="flex items-start gap-2 rounded-2xl border border-amber-300 bg-amber-50 p-3 text-xs font-medium text-amber-950">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      {result && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                result.source === 'live_ai'
                  ? 'bg-emerald-100 text-emerald-900'
                  : 'bg-amber-100 text-amber-900'
              }`}
            >
              {result.source === 'live_ai' ? (
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {result.source === 'live_ai'
                ? UI_STRINGS.guidance.liveAiBadge[language]
                : UI_STRINGS.guidance.referenceBadge[language]}
            </span>

            <div className="flex items-center gap-2">
              {canSpeak && (
                <button
                  type="button"
                  onClick={handleSpeakResult}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold ${
                    speakingId === 'crop-guidance'
                      ? 'bg-red-600 text-white'
                      : 'bg-farm-100 text-farm-900 hover:bg-farm-200'
                  }`}
                >
                  {speakingId === 'crop-guidance' ? (
                    <>
                      <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                      {UI_STRINGS.assistant.stopAudio[language]}
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                      {UI_STRINGS.assistant.replay[language]}
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          <section>
            <h3 className="mb-2 text-base font-bold text-earth-900">
              {UI_STRINGS.guidance.recommendedCrops[language]}
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {result.crops.map((crop, idx) => (
                <article
                  key={`${crop.name}-${idx}`}
                  className="rounded-2xl border border-earth-200 bg-white p-4 shadow-card"
                >
                  <h4 className="text-base font-bold text-farm-900">{crop.name}</h4>
                  <p className="mt-1 text-sm text-earth-700">{crop.suitability}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-earth-700">
                    <span className="inline-flex items-center gap-1 rounded-full bg-earth-100 px-2.5 py-1">
                      <CalendarDays className="h-3.5 w-3.5 text-farm-700" aria-hidden="true" />
                      {UI_STRINGS.guidance.duration[language]}: {crop.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2.5 py-1 text-sky-900">
                      <Droplets className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                      {UI_STRINGS.guidance.waterNeed[language]}: {crop.waterNeed}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-earth-200 bg-white p-4 shadow-card">
            <h3 className="mb-2.5 text-base font-bold text-earth-900">
              {UI_STRINGS.guidance.cultivationTitle[language]}
            </h3>
            <ol className="space-y-2 text-sm leading-relaxed text-earth-800">
              {result.cultivationSteps.map((step, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-farm-100 text-xs font-bold text-farm-800">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <div className="rounded-2xl border border-farm-200 bg-farm-50 p-4 text-sm text-farm-900">
            <p className="font-bold">{UI_STRINGS.guidance.soilTipTitle[language]}</p>
            <p className="mt-1 leading-relaxed">{result.soilTip}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950">
            <span className="flex-1 leading-relaxed">{result.disclaimer}</span>
            <button
              type="button"
              onClick={handleAskFollowup}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-farm-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-farm-800"
            >
              <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
              {UI_STRINGS.guidance.askFollowup[language]}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
