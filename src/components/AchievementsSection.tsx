import {
  Award,
  ExternalLink,
  Pencil,
  Plus,
  Trash2,
  Youtube,
} from 'lucide-react';
import type { AchievementItem, LanguageMode } from '../types/portfolio';
import { BiSectionHeader } from './BiText';

const CATEGORY_NAME: Record<AchievementItem['category'], { id: string; en: string }> = {
  language: { id: 'Bahasa Inggris', en: 'English Language' },
  it: { id: 'IT & Perkantoran', en: 'IT & Office' },
  award: { id: 'Penghargaan', en: 'Award' },
  creative: { id: 'Kreatif & Media', en: 'Creative & Media' },
  leadership: { id: 'Ketangguhan & Tim', en: 'Resilience & Team' },
};

export function AchievementsSection({
  items,
  lang,
  isCreator,
  onSelect,
  onAdd,
  onEdit,
  onDelete,
}: {
  items: AchievementItem[];
  lang: LanguageMode;
  isCreator: boolean;
  onSelect: (item: AchievementItem) => void;
  onAdd: () => void;
  onEdit: (item: AchievementItem) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <section
      id="prestasi"
      className="py-16 sm:py-24 bg-white dark:bg-slate-950/60 border-t border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <BiSectionHeader
            lang={lang}
            kickerId="Bahasa Inggris, IT & Penghargaan"
            kickerEn="English, IT & Honors"
            id="Prestasi & Sertifikasi"
            en="Achievements & Certifications"
          />
          {isCreator && (
            <button
              type="button"
              onClick={onAdd}
              className="inline-flex items-center gap-2 rounded-lg gradient-brand-bg px-4 py-2 text-xs font-semibold text-white hover:opacity-95 transition-opacity cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Tambah Prestasi
            </button>
          )}
        </div>

        {/* Highlight Strip: Real TOEFL Growth & Microsoft Office Proof */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900 p-6">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-blue-400">
              {lang === 'en'
                ? 'Verified English Growth (TOEFL Prediction)'
                : 'Bukti Peningkatan Skor Bahasa Inggris (TOEFL Prediction)'}
            </p>
            <div className="mt-3 space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
                  <span>Agustus 2023 · ESF (ELTA)</span>
                  <span className="font-mono font-bold tabular-nums">337 / 677</span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-slate-500 dark:bg-slate-400"
                    style={{ width: `${Math.round((337 / 677) * 100)}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                  <span>Februari 2026 · Language Training Centre</span>
                  <span className="font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                    493 / 677 (+156)
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full gradient-brand-line"
                    style={{ width: `${Math.round((493 / 677) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-slate-200 dark:lg:border-slate-800 lg:pl-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
              {lang === 'en'
                ? 'Office & IT Certification'
                : 'Sertifikasi Microsoft Office'}
            </p>
            <div className="mt-1.5 font-display text-2xl font-bold text-slate-900 dark:text-white">
              INTERMEDIATE
            </div>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {lang === 'en'
                ? 'Excel, Word & PowerPoint Bootcamp · 25 Hours (VLOOKUP, Pivot Table, Dashboard & VBA Macro). Valid until 29 Aug 2027.'
                : 'Bootcamp Excel, Word & PowerPoint · 25 JP (VLOOKUP, Pivot Table, Dashboard & VBA Macro). Berlaku s.d. 29 Agu 2027.'}
            </p>
          </div>
        </div>

        {/* Certificate Cards Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((ach) => {
            const catLabel = CATEGORY_NAME[ach.category];
            return (
              <article
                key={ach.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-white dark:bg-slate-900 transition-all hover:border-blue-500/50 dark:hover:border-violet-500/50 ${
                  ach.highlight
                    ? 'border-blue-500/35 dark:border-blue-500/35'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div
                  onClick={() => onSelect(ach)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 cursor-pointer"
                >
                  {ach.imageUrl ? (
                    <img
                      src={ach.imageUrl}
                      alt={lang === 'en' ? ach.titleEn : ach.titleId}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : ach.id === 'ach-youtube' || ach.category === 'creative' ? (
                    <div className="h-full w-full bg-gradient-to-br from-blue-600 via-violet-600 to-emerald-600 p-5 text-white flex flex-col justify-between">
                      <div className="flex items-center justify-between text-xs font-mono opacity-90">
                        <span>YOUTUBE CREATOR</span>
                        <Youtube className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="font-display text-3xl font-bold tabular-nums">
                          2.000+
                        </div>
                        <div className="text-xs text-white/90">
                          Subscribers · abdulkosim ej channel
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-slate-800 to-slate-900 p-5 text-white flex flex-col justify-between">
                      <Award className="h-7 w-7 text-emerald-400" aria-hidden="true" />
                      <div className="font-display text-lg font-bold">
                        {ach.scoreOrLevel || ach.dateLabel}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium text-violet-700 dark:text-violet-400">
                      {lang === 'en' ? catLabel.en : catLabel.id}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{ach.dateLabel}</span>
                    {ach.scoreOrLevel && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                          {ach.scoreOrLevel}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {lang === 'en' ? ach.titleEn : ach.titleId}
                  </h3>
                  {lang === 'bilingual' && ach.titleId !== ach.titleEn && (
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {ach.titleEn}
                    </p>
                  )}

                  <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                    {ach.issuer}
                  </p>

                  {ach.certificateNo && (
                    <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      No: {ach.certificateNo}
                    </p>
                  )}

                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
                    {lang === 'en' ? ach.descriptionEn : ach.descriptionId}
                  </p>

                  <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => onSelect(ach)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
                    >
                      {ach.imageUrl
                        ? lang === 'en'
                          ? 'View Certificate'
                          : 'Lihat Sertifikat'
                        : lang === 'en'
                        ? 'Details'
                        : 'Detail'}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {isCreator && (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onEdit(ach)}
                          aria-label={`Edit ${ach.titleId}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(ach.id)}
                          aria-label={`Hapus ${ach.titleId}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
