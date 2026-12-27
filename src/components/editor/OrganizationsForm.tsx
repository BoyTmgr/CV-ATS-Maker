import { CVAudienceMode, OrganizationItem } from '../../types/cv';
import { moveItem } from '../../utils/reorder';

interface Props {
  items: OrganizationItem[];
  audienceMode: CVAudienceMode;
  onChange: (next: OrganizationItem[]) => void;
}

export function OrganizationsForm({ items, audienceMode, onChange }: Props) {
  const isHighSchool = audienceMode === 'high-school';

  const addItem = () => {
    onChange([
      ...items,
      {
        id: crypto.randomUUID(),
        organization: '',
        role: '',
        location: '',
        startDate: '',
        endDate: '',
        isCurrent: false,
        highlights: [''],
      },
    ]);
  };

  const updateItem = (idx: number, patch: Partial<OrganizationItem>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={item.id} className="space-y-2 rounded border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">
              {isHighSchool ? `Organisasi / Ekskul #${idx + 1}` : `Organisasi #${idx + 1}`}
            </span>
            <div className="flex items-center gap-1.5 text-xs">
              <button
                type="button"
                aria-label={`Pindah organisasi ${idx + 1} ke atas`}
                onClick={() => onChange(moveItem(items, idx, 'up'))}
                disabled={idx === 0}
                className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
              >
                ↑
              </button>
              <button
                type="button"
                aria-label={`Pindah organisasi ${idx + 1} ke bawah`}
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
              {isHighSchool
                ? 'Organisasi / Ekstrakurikuler / Kepanitiaan'
                : 'Organisasi / Kepanitiaan'}
              <input
                type="text"
                placeholder={
                  isHighSchool
                    ? 'mis. OSIS / MPK / Pramuka / Paskibra / Panitia Pensi'
                    : 'mis. BEM Fakultas / Himpunan / Panitia Acara'
                }
                value={item.organization}
                onChange={(e) => updateItem(idx, { organization: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Jabatan / Divisi
              <input
                type="text"
                placeholder={
                  isHighSchool
                    ? 'mis. Sekretaris OSIS / Koordinator Publikasi / Anggota'
                    : 'mis. Staf Divisi Acara / Ketua Pelaksana'
                }
                value={item.role}
                onChange={(e) => updateItem(idx, { role: e.target.value })}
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
                disabled={item.isCurrent}
                value={item.endDate}
                onChange={(e) => updateItem(idx, { endDate: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm disabled:bg-slate-100"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              {isHighSchool ? 'Lokasi / Sekolah' : 'Lokasi / Kampus'}
              <input
                type="text"
                value={item.location}
                onChange={(e) => updateItem(idx, { location: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="flex items-center gap-2 pt-4 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={item.isCurrent}
                onChange={(e) => updateItem(idx, { isCurrent: e.target.checked })}
              />
              Masih aktif di sini (Saat ini)
            </label>
          </div>

          <label className="block text-xs font-medium text-slate-700">
            Poin Kontribusi & Dampak (1 baris = 1 bullet)
            <textarea
              rows={3}
              placeholder={
                isHighSchool
                  ? 'mis. Menyusun rundown dan mengoordinasikan 12 panitia acara pentas seni sekolah.'
                  : ''
              }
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
        {isHighSchool
          ? '+ Tambah Organisasi / Ekstrakurikuler'
          : '+ Tambah Organisasi / Kepanitiaan'}
      </button>
    </div>
  );
}
