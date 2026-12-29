const AADHAAR_PATTERN = /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/;
const LONG_DIGITS_PATTERN = /\b\d{9,18}\b/;
const IFSC_PATTERN = /\b[A-Za-z]{4}0[A-Za-z0-9]{6}\b/;

const SENSITIVE_KEYWORDS = [
  'aadhaar',
  'aadhar',
  'bank account',
  'account number',
  'ifsc',
  'otp',
  'pin number',
  'upi pin',
  'debit card',
  'cvv',
  'my number is',
  'beneficiary status check',
  'ఆధార్',
  'బ్యాంకు ఖాతా',
  'ఖాతా నంబర్',
  'ఓటీపీ',
  'పిన్ నంబర్',
];

const PESTICIDE_DOSE_KEYWORDS = [
  'pesticide',
  'insecticide',
  'fungicide',
  'which spray',
  'what to spray',
  'dose',
  'dosage',
  'పురుగుల మందు',
  'ఏ మందు',
  'మోతాదు',
];

const CROP_HEALTH_KEYWORDS = [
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
  'yellowing',
  'medicine',
  'mandhu',
  'tegulu',
  'purugu',
  'తెగులు',
  'పురుగు',
  'మచ్చలు',
  'ఆకులు పసుపు',
  'పసుపు రంగు',
  'రోగం',
  'కుళ్లు',
  'వాడిపోతోంది',
  'ఎండిపోతోంది',
  ...PESTICIDE_DOSE_KEYWORDS,
];

export function hasSensitiveData(text: string): boolean {
  const lower = text.toLowerCase();
  if (AADHAAR_PATTERN.test(text) || LONG_DIGITS_PATTERN.test(text) || IFSC_PATTERN.test(text)) {
    return true;
  }
  return SENSITIVE_KEYWORDS.some((kw) => lower.includes(kw));
}

export function isPesticideDoseQuestion(text: string): boolean {
  const lower = text.toLowerCase();
  return PESTICIDE_DOSE_KEYWORDS.some((kw) => lower.includes(kw));
}

export function isCropHealthQuestion(text: string): boolean {
  const lower = text.toLowerCase();
  return CROP_HEALTH_KEYWORDS.some((kw) => lower.includes(kw));
}
