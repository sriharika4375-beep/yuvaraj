import type { WeatherAdvisoryItem, WeatherData } from '../types';

export function buildWeatherAdvisories(weather: WeatherData): WeatherAdvisoryItem[] {
  const items: WeatherAdvisoryItem[] = [];
  const nextRainyDay = weather.daily.slice(0, 3).some((d) => d.rainChance >= 60);

  if (weather.rainChance >= 60 || nextRainyDay) {
    items.push({
      id: 'rain',
      level: 'alert',
      title: {
        te: 'వర్షం హెచ్చరిక — నీటి పారుదల & స్ప్రే వాయిదా',
        en: 'Rain Outlook — Pause Irrigation & Spraying',
      },
      advice: {
        te: 'వర్షం అవకాశం ఎక్కువగా ఉన్నందున పొలానికి నీరు పెట్టడం మరియు స్ప్రే పనులు వాయిదా వేయండి. నీరు నిలవకుండా కాలువలను శుభ్రంగా ఉంచండి; కోసిన పంటను కవర్ చేసి నిల్వ చేయండి.',
        en: 'With high rain probability, hold off on irrigation and foliar sprays. Keep field drainage channels clear and protect harvested produce under dry cover.',
      },
    });
  } else if (weather.rainChance <= 20 && weather.temperature >= 33) {
    items.push({
      id: 'heat',
      level: 'caution',
      title: {
        te: 'అధిక ఉష్ణోగ్రత — ఉదయం/సాయంత్రం తడి ఇవ్వండి',
        en: 'High Heat — Irrigate Early Morning or Evening',
      },
      advice: {
        te: `ఉష్ణోగ్రత ${weather.temperature}°C ఉన్నందున మధ్యాహ్నం బదులు ఉదయం లేదా సాయంత్రం నీరు పెట్టడం వల్ల నీటి నష్టం తగ్గుతుంది. తేమ నిల్వ కోసం మల్చింగ్ ఉపయోగపడుతుంది.`,
        en: `At ${weather.temperature}°C, irrigate early morning or late evening to reduce evaporation loss. Mulching helps retain soil moisture.`,
      },
    });
  }

  if (weather.windSpeed >= 20) {
    items.push({
      id: 'wind',
      level: 'caution',
      title: {
        te: 'బలమైన గాలులు — స్ప్రే చేయడం మానుకోండి',
        en: 'Strong Wind — Avoid Spraying Operations',
      },
      advice: {
        te: `గాలి వేగం ${weather.windSpeed} km/h ఉంది. గాలి ఎక్కువగా ఉన్నప్పుడు స్ప్రే చేయడం వల్ల మందు వృధా అవుతుంది; అరటి, టమాటా వంటి పంటలకు ఆధారం ఇవ్వండి.`,
        en: `Wind speed is ${weather.windSpeed} km/h. Avoid spraying to prevent drift, and check staking/support for tall or fruiting crops.`,
      },
    });
  }

  if (weather.humidity >= 80) {
    items.push({
      id: 'humidity',
      level: 'caution',
      title: {
        te: 'తేమ ఎక్కువ — ఆకు మచ్చలు గమనించండి',
        en: 'High Humidity — Monitor Crops for Leaf Stress',
      },
      advice: {
        te: `గాలిలో తేమ ${weather.humidity}% ఉన్నందున శిలీంధ్ర తెగుళ్ల అవకాశం పెరుగుతుంది. ఆకులపై మచ్చలు కనిపిస్తే ఫోటో తీసి వ్యవసాయ అధికారి / RSK వద్ద నిర్ధారించుకోండి.`,
        en: `Humidity is ${weather.humidity}%, which can favor fungal stress. Watch leaves closely; if spots appear, consult your Agriculture Officer / RSK.`,
      },
    });
  }

  if (items.length === 0) {
    items.push({
      id: 'favorable',
      level: 'good',
      title: {
        te: 'పొలం పనులకు అనుకూల వాతావరణం',
        en: 'Favorable Conditions for Routine Field Work',
      },
      advice: {
        te: 'సాధారణ కలుపు తీత, ఎరువుల నిర్వహణ, విత్తనం లేదా పంట పరిశీలన పనులకు ప్రస్తుత వాతావరణం అనుకూలంగా ఉంది.',
        en: 'Conditions are generally suitable for weeding, routine field scouting, soil preparation, or planned nutrient application.',
      },
    });
  }

  return items;
}
