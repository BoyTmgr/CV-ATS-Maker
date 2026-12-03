import { SkillGroup } from '../../types/cv';
import { moveItem } from '../../utils/reorder';

interface Props {
  items: SkillGroup[];
  onChange: (next: SkillGroup[]) => void;
}

export function SkillsForm({ items, onChange }: Props) {
  const addGroup = () => {
    onChange([...items, { id: crypto.randomUUID(), category: '', items: [] }]);
  };

  const updateGroup = (idx: number, patch: Partial<SkillGroup>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {items.map((grp, idx) => (
        <div key={grp.id} className="space-y-2 rounded border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">Kelompok Keahlian #{idx + 1}</span>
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

          <label className="block text-xs font-medium text-slate-700">
            Kategori (mis. Technical Skills, Tools, Languages)
            <input
              type="text"
              value={grp.category}
              onChange={(e) => updateGroup(idx, { category: e.target.value })}
              className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
            />
          </label>
          <label className="block text-xs font-medium text-slate-700">
            Daftar Keahlian (pisahkan dengan koma)
            <input
              type="text"
              value={grp.items.join(', ')}
              onChange={(e) =>
                updateGroup(idx, {
                  items: e.target.value.split(',').map((s) => s.trim()),
                })
              }
              className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
            />
          </label>
        </div>
      ))}

      <button
        type="button"
        onClick={addGroup}
        className="w-full rounded border border-dashed border-blue-400 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50"
      >
        + Tambah Kelompok Keahlian
      </button>
    </div>
  );
}
