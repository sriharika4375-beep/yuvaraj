import { useMemo, useState } from 'react';
import { Search, AlertTriangle } from 'lucide-react';
import type { Language, SchemeLevel, SchemeRecord } from '../types';
import { UI_STRINGS } from '../i18n/strings';
import { SchemeSummaryCard } from '../components/SchemeCard';

interface SchemesScreenProps {
  language: Language;
  schemes: SchemeRecord[];
  onOpenScheme: (scheme: SchemeRecord) => void;
}

type FilterValue = 'all' | SchemeLevel;

export function SchemesScreen({ language, schemes, onOpenScheme }: SchemesScreenProps) {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return schemes.filter((s) => {
      if (filter !== 'all' && s.level !== filter) return false;
      if (!q) return true;
      return (
        s.name.en.toLowerCase().includes(q) ||
        s.name.te.toLowerCase().includes(q) ||
        s.summary.en.toLowerCase().includes(q) ||
        s.summary.te.toLowerCase().includes(q) ||
        s.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [filter, schemes, searchQuery]);

  const filters: Array<{ value: FilterValue; label: string }> = [
    { value: 'all', label: UI_STRINGS.schemes.filterAll[language] },
    { value: 'state', label: UI_STRINGS.schemes.filterState[language] },
    { value: 'central', label: UI_STRINGS.schemes.filterCentral[language] },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-extrabold text-earth-900">
          {UI_STRINGS.schemes.title[language]}
        </h2>
        <p className="mt-0.5 text-sm text-earth-600">{UI_STRINGS.schemes.subtitle[language]}</p>
      </div>

      {/* Draft verification banner */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-amber-300 bg-amber-50 p-3 text-xs font-medium text-amber-950">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
        <span>
          {language === 'te'
            ? 'ఇక్కడ ఉన్న రికార్డులు హ్యాకథాన్ డెమో డేటాగా గుర్తించబడ్డాయి. లైవ్ డెమోకు ముందు అధికారిక ప్రభుత్వ పోర్టల్‌లో ప్రతి పథకాన్ని స్వయంగా ధృవీకరించండి.'
            : 'These records are labeled as hackathon demo data. Hand-verify each scheme against its official government portal before your demo.'}
        </span>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Scheme level filter">
        {filters.map((f) => {
          const active = filter === f.value;
          return (
            <button
              key={f.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.value)}
              className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-bold transition ${
                active
                  ? 'bg-farm-700 text-white shadow-sm'
                  : 'border border-earth-300 bg-white text-earth-800 hover:bg-farm-50'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-earth-500"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={UI_STRINGS.schemes.searchPlaceholder[language]}
          className="min-h-[48px] w-full rounded-2xl border border-earth-300 bg-white pl-10 pr-4 text-sm text-earth-900 placeholder:text-earth-400 focus:border-farm-600 focus:outline-none focus:ring-2 focus:ring-farm-200"
        />
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-earth-200 bg-white p-8 text-center text-sm text-earth-600">
          {UI_STRINGS.schemes.noMatches[language]}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {filtered.map((scheme) => (
            <SchemeSummaryCard
              key={scheme.id}
              scheme={scheme}
              language={language}
              onOpen={onOpenScheme}
            />
          ))}
        </div>
      )}
    </div>
  );
}
