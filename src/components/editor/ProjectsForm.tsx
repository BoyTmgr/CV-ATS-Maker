import { CVAudienceMode, ProjectItem } from '../../types/cv';
import { moveItem } from '../../utils/reorder';

interface Props {
  items: ProjectItem[];
  audienceMode: CVAudienceMode;
  onChange: (next: ProjectItem[]) => void;
}

export function ProjectsForm({ items, audienceMode, onChange }: Props) {
  const isHighSchool = audienceMode === 'high-school';

  const addItem = () => {
    onChange([
      ...items,
      {
        id: crypto.randomUUID(),
        name: '',
        role: '',
        year: '',
        url: '',
        description: '',
        highlights: [],
      },
    ]);
  };

  const updateItem = (idx: number, patch: Partial<ProjectItem>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {items.map((prj, idx) => (
        <div key={prj.id} className="space-y-2 rounded border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">Proyek #{idx + 1}</span>
            <div className="flex items-center gap-1.5 text-xs">
              <button
                type="button"
                aria-label={`Pindah proyek ${idx + 1} ke atas`}
                onClick={() => onChange(moveItem(items, idx, 'up'))}
                disabled={idx === 0}
                className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
              >
                ↑
              </button>
              <button
                type="button"
                aria-label={`Pindah proyek ${idx + 1} ke bawah`}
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
            <label className="block text-xs font-medium text-slate-700">
              {isHighSchool ? 'Nama Proyek / Karya Sekolah / UKK' : 'Nama Proyek'}
              <input
                type="text"
                placeholder={
                  isHighSchool
                    ? 'mis. Proyek UKK Hotspot Sekolah / Karya Ilmiah Remaja'
                    : 'mis. Portal Akademik Mahasiswa'
                }
                value={prj.name}
                onChange={(e) => updateItem(idx, { name: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Peran
              <input
                type="text"
                placeholder={isHighSchool ? 'mis. Ketua Tim / Pelaksana' : 'mis. Frontend Developer'}
                value={prj.role}
                onChange={(e) => updateItem(idx, { role: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Tahun
              <input
                type="text"
                placeholder="mis. 2026"
                value={prj.year}
                onChange={(e) => updateItem(idx, { year: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Tautan / Repo (Opsional)
              <input
                type="text"
                placeholder="mis. github.com/username/proyek"
                value={prj.url || ''}
                onChange={(e) => updateItem(idx, { url: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
          </div>
          <label className="block text-xs font-medium text-slate-700">
            Deskripsi Singkat
            <input
              type="text"
              value={prj.description}
              onChange={(e) => updateItem(idx, { description: e.target.value })}
              className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
            />
          </label>
          <label className="block text-xs font-medium text-slate-700">
            Poin Hasil / Dampak (1 baris = 1 bullet)
            <textarea
              rows={2}
              value={prj.highlights.join('\n')}
              onChange={(e) => updateItem(idx, { highlights: e.target.value.split('\n') })}
              className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
            />
          </label>
        </div>
      ))}

      <button
        type="button"
        onClick={addItem}
        className="w-full rounded border border-dashed border-blue-400 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50"
      >
        + Tambah Proyek
      </button>
    </div>
  );
}
