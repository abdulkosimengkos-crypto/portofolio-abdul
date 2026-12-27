import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { LanguageMode } from '../types/portfolio';

export function Header({
  brandName,
  lang,
}: {
  brandName: string;
  lang: LanguageMode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#beranda', id: 'Beranda', en: 'Home' },
    { href: '#tentang', id: 'Tentang', en: 'About' },
    { href: '#layanan', id: 'Layanan', en: 'Services' },
    { href: '#portofolio', id: 'Portofolio', en: 'Portfolio' },
    { href: '#prestasi', id: 'Prestasi', en: 'Awards' },
  ];

  const getLabel = (id: string, en: string) => {
    if (lang === 'en') return en;
    return id;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#090D16]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-16">
        <a
          href="#beranda"
          className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
        >
          {brandName}
        </a>

        <nav
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-blue-700 dark:hover:text-blue-400 underline-offset-8 hover:underline transition-colors"
            >
              {getLabel(link.id, link.en)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#kontak"
            className="hidden md:inline-flex items-center justify-center rounded-lg gradient-brand-bg px-4 py-2 text-xs font-semibold text-white hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
          >
            {lang === 'en' ? 'Contact' : 'Hubungi'}
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090D16] px-4 py-4 space-y-1"
          aria-label="Mobile"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70"
            >
              {lang === 'en' ? link.en : lang === 'id' ? link.id : `${link.id} / ${link.en}`}
            </a>
          ))}
          <a
            href="#kontak"
            onClick={() => setMobileOpen(false)}
            className="mt-2 block rounded-lg gradient-brand-bg px-4 py-2.5 text-center text-sm font-semibold text-white"
          >
            {lang === 'en' ? 'Contact Me' : 'Hubungi Kami / Contact'}
          </a>
        </nav>
      )}
    </header>
  );
}
