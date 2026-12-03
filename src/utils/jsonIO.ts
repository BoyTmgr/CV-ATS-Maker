import { CVData } from '../types/cv';

export type ParseCVResult =
  | { ok: true; data: CVData }
  | { ok: false; error: string };

export function serializeCVJson(data: CVData): string {
  return JSON.stringify(data, null, 2);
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
    return { ok: true, data: parsed as CVData };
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
