import { CVData } from '../types/cv';

export const DEFAULT_CV: CVData = {
  meta: {
    templateId: 'classic-ats',
    language: 'id',
    paperSize: 'a4',
    accentColor: '#1d4ed8',
    fontScale: 'md',
    spacingScale: 'normal',
    sectionOrder: [
      'experience',
      'education',
      'skills',
      'projects',
      'certifications',
    ],
  },
  profile: {
    fullName: '',
    targetRole: '',
    summary: '',
    email: '',
    phone: '',
    location: '',
    links: [],
    photoDataUrl: undefined,
    showPhoto: false,
  },
  experiences: [],
  educations: [],
  skillGroups: [],
  projects: [],
  certifications: [],
};
