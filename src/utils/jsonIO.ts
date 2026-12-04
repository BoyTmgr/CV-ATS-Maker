import { ALL_SECTION_KEYS, CVData, LinkDisplayMode, SectionKey } from '../types/cv';
import { isValidFontFamily } from '../data/fonts';

export type ParseCVResult =
  | { ok: true; data: CVData }
  | { ok: false; error: string };

export function serializeCVJson(data: CVData): string {
  return JSON.stringify(data, null, 2);
}

function normalizeSectionOrder(rawOrder: unknown): SectionKey[] {
  const validSet = new Set<SectionKey>(ALL_SECTION_KEYS);
  const seen = new Set<SectionKey>();
  const ordered: SectionKey[] = [];

  if (Array.isArray(rawOrder)) {
    for (const item of rawOrder) {
      if (typeof item === 'string' && validSet.has(item as SectionKey) && !seen.has(item as SectionKey)) {
        seen.add(item as SectionKey);
        ordered.push(item as SectionKey);
      }
    }
  }

  for (const key of ALL_SECTION_KEYS) {
    if (!seen.has(key)) {
      ordered.push(key);
    }
  }

  return ordered;
}

export function parseCVJson(raw: string): ParseCVResult {
  try {
    const parsed = JSON.parse(raw) as Partial<CVData>;
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !parsed.meta ||
      typeof parsed.meta.templateId !== 'string' ||
      !parsed.profile ||
      typeof parsed.profile.fullName !== 'string' ||
      !Array.isArray(parsed.experiences) ||
      !Array.isArray(parsed.educations) ||
      !Array.isArray(parsed.skillGroups) ||
      !Array.isArray(parsed.projects) ||
      !Array.isArray(parsed.certifications)
    ) {
      return {
        ok: false,
        error: 'Format file JSON tidak sesuai dengan struktur CV ATS Maker.',
      };
    }
    const fontFamily = isValidFontFamily(parsed.meta.fontFamily)
      ? parsed.meta.fontFamily
      : 'default';
    const linkDisplayMode: LinkDisplayMode =
      parsed.meta.linkDisplayMode === 'label' || parsed.meta.linkDisplayMode === 'url'
        ? parsed.meta.linkDisplayMode
        : 'url';
    return {
      ok: true,
      data: {
        ...(parsed as CVData),
        organizations: Array.isArray(parsed.organizations) ? parsed.organizations : [],
        awards: Array.isArray(parsed.awards) ? parsed.awards : [],
        meta: {
          ...parsed.meta,
          fontFamily,
          linkDisplayMode,
          sectionOrder: normalizeSectionOrder(parsed.meta.sectionOrder),
        },
      },
    };
  } catch {
    return {
      ok: false,
      error: 'File JSON rusak atau tidak dapat dibaca.',
    };
  }
}

export function downloadCVJson(data: CVData, filename = 'cv-backup.json'): void {
  const blob = new Blob([serializeCVJson(data)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
