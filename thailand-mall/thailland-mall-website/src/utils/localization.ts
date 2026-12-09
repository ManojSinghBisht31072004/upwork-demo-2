import { Language, LocalizedText } from '@/types/cms';

export function pickText(value: LocalizedText | undefined, lang: Language): string {
  if (!value) return '';
  return lang === 'th' ? value.th || value.en : value.en || value.th;
}

export function formatDisplayDate(isoDate: string, lang: Language): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString(lang === 'th' ? 'th-TH' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
