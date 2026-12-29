import schemesRaw from '../data/schemes.json';
import type {
  AnswerMode,
  AssistantResponse,
  ChatMessage,
  Language,
  SchemeRecord,
  WeatherData,
} from '../types';
import { hasSensitiveData, isCropHealthQuestion, isPesticideDoseQuestion } from './safety';
import {
  detectIntent,
  isListAllSchemesQuestion,
  isMarketPriceQuestion,
  isSchemeLikeQuestion,
  isWeatherQuestion,
  matchSchemes,
} from './schemeMatcher';
import { describeWeatherCode } from './weather';

export const SCHEMES: SchemeRecord[] = schemesRaw as SchemeRecord[];

export async function checkBackendMode(): Promise<AnswerMode> {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 1800);
    const res = await fetch('/api/health', { signal: controller.signal });
    window.clearTimeout(timer);
    if (!res.ok) return 'demo';
    const data = await res.json();
    return data?.liveAI === true ? 'live_ai' : 'demo';
  } catch {
    return 'demo';
  }
}

function buildDemoSchemeReply(scheme: SchemeRecord, query: string, lang: Language): string {
  const intent = detectIntent(query);
  const name = scheme.name[lang];

  if (intent === 'documents') {
    const list = scheme.documents[lang].map((d) => `• ${d}`).join('\n');
    return lang === 'te'
      ? `${name} కోసం కావాల్సిన పత్రాలు:\n${list}\n\n${scheme.whereToConfirm.te}`
      : `Documents typically needed for ${name}:\n${list}\n\n${scheme.whereToConfirm.en}`;
  }

  if (intent === 'steps') {
    const list = scheme.applicationSteps[lang].map((s, i) => `${i + 1}. ${s}`).join('\n');
    return lang === 'te'
      ? `${name} దరఖాస్తు విధానం:\n${list}\n\n${scheme.whereToConfirm.te}`
      : `How to apply for ${name}:\n${list}\n\n${scheme.whereToConfirm.en}`;
  }

  if (intent === 'eligibility') {
    const list = scheme.eligibility[lang].map((e) => `• ${e}`).join('\n');
    return lang === 'te'
      ? `${name} అర్హత నియమాలు:\n${list}\n\n${scheme.whereToConfirm.te}`
      : `Eligibility rules for ${name}:\n${list}\n\n${scheme.whereToConfirm.en}`;
  }

  if (intent === 'benefits') {
    const list = scheme.benefits[lang].map((b) => `• ${b}`).join('\n');
    return lang === 'te'
      ? `${name} ప్రయోజనాలు:\n${list}\n\n${scheme.whereToConfirm.te}`
      : `Benefits under ${name}:\n${list}\n\n${scheme.whereToConfirm.en}`;
  }

  return lang === 'te'
    ? `${name}: ${scheme.summary.te}\n\nప్రధాన ప్రయోజనం: ${scheme.benefitHighlight.te}.\n\n${scheme.whereToConfirm.te}`
    : `${name}: ${scheme.summary.en}\n\nKey benefit: ${scheme.benefitHighlight.en}.\n\n${scheme.whereToConfirm.en}`;
}

function buildGeminiErrorMessage(code: string | undefined, lang: Language): string {
  if (code === 'MISSING_API_KEY') {
    return lang === 'te'
      ? 'Google Gemini API కీ (.env లో GEMINI_API_KEY) ఇంకా సెట్ చేయబడలేదు. దయచేసి బ్యాకెండ్ .env లో కీ చేర్చి npm run dev:server రన్ చేయండి.'
      : 'Google Gemini API key (GEMINI_API_KEY) is not configured on the backend yet. Add it to .env and run npm run dev:server.';
  }
  if (code === 'INVALID_API_KEY') {
    return lang === 'te'
      ? 'Gemini API కీ చెల్లుబాటు కావడం లేదు లేదా అనుమతి లేదు. దయచేసి .env లోని GEMINI_API_KEY ను సరిచూడండి.'
      : 'The configured GEMINI_API_KEY was rejected by Google Gemini. Please verify your key and permissions in .env.';
  }
  if (code === 'RATE_LIMITED') {
    return lang === 'te'
      ? 'ప్రస్తుతం Gemini API పరిమితి (rate limit) ముగిసింది. కొద్ది నిమిషాల తర్వాత మళ్లీ ప్రయత్నించండి.'
      : 'Google Gemini rate limit reached. Please wait a moment and try again.';
  }
  if (code === 'TIMEOUT') {
    return lang === 'te'
      ? 'Gemini AI నుండి సమాధానం రావడానికి ఎక్కువ సమయం పట్టింది. దయచేసి మళ్లీ ప్రయత్నించండి.'
      : 'Google Gemini took too long to respond. Please try asking again.';
  }
  return lang === 'te'
    ? 'ప్రస్తుతం Gemini AI సేవకు కనెక్ట్ కాలేదు. దయచేసి మీ ఇంటర్నెట్ లేదా బ్యాకెండ్ సర్వర్ (npm run dev:server) ను సరిచూసి మళ్లీ ప్రయత్నించండి.'
    : 'Could not reach the Google Gemini backend right now. Please check your connection or backend proxy (npm run dev:server) and try again.';
}

function buildWeatherPayload(weather?: WeatherData | null) {
  if (!weather) return null;
  return {
    location: weather.locationName.en,
    temperature: weather.temperature,
    humidity: weather.humidity,
    rainChance: weather.rainChance,
    windSpeed: weather.windSpeed,
    condition: describeWeatherCode(weather.weatherCode).label.en,
    isDemoFallback: weather.isDemoFallback,
  };
}

export async function getAssistantAnswer(
  query: string,
  lang: Language,
  preferredMode: AnswerMode,
  currentWeather?: WeatherData | null,
  history: ChatMessage[] = [],
): Promise<AssistantResponse> {
  // 1. Strict safety guard: never collect Aadhaar / bank / OTP info
  if (hasSensitiveData(query)) {
    return {
      text:
        lang === 'te'
          ? 'భద్రతా సూచన: దయచేసి మీ ఆధార్ నంబర్, బ్యాంకు ఖాతా వివరాలు, IFSC లేదా ఓటీపీని ఈ యాప్‌లో ఎప్పుడూ టైప్ చేయవద్దు లేదా మాట్లాడవద్దు. మీ వ్యక్తిగత స్థితిని తనిఖీ చేసుకోవడానికి అధికారిక ప్రభుత్వ పోర్టల్ లేదా మీ గ్రామ రైతు సేవా కేంద్రం (RSK) ను మాత్రమే సంప్రదించండి.'
          : 'Safety reminder: Please never share Aadhaar numbers, bank account numbers, IFSC codes, or OTPs inside this app. To check personal beneficiary status, visit the official government portal or your local Rythu Seva Kendra (RSK) directly.',
      status: 'sensitive_data_warning',
      mode: 'demo',
      schemes: [],
    };
  }

  // 2. Strict safety guard: never prescribe pesticide doses; refer general crop health in Demo Mode
  if (isPesticideDoseQuestion(query) || (preferredMode !== 'live_ai' && isCropHealthQuestion(query))) {
    return {
      text:
        lang === 'te'
          ? 'అగ్రి వాయిస్ పంట వ్యాధులను నిర్ధారించదు లేదా పురుగుల మందుల మోతాదును సూచించదు. సురక్షితమైన, సరైన సలహా కోసం దయచేసి మీ సమీపంలోని మండల వ్యవసాయ అధికారిని / రైతు సేవా కేంద్రాన్ని సంప్రదించండి లేదా ఉచిత కిసాన్ కాల్ సెంటర్ 1800-180-1551 కు కాల్ చేయండి.'
          : 'Agri Voice does not diagnose crop diseases or recommend pesticide doses. For safe, accurate advice, please contact your local Agriculture Officer / Rythu Seva Kendra or call the Kisan Call Centre helpline at 1800-180-1551.',
      status: 'crop_health_referral',
      mode: 'demo',
      schemes: [],
    };
  }

  // 3. Strict separation: never let Gemini invent live market prices
  if (isMarketPriceQuestion(query)) {
    return {
      text:
        lang === 'te'
          ? 'ప్రస్తుత మండీ ధరలను నేను ఊహించి చెప్పలేను. అధికారిక ధరల కోసం హోమ్‌లోని "మార్కెట్ ధరలు" విభాగాన్ని తెరవండి లేదా agmarknet.gov.in / enam.gov.in ను సందర్శించండి.'
          : 'I never invent or guess live mandi prices. Please open the Market Prices section on Home or check agmarknet.gov.in / enam.gov.in for official updated rates.',
      status: 'not_verified',
      mode: 'demo',
      schemes: [],
      sourceUrl: 'https://agmarknet.gov.in',
      sourceLabel: { te: 'AGMARKNET అధికారిక పోర్టల్', en: 'AGMARKNET Official Portal' },
    };
  }

  // 4. Weather redirect / quick summary
  if (isWeatherQuestion(query)) {
    if (currentWeather) {
      const desc = describeWeatherCode(currentWeather.weatherCode).label[lang];
      const text =
        lang === 'te'
          ? `${currentWeather.locationName.te} ప్రస్తుత వాతావరణం: ${currentWeather.temperature}°C, ${desc}, తేమ ${currentWeather.humidity}%, వర్షం అవకాశం ${currentWeather.rainChance}%. పూర్తి 5 రోజుల సూచన మరియు వ్యవసాయ సలహాల కోసం వాతావరణం ట్యాబ్ తెరవండి.`
          : `Current weather for ${currentWeather.locationName.en}: ${currentWeather.temperature}°C, ${desc}, humidity ${currentWeather.humidity}%, rain chance ${currentWeather.rainChance}%. Open the Weather tab for the full 5-day forecast and farming advice.`;
      return {
        text,
        status: 'weather_redirect',
        mode: 'demo',
        schemes: [],
        sourceLabel: currentWeather.isDemoFallback
          ? { te: 'డెమో వాతావరణ నమూనా', en: 'Demo weather sample' }
          : { te: 'Open-Meteo లైవ్ వాతావరణం', en: 'Open-Meteo live weather' },
        sourceUrl: 'https://open-meteo.com',
        isDemoData: currentWeather.isDemoFallback,
      };
    }

    return {
      text:
        lang === 'te'
          ? 'తాజా ఉష్ణోగ్రత, తేమ మరియు వర్షం అవకాశం కోసం కింది "వాతావరణం" ట్యాబ్ తెరిచి మీ ఆంధ్రప్రదేశ్ ప్రాంతాన్ని ఎంచుకోండి.'
          : 'Open the Weather tab below and choose your Andhra Pradesh location for temperature, humidity, rain chance, and the 5-day forecast.',
      status: 'weather_redirect',
      mode: 'demo',
      schemes: [],
    };
  }

  // 5. List all schemes (strictly separated from general AI answers)
  if (isListAllSchemesQuestion(query)) {
    const names = SCHEMES.map((s) => `• ${s.name[lang]} (${s.benefitHighlight[lang]})`).join('\n');
    return {
      text:
        lang === 'te'
          ? `ప్రస్తుతం అగ్రి వాయిస్ డెమో డేటాసెట్‌లో ఉన్న పథకాలు:\n${names}\n\nఅర్హతలు, పత్రాలు మరియు దరఖాస్తు విధానం కోసం ఏదైనా పథకం కార్డును తెరవండి.`
          : `Schemes currently available in the Agri Voice demo dataset:\n${names}\n\nOpen any scheme card below for eligibility, documents, and official links.`,
      status: 'grounded',
      mode: 'demo',
      schemes: SCHEMES,
      lastVerifiedDate: SCHEMES[0]?.lastVerifiedDate,
      isDemoData: true,
    };
  }

  // 6. Match local grounded scheme records (kept strictly separate from general AI)
  const matched = matchSchemes(query, SCHEMES);
  if (matched.length === 0) {
    // Do NOT send unknown government scheme questions to general Gemini AI
    if (isSchemeLikeQuestion(query)) {
      return {
        text:
          lang === 'te'
            ? 'క్షమించండి, ప్రస్తుత ధృవీకరించిన పథకాల రికార్డులలో ఈ పథకం సమాచారం లేదు, కాబట్టి నేను అర్హతలు లేదా సబ్సిడీ వివరాలను ఊహించి చెప్పలేను. దయచేసి పీఎం-కిసాన్, అన్నదాత సుఖీభవ, ఫసల్ బీమా లేదా కిసాన్ క్రెడిట్ కార్డ్ గురించి అడగండి, లేదా మీ గ్రామ రైతు సేవా కేంద్రం (RSK) / కిసాన్ కాల్ సెంటర్ (1800-180-1551) ను సంప్రదించండి.'
            : 'I cannot verify this government scheme from the current Agri Voice records, and I never invent eligibility, benefits, or dates. Right now I have draft records for PM-KISAN, Annadata Sukhibhava, PMFBY, and Kisan Credit Card. Please confirm other schemes at your local Rythu Seva Kendra (RSK) or call 1800-180-1551.',
        status: 'not_verified',
        mode: 'demo',
        schemes: [],
      };
    }

    // General agricultural question -> route to Google Gemini backend endpoint with weather & history
    if (preferredMode === 'live_ai') {
      const compactHistory = history
        .filter((m) => m.status !== 'sensitive_data_warning' && m.status !== 'api_error')
        .slice(-6)
        .map((m) => ({ role: m.role, text: m.text }));
      const weatherContext = buildWeatherPayload(currentWeather);

      try {
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), 26000);
        const res = await fetch('/api/gemini', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            question: query,
            language: lang,
            records: [],
            history: compactHistory,
            weatherContext,
          }),
          signal: controller.signal,
        });
        window.clearTimeout(timer);

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          return {
            text: buildGeminiErrorMessage(data?.code, lang),
            status: 'api_error',
            mode: 'demo',
            schemes: [],
          };
        }

        if (typeof data?.answer === 'string' && data.answer.trim()) {
          return {
            text: data.answer.trim(),
            status: 'ai_guidance',
            mode: 'live_ai',
            schemes: [],
            usedWeatherContext: Boolean(data?.usedWeatherContext),
          };
        }

        return {
          text: buildGeminiErrorMessage('GEMINI_ERROR', lang),
          status: 'api_error',
          mode: 'demo',
          schemes: [],
        };
      } catch (err) {
        const code = (err as Error)?.name === 'AbortError' ? 'TIMEOUT' : 'GEMINI_ERROR';
        return {
          text: buildGeminiErrorMessage(code, lang),
          status: 'api_error',
          mode: 'demo',
          schemes: [],
        };
      }
    }

    return {
      text:
        lang === 'te'
          ? 'సాధారణ AI వ్యవసాయ సమాధానాల కోసం Google Gemini API కీ (.env లో GEMINI_API_KEY) అవసరం. ప్రస్తుతం డెమో మోడ్‌లో పీఎం-కిసాన్, అన్నదాత సుఖీభవ, ఫసల్ బీమా, కిసాన్ క్రెడిట్ కార్డ్ సమాచారం మరియు వాతావరణం అందుబాటులో ఉన్నాయి. అత్యవసర వ్యవసాయ సలహాలకు 1800-180-1551 కు కాల్ చేయండి.'
          : 'General AI agricultural answers require a Google Gemini API key (GEMINI_API_KEY in .env, running npm run dev:server). In Demo Mode right now, you can ask about PM-KISAN, Annadata Sukhibhava, PMFBY, Kisan Credit Card, or weather—or call 1800-180-1551.',
      status: 'not_verified',
      mode: 'demo',
      schemes: [],
    };
  }

  const primary = matched[0];

  // 7. Grounded scheme answers via Gemini when enabled (strictly constrained to matched records)
  if (preferredMode === 'live_ai') {
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 14000);
      const res = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: query, language: lang, records: matched }),
        signal: controller.signal,
      });
      window.clearTimeout(timer);

      if (res.ok) {
        const data = await res.json();
        if (typeof data?.answer === 'string' && data.answer.trim()) {
          return {
            text: data.answer.trim(),
            status: 'grounded',
            mode: 'live_ai',
            schemes: matched,
            sourceUrl: primary.sourceUrl,
            sourceLabel: primary.sourceLabel,
            lastVerifiedDate: primary.lastVerifiedDate,
            isDemoData: primary.demo,
          };
        }
      }
    } catch {
      // Gracefully fall through to grounded local Demo Mode scheme response
    }
  }

  // 8. Grounded Demo Mode response (works offline with zero API keys)
  return {
    text: buildDemoSchemeReply(primary, query, lang),
    status: 'grounded',
    mode: 'demo',
    schemes: matched,
    sourceUrl: primary.sourceUrl,
    sourceLabel: primary.sourceLabel,
    lastVerifiedDate: primary.lastVerifiedDate,
    isDemoData: primary.demo,
  };
}
