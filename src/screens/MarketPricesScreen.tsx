import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Search,
  RefreshCw,
  ExternalLink,
  AlertTriangle,
  CalendarDays,
  Store,
  Loader2,
} from 'lucide-react';
import type { APLocation, Language, MarketPricesResponse } from '../types';
import { UI_STRINGS } from '../i18n/strings';
import { fetchMarketPrices } from '../lib/apiClient';

interface MarketPricesScreenProps {
  language: Language;
  locations: APLocation[];
  onBackHome: () => void;
}

export function MarketPricesScreen({
  language,
  locations,
  onBackHome,
}: MarketPricesScreenProps) {
  const [district, setDistrict] = useState('');
  const [commodity, setCommodity] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<MarketPricesResponse | null>(null);

  const loadPrices = useCallback(async (dist: string, comm: string) => {
    setLoading(true);
    const res = await fetchMarketPrices({ district: dist, commodity: comm.trim() });
    setData(res);
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadPrices('', '');
  }, [loadPrices]);

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2 text-sm font-bold text-farm-800 hover:bg-farm-50"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {UI_STRINGS.backHome[language]}
      </button>

      <div>
        <h2 className="text-xl font-extrabold text-earth-900">
          {UI_STRINGS.market.title[language]}
        </h2>
        <p className="mt-0.5 text-sm text-earth-600">{UI_STRINGS.market.subtitle[language]}</p>
      </div>

      {/* Filters */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void loadPrices(district, commodity);
        }}
        className="grid grid-cols-1 gap-2.5 rounded-2xl border border-earth-200 bg-white p-4 shadow-card sm:grid-cols-3"
      >
        <div>
          <label
            htmlFor="market-district"
            className="mb-1 block text-xs font-bold text-earth-800"
          >
            {UI_STRINGS.market.districtLabel[language]}
          </label>
          <select
            id="market-district"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="min-h-[46px] w-full rounded-xl border border-earth-300 bg-earth-50 px-3 text-sm font-semibold text-earth-900 focus:border-farm-600 focus:outline-none"
          >
            <option value="">{UI_STRINGS.market.allDistricts[language]}</option>
            {locations.map((loc) => (
              <option key={loc.id} value={loc.name.en}>
                {loc.name[language]} ({loc.district[language]})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="market-commodity"
            className="mb-1 block text-xs font-bold text-earth-800"
          >
            {UI_STRINGS.market.marketName[language]} / Crop
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-earth-400"
              aria-hidden="true"
            />
            <input
              id="market-commodity"
              type="text"
              value={commodity}
              onChange={(e) => setCommodity(e.target.value)}
              placeholder={UI_STRINGS.market.commodityPlaceholder[language]}
              className="min-h-[46px] w-full rounded-xl border border-earth-300 bg-earth-50 pl-9 pr-3 text-sm text-earth-900 placeholder:text-earth-400 focus:border-farm-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-farm-700 px-4 text-sm font-bold text-white hover:bg-farm-800 disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            {UI_STRINGS.market.searchButton[language]}
          </button>
        </div>
      </form>

      {loading && (
        <div className="flex items-center justify-center gap-2 rounded-2xl border border-earth-200 bg-white p-8 text-sm font-semibold text-farm-800">
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
          {UI_STRINGS.market.loading[language]}
        </div>
      )}

      {!loading && data && !data.configured && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            <div>
              <h3 className="text-base font-bold">
                {UI_STRINGS.market.notConfiguredTitle[language]}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed">
                {UI_STRINGS.market.notConfiguredBody[language]}
              </p>
            </div>
          </div>
        </div>
      )}

      {!loading && data?.configured && data.error && (
        <div className="rounded-2xl border border-red-300 bg-red-50 p-4 text-sm font-medium text-red-900">
          {data.error}
        </div>
      )}

      {!loading && data?.configured && !data.error && data.records.length === 0 && (
        <div className="rounded-2xl border border-earth-200 bg-white p-8 text-center text-sm text-earth-600">
          {UI_STRINGS.market.noRecords[language]}
        </div>
      )}

      {!loading && data?.configured && data.records.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-semibold text-earth-600">
            {data.source} • {data.records.length} records
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {data.records.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-earth-200 bg-white p-4 shadow-card"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-earth-900">{item.commodity}</h3>
                    {item.variety && (
                      <p className="text-xs font-medium text-earth-500">{item.variety}</p>
                    )}
                  </div>
                  {item.modalPrice !== null && (
                    <div className="rounded-xl bg-farm-50 px-3 py-1.5 text-right">
                      <p className="text-[11px] font-semibold text-farm-700">
                        {UI_STRINGS.market.modalPrice[language]}
                      </p>
                      <p className="text-base font-extrabold text-farm-900">
                        ₹{item.modalPrice.toLocaleString('en-IN')}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-3 space-y-1 text-xs text-earth-700">
                  <p className="flex items-center gap-1.5 font-semibold">
                    <Store className="h-3.5 w-3.5 text-farm-700" aria-hidden="true" />
                    {item.market} {item.district ? `(${item.district})` : ''}
                  </p>
                  <p className="font-medium">
                    {UI_STRINGS.market.minMax[language]}: ₹
                    {item.minPrice?.toLocaleString('en-IN') ?? '—'} / ₹
                    {item.maxPrice?.toLocaleString('en-IN') ?? '—'}{' '}
                    {UI_STRINGS.market.perQuintal[language]}
                  </p>
                  <p className="flex items-center gap-1.5 text-earth-500">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    {UI_STRINGS.market.updatedDate[language]}: {item.arrivalDate || '—'}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Official Portal Links */}
      <section className="rounded-2xl border border-earth-200 bg-white p-4 shadow-card">
        <p className="mb-2.5 text-sm font-bold text-earth-900">
          {UI_STRINGS.market.officialPortals[language]}
        </p>
        <div className="flex flex-wrap gap-2.5">
          <a
            href="https://agmarknet.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-farm-700 px-4 py-2 text-sm font-bold text-farm-800 hover:bg-farm-50"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            AGMARKNET
          </a>
          <a
            href="https://enam.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-farm-700 px-4 py-2 text-sm font-bold text-farm-800 hover:bg-farm-50"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            e-NAM Portal
          </a>
        </div>
      </section>
    </div>
  );
}
