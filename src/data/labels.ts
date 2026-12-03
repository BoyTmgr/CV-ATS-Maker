import { CVLanguage } from '../types/cv';

export interface CVSectionLabels {
  summary: string;
  experience: string;
  education: string;
  skills: string;
  projects: string;
  certifications: string;
  present: string;
  gpa: string;
}

const LABELS: Record<CVLanguage, CVSectionLabels> = {
  id: {
    summary: 'Ringkasan Profil',
    experience: 'Pengalaman Kerja & Organisasi',
    education: 'Pendidikan',
    skills: 'Keahlian',
    projects: 'Proyek',
    certifications: 'Sertifikasi',
    present: 'Saat ini',
    gpa: 'IPK',
  },
  en: {
    summary: 'Professional Summary',
    experience: 'Work & Organizational Experience',
    education: 'Education',
    skills: 'Skills',
    projects: 'Projects',
    certifications: 'Certifications',
    present: 'Present',
    gpa: 'GPA',
  },
};

export function getCVLabels(lang: CVLanguage): CVSectionLabels {
  return LABELS[lang];
}
