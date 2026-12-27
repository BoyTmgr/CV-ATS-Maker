import {
  ALL_SECTION_KEYS,
  CVAudienceMode,
  CVData,
  CVLanguage,
  EducationItem,
  FontScale,
  LinkDisplayMode,
  PaperSize,
  ProfileLink,
  SectionKey,
  SpacingScale,
  TemplateId,
} from '../types/cv';
import { isValidFontFamily } from '../data/fonts';

export type ParseCVResult =
  | { ok: true; data: CVData }
  | { ok: false; error: string };

const VALID_TEMPLATES = new Set<TemplateId>(['classic-ats', 'modern-clean', 'minimalist']);
const VALID_LANGUAGES = new Set<CVLanguage>(['id', 'en']);
const VALID_AUDIENCE_MODES = new Set<CVAudienceMode>(['high-school', 'university', 'professional']);
const VALID_PAPER_SIZES = new Set<PaperSize>(['a4', 'letter']);
const VALID_FONT_SCALES = new Set<FontScale>(['sm', 'md', 'lg']);
const VALID_SPACING_SCALES = new Set<SpacingScale>(['compact', 'normal', 'relaxed']);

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

function normalizeLinks(rawLinks: unknown): ProfileLink[] {
  if (!Array.isArray(rawLinks)) return [];
  return rawLinks
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
    .map((item, idx) => ({
      id: typeof item.id === 'string' && item.id ? item.id : `lnk-${idx}`,
      label: typeof item.label === 'string' ? item.label : '',
      url: typeof item.url === 'string' ? item.url : '',
    }));
}

function normalizeEducations(rawEducations: unknown[]): EducationItem[] {
  return rawEducations
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
    .map((item, idx) => {
      const scoreType =
        item.scoreType === 'gpa' || item.scoreType === 'average' ? item.scoreType : undefined;
      return {
        id: typeof item.id === 'string' && item.id ? item.id : `edu-${idx}`,
        institution: typeof item.institution === 'string' ? item.institution : '',
        degree: typeof item.degree === 'string' ? item.degree : '',
        fieldOfStudy: typeof item.fieldOfStudy === 'string' ? item.fieldOfStudy : '',
        startDate: typeof item.startDate === 'string' ? item.startDate : '',
        endDate: typeof item.endDate === 'string' ? item.endDate : '',
        isCurrent: Boolean(item.isCurrent),
        semester: typeof item.semester === 'string' ? item.semester : '',
        gpa: typeof item.gpa === 'string' ? item.gpa : '',
        scoreType,
        relevantCoursework:
          typeof item.relevantCoursework === 'string' ? item.relevantCoursework : '',
        highlights: Array.isArray(item.highlights)
          ? item.highlights.filter((pt): pt is string => typeof pt === 'string')
          : [],
      };
    });
}

export function parseCVJson(raw: string): ParseCVResult {
  try {
    const parsed = JSON.parse(raw) as Partial<CVData>;
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !parsed.meta ||
      typeof parsed.meta !== 'object' ||
      typeof parsed.meta.templateId !== 'string' ||
      !parsed.profile ||
      typeof parsed.profile !== 'object' ||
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

    const templateId: TemplateId = VALID_TEMPLATES.has(parsed.meta.templateId as TemplateId)
      ? (parsed.meta.templateId as TemplateId)
      : 'classic-ats';
    const language: CVLanguage = VALID_LANGUAGES.has(parsed.meta.language as CVLanguage)
      ? (parsed.meta.language as CVLanguage)
      : 'id';
    const audienceMode: CVAudienceMode = VALID_AUDIENCE_MODES.has(
      parsed.meta.audienceMode as CVAudienceMode
    )
      ? (parsed.meta.audienceMode as CVAudienceMode)
      : 'university';
    const paperSize: PaperSize = VALID_PAPER_SIZES.has(parsed.meta.paperSize as PaperSize)
      ? (parsed.meta.paperSize as PaperSize)
      : 'a4';
    const fontScale: FontScale = VALID_FONT_SCALES.has(parsed.meta.fontScale as FontScale)
      ? (parsed.meta.fontScale as FontScale)
      : 'md';
    const spacingScale: SpacingScale = VALID_SPACING_SCALES.has(
      parsed.meta.spacingScale as SpacingScale
    )
      ? (parsed.meta.spacingScale as SpacingScale)
      : 'normal';
    const accentColor =
      typeof parsed.meta.accentColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(parsed.meta.accentColor)
        ? parsed.meta.accentColor
        : '#1d4ed8';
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
        profile: {
          fullName: parsed.profile.fullName,
          targetRole: typeof parsed.profile.targetRole === 'string' ? parsed.profile.targetRole : '',
          summary: typeof parsed.profile.summary === 'string' ? parsed.profile.summary : '',
          email: typeof parsed.profile.email === 'string' ? parsed.profile.email : '',
          phone: typeof parsed.profile.phone === 'string' ? parsed.profile.phone : '',
          location: typeof parsed.profile.location === 'string' ? parsed.profile.location : '',
          links: normalizeLinks(parsed.profile.links),
          photoDataUrl:
            typeof parsed.profile.photoDataUrl === 'string'
              ? parsed.profile.photoDataUrl
              : undefined,
          showPhoto: Boolean(parsed.profile.showPhoto),
        },
        educations: normalizeEducations(parsed.educations),
        organizations: Array.isArray(parsed.organizations) ? parsed.organizations : [],
        awards: Array.isArray(parsed.awards) ? parsed.awards : [],
        meta: {
          ...parsed.meta,
          templateId,
          language,
          audienceMode,
          paperSize,
          accentColor,
          fontFamily,
          fontScale,
          spacingScale,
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
