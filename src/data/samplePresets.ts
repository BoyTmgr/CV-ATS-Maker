import { CVData } from '../types/cv';
import { SAMPLE_CV } from './sampleCV';

export type SamplePresetId = 'student-intern' | 'student-org' | 'fresh-grad';

export interface SamplePresetOption {
  id: SamplePresetId;
  label: string;
  data: CVData;
}

const STUDENT_INTERN_CV: CVData = {
  meta: {
    templateId: 'classic-ats',
    language: 'id',
    paperSize: 'a4',
    accentColor: '#1d4ed8',
    fontFamily: 'default',
    fontScale: 'md',
    spacingScale: 'normal',
    linkDisplayMode: 'url',
    sectionOrder: [
      'education',
      'projects',
      'organizations',
      'experience',
      'skills',
      'awards',
      'certifications',
    ],
  },
  profile: {
    fullName: 'Nadia Kusuma',
    targetRole: 'Mahasiswa Teknik Informatika — Calon Frontend Developer Intern',
    summary:
      'Mahasiswa aktif semester 6 Ilmu Komputer dengan fokus pada pengembangan antarmuka web modern menggunakan React dan TypeScript. Aktif sebagai asisten praktikum dan pengurus divisi teknologi himpunan mahasiswa.',
    email: 'nadia.kusuma@example.com',
    phone: '+62 813-9876-5432',
    location: 'Yogyakarta, Indonesia',
    links: [
      { id: 'lnk-si-1', label: 'LinkedIn', url: 'linkedin.com/in/nadiakusuma' },
      { id: 'lnk-si-2', label: 'GitHub', url: 'github.com/nadiakusuma' },
    ],
    photoDataUrl: undefined,
    showPhoto: false,
  },
  educations: [
    {
      id: 'edu-si-1',
      institution: 'Universitas Gadjah Mada',
      degree: 'S1',
      fieldOfStudy: 'Ilmu Komputer',
      startDate: '2023-08',
      endDate: '2027-07',
      isCurrent: true,
      semester: 'Semester 6',
      gpa: '3.86 / 4.00',
      relevantCoursework:
        'Struktur Data & Algoritma, Pemrograman Web, Rekayasa Perangkat Lunak, Basis Data',
      highlights: [
        'Penerima Beasiswa Unggulan Akademik Tahun 2024–2025.',
      ],
    },
  ],
  experiences: [
    {
      id: 'exp-si-1',
      company: 'Laboratorium Rekayasa Perangkat Lunak UGM',
      role: 'Asisten Praktikum Pemrograman Web',
      location: 'Yogyakarta',
      startDate: '2025-02',
      endDate: '',
      isCurrent: true,
      highlights: [
        'Membimbing 45 mahasiswa dalam pembuatan proyek aplikasi web berbasis React dan REST API.',
        'Menyusun modul latihan mingguan serta mengevaluasi kualitas kode tugas praktikum.',
      ],
    },
  ],
  organizations: [
    {
      id: 'org-si-1',
      organization: 'Himpunan Mahasiswa Ilmu Komputer (HIMAKOM)',
      role: 'Staf Divisi Teknologi',
      location: 'Yogyakarta',
      startDate: '2024-03',
      endDate: '',
      isCurrent: true,
      highlights: [
        'Mengelola portal informasi acara dan pendaftaran anggota untuk 300+ mahasiswa.',
      ],
    },
    {
      id: 'org-si-2',
      organization: 'Panitia Hackathon Kampus',
      role: 'Koordinator Website',
      location: 'Yogyakarta',
      startDate: '2024-08',
      endDate: '2024-11',
      isCurrent: false,
      highlights: [
        'Membangun landing page dan sistem registrasi tim yang menangani 120+ tim peserta.',
      ],
    },
  ],
  projects: [
    {
      id: 'prj-si-1',
      name: 'Portal Jadwal & Nilai Mahasiswa',
      role: 'Frontend Developer',
      year: '2025',
      url: 'github.com/nadiakusuma/portal-akademik',
      description: 'Aplikasi web interaktif untuk simulasi rencana studi dan pelacakan IPK mahasiswa.',
      highlights: [
        'Mengurangi waktu penyusunan KRS simulasi hingga 40% pada uji coba 80 mahasiswa.',
      ],
    },
  ],
  awards: [
    {
      id: 'awd-si-1',
      title: 'Finalis Nasional GEMASTIK Divisi Pengembangan Perangkat Lunak',
      issuer: 'Kemdikbudristek',
      year: '2025',
      description: 'Terpilih di antara 20 tim terbaik nasional dari 450+ pendaftar.',
    },
  ],
  skillGroups: [
    {
      id: 'skl-si-1',
      category: 'Technical Skills',
      items: ['TypeScript', 'React', 'Tailwind CSS', 'HTML/CSS', 'SQL'],
    },
    {
      id: 'skl-si-2',
      category: 'Tools',
      items: ['Git', 'GitHub', 'Figma', 'VS Code', 'Postman'],
    },
    {
      id: 'skl-si-3',
      category: 'Soft Skills',
      items: ['Komunikasi Tim', 'Manajemen Waktu', 'Mentoring'],
    },
    {
      id: 'skl-si-4',
      category: 'Languages',
      items: ['Bahasa Indonesia (Native)', 'English (Intermediate)'],
    },
  ],
  certifications: [
    {
      id: 'crt-si-1',
      name: 'Dicoding Belajar Dasar Pemrograman Web',
      issuer: 'Dicoding Indonesia',
      year: '2024',
      credentialUrl: 'dicoding.com/certificates/example',
    },
  ],
};

const STUDENT_ORG_CV: CVData = {
  meta: {
    templateId: 'modern-clean',
    language: 'id',
    paperSize: 'a4',
    accentColor: '#1d4ed8',
    fontFamily: 'default',
    fontScale: 'md',
    spacingScale: 'normal',
    linkDisplayMode: 'url',
    sectionOrder: [
      'education',
      'organizations',
      'awards',
      'projects',
      'skills',
      'certifications',
      'experience',
    ],
  },
  profile: {
    fullName: 'Dimas Arya Pratama',
    targetRole: 'Mahasiswa Ilmu Komunikasi — Calon Staf Acara & Humas',
    summary:
      'Mahasiswa aktif semester 4 Ilmu Komunikasi yang terbiasa merancang konsep acara, membangun kemitraan media, dan mengoordinasikan tim lintas divisi di organisasi mahasiswa serta kepanitiaan tingkat fakultas.',
    email: 'dimas.arya@example.com',
    phone: '+62 815-2468-1357',
    location: 'Bandung, Indonesia',
    links: [
      { id: 'lnk-so-1', label: 'LinkedIn', url: 'linkedin.com/in/dimasarya' },
      { id: 'lnk-so-2', label: 'Portofolio', url: 'behance.net/dimasarya' },
    ],
    photoDataUrl: undefined,
    showPhoto: false,
  },
  educations: [
    {
      id: 'edu-so-1',
      institution: 'Universitas Padjadjaran',
      degree: 'S1',
      fieldOfStudy: 'Ilmu Komunikasi',
      startDate: '2024-08',
      endDate: '',
      isCurrent: true,
      semester: 'Semester 4',
      gpa: '3.78 / 4.00',
      relevantCoursework: 'Komunikasi Organisasi, Public Relations, Manajemen Event',
      highlights: [
        'Aktif dalam kelompok studi jurnalistik dan komunikasi publik kampus.',
      ],
    },
  ],
  experiences: [],
  organizations: [
    {
      id: 'org-so-1',
      organization: 'BEM Fakultas Ilmu Komunikasi',
      role: 'Staf Departemen Humas',
      location: 'Sumedang / Bandung',
      startDate: '2025-01',
      endDate: '',
      isCurrent: true,
      highlights: [
        'Menjalin kerja sama publikasi dengan 15 media partner kampus untuk acara tahunan fakultas.',
        'Menulis siaran pers dan materi komunikasi eksternal dengan tingkat keterbacaan tinggi.',
      ],
    },
    {
      id: 'org-so-2',
      organization: 'Panitia Orientasi Mahasiswa Baru',
      role: 'Koordinator Sie Acara',
      location: 'Bandung',
      startDate: '2024-09',
      endDate: '2024-11',
      isCurrent: false,
      highlights: [
        'Memimpin tim beranggotakan 14 panitia untuk menyusun rundown acara bagi 400+ mahasiswa baru.',
      ],
    },
  ],
  awards: [
    {
      id: 'awd-so-1',
      title: 'Juara 1 Lomba Karya Tulis Ilmiah Mahasiswa Tingkat Nasional',
      issuer: 'Kementerian Pemuda dan Olahraga',
      year: '2025',
      description: 'Mengangkat topik kampanye literasi digital untuk pelajar SMA.',
    },
  ],
  projects: [
    {
      id: 'prj-so-1',
      name: 'Kampanye Media Sosial Literasi Digital Kampus',
      role: 'Project Lead',
      year: '2025',
      url: 'instagram.com/literasikampus.id',
      description: 'Inisiatif edukasi mahasiswa terkait verifikasi fakta dan etika digital.',
      highlights: [
        'Mencapai 18.000+ jangkauan organik dalam 4 minggu bersama 6 relawan konten.',
      ],
    },
  ],
  skillGroups: [
    {
      id: 'skl-so-1',
      category: 'Soft Skills',
      items: ['Manajemen Acara', 'Public Speaking', 'Koordinasi Tim', 'Penulisan Siaran Pers'],
    },
    {
      id: 'skl-so-2',
      category: 'Tools',
      items: ['Canva', 'Notion', 'Google Workspace', 'CapCut'],
    },
    {
      id: 'skl-so-3',
      category: 'Bahasa',
      items: ['Bahasa Indonesia (Native)', 'English (Professional)'],
    },
  ],
  certifications: [],
};

export const SAMPLE_PRESETS: readonly SamplePresetOption[] = [
  {
    id: 'student-intern',
    label: 'Mahasiswa — Daftar Magang',
    data: STUDENT_INTERN_CV,
  },
  {
    id: 'student-org',
    label: 'Mahasiswa — Organisasi / Kepanitiaan',
    data: STUDENT_ORG_CV,
  },
  {
    id: 'fresh-grad',
    label: 'Fresh Graduate / Pencari Kerja',
    data: SAMPLE_CV,
  },
];

export function getSamplePreset(id: SamplePresetId): CVData {
  const found = SAMPLE_PRESETS.find((preset) => preset.id === id);
  return structuredClone(found ? found.data : SAMPLE_CV);
}
