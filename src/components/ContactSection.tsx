import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Pencil,
  Phone,
  QrCode,
  Send,
  Youtube,
} from 'lucide-react';
import type {
  ContactInfo,
  ContactSubmission,
  LanguageMode,
  ServiceItem,
} from '../types/portfolio';
import { formatWhatsAppUrl } from '../lib/i18n';
import { BiSectionHeader } from './BiText';

export function ContactSection({
  contact,
  services,
  lang,
  isCreator,
  onEditContact,
  onOpenQr,
  onSubmitMessage,
}: {
  contact: ContactInfo;
  services: ServiceItem[];
  lang: LanguageMode;
  isCreator: boolean;
  onEditContact: () => void;
  onOpenQr: () => void;
  onSubmitMessage: (entry: ContactSubmission) => void;
}) {
  const [name, setName] = useState('');
  const [senderContact, setSenderContact] = useState('');
  const [service, setService] = useState(
    services[0]?.titleId || 'Konsultasi Umum / Kerja / Magang',
  );
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState<ContactSubmission | null>(null);

  const directWaUrl = formatWhatsAppUrl(
    contact.whatsappNumber,
    'Halo Abdul Kosim, saya ingin menghubungi Anda terkait peluang kerja / layanan jasa.',
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderContact.trim() || !message.trim()) return;

    const entry: ContactSubmission = {
      id: `msg-${Date.now()}`,
      name: name.trim(),
      contact: senderContact.trim(),
      service,
      message: message.trim(),
      createdAt: new Date().toLocaleString('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    onSubmitMessage(entry);
    setSubmitted(entry);
    setName('');
    setSenderContact('');
    setMessage('');
  };

  return (
    <section id="kontak" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <BiSectionHeader
            lang={lang}
            kickerId="Mari Terhubung"
            kickerEn="Get In Touch"
            id="Hubungi Kami"
            en="Contact Me"
          />
          {isCreator && (
            <button
              type="button"
              onClick={onEditContact}
              className="inline-flex items-center gap-2 rounded-lg border border-blue-600/30 bg-blue-50 dark:bg-blue-950/40 px-3.5 py-2 text-xs font-semibold text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors cursor-pointer"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit Kontak
            </button>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Contact Info + Real QR Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
              <div className="py-4 flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-blue-700 dark:text-blue-400 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'en' ? 'Location' : 'Lokasi / Location'}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                    {lang === 'en' ? contact.locationEn : contact.locationId}
                  </p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Phone className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Telepon / WhatsApp
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                    {contact.phone}
                  </p>
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {lang === 'en'
                      ? 'Chat on WhatsApp'
                      : 'Chat WhatsApp Langsung'}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Mail className="h-5 w-5 shrink-0 text-violet-700 dark:text-violet-400 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-0.5 block truncate text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Youtube className="h-5 w-5 shrink-0 text-blue-700 dark:text-blue-400 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">YouTube</p>
                  <a
                    href={contact.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block text-sm font-medium text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400 hover:underline underline-offset-4"
                  >
                    {contact.youtubeName}
                  </a>
                </div>
              </div>
            </div>

            {/* Real Uploaded QR Code Card */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex items-center gap-4">
              <button
                type="button"
                onClick={onOpenQr}
                aria-label="Perbesar QR Code"
                className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-white p-1.5 hover:scale-105 transition-transform cursor-pointer"
              >
                <img
                  src={contact.qrImageUrl}
                  alt="QR Code Abdul Kosim"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </button>
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-white">
                  <QrCode className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                  <span>
                    {lang === 'en' ? 'Scan QR Code' : 'Pindai QR Code'}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {lang === 'en' ? contact.qrCaptionEn : contact.qrCaptionId}
                </p>
                <button
                  type="button"
                  onClick={onOpenQr}
                  className="mt-2 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline underline-offset-4 cursor-pointer"
                >
                  {lang === 'en' ? 'Enlarge QR' : 'Perbesar QR'}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5"
            >
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {lang === 'en'
                    ? 'Send a Message'
                    : lang === 'id'
                    ? 'Kirim Pesan'
                    : 'Kirim Pesan / Send a Message'}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {lang === 'en'
                    ? 'For job offers, internships, or affordable creative/technical services.'
                    : 'Untuk tawaran kerja, magang, atau konsultasi jasa kreatif/teknis terjangkau.'}
                </p>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/40 p-4 text-emerald-900 dark:text-emerald-200"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" aria-hidden="true" />
                    <div className="space-y-2 text-sm">
                      <p className="font-semibold">
                        {lang === 'en'
                          ? `Thank you, ${submitted.name}! Your message has been saved.`
                          : `Terima kasih, ${submitted.name}! Pesan Anda telah tersimpan di browser ini.`}
                      </p>
                      <a
                        href={formatWhatsAppUrl(
                          contact.whatsappNumber,
                          `Halo Abdul Kosim,\nNama: ${submitted.name}\nKontak: ${submitted.contact}\nLayanan: ${submitted.service}\nPesan: ${submitted.message}`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {lang === 'en'
                          ? 'Also send via WhatsApp'
                          : 'Kirim juga ke WhatsApp Abdul'}
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    {lang === 'en' ? 'Your Name' : 'Nama Lengkap / Name'}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'en' ? 'Full name' : 'Contoh: Budi Santoso'}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-info"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    {lang === 'en' ? 'Email or WhatsApp' : 'Email / WhatsApp'}
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    required
                    value={senderContact}
                    onChange={(e) => setSenderContact(e.target.value)}
                    placeholder="08xx / email@domain.com"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  {lang === 'en' ? 'Select Service / Topic' : 'Pilih Layanan / Topik'}
                </label>
                <select
                  id="contact-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                >
                  {services.map((srv) => (
                    <option key={srv.id} value={srv.titleId}>
                      {lang === 'en' ? srv.titleEn : srv.titleId}
                    </option>
                  ))}
                  <option value="Peluang Kerja Full-time / Shift / Magang">
                    {lang === 'en'
                      ? 'Full-time / Shift / Internship Opportunity'
                      : 'Peluang Kerja Full-time / Shift / Magang'}
                  </option>
                  <option value="Kolaborasi & Lainnya">
                    {lang === 'en' ? 'Collaboration & Other' : 'Kolaborasi & Lainnya'}
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  {lang === 'en' ? 'Message' : 'Pesan / Message'}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'en'
                      ? 'Share your project needs, timeline, or job details...'
                      : 'Tuliskan kebutuhan proyek, perkiraan jadwal, atau detail lowongan...'
                  }
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg gradient-brand-bg px-6 py-3 text-sm font-semibold text-white hover:opacity-95 transition-opacity cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {lang === 'en'
                  ? 'Send Message'
                  : lang === 'id'
                  ? 'Kirim Pesan'
                  : 'Kirim Pesan / Send'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
