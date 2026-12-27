import { CVData } from '../types/cv';

export const SAMPLE_CV: CVData = {
  meta: {
    templateId: 'classic-ats',
    language: 'id',
    audienceMode: 'professional',
    paperSize: 'a4',
    accentColor: '#1d4ed8',
    fontFamily: 'default',
    fontScale: 'md',
    spacingScale: 'normal',
    linkDisplayMode: 'url',
    sectionOrder: [
      'experience',
      'education',
      'organizations',
      'skills',
      'projects',
      'awards',
      'certifications',
    ],
  },
  profile: {
    fullName: 'Raka Pratama',
    targetRole: 'Frontend Software Engineer',
    summary:
      'Lulusan Teknik Informatika dengan pengalaman magang membangun aplikasi web menggunakan React dan TypeScript. Terbiasa berkolaborasi dalam tim Agile dan mengoptimalkan performa antarmuka pengguna.',
    email: 'raka.pratama@example.com',
    phone: '+62 812-3456-7890',
    location: 'Jakarta, Indonesia',
    links: [
      { id: 'lnk-1', label: 'LinkedIn', url: 'linkedin.com/in/rakapratama' },
      { id: 'lnk-2', label: 'GitHub', url: 'github.com/rakapratama' },
    ],
    photoDataUrl: undefined,
    showPhoto: false,
  },
  experiences: [
    {
      id: 'exp-1',
      company: 'PT Solusi Digital Nusantara',
      role: 'Frontend Engineer Intern',
      location: 'Jakarta',
      startDate: '2025-02',
      endDate: '2025-08',
      isCurrent: false,
      highlights: [
        'Mengembangkan 12 komponen dashboard analitik menggunakan React dan TypeScript.',
        'Mempercepat waktu muat halaman utama sebesar 28% melalui code-splitting.',
      ],
    },
  ],
  organizations: [],
  educations: [
    {
      id: 'edu-1',
      institution: 'Universitas Indonesia',
      degree: 'S1',
      fieldOfStudy: 'Ilmu Komputer',
      startDate: '2021-08',
      endDate: '2025-07',
      isCurrent: false,
      gpa: '3.82 / 4.00',
      highlights: [
        'Asisten Dosen Pemrograman Web semester genap 2024.',
      ],
    },
  ],
  skillGroups: [
    {
      id: 'skl-1',
      category: 'Technical Skills',
      items: ['TypeScript', 'React', 'Tailwind CSS', 'REST API', 'Git'],
    },
    {
      id: 'skl-2',
      category: 'Languages',
      items: ['Bahasa Indonesia (Native)', 'English (Professional)'],
    },
  ],
  projects: [
    {
      id: 'prj-1',
      name: 'Sistem Antrean Klinik Online',
      role: 'Lead Frontend Developer',
      year: '2024',
      url: 'github.com/rakapratama/klinik-antrean',
      description: 'Aplikasi reservasi antrean pasien berbasis web real-time.',
      highlights: [
        'Digunakan oleh 150+ mahasiswa pada simulasi pameran karya akhir.',
      ],
    },
  ],
  awards: [],
  certifications: [
    {
      id: 'crt-1',
      name: 'Meta Front-End Developer Certificate',
      issuer: 'Coursera',
      year: '2024',
      credentialUrl: 'coursera.org/verify/example123',
    },
  ],
};
