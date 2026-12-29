import type { Language } from '../types';

export const UI_STRINGS = {
  appName: {
    te: 'అగ్రి వాయిస్',
    en: 'Agri Voice',
  },
  appTagline: {
    te: 'ఆంధ్రప్రదేశ్ రైతు వాయిస్ సహాయకుడు',
    en: 'Andhra Pradesh Farmer Voice Assistant',
  },
  demoBadge: {
    te: 'డెమో మోడ్',
    en: 'Demo Mode',
  },
  liveBadge: {
    te: 'లైవ్ AI',
    en: 'Live AI',
  },
  demoBanner: {
    te: 'డెమో మోడ్ (AI కీ లేదు). స్థానిక పథకాల డేటా & సాధారణ సూచనలు మాత్రమే అందుబాటులో ఉంటాయి.',
    en: 'Demo Mode active (no AI key). Using local scheme data and honest non-AI references only.',
  },
  backHome: {
    te: 'హోమ్‌కు వెళ్ళండి',
    en: 'Back to Home',
  },
  safetyNoteShort: {
    te: 'ఆధార్ లేదా బ్యాంకు వివరాలు ఈ యాప్‌లో ఎప్పుడూ ఇవ్వవద్దు.',
    en: 'Never enter Aadhaar or bank details in this app.',
  },
  nav: {
    home: { te: 'హోమ్', en: 'Home' },
    assistant: { te: 'సహాయకుడు', en: 'Assistant' },
    schemes: { te: 'పథకాలు', en: 'Schemes' },
    weather: { te: 'వాతావరణం', en: 'Weather' },
  },
  features: {
    sectionTitle: { te: 'రైతు సేవలు', en: 'Farmer Tools' },
    assistant: {
      title: { te: 'AI వ్యవసాయ సహాయకుడు', en: 'AI Farming Assistant' },
      desc: { te: 'తెలుగు / ఇంగ్లీష్‌లో మాట్లాడి సమాధానం వినండి', en: 'Ask by voice in Telugu or English' },
    },
    schemes: {
      title: { te: 'ప్రభుత్వ పథకాలు', en: 'Government Schemes' },
      desc: { te: 'AP & కేంద్ర పథకాలు, అర్హతలు, పత్రాలు', en: 'AP & Central schemes, rules & docs' },
    },
    guidance: {
      title: { te: 'పంట సూచనలు', en: 'Crop Guidance' },
      desc: { te: 'ప్రాంతం, సీజన్, నేల ఆధారంగా పంటలు', en: 'Location, season & soil advice' },
    },
    disease: {
      title: { te: 'పంట తెగులు సహాయం', en: 'Crop Disease Check' },
      desc: { te: 'ఆకు ఫోటో అప్‌లోడ్ చేసి ప్రాథమిక తనిఖీ', en: 'Upload leaf photo for screening' },
    },
    market: {
      title: { te: 'మార్కెట్ ధరలు', en: 'Market Prices' },
      desc: { te: 'మండీ ధరలు (అధికారిక డేటా మాత్రమే)', en: 'Official mandi rates (no fake prices)' },
    },
    weather: {
      title: { te: 'వాతావరణం & సలహా', en: 'Weather & Advisory' },
      desc: { te: 'వర్షం, ఉష్ణోగ్రత & పొలం సూచనలు', en: 'Forecast linked with farm tips' },
    },
  },
  home: {
    welcome: {
      te: 'నమస్కారం రైతు సోదరులారా!',
      en: 'Welcome, farmer friends!',
    },
    subtitle: {
      te: 'ప్రభుత్వ పథకాలు, వ్యవసాయ సమాచారం లేదా వాతావరణం కోసం మైక్ బటన్ నొక్కి తెలుగులో లేదా ఇంగ్లీష్‌లో అడగండి.',
      en: 'Tap the microphone and speak in Telugu or English to ask about schemes, farming guidance, or weather.',
    },
    tapToSpeak: {
      te: 'అడగడానికి నొక్కండి',
      en: 'Tap to speak',
    },
    listening: {
      te: 'వింటున్నాను... మాట్లాడండి',
      en: 'Listening... please speak',
    },
    tapToStop: {
      te: 'ఆపడానికి నొక్కండి',
      en: 'Tap to stop',
    },
    typeInstead: {
      te: 'లేదా టైప్ చేసి అడగండి',
      en: 'Or type your question',
    },
    quickQuestionsTitle: {
      te: 'త్వరిత ప్రశ్నలు',
      en: 'Quick Questions',
    },
    weatherSummaryTitle: {
      te: 'వాతావరణ సమాచారం',
      en: 'Weather Summary',
    },
    viewForecast: {
      te: 'పూర్తి వివరాలు',
      en: 'Full forecast',
    },
    updatesTitle: {
      te: 'ప్రకటనలు & వ్యవసాయ అప్‌డేట్స్',
      en: 'Announcements & Updates',
    },
    demoDataLabel: {
      te: 'డెమో డేటా',
      en: 'Demo Data',
    },
    helplineLabel: {
      te: 'కిసాన్ కాల్ సెంటర్',
      en: 'Kisan Call Centre',
    },
    helplineNote: {
      te: 'పంట వ్యాధులు లేదా అత్యవసర సలహాల కోసం',
      en: 'For crop health or urgent farming advice',
    },
  },
  assistant: {
    title: {
      te: 'వాయిస్ సహాయకుడు',
      en: 'Voice Assistant',
    },
    emptyTitle: {
      te: 'మీ ప్రశ్నను అడగండి',
      en: 'Ask your question',
    },
    emptyHint: {
      te: 'పీఎం-కిసాన్, అన్నదాత సుఖీభవ, ఫసల్ బీమా, కిసాన్ క్రెడిట్ కార్డ్ లేదా వ్యవసాయ సలహాల గురించి అడగండి.',
      en: 'Speak or type about PM-KISAN, Annadata Sukhibhava, Fasal Bima, KCC, or general farming.',
    },
    transcriptLabel: {
      te: 'మీరు చెప్పింది (సరిచూసుకోండి)',
      en: 'Transcript (please check)',
    },
    clearSession: {
      te: 'కొత్త సంభాషణ',
      en: 'Clear chat',
    },
    inputPlaceholder: {
      te: 'మీ ప్రశ్న ఇక్కడ టైప్ చేయండి...',
      en: 'Type your question here...',
    },
    sendButton: {
      te: 'పంపండి',
      en: 'Send',
    },
    replay: {
      te: 'మళ్లీ వినండి',
      en: 'Replay',
    },
    stopAudio: {
      te: 'ఆపండి',
      en: 'Stop',
    },
    thinking: {
      te: 'సమాధానం వెతుకుతున్నాను...',
      en: 'Finding verified info...',
    },
    notVerifiedBadge: {
      te: 'ధృవీకరించబడలేదు',
      en: 'Not verified',
    },
    aiGuidanceBadge: {
      te: 'AI వ్యవసాయ సలహా',
      en: 'AI Farming Advice',
    },
    apiErrorBadge: {
      te: 'AI లోపం',
      en: 'AI Error',
    },
    weatherAwareBadge: {
      te: 'వాతావరణం ఆధారితం',
      en: 'Weather-aware',
    },
    referralBadge: {
      te: 'వ్యవసాయ అధికారి సూచన',
      en: 'Officer referral',
    },
    sensitiveBadge: {
      te: 'భద్రతా హెచ్చరిక',
      en: 'Safety warning',
    },
    verifiedDate: {
      te: 'చివరిగా సరిచూసిన తేదీ',
      en: 'Last verified',
    },
    officialSource: {
      te: 'అధికారిక మూలం',
      en: 'Official source',
    },
    noTeluguVoiceNote: {
      te: 'ఈ పరికరంలో తెలుగు వాయిస్ లేదు; సమాధానం తెరపై చదవండి లేదా ఇంగ్లీష్‌లో వినండి.',
      en: 'Telugu speech voice is not installed on this device; please read the reply on screen.',
    },
    noSpeechSupport: {
      te: 'ఈ బ్రౌజర్‌లో వాయిస్ గుర్తింపు అందుబాటులో లేదు. దయచేసి కింద టైప్ చేసి అడగండి.',
      en: 'Voice recognition is not supported in this browser. Please type your question below.',
    },
    micDenied: {
      te: 'మైక్ అనుమతి లేదు. బ్రౌజర్ సెట్టింగ్స్‌లో అనుమతించండి లేదా టైప్ చేయండి.',
      en: 'Microphone permission was denied. Allow access in browser settings or type below.',
    },
    openDiseaseTool: {
      te: 'పంట ఫోటో తనిఖీ తెరవండి',
      en: 'Open Crop Disease Check',
    },
  },
  schemes: {
    title: {
      te: 'ప్రభుత్వ పథకాలు',
      en: 'Government Schemes',
    },
    subtitle: {
      te: 'దరఖాస్తు చేసే ముందు అధికారిక పోర్టల్‌లో వివరాలను నిర్ధారించుకోండి.',
      en: 'Always confirm current rules on the official portal before applying.',
    },
    filterAll: { te: 'అన్నీ', en: 'All' },
    filterCentral: { te: 'కేంద్ర పథకాలు', en: 'Central' },
    filterState: { te: 'ఆంధ్రప్రదేశ్', en: 'Andhra Pradesh' },
    searchPlaceholder: {
      te: 'పథకం పేరు వెతకండి...',
      en: 'Search scheme name...',
    },
    centralBadge: { te: 'కేంద్రం', en: 'Central' },
    stateBadge: { te: 'ఆంధ్రప్రదేశ్', en: 'AP State' },
    demoDataBadge: { te: 'డెమో డేటా — ధృవీకరించాలి', en: 'Demo Data — Verify' },
    outdatedBadge: { te: 'పాత తేదీ — మళ్లీ సరిచూడండి', en: 'Outdated — Re-verify' },
    viewDetails: { te: 'పూర్తి వివరాలు', en: 'View details' },
    closeDetails: { te: 'మూసివేయి', en: 'Close' },
    eligibility: { te: 'అర్హతలు', en: 'Eligibility' },
    benefits: { te: 'ప్రయోజనాలు', en: 'Benefits' },
    documents: { te: 'కావాల్సిన పత్రాలు', en: 'Documents required' },
    howToApply: { te: 'దరఖాస్తు విధానం', en: 'How to apply' },
    whereToConfirm: { te: 'ఎక్కడ నిర్ధారించుకోవాలి', en: 'Where to confirm' },
    askAbout: { te: 'దీని గురించి అడగండి', en: 'Ask assistant' },
    openPortal: { te: 'అధికారిక పోర్టల్', en: 'Official portal' },
    lastVerified: { te: 'చివరిగా సరిచూసినది', en: 'Last verified' },
    noMatches: {
      te: 'మీ వెతుకులాటకు సరిపోయే పథకాలు దొరకలేదు.',
      en: 'No schemes matched your search.',
    },
  },
  weather: {
    title: {
      te: 'వాతావరణం',
      en: 'Weather',
    },
    subtitle: {
      te: 'మీ ప్రాంతాన్ని ఎంచుకుని వర్షం, ఉష్ణోగ్రత మరియు రాబోయే రోజుల సూచన చూడండి.',
      en: 'Pick your Andhra Pradesh location for temperature, humidity, rain chance, and forecast.',
    },
    selectLocation: {
      te: 'ప్రాంతం ఎంచుకోండి',
      en: 'Choose location',
    },
    useMyLocation: {
      te: 'నా లొకేషన్',
      en: 'Use GPS',
    },
    temperature: { te: 'ఉష్ణోగ్రత', en: 'Temperature' },
    humidity: { te: 'తేమ', en: 'Humidity' },
    rainChance: { te: 'వర్షం అవకాశం', en: 'Rain chance' },
    wind: { te: 'గాలి వేగం', en: 'Wind' },
    forecastTitle: { te: '5 రోజుల సూచన', en: '5-Day Forecast' },
    advisoryTitle: { te: 'వాతావరణ ఆధారిత వ్యవసాయ సలహాలు', en: 'Weather-Based Farming Advice' },
    loading: {
      te: 'వాతావరణ సమాచారం తెస్తున్నాము...',
      en: 'Loading weather forecast...',
    },
    refresh: { te: 'రిఫ్రెష్', en: 'Refresh' },
    demoFallback: {
      te: 'ఇంటర్నెట్ అందుబాటులో లేదు — డెమో వాతావరణ డేటా చూపుతున్నాము.',
      en: 'Live weather unavailable — showing offline demo sample.',
    },
    liveSource: {
      te: 'మూలం: Open-Meteo',
      en: 'Source: Open-Meteo',
    },
    today: { te: 'ఈరోజు', en: 'Today' },
  },
  guidance: {
    title: { te: 'పంట సూచనలు', en: 'Crop Guidance' },
    subtitle: {
      te: 'మీ ప్రాంతం, సీజన్ మరియు నేల రకం ఎంచుకుని అనువైన పంటలు, సాగు సూచనలు పొందండి.',
      en: 'Choose your location, season, and soil type for crop recommendations and basic cultivation guidance.',
    },
    locationLabel: { te: 'ప్రాంతం', en: 'Location' },
    seasonLabel: { te: 'సీజన్', en: 'Season' },
    soilLabel: { te: 'నేల రకం', en: 'Soil type' },
    getButton: { te: 'సూచనలు చూపండి', en: 'Get recommendations' },
    loading: { te: 'సూచనలు సిద్ధం చేస్తున్నాము...', en: 'Preparing crop guidance...' },
    referenceBadge: { te: 'సాధారణ AP సూచన (AI కాదు)', en: 'General AP Reference (Non-AI)' },
    liveAiBadge: { te: 'లైవ్ AI సూచన', en: 'Live AI Guidance' },
    recommendedCrops: { te: 'అనువైన పంటలు', en: 'Recommended crops' },
    duration: { te: 'కాలపరిమితి', en: 'Duration' },
    waterNeed: { te: 'నీటి అవసరం', en: 'Water need' },
    cultivationTitle: { te: 'సాగు ప్రాథమిక దశలు', en: 'Basic cultivation steps' },
    soilTipTitle: { te: 'నేల సంరక్షణ సూచన', en: 'Soil care tip' },
    askFollowup: { te: 'సహాయకుడిని అడగండి', en: 'Ask AI assistant' },
  },
  disease: {
    title: { te: 'పంట తెగులు సహాయం', en: 'Crop Disease Assistance' },
    subtitle: {
      te: 'వ్యాధి లక్షణాలు ఉన్న ఆకు లేదా పంట ఫోటో అప్‌లోడ్ చేయండి. తుది నిర్ధారణకు ఎల్లప్పుడూ నిపుణులను సంప్రదించండి.',
      en: 'Upload a clear photo of an affected leaf or crop. Always confirm with an expert before taking action.',
    },
    uploadTitle: { te: 'పంట ఫోటో ఎంచుకోండి లేదా తీయండి', en: 'Upload or capture crop photo' },
    uploadHint: { te: 'JPEG, PNG లేదా WebP • గరిష్టం 4 MB', en: 'JPEG, PNG, or WebP • Max 4 MB' },
    noteLabel: { te: 'అదనపు వివరాలు (ఐచ్ఛికం)', en: 'Extra note (optional)' },
    notePlaceholder: {
      te: 'ఉదా: వరి ఆకులపై పసుపు మచ్చలు 3 రోజుల నుండి ఉన్నాయి',
      en: 'e.g., yellow spots on paddy leaves for 3 days',
    },
    analyzeButton: { te: 'ఫోటో విశ్లేషించండి', en: 'Analyze crop image' },
    analyzing: { te: 'ఫోటో పరిశీలిస్తున్నాము...', en: 'Analyzing crop photo...' },
    clearImage: { te: 'ఫోటో మార్చండి', en: 'Remove photo' },
    possibleLabel: { te: 'సాధ్యమయ్యే సమస్య', en: 'Possible issue' },
    confidenceLabel: { te: 'నమ్మకం స్థాయి', en: 'Confidence' },
    observedSigns: { te: 'కనిపించిన లక్షణాలు', en: 'Observed signs' },
    safeSteps: { te: 'సురక్షిత తదుపరి చర్యలు', en: 'Safe next steps' },
    expertBoxTitle: { te: 'నిపుణుల నిర్ధారణ తప్పనిసరి', en: 'Expert verification required' },
    notConfiguredTitle: {
      te: 'AI ఫోటో విశ్లేషణ అందుబాటులో లేదు (GEMINI_API_KEY లేదు)',
      en: 'Live AI image analysis is not configured (GEMINI_API_KEY missing)',
    },
    notConfiguredBody: {
      te: 'తప్పుడు తెగులు నిర్ధారణలు చూపించకుండా ఉండటానికి మేము నకిలీ ఫలితాలను ఇవ్వము. లైవ్ AI కోసం server/index.mjs తో .env లో GEMINI_API_KEY చేర్చండి. అప్పటి వరకు దయచేసి మీ రైతు సేవా కేంద్రం (RSK) లేదా కిసాన్ కాల్ సెంటర్ 1800-180-1551 ను సంప్రదించండి.',
      en: 'To avoid misleading farmers, this app never shows fake disease results. Configure GEMINI_API_KEY in .env and run npm run dev:server for real vision screening. Until then, contact your local Rythu Seva Kendra (RSK) or Kisan Call Centre at 1800-180-1551.',
    },
    invalidFile: {
      te: 'దయచేసి 4 MB లోపు JPEG, PNG లేదా WebP ఫోటో మాత్రమే ఎంచుకోండి.',
      en: 'Please select a valid JPEG, PNG, or WebP image under 4 MB.',
    },
  },
  market: {
    title: { te: 'మార్కెట్ ధరలు', en: 'Market Prices' },
    subtitle: {
      te: 'ఆంధ్రప్రదేశ్ అధికారిక AGMARKNET మండీ ధరలు. మేము ఎప్పుడూ నకిలీ ధరలను చూపించము.',
      en: 'Official AGMARKNET mandi prices for Andhra Pradesh. Fictional prices are never generated.',
    },
    districtLabel: { te: 'జిల్లా', en: 'District' },
    allDistricts: { te: 'అన్ని జిల్లాలు', en: 'All districts' },
    commodityPlaceholder: {
      te: 'పంట పేరు (ఉదా: Paddy, Chilli, Cotton)...',
      en: 'Commodity (e.g., Paddy, Chilli, Cotton)...',
    },
    searchButton: { te: 'ధరలు చూడండి', en: 'Fetch prices' },
    loading: { te: 'మండీ ధరలు తెస్తున్నాము...', en: 'Fetching official market prices...' },
    notConfiguredTitle: {
      te: 'లైవ్ మార్కెట్ API కనెక్ట్ కాలేదు',
      en: 'Live Market Prices API Not Configured',
    },
    notConfiguredBody: {
      te: 'నకిలీ ధరలు చూపించకూడదు కాబట్టి ప్రస్తుతం ధరలు ఖాళీగా ఉన్నాయి. రియల్ AGMARKNET ధరల కోసం data.gov.in ఉచిత API కీని .env లో DATA_GOV_API_KEY గా చేర్చి, npm run dev:server రన్ చేయండి.',
      en: 'Because fictional prices are never shown, no sample prices are displayed. Add a free data.gov.in API key as DATA_GOV_API_KEY in .env and run npm run dev:server for live AGMARKNET rates.',
    },
    noRecords: {
      te: 'ఈ ఫిల్టర్‌కు ప్రస్తుత అధికారిక ధరల రికార్డులు దొరకలేదు.',
      en: 'No official AGMARKNET records found for this filter.',
    },
    marketName: { te: 'మార్కెట్', en: 'Market' },
    updatedDate: { te: 'అప్‌డేట్ తేదీ', en: 'Updated' },
    minMax: { te: 'కనిష్టం / గరిష్టం', en: 'Min / Max' },
    modalPrice: { te: 'మోడల్ ధర', en: 'Modal price' },
    perQuintal: { te: '/ క్వింటాల్', en: '/ quintal' },
    officialPortals: { te: 'అధికారిక ధరల పోర్టల్స్', en: 'Official price portals' },
  },
} as const;

export function pickText(text: { te: string; en: string }, lang: Language): string {
  return text[lang];
}
