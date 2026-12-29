import type { BilingualText, QueryModule } from '../types';

export interface ClassificationResult {
  module: QueryModule;
  confidence: number;
  matchedTerms: string[];
}

export const MODULE_LABELS: Record<QueryModule, BilingualText> = {
  government_schemes: { te: 'ప్రభుత్వ పథకాలు', en: 'Government Schemes' },
  pm_kisan: { te: 'పీఎం-కిసాన్', en: 'PM-KISAN' },
  annadata_sukhibhava: { te: 'అన్నదాత సుఖీభవ', en: 'Annadata Sukhibhava' },
  pmfby: { te: 'ఫసల్ బీమా (PMFBY)', en: 'PMFBY' },
  kcc: { te: 'కిసాన్ క్రెడిట్ కార్డ్', en: 'Kisan Credit Card' },
  crop_cultivation: { te: 'పంట సాగు', en: 'Crop Cultivation' },
  crop_diseases: { te: 'పంట తెగుళ్లు', en: 'Crop Diseases' },
  fertilizers_seeds: { te: 'ఎరువులు & విత్తనాలు', en: 'Fertilizers & Seeds' },
  soil_health: { te: 'నేల ఆరోగ్యం', en: 'Soil Health' },
  irrigation: { te: 'నీటి పారుదల', en: 'Irrigation' },
  market_prices: { te: 'మార్కెట్ ధరలు', en: 'Market Prices' },
  weather: { te: 'వాతావరణం', en: 'Weather' },
  general_farming: { te: 'సాధారణ వ్యవసాయం', en: 'General Farming' },
};

const MODULE_RULES: Array<{ module: QueryModule; terms: string[]; weight?: number }> = [
  {
    module: 'pm_kisan',
    weight: 1.5,
    terms: [
      'pm kisan',
      'pm-kisan',
      'pmkisan',
      'kisan samman',
      '6000',
      '2000',
      'installment',
      'పీఎం కిసాన్',
      'పిఎం కిసాన్',
      'కిసాన్ సమ్మాన్',
      'రెండు వేలు',
      'ఆరు వేలు',
      'kisan dabbulu',
    ],
  },
  {
    module: 'annadata_sukhibhava',
    weight: 1.5,
    terms: [
      'annadata',
      'annadatha',
      'sukhibhava',
      '20000',
      '14000',
      'ccrc',
      'tenant farmer',
      'ap farmer scheme',
      'ap raitu',
      'అన్నదాత',
      'సుఖీభవ',
      'కౌలు రైతు',
      'ఇరవై వేలు',
      'పద్నాలుగు వేలు',
    ],
  },
  {
    module: 'pmfby',
    weight: 1.5,
    terms: [
      'pmfby',
      'fasal bima',
      'crop insurance',
      'insurance',
      'panta bima',
      'bima',
      'ఫసల్ బీమా',
      'పంట బీమా',
      'బీమా',
      'పంట నష్టం',
      'క్లెయిమ్',
    ],
  },
  {
    module: 'kcc',
    weight: 1.5,
    terms: [
      'kcc',
      'kisan credit card',
      'credit card',
      'crop loan',
      'agri loan',
      'farmer loan',
      'loan',
      'interest rate',
      'panta runam',
      'కిసాన్ క్రెడిట్ కార్డ్',
      'కేసీసీ',
      'పంట రుణం',
      'రుణం',
      'లోన్',
      'వడ్డీ',
    ],
  },
  {
    module: 'market_prices',
    weight: 1.3,
    terms: [
      'market price',
      'mandi price',
      'mandi rate',
      'mandi',
      'agmarknet',
      'enam',
      'price today',
      'today rate',
      'rate today',
      'quintal price',
      'dhara',
      'మార్కెట్ ధర',
      'మండీ ధర',
      'ధర ఎంత',
      'ధర',
      'రేటు ఎంత',
      'క్వింటాల్ ధర',
    ],
  },
  {
    module: 'crop_diseases',
    weight: 1.3,
    terms: [
      'disease',
      'pest',
      'insect',
      'worm',
      'fungus',
      'blight',
      'rot',
      'wilt',
      'leaf spot',
      'leaves have spots',
      'yellow leaf',
      'yellow leaves',
      'pesticide',
      'insecticide',
      'fungicide',
      'spray',
      'dose',
      'dosage',
      'tegulu',
      'purugu',
      'తెగులు',
      'పురుగు',
      'పురుగుల మందు',
      'మచ్చలు',
      'రోగం',
      'కుళ్లు',
      'వాడిపోతోంది',
    ],
  },
  {
    module: 'irrigation',
    weight: 1.2,
    terms: [
      'irrigation',
      'irrigate',
      'watering',
      'drip',
      'sprinkler',
      'pmksy',
      'micro irrigation',
      'drainage',
      'when to water',
      'నీటి పారుదల',
      'తడి',
      'డ్రిప్',
      'స్ప్రింక్లర్',
      'నీరు ఎప్పుడు',
      'నీరు పెట్టాలి',
      'neeru',
    ],
  },
  {
    module: 'fertilizers_seeds',
    weight: 1.2,
    terms: [
      'fertilizer',
      'fertiliser',
      'urea',
      'dap',
      'npk',
      'potash',
      'manure',
      'compost',
      'organic',
      'seed',
      'seeds',
      'seednet',
      'certified seed',
      'seed treatment',
      'eruvu',
      'vithanalu',
      'ఎరువు',
      'ఎరువులు',
      'యూరియా',
      'డిఏపి',
      'పొటాష్',
      'సేంద్రియ',
      'విత్తనం',
      'విత్తనాలు',
      'విత్తన శుద్ధి',
    ],
  },
  {
    module: 'soil_health',
    weight: 1.2,
    terms: [
      'soil',
      'soil health',
      'soil test',
      'soil testing',
      'ph',
      'black soil',
      'red soil',
      'alluvial',
      'sandy loam',
      'fertility',
      'మట్టి',
      'నేల',
      'నేల ఆరోగ్యం',
      'భూసార పరీక్ష',
      'మట్టి పరీక్ష',
      'నల్ల నేల',
      'ఎర్ర నేల',
      'ఒండ్రు నేల',
    ],
  },
  {
    module: 'crop_cultivation',
    weight: 1.0,
    terms: [
      'paddy',
      'rice',
      'chilli',
      'cotton',
      'groundnut',
      'maize',
      'pulses',
      'red gram',
      'black gram',
      'green gram',
      'bengal gram',
      'millet',
      'ragi',
      'cultivation',
      'sowing',
      'transplant',
      'harvest',
      'how to grow',
      'which crop',
      'best crop',
      'crop rotation',
      'vari',
      'mirchi',
      'patti',
      'వరి',
      'బియ్యం',
      'మిర్చి',
      'పత్తి',
      'వేరుశనగ',
      'మొక్కజొన్న',
      "కంది",
      'మినుము',
      'పెసర',
      'శనగ',
      'రాగి',
      'సాగు',
      'విత్తడం',
      'కోత',
      'ఏ పంట వేయాలి',
      'నారుమడి',
    ],
  },
  {
    module: 'weather',
    weight: 1.2,
    terms: [
      'weather',
      'rain',
      'forecast',
      'temperature',
      'humidity',
      'wind',
      'storm',
      'cyclone',
      'varsham',
      'vatavaranam',
      'వాతావరణం',
      'వర్షం',
      'ఎండ',
      'ఉష్ణోగ్రత',
      'తేమ',
      'తుఫాను',
      'వెదర్',
    ],
  },
  {
    module: 'government_schemes',
    weight: 1.0,
    terms: [
      'scheme',
      'schemes',
      'subsidy',
      'yojana',
      'grant',
      'pension',
      'rythu bharosa',
      'government scheme',
      'all schemes',
      'which schemes',
      'tractor subsidy',
      'drone subsidy',
      'పథకం',
      'పథకాలు',
      'సబ్సిడీ',
      'యోజన',
      'రాయితీ',
      'ప్రభుత్వ సహాయం',
      'ప్రభుత్వ పథకాలు',
      'అన్ని పథకాలు',
    ],
  },
];

export function classifyQuery(query: string): ClassificationResult {
  const normalized = query
    .toLowerCase()
    .replace(/[.,?!;:"'()[\]{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!normalized) {
    return { module: 'general_farming', confidence: 0, matchedTerms: [] };
  }

  let best: ClassificationResult = {
    module: 'general_farming',
    confidence: 0,
    matchedTerms: [],
  };
  let bestScore = 0;

  for (const rule of MODULE_RULES) {
    const matchedTerms: string[] = [];
    let rawScore = 0;
    for (const term of rule.terms) {
      if (normalized.includes(term.toLowerCase())) {
        matchedTerms.push(term);
        rawScore += term.includes(' ') || term.length >= 7 ? 3 : 2;
      }
    }
    const weighted = rawScore * (rule.weight ?? 1);
    if (weighted > bestScore) {
      bestScore = weighted;
      best = {
        module: rule.module,
        confidence: Math.min(0.98, Number((weighted / 8).toFixed(2))),
        matchedTerms,
      };
    }
  }

  // Note: treat "drip subsidy" / "solar pump subsidy" -> check scheme vs irrigation
  if (
    best.module === 'irrigation' &&
    (normalized.includes('subsidy') || normalized.includes('సబ్సిడీ') || normalized.includes('రాయితీ'))
  ) {
    return {
      module: 'irrigation',
      confidence: Math.max(best.confidence, 0.7),
      matchedTerms: [...best.matchedTerms, 'subsidy'],
    };
  }

  return best;
}
