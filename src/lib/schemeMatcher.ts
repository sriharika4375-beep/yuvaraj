import type { SchemeRecord } from '../types';

export type QuestionIntent = 'eligibility' | 'benefits' | 'documents' | 'steps' | 'overview';

export function detectIntent(query: string): QuestionIntent {
  const q = query.toLowerCase();
  if (
    ['document', 'paper', 'card', 'proof', 'passbook', 'patralu', 'పత్రాలు', 'కాగితాలు', 'కార్డు', 'డాక్యుమెంట్లు'].some(
      (k) => q.includes(k),
    )
  ) {
    return 'documents';
  }
  if (
    [
      'how to apply',
      'apply',
      'register',
      'registration',
      'step',
      'process',
      'where to go',
      'దరఖాస్తు',
      'నమోదు',
      'ఎలా చేయాలి',
      'ఎక్కడ',
      'అప్లై',
    ].some((k) => q.includes(k))
  ) {
    return 'steps';
  }
  if (
    ['eligib', 'who can', 'qualify', 'exclude', 'arhata', 'అర్హత', 'ఎవరు', 'అర్హులు', 'రావచ్చా'].some((k) =>
      q.includes(k),
    )
  ) {
    return 'eligibility';
  }
  if (
    [
      'amount',
      'money',
      'benefit',
      'how much',
      'interest',
      'rate',
      'installment',
      'dabbulu',
      'ఎంత',
      'డబ్బు',
      'సహాయం',
      'వడ్డీ',
      'ప్రయోజనం',
      'విడత',
    ].some((k) => q.includes(k))
  ) {
    return 'benefits';
  }
  return 'overview';
}

export function isWeatherQuestion(query: string): boolean {
  const q = query.toLowerCase();
  return [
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
  ].some((k) => q.includes(k));
}

export function isMarketPriceQuestion(query: string): boolean {
  const q = query.toLowerCase();
  return [
    'market price',
    'mandi price',
    'mandi rate',
    'price today',
    'today rate',
    'rate today',
    'quintal price',
    'dhara',
    'మార్కెట్ ధర',
    'మండీ ధర',
    'ధర ఎంత',
    'క్వింటాల్ ధర',
    'రేటు ఎంత',
  ].some((k) => q.includes(k));
}

export function isSchemeLikeQuestion(query: string): boolean {
  const q = query.toLowerCase();
  return [
    'subsidy',
    'scheme',
    'yojana',
    'grant',
    'benefit',
    'pension',
    'rythu bharosa',
    'tractor subsidy',
    'drip subsidy',
    'solar pump scheme',
    'eligib',
    'సబ్సిడీ',
    'పథకం',
    'యోజన',
    'రాయితీ',
    'ప్రభుత్వ సహాయం',
    'అర్హత',
    'పెన్షన్',
  ].some((k) => q.includes(k));
}

export function isListAllSchemesQuestion(query: string): boolean {
  const q = query.toLowerCase();
  return [
    'all schemes',
    'what schemes',
    'list schemes',
    'which schemes',
    'available schemes',
    'government schemes',
    'అన్ని పథకాలు',
    'ఏ పథకాలు',
    'పథకాల జాబితా',
    'ప్రభుత్వ పథకాలు',
  ].some((k) => q.includes(k));
}

export function matchSchemes(query: string, schemes: SchemeRecord[]): SchemeRecord[] {
  const normalized = query
    .toLowerCase()
    .replace(/[.,?!;:"'()[\]{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!normalized) {
    return [];
  }

  // Prevent generic words like "scheme" / "పథకం" alone from matching unrelated queries like "tractor subsidy scheme"
  const scored = schemes
    .map((scheme) => {
      let score = 0;

      if (normalized.includes(scheme.id.replace('-', ' ')) || normalized.includes(scheme.id)) {
        score += 10;
      }
      if (normalized.includes(scheme.shortName.en.toLowerCase())) {
        score += 9;
      }
      if (normalized.includes(scheme.shortName.te.toLowerCase())) {
        score += 9;
      }

      for (const kw of scheme.keywords) {
        const kwLower = kw.toLowerCase();
        if (normalized.includes(kwLower)) {
          // Stronger weight for multi-word / specific keywords
          score += kwLower.includes(' ') || kwLower.length >= 7 ? 5 : 3;
        }
      }

      return { scheme, score };
    })
    .filter((item) => item.score >= 3)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return [];
  }

  const topScore = scored[0].score;
  return scored.filter((item) => item.score >= Math.max(3, topScore - 3)).slice(0, 2).map((i) => i.scheme);
}
