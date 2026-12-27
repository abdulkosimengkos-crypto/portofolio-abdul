import { useState } from 'react';
import { ArrowUpRight, Pencil, Plus, Trash2 } from 'lucide-react';
import { CATEGORY_LABELS } from '../data/defaultData';
import type {
  LanguageMode,
  PortfolioCategory,
  PortfolioItem,
} from '../types/portfolio';
import { BiSectionHeader } from './BiText';
import { PortfolioArtwork } from './PortfolioArtwork';

const FILTER_KEYS: ('all' | PortfolioCategory)[] = [
  'all',
  'digital',
  'livestream',
  'video',
  'office',
  'drafting',
];

export function PortfolioSection({
  items,
  lang,
  isCreator,
  onSelect,
  onAdd,
  onEdit,
  onDelete,
}: {
  items: PortfolioItem[];
  lang: LanguageMode;
  isCreator: boolean;
  onSelect: (item: PortfolioItem) => void;
  onAdd: () => void;
  onEdit: (item: PortfolioItem) => void;
  onDelete: (id: string) => void;
}) {
  const [filter, setFilter] = useState<'all' | PortfolioCategory>('all');

  const filtered =
    filter === 'all' ? items : items.filter((it) => it.category === filter);

  return (
    <section id="portofolio" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <BiSectionHeader
            lang={lang}
            kickerId="Karya & Pengalaman Pilihan"
            kickerEn="Selected Works & Experience"
            id="Portofolio"
            en="Portfolio"
          />
          {isCreator && (
            <button
              type="button"
              onClick={onAdd}
              className="inline-flex items-center gap-2 rounded-lg gradient-brand-bg px-4 py-2 text-xs font-semibold text-white hover:opacity-95 transition-opacity cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Tambah Item Portofolio
            </button>
          )}
        </div>

        {/* Interactive Category Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-200/70 dark:bg-slate-900 p-1.5 border border-slate-200/80 dark:border-slate-800">
          {FILTER_KEYS.map((key) => {
            const label = CATEGORY_LABELS[key];
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'gradient-brand-bg text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-800'
                }`}
              >
                {lang === 'en' ? label.en : label.id}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-12 text-center text-sm text-slate-500 dark:text-slate-400">
            {lang === 'en'
              ? 'No portfolio items in this category yet.'
              : 'Belum ada item portofolio pada kategori ini.'}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => {
              const catLabel = CATEGORY_LABELS[item.category];
              return (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all hover:border-blue-500/50 dark:hover:border-violet-500/50"
                >
                  <div
                    className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 cursor-pointer"
                    onClick={() => onSelect(item)}
                  >
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={lang === 'en' ? item.titleEn : item.titleId}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <PortfolioArtwork item={item} />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-blue-700 dark:text-blue-400">
                        {lang === 'en' ? catLabel.en : catLabel.id}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {lang === 'en' ? item.titleEn : item.titleId}
                    </h3>
                    {lang === 'bilingual' && item.titleId !== item.titleEn && (
                      <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                        {item.titleEn}
                      </p>
                    )}

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
                      {lang === 'en' ? item.descriptionEn : item.descriptionId}
                    </p>

                    <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800/80">
                      <button
                        type="button"
                        onClick={() => onSelect(item)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
                      >
                        {lang === 'en' ? 'View Details' : 'Lihat Detail'}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      {isCreator && (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onEdit(item)}
                            aria-label={`Edit ${item.titleId}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDelete(item.id)}
                            aria-label={`Hapus ${item.titleId}`}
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
        )}
      </div>
    </section>
  );
}
