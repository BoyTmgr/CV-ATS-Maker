import { CVData } from '../types/cv';
import { SAMPLE_CV } from './sampleCV';

export type SamplePresetId =
  | 'smk-job'
  | 'sma-general'
  | 'student-intern'
  | 'student-org'
  | 'fresh-grad';

export type SamplePresetGroup = 'high-school' | 'higher-ed';

export interface SamplePresetOption {
  id: SamplePresetId;
  group: SamplePresetGroup;
  label: string;
  data: CVData;
}

const SMK_JOB_CV: CVData = {
  meta: {
    templateId: 'classic-ats',
    language: 'id',
    audienceMode: 'high-school',
    paperSize: 'a4',
    accentColor: '#1d4ed8',
    fontFamily: 'default',
    fontScale: 'md',
    spacingScale: 'normal',
    linkDisplayMode: 'url',
    sectionOrder: [
      'education',
      'experience',
      'skills',
      'certifications',
      'projects',
      'organizations',
      'awards',
    ],
  },
  profile: {
    fullName: 'Bagas Prakoso',
    targetRole: 'Lulusan SMK Teknik Komputer & Jaringan - Teknisi IT / Staff Operasional',
    summary:
      'Lulusan SMK jurusan Teknik Komputer dan Jaringan dengan nilai rata-rata ijazah 91.4/100 dan pengalaman Praktik Kerja Lapangan (PKL) selama 6 bulan di bidang instalasi serta pemeliharaan jaringan. Terbiasa menangani troubleshooting perangkat keras, konfigurasi MikroTik, dan administrasi data dengan teliti.',
    email: 'bagas.prakoso@example.com',
    phone: '+62 857-3344-8899',
    location: 'Surabaya, Indonesia',
    links: [
      { id: 'lnk-smk-1', label: 'LinkedIn', url: 'linkedin.com/in/bagasprakoso' },
      { id: 'lnk-smk-2', label: 'Portofolio', url: 'github.com/bagasprakoso' },
    ],
    photoDataUrl: undefined,
    showPhoto: false,
  },
  educations: [
    {
      id: 'edu-smk-1',
      institution: 'SMK Negeri 2 Surabaya',
      degree: 'SMK',
      fieldOfStudy: 'Teknik Komputer dan Jaringan (TKJ)',
      startDate: '2023-07',
      endDate: '2026-05',
      isCurrent: false,
      semester: 'Lulusan 2026',
      gpa: '91.4 / 100',
      scoreType: 'average',
      relevantCoursework:
        'Administrasi Infrastruktur Jaringan, Sistem Operasi, Troubleshooting PC, Dasar Pemrograman Web',
      highlights: [
        'Lulus Uji Kompetensi Keahlian (UKK) dengan predikat Sangat Kompeten (95/100).',
      ],
    },
  ],
  experiences: [
    {
      id: 'exp-smk-1',
      company: 'PT Solusi Jaringan Nusantara (PKL / Prakerin)',
      role: 'Peserta PKL Teknisi Jaringan & IT Support',
      location: 'Surabaya',
      startDate: '2025-07',
      endDate: '2025-12',
      isCurrent: false,
      highlights: [
        'Membantu instalasi kabel LAN, crimping RJ45, dan konfigurasi router MikroTik pada 18 lokasi klien perkantoran.',
        'Melakukan perawatan rutin dan instalasi ulang sistem operasi pada 30+ komputer kerja sehingga menurunkan gangguan harian.',
        'Mencatat log perbaikan harian dan inventaris perangkat menggunakan Microsoft Excel.',
      ],
    },
    {
      id: 'exp-smk-2',
      company: 'Klinik Servis Komputer Mandiri',
      role: 'Teknisi Paruh Waktu (Part-time)',
      location: 'Surabaya',
      startDate: '2026-01',
      endDate: '',
      isCurrent: true,
      highlights: [
        'Melayani pengecekan kerusakan hardware/software laptop pelanggan dan penggantian RAM serta SSD rata-rata 5 unit per minggu.',
      ],
    },
  ],
  organizations: [
    {
      id: 'org-smk-1',
      organization: 'Ekstrakurikuler IT Club SMKN 2 Surabaya',
      role: 'Koordinator Divisi Jaringan',
      location: 'Surabaya',
      startDate: '2024-08',
      endDate: '2025-06',
      isCurrent: false,
      highlights: [
        'Membimbing 25 siswa kelas X dalam praktik simulasi topologi jaringan menggunakan Cisco Packet Tracer.',
      ],
    },
  ],
  projects: [
    {
      id: 'prj-smk-1',
      name: 'Rancang Bangun Hotspot & Manajemen Bandwidth Sekolah (Proyek UKK)',
      role: 'Pelaksana Utama',
      year: '2026',
      url: '',
      description:
        'Implementasi jaringan hotspot terpisah untuk ruang guru dan laboratorium siswa berbasis MikroTik.',
      highlights: [
        'Menerapkan pembagian bandwidth dan firewall dasar untuk memblokir situs tidak relevan di 40 komputer lab.',
      ],
    },
  ],
  awards: [
    {
      id: 'awd-smk-1',
      title: 'Juara 2 Lomba Kompetensi Siswa (LKS) SMK Bidang IT Network Systems Administration Tingkat Kota',
      issuer: 'Dinas Pendidikan Kota Surabaya',
      year: '2025',
      description: 'Menyelesaikan konfigurasi server Linux dan routing antar-jaringan dalam batas waktu 4 jam.',
    },
  ],
  skillGroups: [
    {
      id: 'skl-smk-1',
      category: 'Keahlian Teknis',
      items: [
        'Konfigurasi MikroTik',
        'Instalasi LAN & Wi-Fi',
        'Troubleshooting PC/Laptop',
        'Windows & Linux Dasar',
        'Microsoft Office (Excel, Word)',
      ],
    },
    {
      id: 'skl-smk-2',
      category: 'Soft Skills',
      items: ['Disiplin & Tepat Waktu', 'Komunikasi Pelanggan', 'Kerja Sama Tim', 'Cepat Belajar'],
    },
    {
      id: 'skl-smk-3',
      category: 'Bahasa',
      items: ['Bahasa Indonesia (Aktif)', 'Bahasa Inggris (Dasar - Menengah)'],
    },
  ],
  certifications: [
    {
      id: 'crt-smk-1',
      name: 'Sertifikat Kompetensi BNSP / LSP P1 - Teknisi Jaringan Komputer',
      issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
      year: '2026',
      credentialUrl: '',
    },
    {
      id: 'crt-smk-2',
      name: 'Pelatihan Dasar Cisco Networking Essentials',
      issuer: 'Cisco Networking Academy',
      year: '2025',
      credentialUrl: '',
    },
  ],
};

const SMA_GENERAL_CV: CVData = {
  meta: {
    templateId: 'modern-clean',
    language: 'id',
    audienceMode: 'high-school',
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
      'experience',
      'projects',
      'skills',
      'certifications',
    ],
  },
  profile: {
    fullName: 'Aulia Ramadhani',
    targetRole: 'Siswa Kelas XII SMA (MIPA) - Pendaftar Beasiswa / Kerja Paruh Waktu',
    summary:
      'Siswa kelas XII SMA Negeri 5 Bandung dengan rata-rata nilai rapor 92.8/100 yang aktif di kepengurusan OSIS, lomba olimpiade sains, dan kegiatan sosial. Terbiasa memimpin rapat panitia, menyusun laporan kegiatan, dan mengelola konten media sosial acara sekolah.',
    email: 'aulia.ramadhani@example.com',
    phone: '+62 812-7788-4455',
    location: 'Bandung, Indonesia',
    links: [{ id: 'lnk-sma-1', label: 'Portofolio', url: 'canva.site/auliaramadhani' }],
    photoDataUrl: undefined,
    showPhoto: false,
  },
  educations: [
    {
      id: 'edu-sma-1',
      institution: 'SMA Negeri 5 Bandung',
      degree: 'SMA',
      fieldOfStudy: 'Peminatan MIPA (Matematika & Ilmu Pengetahuan Alam)',
      startDate: '2024-07',
      endDate: '2027-05',
      isCurrent: true,
      semester: 'Kelas XII',
      gpa: '92.8 / 100',
      scoreType: 'average',
      relevantCoursework: 'Matematika Peminatan, Informatika, Bahasa Inggris, Ekonomi',
      highlights: [
        'Masuk peringkat 5 besar paralel angkatan semester 1 sampai 5.',
      ],
    },
  ],
  experiences: [
    {
      id: 'exp-sma-1',
      company: 'Bimbingan Belajar & Les Privat Mandiri',
      role: 'Tutor Matematika SD/SMP (Paruh Waktu)',
      location: 'Bandung',
      startDate: '2025-08',
      endDate: '',
      isCurrent: true,
      highlights: [
        'Membimbing 6 siswa SD dan SMP sebanyak 2 kali seminggu untuk persiapan ulangan harian dan ujian akhir.',
        'Menyusun lembar latihan ringkas sehingga rata-rata nilai matematika siswa meningkat 12 poin.',
      ],
    },
  ],
  organizations: [
    {
      id: 'org-sma-1',
      organization: 'OSIS SMA Negeri 5 Bandung',
      role: 'Sekretaris Umum',
      location: 'Bandung',
      startDate: '2025-09',
      endDate: '2026-08',
      isCurrent: false,
      highlights: [
        'Menyusun proposal, notulensi rapat, dan laporan pertanggungjawaban untuk 9 program kerja tahunan OSIS.',
        'Mengelola jadwal koordinasi antara 32 pengurus OSIS dan pihak kesiswaan sekolah.',
      ],
    },
    {
      id: 'org-sma-2',
      organization: 'Panitia Pentas Seni (Pensi) Tahunan Sekolah',
      role: 'Koordinator Divisi Publikasi & Dokumentasi',
      location: 'Bandung',
      startDate: '2025-10',
      endDate: '2026-02',
      isCurrent: false,
      highlights: [
        'Memimpin tim 8 siswa mengelola publikasi Instagram acara yang menjangkau 1.200+ siswa dan alumni.',
      ],
    },
    {
      id: 'org-sma-3',
      organization: 'Ekstrakurikuler Karya Ilmiah Remaja (KIR)',
      role: 'Anggota Aktif',
      location: 'Bandung',
      startDate: '2024-08',
      endDate: '',
      isCurrent: true,
      highlights: [
        'Meneliti pengelolaan sampah organik kantin sekolah menjadi kompos cair bersama tim riset sekolah.',
      ],
    },
  ],
  projects: [
    {
      id: 'prj-sma-1',
      name: 'Gerakan Literasi & Pojok Baca Digital Sekolah',
      role: 'Inisiator & Pengelola',
      year: '2026',
      url: '',
      description: 'Katalog peminjaman buku dan rekomendasi bacaan berbasis Google Sheets untuk siswa.',
      highlights: [
        'Menghimpun 140+ buku donasi siswa dan mempermudah pencatatan peminjaman perpustakaan kelas.',
      ],
    },
  ],
  awards: [
    {
      id: 'awd-sma-1',
      title: 'Finalis Olimpiade Sains Nasional (OSN) Bidang Matematika Tingkat Provinsi',
      issuer: 'Pusat Prestasi Nasional (Puspresnas)',
      year: '2026',
      description: 'Mewakili Kota Bandung pada seleksi tingkat Provinsi Jawa Barat.',
    },
    {
      id: 'awd-sma-2',
      title: 'Juara 3 Lomba Debat Bahasa Indonesia (LDBI) Tingkat Kota',
      issuer: 'Dinas Pendidikan Kota Bandung',
      year: '2025',
      description: 'Berperan sebagai pembicara pertama dalam tim debat sekolah.',
    },
  ],
  skillGroups: [
    {
      id: 'skl-sma-1',
      category: 'Komputer & Digital',
      items: ['Microsoft Word', 'Microsoft Excel', 'Google Workspace', 'Canva', 'CapCut'],
    },
    {
      id: 'skl-sma-2',
      category: 'Soft Skills',
      items: ['Public Speaking', 'Penulisan Proposal', 'Manajemen Waktu', 'Kepemimpinan Tim'],
    },
    {
      id: 'skl-sma-3',
      category: 'Bahasa',
      items: ['Bahasa Indonesia (Aktif)', 'Bahasa Inggris (Menengah)'],
    },
  ],
  certifications: [
    {
      id: 'crt-sma-1',
      name: 'Pelatihan Dasar Microsoft Excel & Pengolahan Data',
      issuer: 'MySkill / Pelatihan Daring',
      year: '2026',
      credentialUrl: '',
    },
  ],
};

const STUDENT_INTERN_CV: CVData = {
  meta: {
    templateId: 'classic-ats',
    language: 'id',
    audienceMode: 'university',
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
    targetRole: 'Mahasiswa Teknik Informatika - Calon Frontend Developer Intern',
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
      scoreType: 'gpa',
      relevantCoursework:
        'Struktur Data & Algoritma, Pemrograman Web, Rekayasa Perangkat Lunak, Basis Data',
      highlights: [
        'Penerima Beasiswa Unggulan Akademik Tahun 2024-2025.',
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
    audienceMode: 'university',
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
    targetRole: 'Mahasiswa Ilmu Komunikasi - Calon Staf Acara & Humas',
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
      scoreType: 'gpa',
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
    id: 'smk-job',
    group: 'high-school',
    label: 'Lulusan SMK - Melamar Kerja / PKL',
    data: SMK_JOB_CV,
  },
  {
    id: 'sma-general',
    group: 'high-school',
    label: 'Siswa / Lulusan SMA - Beasiswa, OSIS & Part-time',
    data: SMA_GENERAL_CV,
  },
  {
    id: 'student-intern',
    group: 'higher-ed',
    label: 'Mahasiswa - Daftar Magang',
    data: STUDENT_INTERN_CV,
  },
  {
    id: 'student-org',
    group: 'higher-ed',
    label: 'Mahasiswa - Organisasi / Kepanitiaan',
    data: STUDENT_ORG_CV,
  },
  {
    id: 'fresh-grad',
    group: 'higher-ed',
    label: 'Fresh Graduate / Pencari Kerja',
    data: SAMPLE_CV,
  },
];

export function getSamplePreset(id: SamplePresetId): CVData {
  const found = SAMPLE_PRESETS.find((preset) => preset.id === id);
  return structuredClone(found ? found.data : SAMPLE_CV);
}
