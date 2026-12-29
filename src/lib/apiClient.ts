import type {
  BackendStatus,
  CropDiagnosisResult,
  CropGuidanceResult,
  Language,
  MarketPricesResponse,
  Season,
  SoilType,
} from '../types';

export async function checkBackendStatus(): Promise<BackendStatus> {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 1800);
    const res = await fetch('/api/health', { signal: controller.signal });
    window.clearTimeout(timer);
    if (!res.ok) return { liveAI: false, liveMarket: false };
    const data = await res.json();
    return {
      liveAI: data?.liveAI === true,
      liveMarket: data?.liveMarket === true,
    };
  } catch {
    return { liveAI: false, liveMarket: false };
  }
}

export async function requestCropGuidance(params: {
  location: string;
  season: Season;
  soilType: SoilType;
  language: Language;
}): Promise<{ ok: true; data: CropGuidanceResult } | { ok: false; notConfigured: boolean; error: string }> {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 14000);
    const res = await fetch('/api/crop-guidance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
      signal: controller.signal,
    });
    window.clearTimeout(timer);

    if (res.status === 503) {
      return { ok: false, notConfigured: true, error: 'Live AI not configured.' };
    }
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      return { ok: false, notConfigured: false, error: body?.error || `HTTP ${res.status}` };
    }
    const body = await res.json();
    if (!body?.result || !Array.isArray(body.result.crops)) {
      return { ok: false, notConfigured: false, error: 'Unexpected AI response format.' };
    }
    return {
      ok: true,
      data: {
        ...body.result,
        source: 'live_ai',
      },
    };
  } catch {
    return { ok: false, notConfigured: true, error: 'Backend proxy unreachable.' };
  }
}

export async function requestCropDiagnosis(params: {
  imageBase64: string;
  mimeType: string;
  note: string;
  language: Language;
}): Promise<{ ok: true; data: CropDiagnosisResult } | { ok: false; notConfigured: boolean; error: string }> {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 18000);
    const res = await fetch('/api/diagnose-crop', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
      signal: controller.signal,
    });
    window.clearTimeout(timer);

    if (res.status === 503) {
      return { ok: false, notConfigured: true, error: 'GEMINI_API_KEY not configured.' };
    }
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      return { ok: false, notConfigured: false, error: body?.error || `HTTP ${res.status}` };
    }
    const body = await res.json();
    if (!body?.diagnosis) {
      return { ok: false, notConfigured: false, error: 'Unexpected diagnosis response format.' };
    }
    return { ok: true, data: body.diagnosis };
  } catch {
    return { ok: false, notConfigured: true, error: 'Backend proxy unreachable.' };
  }
}

export async function fetchMarketPrices(params: {
  district: string;
  commodity: string;
}): Promise<MarketPricesResponse> {
  const qs = new URLSearchParams({ state: 'Andhra Pradesh' });
  if (params.district) qs.set('district', params.district);
  if (params.commodity) qs.set('commodity', params.commodity);

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 10000);
    const res = await fetch(`/api/market-prices?${qs.toString()}`, { signal: controller.signal });
    window.clearTimeout(timer);

    if (res.status === 503) {
      return {
        configured: false,
        records: [],
        error: 'DATA_GOV_API_KEY not configured.',
      };
    }
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      return {
        configured: true,
        records: [],
        error: body?.error || `HTTP ${res.status}`,
      };
    }
    const data = await res.json();
    return {
      configured: true,
      source: data?.source || 'AGMARKNET (data.gov.in)',
      fetchedAt: data?.fetchedAt,
      records: Array.isArray(data?.records) ? data.records : [],
    };
  } catch {
    return {
      configured: false,
      records: [],
      error: 'Backend proxy unreachable.',
    };
  }
}
