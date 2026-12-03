# Spesifikasi Teknis: Aplikasi Pembuat CV (CV Builder)

## 1. Ringkasan Proyek
Aplikasi web/desktop interaktif yang membantu pengguna menyusun, menyesuaikan tata letak, meninjau secara langsung (*live preview*), dan mengekspor Curriculum Vitae (CV) profesional ke format PDF secara cepat tanpa memerlukan keahlian desain grafis.

### Target Pengguna
- Mahasiswa atau *fresh graduate* yang menyiapkan lamaran magang atau kerja pertama.
- Pencari kerja yang ingin menyesuaikan isi CV untuk beberapa posisi berbeda.

---

## 2. Ruang Lingkup MVP (Minimum Viable Product)

### 2.1 Manajemen Data CV
- **Profil Pribadi:** Nama lengkap, peran/posisi target, ringkasan singkat (*summary*), email, nomor telepon, lokasi/kota, tautan portofolio/GitHub/LinkedIn, dan foto profil (opsional).
- **Pengalaman Kerja & Organisasi:** Nama perusahaan/organisasi, jabatan/peran, periode mulai–selesai (mendukung status *"Saat ini"*), lokasi, dan daftar poin pencapaian/tanggung jawab.
- **Pendidikan:** Nama institusi, jenjang/jurusan, periode, IPK (opsional), dan poin prestasi/aktivitas relevan.
- **Keahlian (*Skills*):** Pengelompokan keahlian (misalnya: *Technical Skills*, *Tools*, *Soft Skills*, atau *Languages*) dengan input tag/daftar.
- **Proyek & Sertifikasi:** Judul proyek/sertifikasi, penerbit/peran, tahun, deskripsi singkat, dan tautan/kredensial.

### 2.2 Editor & Live Preview
- Form input terstruktur per bagian (*section*) dengan tombol tambah, edit, hapus, dan ubah urutan (*reorder* naik/turun atau *drag-and-drop*).
- **Live Preview:** Tampilan pratinjau dokumen CV di sisi layar yang langsung memperbarui teks dan tata letak saat pengguna mengetik.
- **Pengaturan Tampilan Dasar:** Pilih minimal 2–3 template siap pakai (misalnya *Modern Clean*, *Classic ATS-Friendly*, *Minimalist*) serta opsi warna aksen dan ukuran spasi/font dasar.

### 2.3 Penyimpanan & Ekspor
- **Auto-Save Lokal:** Menyimpan draf CV secara otomatis ke penyimpanan lokal browser (*LocalStorage*/*IndexedDB*) atau file JSON lokal agar data tidak hilang saat halaman di-refresh.
- **Impor/Ekspor JSON:** Mengunduh cadangan data CV dalam format `.json` dan memuatnya kembali untuk diedit di lain waktu.
- **Ekspor PDF:** Menghasilkan file `.pdf` berukuran standar (A4 atau Letter) dengan tata letak teks yang tetap tajam dan terstruktur.

---

## 3. Alur Pengguna Utama (*User Flow*)
1. Pengguna membuka aplikasi dan memilih template awal atau memulai dari data contoh (*sample data*) agar mudah melihat contoh pengisian.
2. Pengguna mengisi atau mengedit bagian profil, pengalaman, pendidikan, keahlian, dan proyek melalui form.
3. Setiap perubahan langsung terlihat pada panel *live preview*.
4. Pengguna mengatur urutan bagian atau item bila diperlukan, lalu memeriksa tampilan halaman sebelum ekspor.
5. Pengguna mengklik tombol **Unduh PDF** (atau **Simpan JSON**) untuk mendapatkan hasil akhir.

---

## 4. Arsitektur & Struktur Data (Konseptual)

```text
cv-builder/
├── src/
│   ├── components/       # Komponen form, live preview, tombol aksi
│   ├── templates/        # Komponen tata letak masing-masing template CV
│   ├── data/             # Data awal / sample CV & nilai default
│   ├── utils/            # Helper validasi, format tanggal, ekspor PDF/JSON
│   └── types/            # Definisi skema data CV
└── spesifikasi.md