import type { BilingualText, CropGuidanceResult, Language, Season, SoilType } from '../types';

export const SEASON_OPTIONS: Array<{ value: Season; label: BilingualText; months: BilingualText }> = [
  {
    value: 'kharif',
    label: { te: 'ఖరీఫ్', en: 'Kharif' },
    months: { te: 'జూన్ – అక్టోబర్', en: 'June – October' },
  },
  {
    value: 'rabi',
    label: { te: 'రబీ', en: 'Rabi' },
    months: { te: 'నవంబర్ – మార్చి', en: 'November – March' },
  },
  {
    value: 'summer',
    label: { te: 'వేసవి / జైద్', en: 'Summer / Zaid' },
    months: { te: 'మార్చి – మే', en: 'March – May' },
  },
];

export const SOIL_OPTIONS: Array<{ value: SoilType; label: BilingualText }> = [
  { value: 'black', label: { te: 'నల్ల రేగడి నేల', en: 'Black soil (Regur)' } },
  { value: 'red', label: { te: 'ఎర్ర నేల', en: 'Red soil' } },
  { value: 'alluvial', label: { te: 'ఒండ్రు నేల', en: 'Alluvial soil' } },
  { value: 'sandy_loam', label: { te: 'ఇసుక నేల (లోమ్)', en: 'Sandy loam' } },
];

type MatrixEntry = {
  crops: Array<{
    name: BilingualText;
    suitability: BilingualText;
    duration: BilingualText;
    waterNeed: BilingualText;
  }>;
  soilTip: BilingualText;
};

const REFERENCE_MATRIX: Record<Season, Record<SoilType, MatrixEntry>> = {
  kharif: {
    black: {
      crops: [
        {
          name: { te: 'పత్తి (Cotton)', en: 'Cotton' },
          suitability: { te: 'నల్ల రేగడి నేలలో తేమ నిల్వ వల్ల అనుకూలం', en: 'Well-suited to moisture-retaining black soil' },
          duration: { te: '150–180 రోజులు', en: '150–180 days' },
          waterNeed: { te: 'మధ్యస్థం', en: 'Moderate' },
        },
        {
          name: { te: 'మిర్చి (Chilli)', en: 'Chilli' },
          suitability: { te: 'గుంటూరు, ప్రకాశం ప్రాంతాల్లో విస్తృతంగా సాగు', en: 'Widely grown across Guntur/Prakasam belts' },
          duration: { te: '150–180 రోజులు', en: '150–180 days' },
          waterNeed: { te: 'మధ్యస్థం', en: 'Moderate' },
        },
        {
          name: { te: 'కంది (Red Gram)', en: 'Red Gram (Pigeon Pea)' },
          suitability: { te: 'అంతర పంటగా లేదా ఏక పంటగా అనుకూలం', en: 'Suitable as sole crop or intercrop' },
          duration: { te: '150–170 రోజులు', en: '150–170 days' },
          waterNeed: { te: 'తక్కువ–మధ్యస్థం', en: 'Low–Moderate' },
        },
      ],
      soilTip: {
        te: 'నల్ల నేలల్లో వర్షపు నీరు నిలవకుండా మురుగు కాలువలు తప్పనిసరిగా ఏర్పాటు చేయండి.',
        en: 'Ensure good drainage channels in black soils to prevent waterlogging during heavy monsoon rains.',
      },
    },
    red: {
      crops: [
        {
          name: { te: 'వేరుశనగ (Groundnut)', en: 'Groundnut' },
          suitability: { te: 'ఎర్ర నేలల్లో ఊడలు సులభంగా దిగుతాయి', en: 'Loose red soils support strong pod development' },
          duration: { te: '105–120 రోజులు', en: '105–120 days' },
          waterNeed: { te: 'తక్కువ–మధ్యస్థం', en: 'Low–Moderate' },
        },
        {
          name: { te: 'సజ్జ / రాగి (Millets)', en: 'Millets (Bajra / Ragi)' },
          suitability: { te: 'వర్షాధార ప్రాంతాలకు తట్టుకునే పంటలు', en: 'Resilient rainfed option for dry spells' },
          duration: { te: '85–110 రోజులు', en: '85–110 days' },
          waterNeed: { te: 'తక్కువ', en: 'Low' },
        },
        {
          name: { te: 'కంది (Red Gram)', en: 'Red Gram (Pigeon Pea)' },
          suitability: { te: 'వేరుశనగతో అంతర పంటగా మంచి ఎంపిక', en: 'Strong intercrop choice alongside groundnut' },
          duration: { te: '150–170 రోజులు', en: '150–170 days' },
          waterNeed: { te: 'తక్కువ', en: 'Low' },
        },
      ],
      soilTip: {
        te: 'ఎర్ర నేలల్లో సేంద్రియ ఎరువు / పశువుల ఎరువు వేస్తే తేమ నిల్వ సామర్థ్యం పెరుగుతుంది.',
        en: 'Adding farmyard manure or compost boosts moisture retention in red soils.',
      },
    },
    alluvial: {
      crops: [
        {
          name: { te: 'వరి (Paddy)', en: 'Paddy (Rice)' },
          suitability: { te: 'డెల్టా ఒండ్రు నేలలు మరియు కాలువ నీటికి ఉత్తమం', en: 'Ideal for delta alluvial plains with canal water' },
          duration: { te: '120–150 రోజులు', en: '120–150 days' },
          waterNeed: { te: 'అధికం', en: 'High' },
        },
        {
          name: { te: 'మొక్కజొన్న (Maize)', en: 'Maize' },
          suitability: { te: 'మంచి నీటి పారుదల ఉన్న ఒండ్రు నేలకు అనుకూలం', en: 'Performs well on well-drained alluvial loams' },
          duration: { te: '100–115 రోజులు', en: '100–115 days' },
          waterNeed: { te: 'మధ్యస్థం', en: 'Moderate' },
        },
        {
          name: { te: 'పసుపు (Turmeric)', en: 'Turmeric' },
          suitability: { te: 'సారవంతమైన నీటి పారుదల నేలల్లో బాగా పెరుగుతుంది', en: 'Thrives in fertile, well-drained alluvial soils' },
          duration: { te: '210–240 రోజులు', en: '210–240 days' },
          waterNeed: { te: 'మధ్యస్థం–అధికం', en: 'Moderate–High' },
        },
      ],
      soilTip: {
        te: 'భూసార పరీక్ష ఆధారంగా మాత్రమే యూరియా/డిఏపి వాడి నేల సారాన్ని కాపాడండి.',
        en: 'Base fertilizer planning on a Soil Health Card test to avoid over-application.',
      },
    },
    sandy_loam: {
      crops: [
        {
          name: { te: 'వేరుశనగ (Groundnut)', en: 'Groundnut' },
          suitability: { te: 'ఇసుక నేలల్లో నీటి పారుదల బాగుండి కాయలు శుభ్రంగా వస్తాయి', en: 'Good drainage gives clean pods and easy harvesting' },
          duration: { te: '105–120 రోజులు', en: '105–120 days' },
          waterNeed: { te: 'తక్కువ–మధ్యస్థం', en: 'Low–Moderate' },
        },
        {
          name: { te: 'మొక్కజొన్న (Maize)', en: 'Maize' },
          suitability: { te: 'సమయానికి తేలికపాటి నీరు ఇస్తే మంచి దిగుబడి', en: 'Good yields with timely light irrigation' },
          duration: { te: '100–115 రోజులు', en: '100–115 days' },
          waterNeed: { te: 'మధ్యస్థం', en: 'Moderate' },
        },
        {
          name: { te: 'సజ్జ (Pearl Millet)', en: 'Pearl Millet (Bajra)' },
          suitability: { te: 'తక్కువ తేమ ఉన్న భూములకు అనుకూలం', en: 'Handles lighter moisture profiles well' },
          duration: { te: '80–95 రోజులు', en: '80–95 days' },
          waterNeed: { te: 'తక్కువ', en: 'Low' },
        },
      ],
      soilTip: {
        te: 'ఇసుక నేలల్లో నీరు త్వరగా ఇంకిపోతుంది కాబట్టి తక్కువ పరిమాణంలో ఎక్కువసార్లు తడి ఇవ్వండి.',
        en: 'Sandy loam drains quickly—prefer lighter, more frequent irrigation or drip where available.',
      },
    },
  },
  rabi: {
    black: {
      crops: [
        {
          name: { te: 'శనగ (Bengal Gram)', en: 'Bengal Gram (Chickpea)' },
          suitability: { te: 'నల్ల నేలలోని నిల్వ తేమతోనే రబీలో సాగుకు ఉత్తమం', en: 'Classic rabi crop using residual black-soil moisture' },
          duration: { te: '95–110 రోజులు', en: '95–110 days' },
          waterNeed: { te: 'తక్కువ', en: 'Low' },
        },
        {
          name: { te: 'మినుము / పెసర (Pulses)', en: 'Black Gram / Green Gram' },
          suitability: { te: 'తక్కువ ఖర్చుతో నేలలో నైట్రోజన్ పెంచే పంట', en: 'Low-input pulse crop that improves soil nitrogen' },
          duration: { te: '75–90 రోజులు', en: '75–90 days' },
          waterNeed: { te: 'తక్కువ', en: 'Low' },
        },
        {
          name: { te: 'జొన్న (Sorghum)', en: 'Rabi Sorghum (Jowar)' },
          suitability: { te: 'చలికాలం తేమకు అనువైన తృణధాన్య పంట', en: 'Reliable grain and fodder crop in residual moisture' },
          duration: { te: '105–120 రోజులు', en: '105–120 days' },
          waterNeed: { te: 'తక్కువ–మధ్యస్థం', en: 'Low–Moderate' },
        },
      ],
      soilTip: {
        te: 'రబీలో నేలలోని తేమ ఆవిరి కాకుండా తేలికపాటి దుక్కి చేసి త్వరగా విత్తండి.',
        en: 'Conserve residual moisture after Kharif with light tillage and timely sowing.',
      },
    },
    red: {
      crops: [
        {
          name: { te: 'వేరుశనగ (Rabi Groundnut)', en: 'Rabi Groundnut' },
          suitability: { te: 'నీటి వసతి ఉన్న ఎర్ర నేలల్లో మంచి దిగుబడి', en: 'Strong option where limited irrigation is available' },
          duration: { te: '110–125 రోజులు', en: '110–125 days' },
          waterNeed: { te: 'మధ్యస్థం', en: 'Moderate' },
        },
        {
          name: { te: 'పొద్దుతిరుగుడు (Sunflower)', en: 'Sunflower' },
          suitability: { te: 'చల్లని రబీ వాతావరణానికి అనుకూల నూనెగింజ పంట', en: 'Suited oilseed crop for cool rabi conditions' },
          duration: { te: '90–105 రోజులు', en: '90–105 days' },
          waterNeed: { te: 'మధ్యస్థం', en: 'Moderate' },
        },
        {
          name: { te: 'రాగి (Finger Millet)', en: 'Finger Millet (Ragi)' },
          suitability: { te: 'తక్కువ నీటితో రబీలో సాగు చేయవచ్చు', en: 'Low-water cereal suitable for small holdings' },
          duration: { te: '95–110 రోజులు', en: '95–110 days' },
          waterNeed: { te: 'తక్కువ', en: 'Low' },
        },
      ],
      soilTip: {
        te: 'విత్తన శుద్ధి చేసి విత్తితే మొక్కల ఎదుగుదల బాగుంటుంది — RSKలో వివరాలను నిర్ధారించుకోండి.',
        en: 'Check recommended seed treatment guidelines with your local RSK before sowing.',
      },
    },
    alluvial: {
      crops: [
        {
          name: { te: 'మినుము (Rice-fallow Black Gram)', en: 'Black Gram (Rice-fallow)' },
          suitability: { te: 'వరి కోత తర్వాత నిల్వ తేమతో తక్కువ ఖర్చు సాగు', en: 'Low-cost relay pulse after Kharif paddy' },
          duration: { te: '75–85 రోజులు', en: '75–85 days' },
          waterNeed: { te: 'తక్కువ', en: 'Low' },
        },
        {
          name: { te: 'రబీ వరి (Rabi Paddy)', en: 'Rabi Paddy' },
          suitability: { te: 'కాలువ లేదా బోర్ నీటి వసతి ఉన్న డెల్టా ప్రాంతాలకు', en: 'Where canal or reliable borewell water is available' },
          duration: { te: '120–135 రోజులు', en: '120–135 days' },
          waterNeed: { te: 'అధికం', en: 'High' },
        },
        {
          name: { te: 'మొక్కజొన్న (Rabi Maize)', en: 'Rabi Maize' },
          suitability: { te: 'చల్లని ఉష్ణోగ్రతల్లో మంచి గింజ నాణ్యత', en: 'High grain-filling potential in cooler rabi weather' },
          duration: { te: '110–125 రోజులు', en: '110–125 days' },
          waterNeed: { te: 'మధ్యస్థం', en: 'Moderate' },
        },
      ],
      soilTip: {
        te: 'వరి తర్వాత పప్పుధాన్యాల పంట మార్పిడి చేస్తే నేల ఆరోగ్యం మెరుగుపడుతుంది.',
        en: 'Rotating pulses after paddy breaks pest cycles and enriches soil fertility.',
      },
    },
    sandy_loam: {
      crops: [
        {
          name: { te: 'టమాటా / కూరగాయలు (Vegetables)', en: 'Tomato / Seasonal Vegetables' },
          suitability: { te: 'నీటి పారుదల బాగున్న ఇసుక నేలలు కూరగాయలకు అనుకూలం', en: 'Well-drained sandy loam suits irrigated vegetables' },
          duration: { te: '90–120 రోజులు', en: '90–120 days' },
          waterNeed: { te: 'మధ్యస్థం', en: 'Moderate' },
        },
        {
          name: { te: 'వేరుశనగ (Groundnut)', en: 'Groundnut' },
          suitability: { te: 'తక్కువ నీటితో రబీలో స్థిరమైన ఎంపిక', en: 'Steady rabi crop with sprinkler or light furrow irrigation' },
          duration: { te: '110–125 రోజులు', en: '110–125 days' },
          waterNeed: { te: 'మధ్యస్థం', en: 'Moderate' },
        },
        {
          name: { te: 'నువ్వులు (Sesame)', en: 'Sesame' },
          suitability: { te: 'తక్కువ ఖర్చుతో స్వల్పకాలిక నూనెగింజ పంట', en: 'Short-duration low-input oilseed option' },
          duration: { te: '80–90 రోజులు', en: '80–90 days' },
          waterNeed: { te: 'తక్కువ', en: 'Low' },
        },
      ],
      soilTip: {
        te: 'కూరగాయల సాగులో డ్రిప్ మరియు మల్చింగ్ వాడితే నీటిని ఆదా చేయవచ్చు.',
        en: 'Drip irrigation and mulching cut water loss significantly on vegetable beds.',
      },
    },
  },
  summer: {
    black: {
      crops: [
        {
          name: { te: 'నువ్వులు (Sesame)', en: 'Sesame' },
          suitability: { te: 'ఎండలను తట్టుకునే స్వల్పకాలిక పంట', en: 'Heat-tolerant short-duration oilseed' },
          duration: { te: '80–90 రోజులు', en: '80–90 days' },
          waterNeed: { te: 'తక్కువ', en: 'Low' },
        },
        {
          name: { te: 'పెసర (Summer Green Gram)', en: 'Summer Green Gram' },
          suitability: { te: 'పరిమిత నీటి వసతి ఉంటే త్వరగా కోతకు వస్తుంది', en: 'Fast harvest window where light irrigation exists' },
          duration: { te: '65–75 రోజులు', en: '65–75 days' },
          waterNeed: { te: 'తక్కువ–మధ్యస్థం', en: 'Low–Moderate' },
        },
      ],
      soilTip: {
        te: 'వేసవి లోతు దుక్కి (Summer ploughing) చేస్తే నేలలోని తెగుళ్ల కీటకాలు తగ్గుతాయి.',
        en: 'Deep summer ploughing exposes soil pests to sunlight and improves rainwater intake later.',
      },
    },
    red: {
      crops: [
        {
          name: { te: 'నువ్వులు (Sesame)', en: 'Sesame' },
          suitability: { te: 'వేడిని తట్టుకునే తక్కువ నీటి పంట', en: 'Handles summer heat with minimal water' },
          duration: { te: '80–90 రోజులు', en: '80–90 days' },
          waterNeed: { te: 'తక్కువ', en: 'Low' },
        },
        {
          name: { te: 'పుచ్చ / కర్బూజ (Watermelon / Muskmelon)', en: 'Watermelon / Muskmelon' },
          suitability: { te: 'బోర్ లేదా డ్రిప్ నీటి వసతి ఉన్న రైతులకు మంచి ఎంపిక', en: 'Popular summer crop where borewell/drip is available' },
          duration: { te: '75–90 రోజులు', en: '75–90 days' },
          waterNeed: { te: 'మధ్యస్థం', en: 'Moderate' },
        },
      ],
      soilTip: {
        te: 'వేసవిలో ఎప్పుడూ ఉదయం లేదా సాయంత్రం మాత్రమే నీరు పెట్టండి.',
        en: 'Always irrigate early morning or late evening to avoid heat evaporation.',
      },
    },
    alluvial: {
      crops: [
        {
          name: { te: 'పెసర / మినుము (Summer Pulses)', en: 'Summer Green / Black Gram' },
          suitability: { te: 'రబీ తర్వాత ఖాళీగా ఉన్న పొలానికి మంచి పంట', en: 'Good short-cycle crop before monsoon preparation' },
          duration: { te: '65–75 రోజులు', en: '65–75 days' },
          waterNeed: { te: 'తక్కువ–మధ్యస్థం', en: 'Low–Moderate' },
        },
        {
          name: { te: 'పచ్చిరొట్ట పైర్లు (Green Manure — జీలుగ/జనుము)', en: 'Green Manure (Dhaincha / Sunhemp)' },
          suitability: { te: 'తదుపరి ఖరీఫ్ కోసం నేల సారాన్ని సహజంగా పెంచుతుంది', en: 'Builds natural organic matter before Kharif sowing' },
          duration: { te: '45–55 రోజులు', en: '45–55 days' },
          waterNeed: { te: 'తక్కువ', en: 'Low' },
        },
      ],
      soilTip: {
        te: 'ఖరీఫ్‌కు ముందు పచ్చిరొట్ట పైర్లను భూమిలో కలియదున్నితే ఎరువుల ఖర్చు తగ్గుతుంది.',
        en: 'Incorporating green manure before Kharif naturally reduces fertilizer needs.',
      },
    },
    sandy_loam: {
      crops: [
        {
          name: { te: 'పుచ్చ / దోస (Watermelon / Cucumber)', en: 'Watermelon / Cucumber' },
          suitability: { te: 'ఇసుక నేలల్లో వేసవిలో మంచి డిమాండ్ ఉన్న పంటలు', en: 'Well-suited to sandy loam with drip/furrow water' },
          duration: { te: '70–90 రోజులు', en: '70–90 days' },
          waterNeed: { te: 'మధ్యస్థం', en: 'Moderate' },
        },
        {
          name: { te: 'నువ్వులు (Sesame)', en: 'Sesame' },
          suitability: { te: 'తక్కువ నీటితో సులభంగా సాగు చేయవచ్చు', en: 'Easy low-water summer option' },
          duration: { te: '80–90 రోజులు', en: '80–90 days' },
          waterNeed: { te: 'తక్కువ', en: 'Low' },
        },
      ],
      soilTip: {
        te: 'మల్చింగ్ షీట్ లేదా పంట వ్యర్థాలు వేస్తే నేల చల్లగా ఉండి తేమ నిలుస్తుంది.',
        en: 'Organic mulch or crop residue keeps sandy soil cooler and reduces watering frequency.',
      },
    },
  },
};

export function getReferenceCropGuidance(
  season: Season,
  soilType: SoilType,
  lang: Language,
): CropGuidanceResult {
  const entry = REFERENCE_MATRIX[season][soilType];

  const cultivationSteps =
    lang === 'te'
      ? [
          'భూసార పరీక్ష ఆధారంగా పొలాన్ని 1–2 సార్లు బాగా దున్ని సేంద్రియ ఎరువు కలపండి.',
          'మీ జిల్లాకు సిఫార్సు చేసిన ధృవీకరించిన విత్తనాలను మాత్రమే ఎంచుకోండి.',
          'మొక్కల మధ్య సరైన దూరం ఉంచి విత్తండి; మొదటి 30–40 రోజులలో కలుపు నియంత్రణ చేయండి.',
          'వాతావరణాన్ని బట్టి ఉదయం లేదా సాయంత్రం తడి ఇవ్వండి; వర్షం సూచన ఉంటే తడి ఆపండి.',
          'పంటలో తెగుళ్ల లక్షణాలు కనిపిస్తే సమీప RSK / వ్యవసాయ అధికారిని సంప్రదించండి.',
        ]
      : [
          'Prepare soil with 1–2 ploughings and incorporate compost/FYM based on a Soil Health Card.',
          'Choose certified seed varieties recommended for your Andhra Pradesh district.',
          'Maintain recommended spacing and control weeds during the first 30–40 days.',
          'Schedule irrigation in the morning/evening and pause if rain is forecast.',
          'Inspect leaves regularly; consult your local RSK / Agriculture Officer if pest or disease signs appear.',
        ];

  return {
    crops: entry.crops.map((c) => ({
      name: c.name[lang],
      suitability: c.suitability[lang],
      duration: c.duration[lang],
      waterNeed: c.waterNeed[lang],
    })),
    cultivationSteps,
    soilTip: entry.soilTip[lang],
    disclaimer:
      lang === 'te'
        ? 'ఇది సాధారణ ఆంధ్రప్రదేశ్ సూచన (AI కాదు). విత్తన రకాలు మరియు స్థానిక సాగు తేదీలను మీ రైతు సేవా కేంద్రం (RSK) లేదా మండల వ్యవసాయ అధికారి వద్ద నిర్ధారించుకోండి.'
        : 'This is a general Andhra Pradesh agronomy reference (non-AI). Confirm seed varieties and local sowing windows with your Rythu Seva Kendra (RSK) or Mandal Agriculture Officer.',
    source: 'reference',
  };
}
