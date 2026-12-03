import { EducationItem } from '../../types/cv';
import { moveItem } from '../../utils/reorder';

interface Props {
  items: EducationItem[];
  onChange: (next: EducationItem[]) => void;
}

export function EducationForm({ items, onChange }: Props) {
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
        gpa: '',
        highlights: [],
      },
    ]);
  };

  const updateItem = (idx: number, patch: Partial<EducationItem>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={item.id} className="space-y-2 rounded border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">Pendidikan #{idx + 1}</span>
            <div className="flex items-center gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => onChange(moveItem(items, idx, 'up'))}
                disabled={idx === 0}
                className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
              >
                ↑
              </button>
              <button
                type="button"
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
              Institusi / Universitas
              <input
                type="text"
                value={item.institution}
                onChange={(e) => updateItem(idx, { institution: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Jenjang (mis. S1 / D3)
              <input
                type="text"
                value={item.degree}
                onChange={(e) => updateItem(idx, { degree: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Jurusan
              <input
                type="text"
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
              Selesai (YYYY-MM)
              <input
                type="month"
                value={item.endDate}
                onChange={(e) => updateItem(idx, { endDate: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700 sm:col-span-2">
              IPK / Nilai (Opsional)
              <input
                type="text"
                value={item.gpa || ''}
                onChange={(e) => updateItem(idx, { gpa: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
          </div>

          <label className="block text-xs font-medium text-slate-700">
            Prestasi / Aktivitas Relevan (1 baris = 1 bullet)
            <textarea
              rows={2}
              value={item.highlights.join('\n')}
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
        + Tambah Pendidikan
      </button>
    </div>
  );
}
