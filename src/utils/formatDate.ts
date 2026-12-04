import { CVLanguage } from '../types/cv';
import { getCVLabels } from '../data/labels';

const MONTHS: Record<CVLanguage, string[]> = {
  id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

export function formatYearMonth(value: string, lang: CVLanguage): string {
  if (!value) return '';
  const match = /^(\d{4})-(\d{2})$/.exec(value.trim());
  if (!match) return value;
  const year = match[1];
  const monthIdx = Number(match[2]) - 1;
  if (monthIdx < 0 || monthIdx > 11) return value;
  return `${MONTHS[lang][monthIdx]} ${year}`;
}

export function formatPeriod(
  startDate: string,
  endDate: string,
  isCurrent: boolean,
  lang: CVLanguage
): string {
  const start = formatYearMonth(startDate, lang);
  const end = isCurrent ? getCVLabels(lang).present : formatYearMonth(endDate, lang);
  if (start && end) return `${start} – ${end}`;
  return start || end;
}

export function formatEducationPeriod(
  startDate: string,
  endDate: string,
  isCurrent: boolean,
  lang: CVLanguage
): string {
  if (!isCurrent) {
    return formatPeriod(startDate, endDate, false, lang);
  }
  const start = formatYearMonth(startDate, lang);
  const labels = getCVLabels(lang);
  const formattedEnd = formatYearMonth(endDate, lang);
  const end = formattedEnd ? `${labels.expected} ${formattedEnd}` : labels.present;
  return start ? `${start} – ${end}` : end;
}
