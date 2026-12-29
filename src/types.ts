export type Language = 'te' | 'en';

export type ScreenId =
  | 'home'
  | 'assistant'
  | 'schemes'
  | 'weather'
  | 'guidance'
  | 'disease'
  | 'market';

export interface BilingualText {
  te: string;
  en: string;
}

export interface BilingualList {
  te: string[];
  en: string[];
}

export type QueryModule =
  | 'government_schemes'
  | 'pm_kisan'
  | 'annadata_sukhibhava'
  | 'pmfby'
  | 'kcc'
  | 'crop_cultivation'
  | 'crop_diseases'
  | 'fertilizers_seeds'
  | 'soil_health'
  | 'irrigation'
  | 'market_prices'
  | 'weather'
  | 'general_farming';

export type VerificationStatus =
  | 'official_reference'
  | 'demo_verify'
  | 'ai_rag'
  | 'expert_referral'
  | 'not_verified';

export interface KnowledgeChunk {
  id: string;
  module: QueryModule;
  title: BilingualText;
  content: BilingualText;
  sourceUrl: string;
  sourceLabel: BilingualText;
  verificationStatus: VerificationStatus;
  lastVerifiedDate: string;
  keywords: string[];
}

export type SchemeLevel = 'central' | 'state';

export interface SchemeRecord {
  id: string;
  name: BilingualText;
  shortName: BilingualText;
  level: SchemeLevel;
  summary: BilingualText;
  benefitHighlight: BilingualText;
  eligibility: BilingualList;
  benefits: BilingualList;
  documents: BilingualList;
  applicationSteps: BilingualList;
  whereToConfirm: BilingualText;
  sourceUrl: string;
  sourceLabel: BilingualText;
  lastVerifiedDate: string;
  demo: boolean;
  keywords: string[];
}

export interface UpdateItem {
  id: string;
  title: BilingualText;
  summary: BilingualText;
  category: 'scheme' | 'advisory' | 'weather';
  date: string;
  sourceLabel: BilingualText;
  sourceUrl?: string;
  demo: boolean;
}

export interface APLocation {
  id: string;
  name: BilingualText;
  district: BilingualText;
  lat: number;
  lon: number;
}

export interface DailyForecast {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  rainChance: number;
}

export interface WeatherData {
  locationId: string;
  locationName: BilingualText;
  temperature: number;
  humidity: number;
  rainChance: number;
  windSpeed: number;
  weatherCode: number;
  fetchedAt: string;
  isDemoFallback: boolean;
  daily: DailyForecast[];
}

export interface WeatherAdvisoryItem {
  id: string;
  level: 'good' | 'caution' | 'alert';
  title: BilingualText;
  advice: BilingualText;
}

export type AnswerStatus =
  | 'grounded'
  | 'ai_guidance'
  | 'not_verified'
  | 'crop_health_referral'
  | 'sensitive_data_warning'
  | 'weather_redirect'
  | 'api_error';

export type AnswerMode = 'demo' | 'live_ai';

export interface BackendStatus {
  liveAI: boolean;
  liveMarket: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  language: Language;
  inputMethod?: 'voice' | 'text' | 'quick';
  timestamp: string;
  status?: AnswerStatus;
  mode?: AnswerMode;
  schemes?: SchemeRecord[];
  sourceUrl?: string;
  sourceLabel?: BilingualText;
  lastVerifiedDate?: string;
  isDemoData?: boolean;
  usedWeatherContext?: boolean;
  module?: QueryModule;
  verificationStatus?: VerificationStatus;
}

export interface AssistantResponse {
  text: string;
  status: AnswerStatus;
  mode: AnswerMode;
  schemes: SchemeRecord[];
  sourceUrl?: string;
  sourceLabel?: BilingualText;
  lastVerifiedDate?: string;
  isDemoData?: boolean;
  usedWeatherContext?: boolean;
  module?: QueryModule;
  verificationStatus?: VerificationStatus;
}

export interface QuickQuestion {
  id: string;
  label: BilingualText;
  query: BilingualText;
  tag: 'scheme' | 'safety' | 'weather' | 'fallback';
}

export type Season = 'kharif' | 'rabi' | 'summer';

export type SoilType = 'black' | 'red' | 'alluvial' | 'sandy_loam';

export interface CropRecommendation {
  name: string;
  suitability: string;
  duration: string;
  waterNeed: string;
}

export interface CropGuidanceResult {
  crops: CropRecommendation[];
  cultivationSteps: string[];
  soilTip: string;
  disclaimer: string;
  source: 'live_ai' | 'reference';
}

export interface CropDiagnosisResult {
  isCropImage: boolean;
  possibleCondition: string;
  confidence: 'low' | 'medium' | 'high';
  confidencePercent: number;
  observedSigns: string[];
  safeNextSteps: string[];
  expertVerification: string;
}

export interface MarketPriceRecord {
  id: string;
  state: string;
  district: string;
  market: string;
  commodity: string;
  variety: string;
  minPrice: number | null;
  maxPrice: number | null;
  modalPrice: number | null;
  arrivalDate: string;
}

export interface MarketPricesResponse {
  configured: boolean;
  source?: string;
  fetchedAt?: string;
  records: MarketPriceRecord[];
  error?: string;
}
