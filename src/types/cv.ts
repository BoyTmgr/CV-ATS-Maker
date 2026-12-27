export type TemplateId = 'classic-ats' | 'modern-clean' | 'minimalist';
export type CVLanguage = 'id' | 'en';
export type CVAudienceMode = 'high-school' | 'university' | 'professional';
export type EducationScoreType = 'gpa' | 'average';
export type PaperSize = 'a4' | 'letter';
export type LinkDisplayMode = 'url' | 'label';
export type FontFamily =
  | 'default'
  | 'inter'
  | 'roboto'
  | 'arial'
  | 'calibri'
  | 'georgia'
  | 'times'
  | 'merriweather';
export type FontScale = 'sm' | 'md' | 'lg';
export type SpacingScale = 'compact' | 'normal' | 'relaxed';
export type SectionKey =
  | 'experience'
  | 'organizations'
  | 'education'
  | 'skills'
  | 'projects'
  | 'awards'
  | 'certifications';

export const ALL_SECTION_KEYS: readonly SectionKey[] = [
  'education',
  'experience',
  'organizations',
  'projects',
  'skills',
  'awards',
  'certifications',
];

export interface ProfileLink {
  id: string;
  label: string;
  url: string;
}

export interface PersonalProfile {
  fullName: string;
  targetRole: string;
  summary: string;
  email: string;
  phone: string;
  location: string;
  links: ProfileLink[];
  photoDataUrl?: string;
  showPhoto: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string; // YYYY-MM
  endDate: string;   // YYYY-MM
  isCurrent: boolean;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  isCurrent?: boolean;
  semester?: string;
  gpa?: string;
  scoreType?: EducationScoreType;
  relevantCoursework?: string;
  highlights: string[];
}

export interface OrganizationItem {
  id: string;
  organization: string;
  role: string;
  location: string;
  startDate: string; // YYYY-MM
  endDate: string;   // YYYY-MM
  isCurrent: boolean;
  highlights: string[];
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description?: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  year: string;
  url?: string;
  description: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

export interface CVMeta {
  templateId: TemplateId;
  language: CVLanguage;
  audienceMode: CVAudienceMode;
  paperSize: PaperSize;
  accentColor: string;
  fontFamily: FontFamily;
  fontScale: FontScale;
  spacingScale: SpacingScale;
  linkDisplayMode: LinkDisplayMode;
  sectionOrder: SectionKey[];
}

export interface CVData {
  meta: CVMeta;
  profile: PersonalProfile;
  experiences: ExperienceItem[];
  organizations: OrganizationItem[];
  educations: EducationItem[];
  skillGroups: SkillGroup[];
  projects: ProjectItem[];
  awards: AwardItem[];
  certifications: CertificationItem[];
}
