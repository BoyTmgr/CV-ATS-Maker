# Dokumen Desain: Dukungan CV Anak SMA/SMK & Audit Kualitas CV ATS Maker

**Tanggal:** 2026-12-27
**Status:** Disetujui & Diimplementasikan

## 1. Tujuan & Cakupan
Memperluas jangkauan **CV ATS Maker** agar mendukung **pelajar dan lulusan SMA/MA maupun SMK** (melamar kerja entry-level, PKL/Prakerin, kerja paruh waktu, beasiswa, organisasi/OSIS, dan pendaftaran kuliah) tanpa mengurangi ketajaman format bagi mahasiswa dan profesional.

Sekaligus melakukan audit menyeluruh untuk memperbaiki bug yang terdeteksi, menghapus kontrol placebo, serta meningkatkan kenyamanan pengeditan.

## 2. Keputusan Arsitektur (Mode Profil + Pendidikan Pintar)

### 2.1 Skema Data (`src/types/cv.ts`)
- Menambahkan `CVAudienceMode = 'high-school' | 'university' | 'professional'` pada `CVMeta.audienceMode` (default `'university'` demi kompatibilitas penuh dengan draf dan berkas JSON lama).
- Menambahkan `EducationScoreType = 'gpa' | 'average'` pada `EducationItem.scoreType`.
- Tetap patuh standar ATS modern: tidak menambahkan kolom demografis non-ATS (agama, tinggi badan, status nikah, alamat RT/RW).

### 2.2 Kamus Label Kontekstual (`src/data/labels.ts`)
`getCVLabels(lang, audienceMode = 'university')` menyesuaikan judul section dan label pendidikan secara bilingual (`id` / `en`):
- Mode **`high-school`**:
  - ID: `Pengalaman Kerja, PKL & Magang`, `Organisasi, Ekstrakurikuler & Kepanitiaan`, `Sertifikasi & Pelatihan`.
  - EN: `Work, Internship & Practical Experience`, `Organizations & Extracurricular Activities`, `Certifications & Training`.
- Mode **`university`** & **`professional`**: menjaga judul ringkas standar kampus/dunia kerja (`Pengalaman Kerja & Magang`, `Organisasi & Kepanitiaan`, `Sertifikasi`).

### 2.3 Resolusi Pendidikan Pintar (`src/utils/education.ts`)
- `isHighSchoolDegree(degree)` mengenali jenjang sekolah menengah (`SMA`, `SMK`, `MA`, `MAK`, `SLTA`, `High School`, dll.).
- `resolveEducationScoreType(edu, audienceMode)` memilih label `Nilai Rata-Rata` (`Average Score`) vs `IPK` (`GPA`) per item secara akurat, sehingga 1 CV dapat memuat riwayat kuliah (IPK) dan riwayat SMA/SMK (Nilai Rata-Rata) secara bersamaan tanpa bentrok.
- `isHighSchoolEducationItem(edu, audienceMode)` memilih label `Mata Pelajaran / Kompetensi Relevan` vs `Mata Kuliah Relevan` per item.

### 2.4 Preset Contoh CV (`src/data/samplePresets.ts`)
Menambahkan 2 preset siap pakai baru di samping 3 preset mahasiswa/fresh graduate:
1. `smk-job`: **Lulusan SMK - Melamar Kerja / PKL** (nilai rata-rata, PKL, proyek UKK, sertifikat kompetensi BNSP/LSP, OSIS/ekskul, keahlian operasional).
2. `sma-general`: **Siswa / Lulusan SMA - Beasiswa, Organisasi & Part-time** (siswa aktif Kelas XII, perkiraan lulus, nilai rata-rata rapor, OSIS/ekskul/pensi, prestasi OSN/lomba, pengalaman part-time/volunteer, pelatihan).

## 3. Pengalaman Editor & Perbaikan Bug Hasil Audit

### 3.1 Upgrade Editor & Fitur Baru yang Dibutuhkan
- **Mode Profil CV (3 pilihan)** di `EditorPanel` menggantikan tombol "Urutan cepat" lama: memilih `SMA / SMK`, `Mahasiswa`, atau `Profesional` langsung menyesuaikan label form, judul section CV, dan urutan prioritas section tanpa menghapus isian pengguna.
- **Form Kontekstual**: seluruh form (`ProfileForm`, `EducationForm`, `ExperienceForm`, `OrganizationsForm`, `ProjectsForm`, `AwardsForm`, `CertificationsForm`, `SkillsForm`) menyesuaikan label & contoh isian sesuai `audienceMode`, termasuk dropdown jenis nilai dan saran jenjang (`datalist`) di Pendidikan.
- **Accordion Collapsible + Badge Jumlah Item** per section di `EditorPanel` beserta tombol `Tutup semua / Buka semua` untuk mempercepat navigasi form panjang.
- **Ringkasan Kelengkapan ATS** berbasis data riil CV (bukan skor fiktif) untuk membantu pelajar/pemula memastikan elemen wajib ATS sudah terisi.
- **Tombol Hapus Foto** di `ProfileForm` agar foto bisa dibersihkan penuh dari `LocalStorage` dan JSON.
- **Umpan balik toast ringan** untuk impor/ekspor JSON dan pergantian mode, serta tombol tutup pada banner error.

### 3.2 Perbaikan Bug & Penghapusan Kontrol Placebo
1. **Placebo Color Picker (`TopToolbar`)**: kontrol Warna Aksen hanya aktif pada template `Modern Clean` (dinonaktifkan dengan penjelasan jelas pada `Classic ATS` dan `Minimalist` yang memang monokrom).
2. **Input Koma Skills (`SkillsForm`)**: menggunakan input string lokal tersinkron agar mengetik koma, spasi, dan backspace tidak melompat/tersangkut.
3. **Render Item Kosong (`templates/shared.tsx`)**: menyaring item kosong (seperti kelompok skill kosong yang sebelumnya merender `": "`) agar preview tetap bersih.
4. **Print PDF Ukuran Kertas (`utils/printPDF.ts`)**: menerapkan `@page { size: A4 | letter; margin: 12mm; }` secara dinamis sesuai pilihan kertas pengguna.
5. **Upload Foto Tanpa Error Handling (`ProfileForm`)**: menangani gagal baca/gambar rusak via `try/catch` dan menampilkan pesan error ramah pengguna.
6. **Hardening `parseCVJson` (`utils/jsonIO.ts`)**: menormalkan seluruh enum invalid (`templateId`, `language`, `paperSize`, `fontScale`, `spacingScale`, `audienceMode`) dan sub-array rusak (`profile.links`, `scoreType`) agar file JSON lama/korup tidak membuat aplikasi crash.
7. **Layout Mobile & Sticky Preview (`App.tsx`, `PreviewPane.tsx`)**: mencegah toolbar membungkus menimpa pratinjau serta memperbaiki padding preview pada layar kecil.

## 4. Pengujian
- Unit tests (`data.test.ts`, `utils.test.ts`, `useCVState.test.tsx`) mencakup helper pendidikan, label semua mode/bahasa, 5 preset, sanitasi JSON, dan `@page` print PDF.
- Component & integration tests (`editor.test.tsx`, `templates.test.tsx`, `smoke.test.tsx`) mencakup alur penuh mode SMA/SMK, skill input koma, hapus foto, accordion, checklist ATS, dan render 3 template.
- Verifikasi akhir menggunakan `npm test`, `npm run build`, dan pemeriksaan visual langsung di browser (desktop & mobile).
