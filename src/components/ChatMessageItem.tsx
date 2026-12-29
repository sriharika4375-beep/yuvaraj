import {
  Volume2,
  Square,
  ExternalLink,
  AlertTriangle,
  ShieldAlert,
  PhoneCall,
  CalendarDays,
  Mic,
  Keyboard,
  HelpCircle,
  Sparkles,
  Camera,
} from 'lucide-react';
import type { ChatMessage, Language, SchemeRecord } from '../types';
import { UI_STRINGS } from '../i18n/strings';
import { SchemeSummaryCard } from './SchemeCard';

interface ChatMessageItemProps {
  message: ChatMessage;
  uiLanguage: Language;
  isSpeaking: boolean;
  canSpeak: boolean;
  hasVoiceForMessage: boolean;
  onReplay: (message: ChatMessage) => void;
  onStopAudio: () => void;
  onOpenScheme: (scheme: SchemeRecord) => void;
  onOpenDiseaseTool?: () => void;
}

export function ChatMessageItem({
  message,
  uiLanguage,
  isSpeaking,
  canSpeak,
  hasVoiceForMessage,
  onReplay,
  onStopAudio,
  onOpenScheme,
  onOpenDiseaseTool,
}: ChatMessageItemProps) {
  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <div className="max-w-[88%] rounded-2xl rounded-br-sm bg-farm-700 px-4 py-3 text-white shadow-sm sm:max-w-[78%]">
          <div className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-farm-100">
            {message.inputMethod === 'voice' ? (
              <Mic className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Keyboard className="h-3 w-3" aria-hidden="true" />
            )}
            <span>{message.timestamp}</span>
          </div>
          <p className="whitespace-pre-wrap text-base leading-relaxed">{message.text}</p>
        </div>
      </div>
    );
  }

  const isWarning = message.status === 'sensitive_data_warning';
  const isReferral = message.status === 'crop_health_referral';
  const isUnverified = message.status === 'not_verified';
  const isAiGuidance = message.status === 'ai_guidance';
  const isApiError = message.status === 'api_error';

  const bubbleClasses = isWarning || isApiError
    ? 'border-red-300 bg-red-50'
    : isReferral
      ? 'border-earth-300 bg-earth-100'
      : isUnverified
        ? 'border-amber-300 bg-amber-50'
        : isAiGuidance
          ? 'border-emerald-300 bg-emerald-50/40'
          : 'border-earth-200 bg-white';

  return (
    <div className="flex flex-col items-start gap-2.5">
      <div
        className={`w-full max-w-[94%] rounded-2xl rounded-bl-sm border p-4 shadow-card sm:max-w-[84%] ${bubbleClasses}`}
      >
        <div className="mb-2 flex flex-wrap items-center gap-2">
          {isWarning && (
            <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2.5 py-0.5 text-xs font-bold text-white">
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              {UI_STRINGS.assistant.sensitiveBadge[uiLanguage]}
            </span>
          )}
          {isReferral && (
            <span className="inline-flex items-center gap-1 rounded-full bg-earth-700 px-2.5 py-0.5 text-xs font-bold text-white">
              <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
              {UI_STRINGS.assistant.referralBadge[uiLanguage]}
            </span>
          )}
          {isUnverified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 text-xs font-bold text-earth-900">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {UI_STRINGS.assistant.notVerifiedBadge[uiLanguage]}
            </span>
          )}
          {isAiGuidance && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-bold text-white">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {UI_STRINGS.assistant.aiGuidanceBadge[uiLanguage]}
            </span>
          )}
          {isApiError && (
            <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2.5 py-0.5 text-xs font-bold text-white">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              {UI_STRINGS.assistant.apiErrorBadge[uiLanguage]}
            </span>
          )}
          {message.usedWeatherContext && (
            <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[11px] font-semibold text-sky-900">
              {UI_STRINGS.assistant.weatherAwareBadge[uiLanguage]}
            </span>
          )}
          {message.mode === 'demo' && !isWarning && (
            <span className="rounded-full bg-earth-100 px-2 py-0.5 text-[11px] font-semibold text-earth-700">
              {UI_STRINGS.demoBadge[uiLanguage]}
            </span>
          )}
          {message.isDemoData && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
              <AlertTriangle className="h-3 w-3" aria-hidden="true" />
              {UI_STRINGS.home.demoDataLabel[uiLanguage]}
            </span>
          )}
          <span className="ml-auto text-[11px] text-earth-500">{message.timestamp}</span>
        </div>

        <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-earth-900">
          {message.text}
        </p>

        {isReferral && (
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href="tel:18001801551"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-farm-700 px-4 py-2 text-sm font-bold text-white hover:bg-farm-800"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              {UI_STRINGS.home.helplineLabel[uiLanguage]}: 1800-180-1551
            </a>
            {onOpenDiseaseTool && (
              <button
                type="button"
                onClick={onOpenDiseaseTool}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-farm-700 bg-white px-4 py-2 text-sm font-bold text-farm-800 hover:bg-farm-50"
              >
                <Camera className="h-4 w-4" aria-hidden="true" />
                {UI_STRINGS.assistant.openDiseaseTool[uiLanguage]}
              </button>
            )}
          </div>
        )}

        {(message.sourceUrl || message.lastVerifiedDate) && (
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-earth-200/70 pt-2.5 text-xs text-earth-700">
            {message.sourceUrl && (
              <a
                href={message.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-farm-700 underline underline-offset-2 hover:text-farm-900"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                {message.sourceLabel?.[uiLanguage] ?? UI_STRINGS.assistant.officialSource[uiLanguage]}
              </a>
            )}
            {message.lastVerifiedDate && (
              <span className="inline-flex items-center gap-1">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                {UI_STRINGS.assistant.verifiedDate[uiLanguage]}: {message.lastVerifiedDate}
              </span>
            )}
          </div>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {canSpeak && (
            <button
              type="button"
              onClick={() => (isSpeaking ? onStopAudio() : onReplay(message))}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                isSpeaking
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-farm-100 text-farm-900 hover:bg-farm-200'
              }`}
            >
              {isSpeaking ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  {UI_STRINGS.assistant.stopAudio[uiLanguage]}
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  {UI_STRINGS.assistant.replay[uiLanguage]}
                </>
              )}
            </button>
          )}
          {canSpeak && !hasVoiceForMessage && message.language === 'te' && (
            <span className="text-[11px] font-medium text-amber-800">
              {UI_STRINGS.assistant.noTeluguVoiceNote[uiLanguage]}
            </span>
          )}
        </div>
      </div>

      {message.schemes && message.schemes.length > 0 && (
        <div className="grid w-full max-w-[94%] grid-cols-1 gap-2.5 sm:max-w-[84%] sm:grid-cols-2">
          {message.schemes.map((scheme) => (
            <SchemeSummaryCard
              key={scheme.id}
              scheme={scheme}
              language={uiLanguage}
              onOpen={onOpenScheme}
              compact
            />
          ))}
        </div>
      )}
    </div>
  );
}
