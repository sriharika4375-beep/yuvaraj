import { Sprout, Sparkles, ShieldAlert } from 'lucide-react';
import type { AnswerMode, Language } from '../types';
import { UI_STRINGS } from '../i18n/strings';

interface HeaderProps {
  language: Language;
  mode: AnswerMode;
  onToggleLanguage: (lang: Language) => void;
}

export function Header({ language, mode, onToggleLanguage }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-farm-800/15 bg-farm-700 text-white shadow-sm safe-pt">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
            <Sprout className="h-6 w-6 text-farm-100" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="truncate text-lg font-bold leading-tight tracking-tight">
                {UI_STRINGS.appName[language]}
              </h1>
              <span
                className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  mode === 'live_ai'
                    ? 'bg-emerald-400/25 text-emerald-50 ring-1 ring-emerald-200/40'
                    : 'bg-amber-400/95 text-earth-900'
                }`}
              >
                {mode === 'live_ai' ? (
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <ShieldAlert className="h-3 w-3" aria-hidden="true" />
                )}
                {mode === 'live_ai' ? UI_STRINGS.liveBadge[language] : UI_STRINGS.demoBadge[language]}
              </span>
            </div>
            <p className="truncate text-xs text-farm-100">{UI_STRINGS.appTagline[language]}</p>
          </div>
        </div>

        <div
          className="flex shrink-0 items-center rounded-xl bg-farm-900/45 p-1 ring-1 ring-white/20"
          role="group"
          aria-label="Language selector"
        >
          <button
            type="button"
            onClick={() => onToggleLanguage('te')}
            aria-pressed={language === 'te'}
            className={`min-h-[38px] rounded-lg px-3 text-sm font-bold transition ${
              language === 'te'
                ? 'bg-white text-farm-800 shadow-sm'
                : 'text-farm-50 hover:bg-white/10'
            }`}
          >
            తెలుగు
          </button>
          <button
            type="button"
            onClick={() => onToggleLanguage('en')}
            aria-pressed={language === 'en'}
            className={`min-h-[38px] rounded-lg px-3 text-sm font-bold transition ${
              language === 'en'
                ? 'bg-white text-farm-800 shadow-sm'
                : 'text-farm-50 hover:bg-white/10'
            }`}
          >
            EN
          </button>
        </div>
      </div>

      {mode === 'demo' && (
        <div className="border-t border-white/10 bg-amber-50 px-4 py-1.5 text-center text-xs font-medium text-earth-800">
          {UI_STRINGS.demoBanner[language]}
        </div>
      )}
    </header>
  );
}
