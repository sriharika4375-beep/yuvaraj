import type { QuickQuestion } from '../types';

export const QUICK_QUESTIONS: QuickQuestion[] = [
  {
    id: 'q-annadata',
    tag: 'scheme',
    label: {
      te: 'అన్నదాత సుఖీభవ ఎంత ఇస్తారు?',
      en: 'Annadata Sukhibhava amount?',
    },
    query: {
      te: 'అన్నదాత సుఖీభవ పథకంలో ఎంత డబ్బు ఇస్తారు మరియు అర్హతలు ఏమిటి?',
      en: 'What is the amount and eligibility for Annadata Sukhibhava?',
    },
  },
  {
    id: 'q-pmkisan',
    tag: 'scheme',
    label: {
      te: 'పీఎం-కిసాన్ పత్రాలు ఏవి?',
      en: 'PM-KISAN documents?',
    },
    query: {
      te: 'పీఎం-కిసాన్ పథకానికి కావాల్సిన పత్రాలు మరియు దరఖాస్తు విధానం చెప్పండి.',
      en: 'What documents and steps are needed for PM-KISAN?',
    },
  },
  {
    id: 'q-pmfby',
    tag: 'scheme',
    label: {
      te: 'పంట బీమా (PMFBY) ఎలా పొందాలి?',
      en: 'How does crop insurance work?',
    },
    query: {
      te: 'ప్రధాన మంత్రి ఫసల్ బీమా యోజన పంట బీమా గురించి చెప్పండి.',
      en: 'Tell me about Pradhan Mantri Fasal Bima Yojana crop insurance.',
    },
  },
  {
    id: 'q-kcc',
    tag: 'scheme',
    label: {
      te: 'కిసాన్ క్రెడిట్ కార్డ్ వడ్డీ ఎంత?',
      en: 'KCC loan interest rate?',
    },
    query: {
      te: 'కిసాన్ క్రెడిట్ కార్డ్ పంట రుణం మరియు వడ్డీ రేటు వివరాలు చెప్పండి.',
      en: 'What are Kisan Credit Card loan details and interest rates?',
    },
  },
  {
    id: 'q-crop-health',
    tag: 'safety',
    label: {
      te: 'నా పంటకు తెగులు వచ్చింది',
      en: 'My crop has leaf disease',
    },
    query: {
      te: 'నా వరి పంట ఆకులపై మచ్చలు వచ్చాయి, ఏ పురుగుల మందు వాడాలి?',
      en: 'My paddy leaves have spots, which pesticide should I spray?',
    },
  },
  {
    id: 'q-unknown',
    tag: 'fallback',
    label: {
      te: 'ట్రాక్టర్ సబ్సిడీ ఉందా?',
      en: 'Tractor subsidy details?',
    },
    query: {
      te: 'కొత్త ట్రాక్టర్ కొనుగోలుపై ఎంత సబ్సిడీ వస్తుంది?',
      en: 'How much subsidy is available for buying a new tractor?',
    },
  },
];
