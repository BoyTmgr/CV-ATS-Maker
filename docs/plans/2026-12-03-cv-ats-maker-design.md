# Dokumen Desain: CV ATS Maker (MVP)

**Tanggal:** 2026-12-03
**Status:** Tervalidasi (Siap Implementasi)

## 1. Tujuan & Ruang Lingkup MVP
Membangun aplikasi web client-side (SPA) interaktif yang membantu mahasiswa, *fresh graduate*, dan pencari kerja menyusun, meninjau secara langsung (*live preview*), dan mengekspor CV ramah ATS ke format PDF berbasis teks tajam tanpa memerlukan akun atau backend.

### Keputusan Kunci
- **Platform:** Web App murni (client-side SPA di browser, tanpa backend).
- **Tech Stack:** Vite + React + TypeScript + Tailwind CSS, dengan Vitest + React Testing Library untuk pengujian.
- **Arsitektur PDF:** *Single-Source HTML/CSS* + Native Browser Print (`window.print()` & `@media print`) agar *Live Preview* 100% identik dengan hasil PDF dan teks tetap *selectable* (terbaca mesin ATS).
- **Penyimpanan:** 1 draf aktif di `LocalStorage` (auto-save dengan *debounce* 400 ms) + fitur **Impor/Ekspor JSON** untuk menyimpan atau berpindah versi CV antar posisi lamaran.
- **Bahasa:** Antarmuka aplikasi dalam Bahasa Indonesia, dilengkapi opsi *toggle* bahasa label CV (**ID / EN**) pada dokumen CV.

---

## 2. Arsitektur Folder & Skema Data

### Struktur Direktori
```text
cv-ats-maker/
├── index.html
├── package.json
├── src/
│   ├── types/
│   │   └── cv.ts               # Skema CVData, SectionKey, TemplateId, ThemeConfig
│   ├── data/
│   │   ├── defaultCV.ts        # Nilai kosong default & konfigurasi tema awal
│   │   ├── sampleCV.ts         # Contoh data CV siap pakai (fresh grad / profesional)
│   │   └── labels.ts           # Kamus judul section & format bulan (ID / EN)
│   ├── hooks/
│   │   └── useCVState.ts       # State terpusat + auto-save LocalStorage (debounce 400ms)
│   ├── utils/
│   │   ├── reorder.ts          # Helper pindah item/section naik & turun
│   │   ├── formatDate.ts       # Format rentang periode & label "Saat ini" / "Present"
│   │   ├── jsonIO.ts           # Validasi skema impor JSON & unduh file .json
│   │   ├── imageCompress.ts    # Resize foto profil <= 300x300 JPEG di client
│   │   └── printPDF.ts         # Set document.title dinamis & trigger window.print()
│   ├── templates/
│   │   ├── ClassicATS.tsx      # 1 kolom standar ATS, tanpa dekorasi/foto
│   │   ├── ModernClean.tsx     # 1 kolom beraksen warna tegas untuk HR & ATS
│   │   ├── Minimalist.tsx      # Whitespace lega, tipografi bersih
│   │   └── TemplateRenderer.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   └── TopToolbar.tsx  # Template, Bahasa, Tema, Sample/Reset, JSON IO, Print PDF
│   │   ├── editor/
│   │   │   ├── EditorPanel.tsx
│   │   │   ├── ProfileForm.tsx
│   │   │   ├── ExperienceForm.tsx
│   │   │   ├── EducationForm.tsx
│   │   │   ├── SkillsForm.tsx
│   │   │   ├── ProjectsForm.tsx
│   │   │   └── CertificationsForm.tsx
│   │   └── preview/
│   │       └── PreviewPane.tsx # Kertas A4/Letter berskala responsif di layar, 100% saat print
│   ├── styles/
│   │   └── print.css           # Aturan @media print, @page, dan break-inside: avoid
│   ├── App.tsx
│   └── main.tsx
└── docs/
    └── plans/
```

### Skema Data Utama (`CVData`)
- **`meta`**:
  - `templateId`: `'classic-ats' | 'modern-clean' | 'minimalist'`
  - `language`: `'id' | 'en'`
  - `paperSize`: `'a4' | 'letter'`
  - `accentColor`: hex string (mis. `'#1d4ed8'`)
  - `fontScale`: `'sm' | 'md' | 'lg'`
  - `spacingScale`: `'compact' | 'normal' | 'relaxed'`
  - `sectionOrder`: `Array<'experience' | 'education' | 'skills' | 'projects' | 'certifications'>`
- **`profile`**: `fullName`, `targetRole`, `summary`, `email`, `phone`, `location`, `links: { id, label, url }[]`, `photoDataUrl?: string`, `showPhoto: boolean`
- **`experiences`**: `{ id, company, role, location, startDate, endDate, isCurrent, highlights: string[] }[]`
- **`educations`**: `{ id, institution, degree, fieldOfStudy, startDate, endDate, gpa?: string, highlights: string[] }[]`
- **`skillGroups`**: `{ id, category, items: string[] }[]`
- **`projects`**: `{ id, name, role, year, url?: string, description, highlights: string[] }[]`
- **`certifications`**: `{ id, name, issuer, year, credentialUrl?: string }[]`

---

## 3. Komponen UI & Alur Data

- **Split-Screen Responsif:**
  - Desktop (`>= 1024px`): Panel kiri Editor (scrollable per accordion), panel kanan Live Preview.
  - Mobile/Tablet (`< 1024px`): Tab switcher di bagian bawah/atas untuk berpindah antara **Edit** dan **Preview**.
- **Unidirectional State:**
  - Semua perubahan input langsung memperbarui state React in-memory (0 ms delay pada *Live Preview*).
  - Efek samping penyimpanan ke `LocalStorage` dijalankan dengan *debounce* 400 ms.
- **Pengaturan Urutan (*Reorder*):**
  - Urutan antar-*section* maupun antar-item di dalam section dapat dinaikkan/diturunkan dengan tombol kontrol yang aksesibel.
- **Aturan Visibilitas Otomatis:**
  - Section yang kosong (belum memiliki item) otomatis tidak dirender di dokumen CV agar tidak menyisakan judul kosong.
  - Pada template `Classic ATS-Friendly`, foto profil dinonaktifkan secara default demi kepatuhan standar parser ATS.

---

## 4. Ekspor PDF/JSON, Error Handling, & Pengujian

### Ekspor PDF (`@media print`)
- Mengubah `document.title` sementara menjadi `CV_<Nama>_<TargetRole>` sebelum `window.print()` dipanggil agar nama file unduhan rapi, lalu mengembalikannya setelah selesai.
- CSS `@media print` menyembunyikan seluruh elemen `.no-print` (toolbar, editor, tab mobile), menormalkan skala kertas ke `100%`, dan memasang `break-inside: avoid` pada setiap blok item pengalaman/pendidikan/proyek.

### Error Handling & Keamanan Data Lokal
- **Validasi Skema JSON:** File `.json` yang diimpor diperiksa struktur kuncinya (`meta`, `profile`, array section). Jika tidak valid atau JSON rusak, tampilkan pesan error yang ramah dan pertahankan draf saat ini.
- **Kompresi Foto Client-Side:** Gambar yang diunggah di-*resize* via HTML5 `<canvas>` ke maksimal `300x300 px` JPEG (`0.8`) agar aman dari `QuotaExceededError` di `LocalStorage`.
- **Konfirmasi Destruktif:** Tombol *Reset* dan *Muat Contoh Data* menampilkan konfirmasi sebelum menimpa data pengguna.

### Strategi Pengujian (Vitest + RTL)
1. **Unit Tests:** Helper `reorder`, `formatDate` (ID & EN), validator `jsonIO` (valid vs corrupt JSON), dan fallback penyimpanan `LocalStorage`.
2. **Component Tests:** Render ke-3 template dengan `sampleCV`, penyembunyian section kosong, pergantian label bahasa ID/EN, dan sinkronisasi ketikan form ke *Live Preview*.
