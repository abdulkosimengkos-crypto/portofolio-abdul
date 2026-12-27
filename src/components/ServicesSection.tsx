import {
  ArrowUpRight,
  DraftingCompass,
  FileSpreadsheet,
  Pencil,
  Radio,
  Video,
} from 'lucide-react';
import type { ContactInfo, LanguageMode, ServiceItem } from '../types/portfolio';
import { formatWhatsAppUrl } from '../lib/i18n';
import { BiInline, BiParagraph, BiSectionHeader } from './BiText';

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const base = 'h-5 w-5 text-white';
  switch (icon) {
    case 'drafting':
      return <DraftingCompass className={base} aria-hidden="true" />;
    case 'livestream':
      return <Radio className={base} aria-hidden="true" />;
    case 'video':
      return <Video className={base} aria-hidden="true" />;
    case 'office':
    default:
      return <FileSpreadsheet className={base} aria-hidden="true" />;
  }
}

export function ServicesSection({
  services,
  contact,
  lang,
  isCreator,
  onEditServices,
}: {
  services: ServiceItem[];
  contact: ContactInfo;
  lang: LanguageMode;
  isCreator: boolean;
  onEditServices: () => void;
}) {
  return (
    <section
      id="layanan"
      className="py-16 sm:py-24 bg-white dark:bg-slate-950/60 border-t border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <BiSectionHeader
            lang={lang}
            kickerId="Ramah UMKM & Perorangan"
            kickerEn="SME & Individual Friendly"
            id="Layanan & Jasa Biaya Terjangkau"
            en="Services & Affordable Rates"
          />
          {isCreator && (
            <button
              type="button"
              onClick={onEditServices}
              className="inline-flex items-center gap-2 rounded-lg border border-blue-600/30 bg-blue-50 dark:bg-blue-950/40 px-3.5 py-2 text-xs font-semibold text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors cursor-pointer"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit Layanan
            </button>
          )}
        </div>

        <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {lang === 'en'
            ? 'All services are offered at student-friendly, negotiable rates — ideal for small businesses, local shops, and personal projects looking for dedicated quality while helping an active Industrial Engineering student build real-world experience.'
            : lang === 'id'
            ? 'Semua layanan ditawarkan dengan biaya ramah kantong dan bisa didiskusikan — cocok untuk UMKM, toko, maupun perorangan yang membutuhkan hasil rapi sekaligus mendukung mahasiswa Teknik Industri aktif membangun pengalaman & portofolio.'
            : 'Biaya ramah kantong & dapat didiskusikan untuk UMKM, toko, maupun perorangan (dikerjakan langsung oleh mahasiswa aktif yang terus membangun pengalaman & portofolio). / Student-friendly, negotiable rates ideal for SMEs, shops, and personal projects.'}
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((srv) => {
            const waMsg = `Halo Abdul Kosim, saya tertarik dengan layanan: ${srv.titleId}. Boleh konsultasi detail & biayanya?`;
            const waUrl = formatWhatsAppUrl(contact.whatsappNumber, waMsg);
            return (
              <article
                key={srv.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80 p-6 transition-colors hover:border-blue-500/50 dark:hover:border-violet-500/50"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl gradient-brand-bg shadow-sm">
                      <ServiceIcon icon={srv.icon} />
                    </div>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {srv.number}.
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                    {lang === 'en' ? srv.titleEn : srv.titleId}
                  </h3>
                  {lang === 'bilingual' && (
                    <p className="mt-0.5 text-sm font-medium text-slate-500 dark:text-slate-400">
                      {srv.titleEn}
                    </p>
                  )}

                  <p className="mt-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    <BiInline
                      lang={lang}
                      id={srv.priceLabelId}
                      en={srv.priceLabelEn}
                    />
                  </p>

                  <div className="mt-3">
                    <BiParagraph
                      lang={lang}
                      id={srv.descriptionId}
                      en={srv.descriptionEn}
                      className="text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                      subClassName="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400"
                    />
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-200 dark:border-slate-800 pt-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {(lang === 'en' ? srv.deliverablesEn : srv.deliverablesId).map(
                      (item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-0.5 text-blue-600 dark:text-blue-400 font-bold"
                          >
                            –
                          </span>
                          <span>{item}</span>
                        </li>
                      ),
                    )}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
                  <span className="font-mono text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                    {srv.tools}
                  </span>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-blue-700 dark:text-blue-400 hover:text-violet-700 dark:hover:text-violet-300 whitespace-nowrap"
                  >
                    <span>
                      {lang === 'en'
                        ? 'Discuss via WhatsApp'
                        : 'Tanya via WhatsApp'}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
