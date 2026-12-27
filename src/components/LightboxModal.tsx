import { useEffect, useState } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';

export interface LightboxPayload {
  title: string;
  subtitle?: string;
  description?: string;
  meta?: string[];
  imageUrl?: string;
  secondaryImageUrl?: string;
  secondaryImageLabel?: string;
  pdfUrl?: string;
  externalUrl?: string;
  breakdown?: { label: string; value: string }[];
  isQr?: boolean;
}

export function LightboxModal({
  item,
  onClose,
}: {
  item: LightboxPayload | null;
  onClose: () => void;
}) {
  const [showSecondary, setShowSecondary] = useState(false);

  useEffect(() => {
    setShowSecondary(false);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  const activeImage =
    showSecondary && item.secondaryImageUrl
      ? item.secondaryImageUrl
      : item.imageUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight">
              {item.title}
            </h3>
            {item.subtitle && (
              <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                {item.subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-6 space-y-5">
          {item.secondaryImageUrl && item.imageUrl && (
            <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
              <button
                type="button"
                onClick={() => setShowSecondary(false)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  !showSecondary
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Sertifikat / Certificate
              </button>
              <button
                type="button"
                onClick={() => setShowSecondary(true)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  showSecondary
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {item.secondaryImageLabel || 'Halaman 2 / Page 2'}
              </button>
            </div>
          )}

          {activeImage && (
            <div
              className={`overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 ${
                item.isQr
                  ? 'bg-white p-6 flex items-center justify-center'
                  : 'bg-slate-100 dark:bg-slate-950'
              }`}
            >
              <img
                src={activeImage}
                alt={item.title}
                referrerPolicy="no-referrer"
                className={`mx-auto object-contain ${
                  item.isQr ? 'max-h-[380px] w-full max-w-[380px]' : 'max-h-[60vh] w-full'
                }`}
              />
            </div>
          )}

          {item.breakdown && item.breakdown.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-b border-slate-200 dark:border-slate-800 py-4">
              {item.breakdown.map((entry) => (
                <div key={entry.label}>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {entry.label}
                  </div>
                  <div className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-white">
                    {entry.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {item.meta && item.meta.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 font-mono">
              {item.meta.filter(Boolean).map((m, i) => (
                <span key={i} className="inline-flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">·</span>}
                  <span>{m}</span>
                </span>
              ))}
            </div>
          )}

          {item.description && (
            <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {item.description}
            </p>
          )}
        </div>

        {(item.pdfUrl || item.externalUrl) && (
          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 dark:border-slate-800 px-5 py-3.5 sm:px-6 bg-slate-50/70 dark:bg-slate-950/50">
            {item.pdfUrl && (
              <a
                href={item.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-2 rounded-lg gradient-brand-bg px-4 py-2 text-xs sm:text-sm font-medium text-white hover:opacity-95 transition-opacity whitespace-nowrap"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Unduh PDF / Download PDF
              </a>
            )}
            {item.externalUrl && (
              <a
                href={item.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Buka Tautan / Open Link
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
