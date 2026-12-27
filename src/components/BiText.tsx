import type { LanguageMode } from '../types/portfolio';

interface BiHeadingProps {
  lang: LanguageMode;
  id: string;
  en: string;
  className?: string;
  subClassName?: string;
}

export function BiSectionHeader({
  lang,
  id,
  en,
  kickerId,
  kickerEn,
}: {
  lang: LanguageMode;
  id: string;
  en: string;
  kickerId: string;
  kickerEn: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-medium tracking-wide text-blue-700 dark:text-blue-400">
        {lang === 'en' ? kickerEn : lang === 'id' ? kickerId : `${kickerId} · ${kickerEn}`}
      </p>
      <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 [text-wrap:balance]">
        {lang === 'en' ? en : id}
      </h2>
      {lang === 'bilingual' && id !== en && (
        <p className="mt-1 font-display text-lg sm:text-xl font-medium text-slate-500 dark:text-slate-400">
          {en}
        </p>
      )}
    </div>
  );
}

export function BiInline({
  lang,
  id,
  en,
  className = '',
}: BiHeadingProps) {
  if (lang === 'en') return <span className={className}>{en}</span>;
  if (lang === 'id') return <span className={className}>{id}</span>;
  if (id === en) return <span className={className}>{id}</span>;
  return (
    <span className={className}>
      {id} <span className="font-normal opacity-75">/ {en}</span>
    </span>
  );
}

export function BiParagraph({
  lang,
  id,
  en,
  className = 'text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300',
  subClassName = 'mt-2 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400',
}: BiHeadingProps) {
  if (lang === 'en') return <p className={className}>{en}</p>;
  if (lang === 'id') return <p className={className}>{id}</p>;
  return (
    <div>
      <p className={className}>{id}</p>
      {id !== en && <p className={subClassName}>{en}</p>}
    </div>
  );
}
