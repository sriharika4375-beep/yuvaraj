import { useCallback, useEffect, useState } from 'react';
import updatesRaw from './data/updates.json';
import { AP_LOCATIONS } from './data/locations';
import { QUICK_QUESTIONS } from './data/quickQuestions';
import { checkBackendMode, getAssistantAnswer, SCHEMES } from './lib/answerEngine';
import { fetchWeatherForLocation } from './lib/weather';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { SchemeDetailModal } from './components/SchemeCard';
import { HomeScreen } from './screens/HomeScreen';
import { AssistantScreen } from './screens/AssistantScreen';
import { SchemesScreen } from './screens/SchemesScreen';
import { WeatherScreen } from './screens/WeatherScreen';
import { CropGuidanceScreen } from './screens/CropGuidanceScreen';
import { DiseaseScreen } from './screens/DiseaseScreen';
import { MarketPricesScreen } from './screens/MarketPricesScreen';
import type {
  AnswerMode,
  APLocation,
  ChatMessage,
  Language,
  QuickQuestion,
  SchemeRecord,
  ScreenId,
  UpdateItem,
  WeatherData,
} from './types';

const UPDATES = updatesRaw as UpdateItem[];

function makeId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function nowTime(lang: Language): string {
  return new Date().toLocaleTimeString(lang === 'te' ? 'te-IN' : 'en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function findNearestLocation(lat: number, lon: number): APLocation {
  let best = AP_LOCATIONS[0];
  let bestDist = Number.POSITIVE_INFINITY;
  for (const loc of AP_LOCATIONS) {
    const dLat = loc.lat - lat;
    const dLon = loc.lon - lon;
    const dist = dLat * dLat + dLon * dLon;
    if (dist < bestDist) {
      bestDist = dist;
      best = loc;
    }
  }
  return best;
}

export default function App() {
  const [language, setLanguage] = useState<Language>('te');
  const [activeScreen, setActiveScreen] = useState<ScreenId>('home');
  const [mode, setMode] = useState<AnswerMode>('demo');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draftText, setDraftText] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [activeScheme, setActiveScheme] = useState<SchemeRecord | null>(null);

  const [selectedLocation, setSelectedLocation] = useState<APLocation>(AP_LOCATIONS[0]);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);

  const speechSynth = useSpeechSynthesis();

  const loadWeather = useCallback(async (location: APLocation) => {
    setWeatherLoading(true);
    const data = await fetchWeatherForLocation(location);
    setWeather(data);
    setWeatherLoading(false);
  }, []);

  useEffect(() => {
    checkBackendMode().then(setMode);
  }, []);

  useEffect(() => {
    void loadWeather(selectedLocation);
  }, [selectedLocation, loadWeather]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const askQuestion = useCallback(
    async (rawText: string, method: 'text' | 'voice' | 'quick') => {
      const text = rawText.trim();
      if (!text) return;

      speechSynth.stop();
      setActiveScreen('assistant');

      const userMsg: ChatMessage = {
        id: makeId(),
        role: 'user',
        text,
        language,
        inputMethod: method,
        timestamp: nowTime(language),
      };

      setMessages((prev) => [...prev, userMsg]);
      setIsThinking(true);

      const response = await getAssistantAnswer(text, language, mode, weather, messages);

      const assistantMsg: ChatMessage = {
        id: makeId(),
        role: 'assistant',
        text: response.text,
        language,
        timestamp: nowTime(language),
        status: response.status,
        mode: response.mode,
        schemes: response.schemes,
        sourceUrl: response.sourceUrl,
        sourceLabel: response.sourceLabel,
        lastVerifiedDate: response.lastVerifiedDate,
        isDemoData: response.isDemoData,
        usedWeatherContext: response.usedWeatherContext,
      };

      setMessages((prev) => [...prev, assistantMsg]);
      setIsThinking(false);

      // Automatically play spoken reply in the chosen language
      speechSynth.speak(assistantMsg.id, assistantMsg.text, language);
    },
    [language, messages, mode, speechSynth, weather],
  );

  const handleVoiceFinal = useCallback(
    (finalTranscript: string) => {
      void askQuestion(finalTranscript, 'voice');
    },
    [askQuestion],
  );

  const speechRec = useSpeechRecognition(language, handleVoiceFinal);

  const handleMicClick = useCallback(() => {
    speechSynth.stop();
    if (speechRec.isListening) {
      speechRec.stop();
    } else {
      speechRec.start();
    }
  }, [speechRec, speechSynth]);

  const handleToggleLanguage = (nextLang: Language) => {
    if (nextLang === language) return;
    speechRec.stop();
    speechSynth.stop();
    setLanguage(nextLang);
  };

  const handleQuickQuestion = (q: QuickQuestion) => {
    void askQuestion(q.query[language], 'quick');
  };

  const handleAskAboutScheme = (scheme: SchemeRecord) => {
    setActiveScheme(null);
    const query =
      language === 'te'
        ? `${scheme.shortName.te} పథకం అర్హత, పత్రాలు మరియు దరఖాస్తు విధానం చెప్పండి.`
        : `Tell me about ${scheme.shortName.en} eligibility, documents, and how to apply.`;
    void askQuestion(query, 'quick');
  };

  const handleUseGps = () => {
    if (!('geolocation' in navigator)) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nearest = findNearestLocation(pos.coords.latitude, pos.coords.longitude);
        setSelectedLocation(nearest);
      },
      () => {
        // Keep current selection if permission denied or unavailable
      },
      { timeout: 6000 },
    );
  };

  const handleReplay = (msg: ChatMessage) => {
    speechSynth.speak(msg.id, msg.text, msg.language);
  };

  const handleClearSession = () => {
    speechSynth.stop();
    speechRec.reset();
    setMessages([]);
  };

  const navScreen: ScreenId =
    activeScreen === 'guidance' || activeScreen === 'disease' || activeScreen === 'market'
      ? 'home'
      : activeScreen;

  return (
    <div className="min-h-screen bg-earth-50 text-earth-900">
      <Header language={language} mode={mode} onToggleLanguage={handleToggleLanguage} />

      <main className="mx-auto w-full max-w-4xl px-4 pb-28 pt-5">
        {activeScreen === 'home' && (
          <HomeScreen
            language={language}
            isListening={speechRec.isListening}
            speechSupported={speechRec.isSupported}
            speechError={speechRec.errorCode}
            liveTranscript={speechRec.transcript}
            quickQuestions={QUICK_QUESTIONS}
            weather={weather}
            updates={UPDATES}
            onMicClick={handleMicClick}
            onQuickQuestion={handleQuickQuestion}
            onOpenTypeMode={() => setActiveScreen('assistant')}
            onOpenWeather={() => setActiveScreen('weather')}
            onOpenScreen={setActiveScreen}
          />
        )}

        {activeScreen === 'assistant' && (
          <AssistantScreen
            language={language}
            messages={messages}
            draftText={draftText}
            isListening={speechRec.isListening}
            isThinking={isThinking}
            speechSupported={speechRec.isSupported}
            speechError={speechRec.errorCode}
            liveTranscript={speechRec.transcript}
            speakingId={speechSynth.speakingId}
            canSpeak={speechSynth.isSupported}
            hasVoiceFor={speechSynth.hasVoiceFor}
            quickQuestions={QUICK_QUESTIONS}
            onDraftChange={setDraftText}
            onSubmit={askQuestion}
            onMicClick={handleMicClick}
            onReplay={handleReplay}
            onStopAudio={speechSynth.stop}
            onClearSession={handleClearSession}
            onOpenScheme={setActiveScheme}
            onOpenDiseaseTool={() => setActiveScreen('disease')}
          />
        )}

        {activeScreen === 'schemes' && (
          <SchemesScreen
            language={language}
            schemes={SCHEMES}
            onOpenScheme={setActiveScheme}
          />
        )}

        {activeScreen === 'weather' && (
          <WeatherScreen
            language={language}
            locations={AP_LOCATIONS}
            selectedLocation={selectedLocation}
            weather={weather}
            loading={weatherLoading}
            onSelectLocation={setSelectedLocation}
            onUseGps={handleUseGps}
            onRefresh={() => void loadWeather(selectedLocation)}
          />
        )}

        {activeScreen === 'guidance' && (
          <CropGuidanceScreen
            language={language}
            mode={mode}
            locations={AP_LOCATIONS}
            defaultLocation={selectedLocation}
            speakingId={speechSynth.speakingId}
            canSpeak={speechSynth.isSupported}
            onSpeak={speechSynth.speak}
            onStopAudio={speechSynth.stop}
            onBackHome={() => setActiveScreen('home')}
            onAskAssistant={(q) => void askQuestion(q, 'quick')}
          />
        )}

        {activeScreen === 'disease' && (
          <DiseaseScreen
            language={language}
            mode={mode}
            onBackHome={() => setActiveScreen('home')}
          />
        )}

        {activeScreen === 'market' && (
          <MarketPricesScreen
            language={language}
            locations={AP_LOCATIONS}
            onBackHome={() => setActiveScreen('home')}
          />
        )}
      </main>

      <BottomNav activeScreen={navScreen} language={language} onSelect={setActiveScreen} />

      {activeScheme && (
        <SchemeDetailModal
          scheme={activeScheme}
          language={language}
          onClose={() => setActiveScheme(null)}
          onAskAbout={handleAskAboutScheme}
        />
      )}
    </div>
  );
}
