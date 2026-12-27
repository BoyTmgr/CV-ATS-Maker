import { AwardItem, CVAudienceMode } from '../../types/cv';
import { moveItem } from '../../utils/reorder';

interface Props {
  items: AwardItem[];
  audienceMode: CVAudienceMode;
  onChange: (next: AwardItem[]) => void;
}

export function AwardsForm({ items, audienceMode, onChange }: Props) {
  const isHighSchool = audienceMode === 'high-school';

  const addItem = () => {
    onChange([
      ...items,
      { id: crypto.randomUUID(), title: '', issuer: '', year: '', description: '' },
    ]);
  };

  const updateItem = (idx: number, patch: Partial<AwardItem>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {items.map((award, idx) => (
        <div key={award.id} className="space-y-2 rounded border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">Prestasi #{idx + 1}</span>
            <div className="flex items-center gap-1.5 text-xs">
              <button
                type="button"
                aria-label={`Pindah prestasi ${idx + 1} ke atas`}
                onClick={() => onChange(moveItem(items, idx, 'up'))}
                disabled={idx === 0}
                className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
              >
                ↑
              </button>
              <button
                type="button"
                aria-label={`Pindah prestasi ${idx + 1} ke bawah`}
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
              Nama Prestasi / Lomba / Beasiswa
              <input
                type="text"
                placeholder={
                  isHighSchool
                    ? 'mis. Finalis OSN Matematika / Juara 2 LKS SMK / Peringkat 3 Paralel'
                    : 'mis. Juara 2 Hackathon / Penerima Beasiswa'
                }
                value={award.title}
                onChange={(e) => updateItem(idx, { title: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Penyelenggara / Instansi
              <input
                type="text"
                placeholder={
                  isHighSchool
                    ? 'mis. Puspresnas / Dinas Pendidikan Kota'
                    : 'mis. Kemdikbudristek / Universitas'
                }
                value={award.issuer}
                onChange={(e) => updateItem(idx, { issuer: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Tahun
              <input
                type="text"
                placeholder="mis. 2026"
                value={award.year}
                onChange={(e) => updateItem(idx, { year: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700 sm:col-span-2">
              Deskripsi Singkat (Opsional)
              <input
                type="text"
                placeholder={
                  isHighSchool
                    ? 'mis. Mewakili sekolah di seleksi tingkat kota/provinsi'
                    : 'mis. Bersaing dengan 120 tim nasional'
                }
                value={award.description || ''}
                onChange={(e) => updateItem(idx, { description: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addItem}
        className="w-full rounded border border-dashed border-blue-400 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50"
      >
        + Tambah Prestasi / Penghargaan
      </button>
    </div>
  );
}
