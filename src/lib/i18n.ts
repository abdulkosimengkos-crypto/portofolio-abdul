import type { LanguageMode } from '../types/portfolio';

export function pickText(
  lang: LanguageMode,
  id: string,
  en: string,
): string {
  if (lang === 'en') return en;
  if (lang === 'id') return id;
  return id === en ? id : `${id} / ${en}`;
}

export function formatWhatsAppUrl(phoneDigits: string, message: string): string {
  const clean = phoneDigits.replace(/[^0-9]/g, '');
  const normalized = clean.startsWith('0') ? `62${clean.slice(1)}` : clean;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read file'));
      }
    };
    reader.onerror = () => reject(reader.error || new Error('File read error'));
    reader.readAsDataURL(file);
  });
}
