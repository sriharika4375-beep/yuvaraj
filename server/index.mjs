import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

// Lightweight .env loader (no extra dependency required)
function loadEnvFile() {
  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, 'utf8');
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    if (key && !(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnvFile();

const PORT = Number(process.env.PORT || 8787);
const GEMINI_API_KEY = (process.env.GEMINI_API_KEY || '').trim();
const GEMINI_MODEL = (process.env.GEMINI_MODEL || 'gemini-flash-lite-latest').trim();
const DATA_GOV_API_KEY = (process.env.DATA_GOV_API_KEY || '').trim();

// Official data.gov.in AGMARKNET daily commodity prices resource
const AGMARKNET_RESOURCE_ID = '9ef84268-d588-465a-a308-a864a43d0070';

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req, maxBytes = 250_000) {
  return new Promise((resolve, reject) => {
    let raw = '';
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      raw += chunk;
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function extractGeminiText(data) {
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (typeof text !== 'string' || !text.trim()) {
    throw new Error('Empty Gemini response');
  }
  return text.trim();
}

function parseJsonFromGemini(rawText) {
  const cleaned = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

async function callGemini({
  systemInstruction,
  contents,
  parts,
  maxOutputTokens = 500,
  jsonMode = false,
}) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    GEMINI_MODEL,
  )}:generateContent`;

  const generationConfig = {
    temperature: 0.2,
    maxOutputTokens,
  };
  if (jsonMode) {
    generationConfig.responseMimeType = 'application/json';
  }

  const finalContents =
    Array.isArray(contents) && contents.length > 0 ? contents : [{ role: 'user', parts }];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': GEMINI_API_KEY,
      },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemInstruction }] },
        contents: finalContents,
        generationConfig,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => '');
      const err = new Error(`Gemini API HTTP ${response.status}${errText ? `: ${errText.slice(0, 140)}` : ''}`);
      err.httpStatus = response.status;
      if (response.status === 401 || response.status === 403) {
        err.code = 'INVALID_API_KEY';
      } else if (response.status === 429) {
        err.code = 'RATE_LIMITED';
      } else {
        err.code = 'GEMINI_ERROR';
      }
      throw err;
    }

    const data = await response.json();
    return extractGeminiText(data);
  } catch (err) {
    if (err?.name === 'AbortError') {
      const timeoutErr = new Error('Gemini API request timed out');
      timeoutErr.code = 'TIMEOUT';
      timeoutErr.httpStatus = 504;
      throw timeoutErr;
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

function formatWeatherContextNote(weatherContext) {
  if (!weatherContext || typeof weatherContext !== 'object') return '';
  const loc = String(weatherContext.location || 'Andhra Pradesh').slice(0, 80);
  const temp = Number.isFinite(Number(weatherContext.temperature))
    ? `${Math.round(Number(weatherContext.temperature))}°C`
    : 'unknown';
  const humidity = Number.isFinite(Number(weatherContext.humidity))
    ? `${Math.round(Number(weatherContext.humidity))}%`
    : 'unknown';
  const rain = Number.isFinite(Number(weatherContext.rainChance))
    ? `${Math.round(Number(weatherContext.rainChance))}%`
    : 'unknown';
  const wind = Number.isFinite(Number(weatherContext.windSpeed))
    ? `${Math.round(Number(weatherContext.windSpeed))} km/h`
    : 'unknown';
  const condition = String(weatherContext.condition || '').slice(0, 60);
  const sourceNote = weatherContext.isDemoFallback
    ? 'offline demo sample (not live)'
    : 'live Open-Meteo data';

  return `Current weather context (${sourceNote}) for ${loc}: temp ${temp}, condition ${condition || 'fair'}, humidity ${humidity}, rain chance ${rain}, wind ${wind}. Use this ONLY when relevant to the farmer's question (irrigation, spraying, harvesting, drying, sowing); clearly mention if it is an offline demo sample.`;
}

function buildConversationContents(history, currentPrompt) {
  const safeHistory = Array.isArray(history) ? history.slice(-6) : [];
  const contents = [];
  for (const turn of safeHistory) {
    if (!turn || typeof turn.text !== 'string') continue;
    const text = turn.text.trim().slice(0, 600);
    if (!text) continue;
    contents.push({
      role: turn.role === 'assistant' ? 'model' : 'user',
      parts: [{ text }],
    });
  }
  contents.push({ role: 'user', parts: [{ text: currentPrompt }] });
  return contents;
}

async function askGemini({ question, language, records, history, weatherContext }) {
  const langLabel = language === 'te' ? 'simple spoken Telugu (తెలుగు)' : 'simple clear English';
  const hasRecords = Array.isArray(records) && records.length > 0;
  const weatherNote = formatWeatherContextNote(weatherContext);

  const systemInstruction = hasRecords
    ? [
        'You are Agri Voice, a trustworthy voice assistant for farmers in Andhra Pradesh.',
        `Reply strictly in ${langLabel}. Keep it clear, warm, concise (2 to 5 short sentences or short bullets) so it sounds natural when read aloud.`,
        'Answer ONLY using the JSON scheme records provided below.',
        'If the records do not contain the answer, respond honestly that you cannot verify it from the current scheme records.',
        'Never invent amounts, dates, or eligibility rules. Never promise eligibility; state the rules and where to confirm.',
        'For crop disease, pests, or pesticide dosing, refer to the local Agriculture Officer or Kisan Call Centre (1800-180-1551).',
        'Never ask for Aadhaar numbers, bank details, or OTPs.',
      ].join(' ')
    : [
        'You are Agri Voice, a practical farming assistant for small and marginal farmers in Andhra Pradesh.',
        `Reply strictly in ${langLabel}. Keep answers simple, friendly, and concise (3 to 6 short lines or bullets) so they sound natural when spoken aloud.`,
        'Provide practical general farming guidance (soil preparation, sowing, irrigation, crop rotation, harvesting, weather-safe practices).',
        weatherNote,
        'Keep government scheme information strictly separate: NEVER invent government scheme eligibility, benefits, subsidy amounts, deadlines, or market prices.',
        'If the user asks about a government scheme or market price not supplied to you, politely say you cannot verify it here and direct them to the Schemes or Market Prices section or their local Rythu Seva Kendra (RSK).',
        'Never recommend specific chemical pesticide brands or exact doses; for crop disease or pest emergencies, refer to the local Agriculture Officer / RSK or Kisan Call Centre (1800-180-1551).',
        'Never ask for Aadhaar numbers, bank details, or OTPs.',
      ]
        .filter(Boolean)
        .join(' ');

  const prompt = hasRecords ? JSON.stringify({ question, records }, null, 2) : question;
  const contents = hasRecords
    ? [{ role: 'user', parts: [{ text: prompt }] }]
    : buildConversationContents(history, prompt);

  return callGemini({
    systemInstruction,
    contents,
    maxOutputTokens: 1024,
  });
}

async function getCropGuidanceFromGemini({ location, season, soilType, language }) {
  const langLabel = language === 'te' ? 'simple spoken Telugu (తెలుగు)' : 'simple clear English';
  const systemInstruction = [
    'You are an agronomy helper for farmers in Andhra Pradesh, India.',
    `Return ONLY valid JSON with all human-readable text strictly in ${langLabel}.`,
    'Schema:',
    '{ "crops": [{ "name": string, "suitability": string, "duration": string, "waterNeed": string }], "cultivationSteps": [string, ...], "soilTip": string, "disclaimer": string }',
    'Recommend 3 to 4 realistic crops suited to the given Andhra Pradesh location, season, and soil type.',
    'Give 4 to 5 concise basic cultivation steps (land prep, sowing/spacing, irrigation, weeding/nutrient management, harvest).',
    'Do NOT prescribe chemical pesticide brands or doses. Remind the farmer to verify seed variety and local advisories with their Rythu Seva Kendra (RSK) or Mandal Agriculture Officer.',
  ].join(' ');

  const userText = JSON.stringify({ location, season, soilType });
  const raw = await callGemini({
    systemInstruction,
    parts: [{ text: userText }],
    maxOutputTokens: 700,
    jsonMode: true,
  });
  return parseJsonFromGemini(raw);
}

async function diagnoseCropImageWithGemini({ imageBase64, mimeType, note, language }) {
  const langLabel = language === 'te' ? 'simple spoken Telugu (తెలుగు)' : 'simple clear English';
  const systemInstruction = [
    'You are a careful crop health screening assistant for farmers in Andhra Pradesh.',
    'You are NOT a substitute for a qualified agronomist or plant pathologist.',
    `Return ONLY valid JSON with all human-readable text strictly in ${langLabel}.`,
    'Schema:',
    '{ "isCropImage": boolean, "possibleCondition": string, "confidence": "low" | "medium" | "high", "confidencePercent": number, "observedSigns": [string, ...], "safeNextSteps": [string, ...], "expertVerification": string }',
    'If the image does NOT clearly show a plant or crop, set isCropImage to false, confidence to "low", confidencePercent to 0, and politely ask for a clearer close-up photo of the affected leaf/stem in daylight.',
    'Never state a diagnosis as 100% certain. Be conservative with confidencePercent (typically 25-85).',
    'Do NOT recommend specific chemical pesticide brands or exact pesticide doses.',
    'Always recommend confirming with a local Agriculture Officer / Rythu Seva Kendra (RSK) or Kisan Call Centre (1800-180-1551).',
  ].join(' ');

  const parts = [
    {
      inline_data: {
        mime_type: mimeType,
        data: imageBase64,
      },
    },
    {
      text: note
        ? `Farmer note: ${note}. Please examine this crop image carefully.`
        : 'Please examine this crop image carefully for possible disease or stress signs.',
    },
  ];

  const raw = await callGemini({
    systemInstruction,
    parts,
    maxOutputTokens: 650,
    jsonMode: true,
  });
  return parseJsonFromGemini(raw);
}

async function fetchAgmarknetPrices({ state, district, commodity }) {
  const params = new URLSearchParams({
    'api-key': DATA_GOV_API_KEY,
    format: 'json',
    limit: '30',
  });
  if (state) params.set('filters[state]', state);
  if (district) params.set('filters[district]', district);
  if (commodity) params.set('filters[commodity]', commodity);

  const url = `https://api.data.gov.in/resource/${AGMARKNET_RESOURCE_ID}?${params.toString()}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`AGMARKNET API HTTP ${response.status}`);
    }
    const data = await response.json();
    const rows = Array.isArray(data?.records) ? data.records : [];
    return rows.map((r, idx) => ({
      id: `${r.market || 'mkt'}-${r.commodity || 'cmd'}-${r.arrival_date || idx}-${idx}`,
      state: String(r.state || state || 'Andhra Pradesh'),
      district: String(r.district || ''),
      market: String(r.market || ''),
      commodity: String(r.commodity || ''),
      variety: String(r.variety || ''),
      minPrice: r.min_price !== undefined ? Number(r.min_price) : null,
      maxPrice: r.max_price !== undefined ? Number(r.max_price) : null,
      modalPrice: r.modal_price !== undefined ? Number(r.modal_price) : null,
      arrivalDate: String(r.arrival_date || ''),
    }));
  } finally {
    clearTimeout(timer);
  }
}

const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    sendJson(res, 204, {});
    return;
  }

  const reqUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = reqUrl.pathname;

  if (req.method === 'GET' && pathname === '/api/health') {
    sendJson(res, 200, {
      ok: true,
      liveAI: Boolean(GEMINI_API_KEY),
      liveMarket: Boolean(DATA_GOV_API_KEY),
    });
    return;
  }

  if (req.method === 'POST' && (pathname === '/api/ask' || pathname === '/api/gemini')) {
    if (!GEMINI_API_KEY) {
      sendJson(res, 503, {
        code: 'MISSING_API_KEY',
        error: 'GEMINI_API_KEY is not configured in backend environment variables.',
      });
      return;
    }

    try {
      const body = await readJsonBody(req);
      const question = typeof body?.question === 'string' ? body.question.trim() : '';
      const language = body?.language === 'en' ? 'en' : 'te';
      const records = Array.isArray(body?.records) ? body.records : [];
      const history = Array.isArray(body?.history) ? body.history : [];
      const weatherContext =
        body?.weatherContext && typeof body.weatherContext === 'object'
          ? body.weatherContext
          : null;

      if (!question) {
        sendJson(res, 400, { code: 'INVALID_REQUEST', error: 'Question is required.' });
        return;
      }

      const answer = await askGemini({ question, language, records, history, weatherContext });
      sendJson(res, 200, {
        verified: records.length > 0,
        answer,
        kind: records.length > 0 ? 'scheme_grounded' : 'general_farming_ai',
        usedWeatherContext: Boolean(weatherContext && records.length === 0),
        model: GEMINI_MODEL,
      });
    } catch (err) {
      const status = err?.httpStatus || 500;
      const code = err?.code || 'GEMINI_ERROR';
      sendJson(res, status >= 400 && status < 600 ? status : 500, {
        code,
        error: err instanceof Error ? err.message : 'Proxy error',
      });
    }
    return;
  }

  if (req.method === 'POST' && pathname === '/api/crop-guidance') {
    if (!GEMINI_API_KEY) {
      sendJson(res, 503, {
        configured: false,
        error: 'GEMINI_API_KEY not configured.',
      });
      return;
    }

    try {
      const body = await readJsonBody(req);
      const location = typeof body?.location === 'string' ? body.location.trim() : 'Andhra Pradesh';
      const season = typeof body?.season === 'string' ? body.season.trim() : 'kharif';
      const soilType = typeof body?.soilType === 'string' ? body.soilType.trim() : 'black';
      const language = body?.language === 'en' ? 'en' : 'te';

      const result = await getCropGuidanceFromGemini({ location, season, soilType, language });
      sendJson(res, 200, { configured: true, source: 'live_ai', result });
    } catch (err) {
      sendJson(res, 500, { error: err instanceof Error ? err.message : 'Crop guidance error' });
    }
    return;
  }

  if (req.method === 'POST' && pathname === '/api/diagnose-crop') {
    if (!GEMINI_API_KEY) {
      sendJson(res, 503, {
        configured: false,
        error: 'GEMINI_API_KEY not configured.',
      });
      return;
    }

    try {
      // Allow up to ~6 MB JSON body for base64-encoded crop images
      const body = await readJsonBody(req, 6_500_000);
      const imageBase64 = typeof body?.imageBase64 === 'string' ? body.imageBase64.trim() : '';
      const mimeType = typeof body?.mimeType === 'string' ? body.mimeType.trim() : '';
      const note = typeof body?.note === 'string' ? body.note.trim().slice(0, 300) : '';
      const language = body?.language === 'en' ? 'en' : 'te';

      if (!imageBase64 || !ALLOWED_IMAGE_TYPES.has(mimeType)) {
        sendJson(res, 400, { error: 'Please upload a valid JPEG, PNG, or WebP crop image.' });
        return;
      }

      const diagnosis = await diagnoseCropImageWithGemini({
        imageBase64,
        mimeType,
        note,
        language,
      });
      sendJson(res, 200, { configured: true, source: 'live_ai', diagnosis });
    } catch (err) {
      sendJson(res, 500, { error: err instanceof Error ? err.message : 'Diagnosis error' });
    }
    return;
  }

  if (req.method === 'GET' && pathname === '/api/market-prices') {
    if (!DATA_GOV_API_KEY) {
      sendJson(res, 503, {
        configured: false,
        error: 'DATA_GOV_API_KEY not configured.',
        records: [],
      });
      return;
    }

    try {
      const state = reqUrl.searchParams.get('state') || 'Andhra Pradesh';
      const district = reqUrl.searchParams.get('district') || '';
      const commodity = reqUrl.searchParams.get('commodity') || '';
      const records = await fetchAgmarknetPrices({ state, district, commodity });
      sendJson(res, 200, {
        configured: true,
        source: 'AGMARKNET (data.gov.in)',
        fetchedAt: new Date().toISOString(),
        records,
      });
    } catch (err) {
      sendJson(res, 500, {
        configured: true,
        error: err instanceof Error ? err.message : 'Failed to fetch market prices',
        records: [],
      });
    }
    return;
  }

  sendJson(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => {
  const aiText = GEMINI_API_KEY ? `Live AI (${GEMINI_MODEL})` : 'Demo Mode (no GEMINI_API_KEY)';
  const mktText = DATA_GOV_API_KEY ? 'Live AGMARKNET' : 'Market API not configured';
  console.log(`Agri Voice proxy listening on http://localhost:${PORT} [${aiText} | ${mktText}]`);
});
