import { Lock, Settings } from 'lucide-react';
import type { LanguageMode } from '../types/portfolio';

export function Footer({
  fullName,
  lang,
  isCreator,
  onOpenCreator,
}: {
  fullName: string;
  lang: LanguageMode;
  isCreator: boolean;
  onOpenCreator: () => void;
}) {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090D16] py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        <div className="text-center sm:text-left">
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            © {new Date().getFullYear()} {fullName}
          </span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>
            {lang === 'en'
              ? 'Industrial Engineering Student · Pamulang University'
              : 'Mahasiswa Teknik Industri · Universitas Pamulang'}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a href="#beranda" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            {lang === 'en' ? 'Top' : 'Ke Atas'}
          </a>
          <a href="#portofolio" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            {lang === 'en' ? 'Portfolio' : 'Portofolio'}
          </a>
          <a href="#kontak" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            {lang === 'en' ? 'Contact' : 'Kontak'}
          </a>
          <button
            type="button"
            onClick={onOpenCreator}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-800 px-2.5 py-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer whitespace-nowrap"
          >
            {isCreator ? (
              <>
                <Settings className="h-3 w-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>Dashboard Pembuat</span>
              </>
            ) : (
              <>
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>Mode Pembuat / Creator Login</span>
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
