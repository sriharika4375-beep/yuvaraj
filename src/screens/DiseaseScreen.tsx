import { useRef, useState, type ChangeEvent } from 'react';
import {
  ArrowLeft,
  Camera,
  Loader2,
  X,
  AlertTriangle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import type { AnswerMode, CropDiagnosisResult, Language } from '../types';
import { UI_STRINGS } from '../i18n/strings';
import { requestCropDiagnosis } from '../lib/apiClient';

interface DiseaseScreenProps {
  language: Language;
  mode: AnswerMode;
  onBackHome: () => void;
}

const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_BYTES = 4 * 1024 * 1024;

export function DiseaseScreen({ language, mode, onBackHome }: DiseaseScreenProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [notConfigured, setNotConfigured] = useState(false);
  const [result, setResult] = useState<CropDiagnosisResult | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setErrorMsg(null);
    setResult(null);
    setNotConfigured(false);

    if (!file) return;
    if (!ALLOWED_TYPES.has(file.type) || file.size > MAX_BYTES) {
      setErrorMsg(UI_STRINGS.disease.invalidFile[language]);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const commaIdx = dataUrl.indexOf(',');
      if (commaIdx === -1) return;
      setPreviewUrl(dataUrl);
      setImageBase64(dataUrl.slice(commaIdx + 1));
      setMimeType(file.type);
    };
    reader.readAsDataURL(file);
  };

  const handleClearImage = () => {
    setPreviewUrl(null);
    setImageBase64(null);
    setMimeType('');
    setResult(null);
    setErrorMsg(null);
    setNotConfigured(false);
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleAnalyze = async () => {
    if (!imageBase64 || !mimeType) return;
    setErrorMsg(null);
    setResult(null);
    setNotConfigured(false);

    if (mode !== 'live_ai') {
      setNotConfigured(true);
      return;
    }

    setLoading(true);
    const res = await requestCropDiagnosis({
      imageBase64,
      mimeType,
      note: note.trim(),
      language,
    });
    setLoading(false);

    if (res.ok) {
      setResult(res.data);
    } else if (res.notConfigured) {
      setNotConfigured(true);
    } else {
      setErrorMsg(res.error);
    }
  };

  const confidenceBadgeColor =
    result?.confidence === 'high'
      ? 'bg-emerald-100 text-emerald-900'
      : result?.confidence === 'medium'
        ? 'bg-amber-100 text-amber-900'
        : 'bg-red-100 text-red-900';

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
          {UI_STRINGS.disease.title[language]}
        </h2>
        <p className="mt-0.5 text-sm text-earth-600">{UI_STRINGS.disease.subtitle[language]}</p>
      </div>

      {/* Live AI status notice when unconfigured */}
      {mode !== 'live_ai' && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <div>
            <p className="font-bold">{UI_STRINGS.disease.notConfiguredTitle[language]}</p>
            <p className="mt-1 leading-relaxed">{UI_STRINGS.disease.notConfiguredBody[language]}</p>
          </div>
        </div>
      )}

      {/* Upload Box */}
      <section className="space-y-3 rounded-2xl border border-earth-200 bg-white p-4 shadow-card">
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          capture="environment"
          onChange={handleFileChange}
          className="hidden"
          id="crop-image-input"
        />

        {!previewUrl ? (
          <label
            htmlFor="crop-image-input"
            className="flex min-h-[190px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-farm-300 bg-farm-50/70 p-6 text-center transition hover:border-farm-500 hover:bg-farm-50"
          >
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-farm-700 text-white shadow-sm">
              <Camera className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="text-base font-bold text-farm-900">
              {UI_STRINGS.disease.uploadTitle[language]}
            </p>
            <p className="mt-1 text-xs text-earth-600">{UI_STRINGS.disease.uploadHint[language]}</p>
          </label>
        ) : (
          <div className="space-y-3">
            <div className="relative overflow-hidden rounded-2xl border border-earth-200 bg-earth-100">
              <img
                src={previewUrl}
                alt="Uploaded crop preview"
                className="max-h-72 w-full object-contain"
              />
              <button
                type="button"
                onClick={handleClearImage}
                aria-label={UI_STRINGS.disease.clearImage[language]}
                className="absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-earth-900/75 text-white hover:bg-earth-900"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div>
              <label
                htmlFor="disease-note"
                className="mb-1 block text-xs font-bold text-earth-800"
              >
                {UI_STRINGS.disease.noteLabel[language]}
              </label>
              <input
                id="disease-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={UI_STRINGS.disease.notePlaceholder[language]}
                className="min-h-[46px] w-full rounded-xl border border-earth-300 bg-earth-50 px-3 text-sm text-earth-900 placeholder:text-earth-400 focus:border-farm-600 focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => void handleAnalyze()}
              disabled={loading}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-farm-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-farm-800 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  {UI_STRINGS.disease.analyzing[language]}
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  {UI_STRINGS.disease.analyzeButton[language]}
                </>
              )}
            </button>
          </div>
        )}
      </section>

      {errorMsg && (
        <div className="rounded-2xl border border-red-300 bg-red-50 p-3.5 text-sm font-medium text-red-900">
          {errorMsg}
        </div>
      )}

      {notConfigured && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          <p className="font-bold">{UI_STRINGS.disease.notConfiguredTitle[language]}</p>
          <p className="mt-1 leading-relaxed">{UI_STRINGS.disease.notConfiguredBody[language]}</p>
        </div>
      )}

      {result && (
        <section className="space-y-3 rounded-2xl border border-earth-200 bg-white p-4 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-earth-500">
                {UI_STRINGS.disease.possibleLabel[language]}
              </p>
              <h3 className="text-lg font-extrabold text-earth-900">{result.possibleCondition}</h3>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${confidenceBadgeColor}`}>
              {UI_STRINGS.disease.confidenceLabel[language]}: {result.confidence.toUpperCase()} (
              {result.confidencePercent}%)
            </span>
          </div>

          {Array.isArray(result.observedSigns) && result.observedSigns.length > 0 && (
            <div className="rounded-xl bg-earth-50 p-3">
              <p className="mb-1.5 text-xs font-bold text-earth-800">
                {UI_STRINGS.disease.observedSigns[language]}
              </p>
              <ul className="space-y-1 text-sm text-earth-800">
                {result.observedSigns.map((sign, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-earth-500" />
                    <span>{sign}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {Array.isArray(result.safeNextSteps) && result.safeNextSteps.length > 0 && (
            <div className="rounded-xl bg-farm-50 p-3">
              <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-farm-900">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {UI_STRINGS.disease.safeSteps[language]}
              </p>
              <ul className="space-y-1 text-sm text-farm-900">
                {result.safeNextSteps.map((step, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-farm-700" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
            <p className="flex items-center gap-1.5 font-bold">
              <ShieldCheck className="h-4 w-4 text-amber-700" aria-hidden="true" />
              {UI_STRINGS.disease.expertBoxTitle[language]}
            </p>
            <p className="mt-1 leading-relaxed">{result.expertVerification}</p>
          </div>
        </section>
      )}

      {/* Mandatory Helpline Card */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-earth-300 bg-earth-100 p-4">
        <div>
          <p className="text-sm font-bold text-earth-900">
            {UI_STRINGS.home.helplineLabel[language]}
          </p>
          <p className="text-xs text-earth-700">{UI_STRINGS.home.helplineNote[language]}</p>
        </div>
        <a
          href="tel:18001801551"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-farm-700 px-4 py-2 text-sm font-bold text-white hover:bg-farm-800"
        >
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          1800-180-1551
        </a>
      </section>
    </div>
  );
}
