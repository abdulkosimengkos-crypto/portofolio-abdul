import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Download,
  Moon,
  Sun,
} from 'lucide-react';
import type { LanguageMode, ProfileData, ThemeMode } from '../types/portfolio';
import { BiParagraph } from './BiText';

export function HeroSection({
  profile,
  lang,
  onLangChange,
  theme,
  onThemeToggle,
  onOpenCv,
}: {
  profile: ProfileData;
  lang: LanguageMode;
  onLangChange: (mode: LanguageMode) => void;
  theme: ThemeMode;
  onThemeToggle: () => void;
  onOpenCv: () => void;
}) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = profile.roles;
  const activeRole = roles[roleIndex % Math.max(roles.length, 1)];
  const activeTitle = activeRole
    ? lang === 'en'
      ? activeRole.titleEn
      : lang === 'id'
      ? activeRole.titleId
      : `${activeRole.titleId} · ${activeRole.titleEn}`
    : '';
  const activeDetail = activeRole
    ? lang === 'en'
      ? activeRole.detailEn
      : lang === 'id'
      ? activeRole.detailId
      : `${activeRole.detailId} / ${activeRole.detailEn}`
    : '';

  useEffect(() => {
    setCharCount(0);
    setIsDeleting(false);
  }, [lang, roleIndex]);

  useEffect(() => {
    if (!activeTitle) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCharCount(activeTitle.length);
      const t = window.setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 3200);
      return () => window.clearTimeout(t);
    }

    let delay = isDeleting ? 22 : 42;

    if (!isDeleting && charCount === activeTitle.length) {
      delay = 2200;
    } else if (isDeleting && charCount === 0) {
      delay = 260;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < activeTitle.length) {
          setCharCount((c) => c + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [activeTitle, charCount, isDeleting, roles.length]);

  const typedText = activeTitle.slice(0, charCount);

  return (
    <section id="beranda" className="relative overflow-hidden pt-6 pb-14 sm:pt-10 sm:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full bg-blue-500/12 dark:bg-blue-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 h-72 w-72 rounded-full bg-violet-500/10 dark:bg-violet-500/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact Workspace Controls Row: Language & Theme */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800/80 pb-4">
          <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {lang === 'en'
              ? profile.availabilityEn
              : lang === 'id'
              ? profile.availabilityId
              : profile.availabilityId}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              className="inline-flex items-center gap-0.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5"
              role="group"
              aria-label="Language switch"
            >
              {(
                [
                  { code: 'id', label: 'ID' },
                  { code: 'en', label: 'EN' },
                  { code: 'bilingual', label: 'ID / EN' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onLangChange(opt.code)}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === opt.code
                      ? 'gradient-brand-bg text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onThemeToggle}
              aria-label={
                theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
              }
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Light' : 'Cerah'}</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-violet-600" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Dark' : 'Gelap'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Hero Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                {lang === 'en'
                  ? 'Personal Portfolio & Services'
                  : lang === 'id'
                  ? 'Portofolio Pribadi & Layanan Jasa'
                  : 'Portofolio Pribadi / Personal Portfolio'}
              </p>

              <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
                {profile.fullName}
              </h1>
              <p className="mt-1.5 text-base sm:text-lg font-medium text-slate-500 dark:text-slate-400">
                ({profile.nicknames})
              </p>

              {/* Dynamic Typewriter / Glow Role Line */}
              <div className="mt-6 min-h-[5.5rem] sm:min-h-[4.8rem] flex flex-col justify-center">
                <div className="font-display text-xl sm:text-2xl lg:text-[1.7rem] font-bold tracking-tight role-glow-light gradient-brand-text leading-snug">
                  <span>{typedText || '\u00A0'}</span>
                  <span
                    aria-hidden="true"
                    className="type-cursor ml-1 inline-block h-[1.1em] w-[2px] align-middle bg-violet-600 dark:bg-emerald-400"
                  />
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {activeDetail}
                </p>
              </div>

              <div className="mt-6 max-w-2xl">
                <BiParagraph
                  lang={lang}
                  id={profile.taglineId}
                  en={profile.taglineEn}
                  className="text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-200"
                  subClassName="mt-2 text-sm sm:text-base leading-relaxed text-slate-500 dark:text-slate-400"
                />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#portofolio"
                className="inline-flex items-center justify-center gap-2 rounded-lg gradient-brand-bg px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap"
              >
                <span>
                  {lang === 'en'
                    ? 'View Portfolio'
                    : lang === 'id'
                    ? 'Lihat Portofolio'
                    : 'Lihat Portofolio / View Portfolio'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#kontak"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                {lang === 'en'
                  ? 'Contact Me'
                  : lang === 'id'
                  ? 'Hubungi Kami'
                  : 'Hubungi Kami / Contact Me'}
              </a>
              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {lang === 'en' ? 'View CV' : 'Lihat CV / PDF'}
              </button>
            </div>
          </div>

          {/* Real Uploaded Portrait Frame */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative h-full min-h-[340px] sm:min-h-[420px] rounded-2xl p-[2px] gradient-brand-bg shadow-lg">
              <div className="relative h-full w-full overflow-hidden rounded-[14px] bg-white dark:bg-slate-900">
                <img
                  src={profile.photoUrl}
                  alt={`Foto ${profile.fullName}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent px-5 pb-4 pt-12 text-white">
                  <div className="font-display text-base font-bold">
                    {profile.fullName}
                  </div>
                  <div className="mt-0.5 text-xs text-white/85">
                    {lang === 'en'
                      ? 'Industrial Engineering · Pamulang University'
                      : 'Teknik Industri · Universitas Pamulang'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Proof Strip */}
        <div className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-b border-slate-200 dark:border-slate-800 py-6">
          <div>
            <div className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-blue-700 dark:text-blue-400">
              493
            </div>
            <div className="mt-1 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100">
              TOEFL Prediction (2026)
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {lang === 'en' ? 'Up from 337 (+156 pts)' : 'Naik dari 337 (+156 poin)'}
            </div>
          </div>

          <div>
            <div className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-violet-700 dark:text-violet-400">
              2.000+
            </div>
            <div className="mt-1 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100">
              YouTube Subscribers
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'Organic growth' : 'Pertumbuhan organik'}
            </div>
          </div>

          <div>
            <div className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
              6 {lang === 'en' ? 'Yrs' : 'Thn'}
            </div>
            <div className="mt-1 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100">
              {lang === 'en' ? 'Class President' : 'Ketua Kelas'}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              SMPN 1 &amp; SMAN 1 · 2020–2026
            </div>
          </div>

          <div>
            <div className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-slate-900 dark:text-white">
              25 JP
            </div>
            <div className="mt-1 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100">
              MS Office Intermediate
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Excel · Word · PowerPoint
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="mt-10 overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70 py-3 text-xs font-medium tracking-wider text-slate-500 dark:text-slate-400"
      >
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8">
              <span>Digital Specialist</span>
              <span className="text-blue-600 dark:text-blue-400">·</span>
              <span>Content Creator (2.000+ Subs)</span>
              <span className="text-violet-600 dark:text-violet-400">·</span>
              <span>Live Streaming Toko</span>
              <span className="text-emerald-600 dark:text-emerald-400">·</span>
              <span>Video Editing (CapCut, Canva, Marker Pro)</span>
              <span className="text-blue-600 dark:text-blue-400">·</span>
              <span>Microsoft Office Intermediate</span>
              <span className="text-violet-600 dark:text-violet-400">·</span>
              <span>Technical Drafting (SolidWorks, AutoCAD, FreeCAD)</span>
              <span className="text-emerald-600 dark:text-emerald-400">·</span>
              <span>TOEFL 493</span>
              <span className="text-blue-600 dark:text-blue-400">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
