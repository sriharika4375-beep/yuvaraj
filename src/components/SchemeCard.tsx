import {
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  ListChecks,
  MessageSquareText,
  ShieldCheck,
  X,
  CalendarDays,
  AlertTriangle,
  ChevronRight,
} from 'lucide-react';
import type { Language, SchemeRecord } from '../types';
import { UI_STRINGS } from '../i18n/strings';

interface SchemeSummaryCardProps {
  scheme: SchemeRecord;
  language: Language;
  onOpen: (scheme: SchemeRecord) => void;
  compact?: boolean;
}

function isOutdatedDate(isoDate: string): boolean {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return false;
  const ageDays = (Date.now() - parsed.getTime()) / (1000 * 60 * 60 * 24);
  return ageDays > 90;
}

export function SchemeSummaryCard({
  scheme,
  language,
  onOpen,
  compact = false,
}: SchemeSummaryCardProps) {
  const outdated = isOutdatedDate(scheme.lastVerifiedDate);
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-earth-200 bg-white p-4 shadow-card transition hover:border-farm-300">
      <div>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
              scheme.level === 'state'
                ? 'bg-earth-100 text-earth-800 ring-1 ring-earth-300'
                : 'bg-farm-100 text-farm-800 ring-1 ring-farm-300'
            }`}
          >
            {scheme.level === 'state'
              ? UI_STRINGS.schemes.stateBadge[language]
              : UI_STRINGS.schemes.centralBadge[language]}
          </span>
          {scheme.demo && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
              <AlertTriangle className="h-3 w-3" aria-hidden="true" />
              {UI_STRINGS.schemes.demoDataBadge[language]}
            </span>
          )}
          {outdated && (
            <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-bold text-red-900">
              <AlertTriangle className="h-3 w-3" aria-hidden="true" />
              {UI_STRINGS.schemes.outdatedBadge[language]}
            </span>
          )}
        </div>

        <h3 className={`font-bold text-earth-900 ${compact ? 'text-base' : 'text-lg'}`}>
          {scheme.name[language]}
        </h3>
        <p className="mt-0.5 text-xs font-medium text-earth-500">
          {language === 'te' ? scheme.name.en : scheme.name.te}
        </p>

        <div className="mt-3 rounded-xl bg-farm-50 px-3 py-2 text-sm font-bold text-farm-800">
          {scheme.benefitHighlight[language]}
        </div>

        {!compact && (
          <p className="mt-2.5 text-sm leading-relaxed text-earth-700">{scheme.summary[language]}</p>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-earth-100 pt-3">
        <span className="inline-flex items-center gap-1 text-xs text-earth-600">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          {UI_STRINGS.schemes.lastVerified[language]}: {scheme.lastVerifiedDate}
        </span>
        <button
          type="button"
          onClick={() => onOpen(scheme)}
          className="inline-flex min-h-[40px] items-center gap-1 rounded-xl bg-farm-700 px-3.5 py-2 text-sm font-bold text-white transition hover:bg-farm-800 active:scale-[0.98]"
        >
          {UI_STRINGS.schemes.viewDetails[language]}
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

interface SchemeDetailModalProps {
  scheme: SchemeRecord;
  language: Language;
  onClose: () => void;
  onAskAbout: (scheme: SchemeRecord) => void;
}

export function SchemeDetailModal({
  scheme,
  language,
  onClose,
  onAskAbout,
}: SchemeDetailModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-earth-900/60 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheme-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-earth-200 bg-farm-50 p-4 sm:p-5">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                  scheme.level === 'state'
                    ? 'bg-earth-200 text-earth-900'
                    : 'bg-farm-200 text-farm-900'
                }`}
              >
                {scheme.level === 'state'
                  ? UI_STRINGS.schemes.stateBadge[language]
                  : UI_STRINGS.schemes.centralBadge[language]}
              </span>
              {scheme.demo && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 ring-1 ring-amber-300">
                  <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                  {UI_STRINGS.schemes.demoDataBadge[language]}
                </span>
              )}
            </div>
            <h2 id="scheme-modal-title" className="text-xl font-bold leading-snug text-earth-900">
              {scheme.name[language]}
            </h2>
            <p className="mt-0.5 text-xs font-medium text-earth-600">
              {language === 'te' ? scheme.name.en : scheme.name.te}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={UI_STRINGS.schemes.closeDetails[language]}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-earth-200 bg-white text-earth-700 hover:bg-earth-100"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-5">
          <div className="rounded-2xl bg-farm-700 p-4 text-white">
            <p className="text-xs font-semibold uppercase tracking-wide text-farm-100">
              {UI_STRINGS.schemes.benefits[language]}
            </p>
            <p className="mt-1 text-lg font-extrabold">{scheme.benefitHighlight[language]}</p>
            <p className="mt-1.5 text-sm text-farm-50">{scheme.summary[language]}</p>
          </div>

          <section>
            <h3 className="mb-2 flex items-center gap-2 text-base font-bold text-earth-900">
              <CheckCircle2 className="h-5 w-5 text-farm-700" aria-hidden="true" />
              {UI_STRINGS.schemes.eligibility[language]}
            </h3>
            <ul className="space-y-2 rounded-2xl bg-earth-50 p-3.5 text-sm leading-relaxed text-earth-800">
              {scheme.eligibility[language].map((item, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-farm-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="mb-2 flex items-center gap-2 text-base font-bold text-earth-900">
              <ShieldCheck className="h-5 w-5 text-farm-700" aria-hidden="true" />
              {UI_STRINGS.schemes.benefits[language]}
            </h3>
            <ul className="space-y-2 rounded-2xl bg-farm-50 p-3.5 text-sm leading-relaxed text-earth-800">
              {scheme.benefits[language].map((item, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-farm-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="mb-2 flex items-center gap-2 text-base font-bold text-earth-900">
              <FileCheck2 className="h-5 w-5 text-earth-600" aria-hidden="true" />
              {UI_STRINGS.schemes.documents[language]}
            </h3>
            <ul className="space-y-2 rounded-2xl border border-earth-200 bg-white p-3.5 text-sm leading-relaxed text-earth-800">
              {scheme.documents[language].map((item, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-earth-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="mb-2 flex items-center gap-2 text-base font-bold text-earth-900">
              <ListChecks className="h-5 w-5 text-farm-700" aria-hidden="true" />
              {UI_STRINGS.schemes.howToApply[language]}
            </h3>
            <ol className="space-y-2 rounded-2xl border border-earth-200 bg-white p-3.5 text-sm leading-relaxed text-earth-800">
              {scheme.applicationSteps[language].map((item, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-farm-100 text-xs font-bold text-farm-800">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </section>

          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-sm text-earth-800">
            <p className="font-bold text-amber-950">{UI_STRINGS.schemes.whereToConfirm[language]}</p>
            <p className="mt-1 leading-relaxed">{scheme.whereToConfirm[language]}</p>
            <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-earth-700">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              {UI_STRINGS.schemes.lastVerified[language]}: {scheme.lastVerifiedDate}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 border-t border-earth-200 bg-white p-4 sm:grid-cols-2">
          <a
            href={scheme.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-farm-700 bg-white px-4 py-2.5 text-sm font-bold text-farm-800 transition hover:bg-farm-50"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            {UI_STRINGS.schemes.openPortal[language]}
          </a>
          <button
            type="button"
            onClick={() => onAskAbout(scheme)}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-farm-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-farm-800"
          >
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
            {UI_STRINGS.schemes.askAbout[language]}
          </button>
        </div>
      </div>
    </div>
  );
}
