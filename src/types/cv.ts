export type TemplateId = 'classic-ats' | 'modern-clean' | 'minimalist';
export type CVLanguage = 'id' | 'en';
export type PaperSize = 'a4' | 'letter';
export type FontScale = 'sm' | 'md' | 'lg';
export type SpacingScale = 'compact' | 'normal' | 'relaxed';
export type SectionKey =
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications';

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
  gpa?: string;
  highlights: string[];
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
  paperSize: PaperSize;
  accentColor: string;
  fontScale: FontScale;
  spacingScale: SpacingScale;
  sectionOrder: SectionKey[];
}

export interface CVData {
  meta: CVMeta;
  profile: PersonalProfile;
  experiences: ExperienceItem[];
  educations: EducationItem[];
  skillGroups: SkillGroup[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
}
