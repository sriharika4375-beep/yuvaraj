import { useCallback, useEffect, useState } from 'react';
import type { Language } from '../types';

export function useSpeechSynthesis() {
  const [isSupported] = useState<boolean>(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window,
  );
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupported) return;
    const synth = window.speechSynthesis;

    const loadVoices = () => {
      setVoices(synth.getVoices());
    };

    loadVoices();
    synth.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      synth.removeEventListener?.('voiceschanged', loadVoices);
      synth.cancel();
    };
  }, [isSupported]);

  const hasVoiceFor = useCallback(
    (lang: Language) => {
      if (!isSupported) return false;
      const prefix = lang === 'te' ? 'te' : 'en';
      return voices.some((v) => v.lang.toLowerCase().startsWith(prefix));
    },
    [isSupported, voices],
  );

  const stop = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setSpeakingId(null);
  }, [isSupported]);

  const speak = useCallback(
    (id: string, text: string, lang: Language) => {
      if (!isSupported) return false;
      const synth = window.speechSynthesis;
      synth.cancel();

      // Strip bullet symbols / URLs slightly for cleaner spoken audio
      const cleanText = text
        .replace(/https?:\/\/\S+/g, '')
        .replace(/[•*#]/g, '')
        .replace(/\n+/g, '. ')
        .trim();

      if (!cleanText) return false;

      const utterance = new SpeechSynthesisUtterance(cleanText);
      const targetLang = lang === 'te' ? 'te-IN' : 'en-IN';
      utterance.lang = targetLang;
      utterance.rate = 0.94;
      utterance.pitch = 1;

      const exact = voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase());
      const prefix = voices.find((v) => v.lang.toLowerCase().startsWith(lang));
      if (exact || prefix) {
        utterance.voice = exact || prefix || null;
      }

      utterance.onstart = () => setSpeakingId(id);
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);

      synth.speak(utterance);
      return true;
    },
    [isSupported, voices],
  );

  return {
    isSupported,
    speakingId,
    hasVoiceFor,
    speak,
    stop,
  };
}
