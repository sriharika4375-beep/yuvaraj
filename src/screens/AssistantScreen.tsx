import { useEffect, useRef, type FormEvent } from 'react';
import { Send, Trash2, Loader2, ShieldCheck, MessageSquareText } from 'lucide-react';
import type { ChatMessage, Language, QuickQuestion, SchemeRecord } from '../types';
import { UI_STRINGS } from '../i18n/strings';
import { ChatMessageItem } from '../components/ChatMessageItem';
import { MicButton } from '../components/MicButton';

interface AssistantScreenProps {
  language: Language;
  messages: ChatMessage[];
  draftText: string;
  isListening: boolean;
  isThinking: boolean;
  speechSupported: boolean;
  speechError: string | null;
  liveTranscript: string;
  speakingId: string | null;
  canSpeak: boolean;
  hasVoiceFor: (lang: Language) => boolean;
  quickQuestions: QuickQuestion[];
  onDraftChange: (value: string) => void;
  onSubmit: (text: string, method: 'text' | 'voice' | 'quick') => void;
  onMicClick: () => void;
  onReplay: (message: ChatMessage) => void;
  onStopAudio: () => void;
  onClearSession: () => void;
  onOpenScheme: (scheme: SchemeRecord) => void;
  onOpenDiseaseTool: () => void;
}

export function AssistantScreen({
  language,
  messages,
  draftText,
  isListening,
  isThinking,
  speechSupported,
  speechError,
  liveTranscript,
  speakingId,
  canSpeak,
  hasVoiceFor,
  quickQuestions,
  onDraftChange,
  onSubmit,
  onMicClick,
  onReplay,
  onStopAudio,
  onClearSession,
  onOpenScheme,
  onOpenDiseaseTool,
}: AssistantScreenProps) {
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, isThinking]);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = draftText.trim();
    if (!trimmed || isThinking) return;
    onSubmit(trimmed, 'text');
    onDraftChange('');
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-earth-900">
            {UI_STRINGS.assistant.title[language]}
          </h2>
          <p className="flex items-center gap-1 text-xs font-medium text-earth-600">
            <ShieldCheck className="h-3.5 w-3.5 text-farm-700" aria-hidden="true" />
            {UI_STRINGS.safetyNoteShort[language]}
          </p>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={onClearSession}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border border-earth-300 bg-white px-3 py-1.5 text-xs font-bold text-earth-700 hover:bg-earth-100"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            {UI_STRINGS.assistant.clearSession[language]}
          </button>
        )}
      </div>

      {/* Conversation History */}
      <div className="min-h-[300px] space-y-4 rounded-3xl border border-earth-200 bg-earth-100/50 p-4 sm:p-5">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-farm-100 text-farm-700">
              <MessageSquareText className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-earth-900">
              {UI_STRINGS.assistant.emptyTitle[language]}
            </h3>
            <p className="mt-1 max-w-sm text-sm text-earth-600">
              {UI_STRINGS.assistant.emptyHint[language]}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {quickQuestions.slice(0, 4).map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onSubmit(q.query[language], 'quick')}
                  className="min-h-[42px] rounded-full border border-farm-300 bg-white px-4 py-2 text-xs font-bold text-farm-800 shadow-sm hover:bg-farm-50"
                >
                  {q.label[language]}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <ChatMessageItem
              key={msg.id}
              message={msg}
              uiLanguage={language}
              isSpeaking={speakingId === msg.id}
              canSpeak={canSpeak}
              hasVoiceForMessage={hasVoiceFor(msg.language)}
              onReplay={onReplay}
              onStopAudio={onStopAudio}
              onOpenScheme={onOpenScheme}
              onOpenDiseaseTool={onOpenDiseaseTool}
            />
          ))
        )}

        {isThinking && (
          <div className="inline-flex items-center gap-2 rounded-2xl border border-farm-200 bg-white px-4 py-3 text-sm font-semibold text-farm-800 shadow-sm">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            {UI_STRINGS.assistant.thinking[language]}
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Live Transcript Check Box */}
      {(isListening || liveTranscript) && (
        <div className="rounded-2xl border border-farm-400 bg-farm-50 p-3.5 shadow-sm">
          <p className="text-xs font-bold text-farm-800">
            {UI_STRINGS.assistant.transcriptLabel[language]}
          </p>
          <p className="mt-1 text-base font-medium text-earth-900">
            {liveTranscript || UI_STRINGS.home.listening[language]}
          </p>
        </div>
      )}

      {(!speechSupported || speechError) && (
        <p className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-950">
          {speechError === 'not-allowed' || speechError === 'service-not-allowed'
            ? UI_STRINGS.assistant.micDenied[language]
            : UI_STRINGS.assistant.noSpeechSupport[language]}
        </p>
      )}

      {/* Input Bar */}
      <form
        onSubmit={handleFormSubmit}
        className="flex items-center gap-2 rounded-2xl border border-earth-300 bg-white p-2 shadow-card"
      >
        <MicButton
          isListening={isListening}
          language={language}
          size="compact"
          disabled={isThinking}
          onClick={onMicClick}
        />
        <input
          ref={inputRef}
          type="text"
          value={draftText}
          onChange={(e) => onDraftChange(e.target.value)}
          placeholder={UI_STRINGS.assistant.inputPlaceholder[language]}
          className="min-h-[48px] flex-1 bg-transparent px-2 text-base text-earth-900 placeholder:text-earth-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!draftText.trim() || isThinking}
          aria-label={UI_STRINGS.assistant.sendButton[language]}
          className="flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-farm-700 px-4 text-sm font-bold text-white transition hover:bg-farm-800 disabled:bg-earth-200 disabled:text-earth-500"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">{UI_STRINGS.assistant.sendButton[language]}</span>
        </button>
      </form>
    </div>
  );
}
