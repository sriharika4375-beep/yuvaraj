import { Mic, Square } from 'lucide-react';
import type { Language } from '../types';
import { UI_STRINGS } from '../i18n/strings';

interface MicButtonProps {
  isListening: boolean;
  language: Language;
  size?: 'large' | 'compact';
  disabled?: boolean;
  onClick: () => void;
}

export function MicButton({
  isListening,
  language,
  size = 'large',
  disabled = false,
  onClick,
}: MicButtonProps) {
  if (size === 'compact') {
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-label={isListening ? UI_STRINGS.home.tapToStop[language] : UI_STRINGS.home.tapToSpeak[language]}
        className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition active:scale-95 disabled:opacity-50 ${
          isListening
            ? 'bg-red-600 text-white shadow-md ring-4 ring-red-200'
            : 'bg-farm-700 text-white hover:bg-farm-800 shadow-sm'
        }`}
      >
        {isListening && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl bg-red-500 animate-pulse-ring"
          />
        )}
        {isListening ? (
          <Square className="relative h-5 w-5 fill-current" aria-hidden="true" />
        ) : (
          <Mic className="relative h-6 w-6" aria-hidden="true" />
        )}
      </button>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative flex items-center justify-center">
        {isListening && (
          <>
            <span
              aria-hidden="true"
              className="absolute h-32 w-32 rounded-full bg-red-500/35 animate-pulse-ring"
            />
            <span
              aria-hidden="true"
              className="absolute h-28 w-28 rounded-full bg-farm-500/25 animate-pulse-ring"
            />
          </>
        )}
        <button
          type="button"
          onClick={onClick}
          disabled={disabled}
          aria-label={
            isListening ? UI_STRINGS.home.tapToStop[language] : UI_STRINGS.home.tapToSpeak[language]
          }
          className={`relative flex h-28 w-28 items-center justify-center rounded-full border-4 border-white transition active:scale-95 disabled:opacity-50 ${
            isListening
              ? 'bg-red-600 text-white shadow-xl'
              : 'bg-gradient-to-br from-farm-600 to-farm-800 text-white shadow-mic hover:from-farm-500 hover:to-farm-700'
          }`}
        >
          {isListening ? (
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-1.5 rounded-full bg-white animate-sound-bar-1" />
              <span className="w-1.5 rounded-full bg-white animate-sound-bar-2" />
              <span className="w-1.5 rounded-full bg-white animate-sound-bar-3" />
              <span className="w-1.5 rounded-full bg-white animate-sound-bar-4" />
            </div>
          ) : (
            <Mic className="h-12 w-12" aria-hidden="true" />
          )}
        </button>
      </div>

      <p className="text-center text-base font-bold text-farm-900">
        {isListening ? UI_STRINGS.home.listening[language] : UI_STRINGS.home.tapToSpeak[language]}
      </p>
      {isListening && (
        <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 ring-1 ring-red-200">
          {UI_STRINGS.home.tapToStop[language]}
        </span>
      )}
    </div>
  );
}
