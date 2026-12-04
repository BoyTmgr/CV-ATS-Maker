import { CVLanguage } from '../types/cv';

export interface CVSectionLabels {
  summary: string;
  experience: string;
  organizations: string;
  education: string;
  skills: string;
  projects: string;
  awards: string;
  certifications: string;
  present: string;
  expected: string;
  gpa: string;
  relevantCoursework: string;
  viewProject: string;
  viewCredential: string;
}

const LABELS: Record<CVLanguage, CVSectionLabels> = {
  id: {
    summary: 'Ringkasan Profil',
    experience: 'Pengalaman Kerja & Magang',
    organizations: 'Organisasi & Kepanitiaan',
    education: 'Pendidikan',
    skills: 'Keahlian',
    projects: 'Proyek',
    awards: 'Prestasi & Penghargaan',
    certifications: 'Sertifikasi',
    present: 'Saat ini',
    expected: 'Perkiraan',
    gpa: 'IPK',
    relevantCoursework: 'Mata Kuliah Relevan',
    viewProject: 'Lihat Proyek',
    viewCredential: 'Lihat Kredensial',
  },
  en: {
    summary: 'Professional Summary',
    experience: 'Work & Internship Experience',
    organizations: 'Organizations & Committees',
    education: 'Education',
    skills: 'Skills',
    projects: 'Projects',
    awards: 'Honors & Awards',
    certifications: 'Certifications',
    present: 'Present',
    expected: 'Expected',
    gpa: 'GPA',
    relevantCoursework: 'Relevant Coursework',
    viewProject: 'View Project',
    viewCredential: 'View Credential',
  },
};

export function getCVLabels(lang: CVLanguage): CVSectionLabels {
  return LABELS[lang];
}
