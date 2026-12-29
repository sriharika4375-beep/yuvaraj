# Agri Voice (అగ్రి వాయిస్)

Mobile-first Telugu & English AI-powered agricultural voice assistant for Andhra Pradesh farmers, built from the original **Farm Saathi Product Requirements Document**.

## Features

1. **AI Farming Assistant (Voice + Text):** Ask agricultural or scheme questions in Telugu or English via microphone (Web Speech API `te-IN` / `en-IN`) or text, with automatic spoken replies and Replay/Stop controls. Includes Aadhaar/bank privacy warning and crop-health referral guardrails.
2. **Government Schemes:** Filter by **All / Andhra Pradesh / Central**, search in Telugu or English, inspect eligibility, benefits, documents, application steps, official portal links, last verified dates, `Demo Data — Verify` badges, and automatic **Outdated (>90 days)** warnings.
3. **Crop Guidance:** Choose Andhra Pradesh location, season (Kharif / Rabi / Summer), and soil type (Black / Red / Alluvial / Sandy Loam) for crop recommendations and basic cultivation steps. Uses Live AI when `GEMINI_API_KEY` is configured, and falls back honestly to a labeled **General AP Reference (Non-AI)** otherwise.
4. **Crop Disease Assistance:** Upload or capture a crop leaf photo (JPEG/PNG/WebP, max 4 MB), analyze via **Gemini Vision** (`/api/diagnose-crop`) returning possible condition, confidence %, observed signs, safe next steps, and mandatory expert/Kisan Call Centre (`1800-180-1551`) verification. Never generates fake diagnoses when no AI key is configured.
5. **Market Prices:** Fetches real Andhra Pradesh mandi rates (market name, commodity, variety, min/max/modal ₹/quintal, and arrival/update date) from the official **data.gov.in AGMARKNET** API (`/api/market-prices`). Never generates fictional prices; shows official AGMARKNET / e-NAM portal links when `DATA_GOV_API_KEY` is not set.
6. **Weather & Farming Advisory:** Live **Open-Meteo** conditions and 5-day forecast for 12 Andhra Pradesh locations (+ GPS), connected to dynamic weather-based farming recommendations (rain/irrigation/wind/humidity/heat).

## Running Locally

> Requires **Node.js 18+**. On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm.ps1`.

```powershell
npm.cmd install
npm.cmd run build
npm.cmd run dev
```

### Optional: Enable Live AI & Live Market Prices

1. Copy `.env.example` to `.env`:
   - `GEMINI_API_KEY` — enables Live AI general farming answers, tailored crop guidance, and crop disease image analysis (Gemini Vision).
   - `DATA_GOV_API_KEY` — free key from `https://data.gov.in` to enable official live AGMARKNET mandi prices.
2. Start the Node proxy in a second terminal:
   ```powershell
   npm.cmd run dev:server
   ```

## Backend Proxy Endpoints (`server/index.mjs`)

| Method | Endpoint | Purpose | Required Env Key |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Reports `{ ok, liveAI, liveMarket }` | None |
| `POST` | `/api/ask` | Grounded scheme Q&A & general farming Q&A | `GEMINI_API_KEY` |
| `POST` | `/api/crop-guidance` | Location/season/soil crop recommendations | `GEMINI_API_KEY` |
| `POST` | `/api/diagnose-crop` | Crop leaf image screening (Gemini Vision) | `GEMINI_API_KEY` |
| `GET` | `/api/market-prices` | Official AGMARKNET mandi prices | `DATA_GOV_API_KEY` |

## Important Honesty & Safety Notes

- Seed records in `src/data/schemes.json` are marked `"demo": true` — hand-verify every record against its official portal (`pmkisan.gov.in`, `annadathasukhibhava.ap.gov.in`, `pmfby.gov.in`, `fasalrin.gov.in`) before presenting.
- No fake disease diagnoses, no fake AI replies, and no fictional market prices are ever generated.
- Never share Aadhaar numbers, bank details, or OTPs inside the app.
- For urgent crop disease or pest decisions, always confirm with a local Agriculture Officer / Rythu Seva Kendra (RSK) or call **1800-180-1551**.
