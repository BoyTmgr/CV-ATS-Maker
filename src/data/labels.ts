import { CVAudienceMode, CVLanguage } from '../types/cv';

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
  averageScore: string;
  relevantCoursework: string;
  relevantSubjects: string;
  viewProject: string;
  viewCredential: string;
}

const BASE_LABELS: Record<CVLanguage, CVSectionLabels> = {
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
    averageScore: 'Nilai Rata-Rata',
    relevantCoursework: 'Mata Kuliah Relevan',
    relevantSubjects: 'Mata Pelajaran / Kompetensi Relevan',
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
    averageScore: 'Average Score',
    relevantCoursework: 'Relevant Coursework',
    relevantSubjects: 'Relevant Subjects & Competencies',
    viewProject: 'View Project',
    viewCredential: 'View Credential',
  },
};

const HIGH_SCHOOL_OVERRIDES: Record<CVLanguage, Partial<CVSectionLabels>> = {
  id: {
    experience: 'Pengalaman Kerja, PKL & Magang',
    organizations: 'Organisasi, Ekstrakurikuler & Kepanitiaan',
    certifications: 'Sertifikasi & Pelatihan',
  },
  en: {
    summary: 'Profile Summary',
    experience: 'Work, Internship & Practical Experience',
    organizations: 'Organizations & Extracurricular Activities',
    certifications: 'Certifications & Training',
  },
};

export function getCVLabels(
  lang: CVLanguage,
  audienceMode: CVAudienceMode = 'university'
): CVSectionLabels {
  const safeLang: CVLanguage = lang === 'en' ? 'en' : 'id';
  const base = BASE_LABELS[safeLang];
  if (audienceMode === 'high-school') {
    return { ...base, ...HIGH_SCHOOL_OVERRIDES[safeLang] };
  }
  return base;
}
