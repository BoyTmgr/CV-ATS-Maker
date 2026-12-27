import { CVAudienceMode, EducationItem, EducationScoreType } from '../../types/cv';
import { isHighSchoolDegree, resolveEducationScoreType } from '../../utils/education';
import { moveItem } from '../../utils/reorder';

interface Props {
  items: EducationItem[];
  audienceMode: CVAudienceMode;
  onChange: (next: EducationItem[]) => void;
}

export function EducationForm({ items, audienceMode, onChange }: Props) {
  const isHighSchoolMode = audienceMode === 'high-school';
  const degreeSuggestions = isHighSchoolMode
    ? ['SMK', 'SMA', 'MA', 'MAK', 'D3', 'D4', 'S1']
    : ['S1', 'D4', 'D3', 'S2', 'SMA', 'SMK', 'MA'];

  const addItem = () => {
    onChange([
      ...items,
      {
        id: crypto.randomUUID(),
        institution: '',
        degree: '',
        fieldOfStudy: '',
        startDate: '',
        endDate: '',
        isCurrent: false,
        semester: '',
        gpa: '',
        scoreType: undefined,
        relevantCoursework: '',
        highlights: [],
      },
    ]);
  };

  const updateItem = (idx: number, patch: Partial<EducationItem>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  const handleDegreeChange = (idx: number, nextDegree: string) => {
    updateItem(idx, { degree: nextDegree });
  };

  return (
    <div className="space-y-3">
      <datalist id="education-degree-suggestions">
        {degreeSuggestions.map((deg) => (
          <option key={deg} value={deg} />
        ))}
      </datalist>

      {items.map((item, idx) => {
        const resolvedScoreType: EducationScoreType = resolveEducationScoreType(item, audienceMode);
        const itemIsHighSchool = isHighSchoolMode || isHighSchoolDegree(item.degree);

        return (
          <div key={item.id} className="space-y-2 rounded border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-600">Pendidikan #{idx + 1}</span>
              <div className="flex items-center gap-1.5 text-xs">
                <button
                  type="button"
                  aria-label={`Pindah pendidikan ${idx + 1} ke atas`}
                  onClick={() => onChange(moveItem(items, idx, 'up'))}
                  disabled={idx === 0}
                  className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
                >
                  ↑
                </button>
                <button
                  type="button"
                  aria-label={`Pindah pendidikan ${idx + 1} ke bawah`}
                  onClick={() => onChange(moveItem(items, idx, 'down'))}
                  disabled={idx === items.length - 1}
                  className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => onChange(items.filter((_, i) => i !== idx))}
                  className="text-red-600 hover:underline"
                >
                  Hapus
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <label className="block text-xs font-medium text-slate-700 sm:col-span-2">
                {itemIsHighSchool ? 'Nama Sekolah (SMA / SMK / MA)' : 'Institusi / Universitas'}
                <input
                  type="text"
                  placeholder={
                    itemIsHighSchool
                      ? 'mis. SMK Negeri 2 Surabaya / SMA Negeri 5 Bandung'
                      : 'mis. Universitas Gadjah Mada / Politeknik Negeri'
                  }
                  value={item.institution}
                  onChange={(e) => updateItem(idx, { institution: e.target.value })}
                  className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
                />
              </label>

              <label className="block text-xs font-medium text-slate-700">
                {itemIsHighSchool
                  ? 'Jenjang (mis. SMK / SMA / MA)'
                  : 'Jenjang (mis. S1 / D3 / D4 / SMA / SMK)'}
                <input
                  type="text"
                  list="education-degree-suggestions"
                  placeholder={itemIsHighSchool ? 'mis. SMK atau SMA' : 'mis. S1'}
                  value={item.degree}
                  onChange={(e) => handleDegreeChange(idx, e.target.value)}
                  className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
                />
              </label>

              <label className="block text-xs font-medium text-slate-700">
                {itemIsHighSchool ? 'Jurusan / Peminatan / Kompetensi' : 'Jurusan / Program Studi'}
                <input
                  type="text"
                  placeholder={
                    itemIsHighSchool
                      ? 'mis. Rekayasa Perangkat Lunak / MIPA / IPS'
                      : 'mis. Ilmu Komputer / Akuntansi'
                  }
                  value={item.fieldOfStudy}
                  onChange={(e) => updateItem(idx, { fieldOfStudy: e.target.value })}
                  className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
                />
              </label>

              <label className="block text-xs font-medium text-slate-700">
                Mulai (YYYY-MM)
                <input
                  type="month"
                  value={item.startDate}
                  onChange={(e) => updateItem(idx, { startDate: e.target.value })}
                  className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
                />
              </label>

              <label className="block text-xs font-medium text-slate-700">
                {item.isCurrent
                  ? 'Perkiraan Lulus (Opsional, kosongkan = Saat ini)'
                  : 'Selesai (YYYY-MM)'}
                <input
                  type="month"
                  value={item.endDate}
                  onChange={(e) => updateItem(idx, { endDate: e.target.value })}
                  className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
                />
              </label>

              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 sm:col-span-2">
                <input
                  type="checkbox"
                  checked={Boolean(item.isCurrent)}
                  onChange={(e) => updateItem(idx, { isCurrent: e.target.checked })}
                />
                {itemIsHighSchool
                  ? 'Masih bersekolah di sini (Siswa Aktif)'
                  : 'Masih berkuliah di sini (Mahasiswa Aktif)'}
              </label>

              <label className="block text-xs font-medium text-slate-700 sm:col-span-2">
                {itemIsHighSchool ? 'Kelas / Status (Opsional)' : 'Semester / Status (Opsional)'}
                <input
                  type="text"
                  placeholder={
                    itemIsHighSchool
                      ? 'mis. Kelas XII / Lulusan 2026'
                      : 'mis. Semester 5 / Lulus Cum Laude'
                  }
                  value={item.semester || ''}
                  onChange={(e) => updateItem(idx, { semester: e.target.value })}
                  className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
                />
              </label>

              <label className="block text-xs font-medium text-slate-700">
                Jenis Nilai
                <select
                  value={resolvedScoreType}
                  onChange={(e) =>
                    updateItem(idx, { scoreType: e.target.value as EducationScoreType })
                  }
                  className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
                >
                  <option value="average">Nilai Rata-Rata (Rapor / Ijazah)</option>
                  <option value="gpa">IPK / GPA (Skala 4.00)</option>
                </select>
              </label>

              <label className="block text-xs font-medium text-slate-700">
                {resolvedScoreType === 'average'
                  ? 'Nilai Rata-Rata (Opsional)'
                  : 'IPK / Nilai (Opsional)'}
                <input
                  type="text"
                  placeholder={
                    resolvedScoreType === 'average' ? 'mis. 91.5 / 100' : 'mis. 3.85 / 4.00'
                  }
                  value={item.gpa || ''}
                  onChange={(e) => updateItem(idx, { gpa: e.target.value })}
                  className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
                />
              </label>

              <label className="block text-xs font-medium text-slate-700 sm:col-span-2">
                {itemIsHighSchool
                  ? 'Mata Pelajaran / Kompetensi Relevan (Opsional)'
                  : 'Mata Kuliah Relevan (Opsional)'}
                <input
                  type="text"
                  placeholder={
                    itemIsHighSchool
                      ? 'mis. Pemrograman Web, Administrasi Jaringan, Akuntansi, Matematika Peminatan'
                      : 'mis. Struktur Data, Pemrograman Web, Manajemen Proyek'
                  }
                  value={item.relevantCoursework || ''}
                  onChange={(e) => updateItem(idx, { relevantCoursework: e.target.value })}
                  className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
                />
              </label>
            </div>

            <label className="block text-xs font-medium text-slate-700">
              {itemIsHighSchool
                ? 'Prestasi Sekolah / Hasil UKK / Peringkat (1 baris = 1 bullet)'
                : 'Prestasi / Aktivitas Akademik (1 baris = 1 bullet)'}
              <textarea
                rows={2}
                placeholder={
                  itemIsHighSchool
                    ? 'mis. Lulus Uji Kompetensi Keahlian (UKK) predikat Sangat Kompeten.'
                    : 'mis. Penerima Beasiswa Unggulan Akademik 2025.'
                }
                value={item.highlights.join('\n')}
                onChange={(e) => updateItem(idx, { highlights: e.target.value.split('\n') })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
          </div>
        );
      })}

      <button
        type="button"
        onClick={addItem}
        className="w-full rounded border border-dashed border-blue-400 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50"
      >
        + Tambah Pendidikan
      </button>
    </div>
  );
}
