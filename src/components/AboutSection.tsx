import { Download, Eye, Pencil } from 'lucide-react';
import type { LanguageMode, ProfileData } from '../types/portfolio';
import { BiInline, BiParagraph, BiSectionHeader } from './BiText';

export function AboutSection({
  profile,
  lang,
  isCreator,
  onEditProfile,
  onOpenCv,
}: {
  profile: ProfileData;
  lang: LanguageMode;
  isCreator: boolean;
  onEditProfile: () => void;
  onOpenCv: () => void;
}) {
  return (
    <section id="tentang" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <BiSectionHeader
            lang={lang}
            kickerId="Profil & Latar Belakang"
            kickerEn="Profile & Background"
            id="Tentang Saya"
            en="About Me"
          />
          {isCreator && (
            <button
              type="button"
              onClick={onEditProfile}
              className="inline-flex items-center gap-2 rounded-lg border border-blue-600/30 bg-blue-50 dark:bg-blue-950/40 px-3.5 py-2 text-xs font-semibold text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors cursor-pointer"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit Profil
            </button>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Narrative & Value Proposition */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <BiParagraph
                lang={lang}
                id={profile.aboutSummaryId}
                en={profile.aboutSummaryEn}
                className="text-base sm:text-lg leading-relaxed text-slate-800 dark:text-slate-100"
                subClassName="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-500 dark:text-slate-400"
              />
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-5">
                <p className="text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
                  {lang === 'en'
                    ? 'Added Value & Availability'
                    : lang === 'id'
                    ? 'Poin Nilai Tambah & Ketersediaan'
                    : 'Poin Nilai Tambah / Added Value'}
                </p>
                <div className="mt-2">
                  <BiParagraph
                    lang={lang}
                    id={profile.valueNoteId}
                    en={profile.valueNoteEn}
                    className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200"
                    subClassName="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400"
                  />
                </div>
              </div>
            </div>

            {/* Leadership & Practical Experience */}
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                <BiInline
                  lang={lang}
                  id="Pengalaman Kepemimpinan & Praktis"
                  en="Leadership & Hands-On Experience"
                />
              </h3>
              <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
                {profile.experiences.map((exp) => (
                  <div key={exp.id} className="py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                        <BiInline lang={lang} id={exp.roleId} en={exp.roleEn} />
                      </h4>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-blue-700 dark:text-blue-400">
                      {exp.organization}
                    </p>
                    <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 list-disc pl-4">
                      {(lang === 'en' ? exp.pointsEn : exp.pointsId).map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Real CV Preview & Education */}
          <div className="lg:col-span-5 space-y-8">
            <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                <img
                  src={profile.cvImageUrl}
                  alt={`CV ${profile.fullName}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top hover:scale-[1.02] transition-transform duration-300 cursor-pointer"
                  onClick={onOpenCv}
                />
              </div>
              <div className="p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Curriculum Vitae (CV)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'en' ? 'Official 1-page PDF document' : 'Dokumen PDF 1 halaman resmi'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onOpenCv}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    {lang === 'en' ? 'Preview' : 'Lihat'}
                  </button>
                  <a
                    href={profile.cvPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex items-center gap-1.5 rounded-lg gradient-brand-bg px-3 py-1.5 text-xs font-medium text-white hover:opacity-95 transition-opacity"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    PDF
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                <BiInline lang={lang} id="Riwayat Pendidikan" en="Education" />
              </h3>
              <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
                {profile.education.map((edu) => (
                  <div key={edu.id} className="py-3.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {edu.institution}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      <BiInline lang={lang} id={edu.programId} en={edu.programEn} />
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      <BiInline lang={lang} id={edu.noteId} en={edu.noteEn} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Skills Matrix */}
        <div className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-8">
          {profile.skillGroups.map((group) => (
            <div key={group.id}>
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                <BiInline lang={lang} id={group.titleId} en={group.titleEn} />
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-b border-slate-200/70 dark:border-slate-800/70 pb-2 last:border-b-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
