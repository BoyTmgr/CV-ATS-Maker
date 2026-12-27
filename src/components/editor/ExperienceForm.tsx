import { CVAudienceMode, ExperienceItem } from '../../types/cv';
import { moveItem } from '../../utils/reorder';

interface Props {
  items: ExperienceItem[];
  audienceMode: CVAudienceMode;
  onChange: (next: ExperienceItem[]) => void;
}

export function ExperienceForm({ items, audienceMode, onChange }: Props) {
  const isHighSchool = audienceMode === 'high-school';

  const addItem = () => {
    onChange([
      ...items,
      {
        id: crypto.randomUUID(),
        company: '',
        role: '',
        location: '',
        startDate: '',
        endDate: '',
        isCurrent: false,
        highlights: [''],
      },
    ]);
  };

  const updateItem = (idx: number, patch: Partial<ExperienceItem>) => {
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
              {isHighSchool ? `Pengalaman / PKL #${idx + 1}` : `Pengalaman #${idx + 1}`}
            </span>
            <div className="flex items-center gap-1.5 text-xs">
              <button
                type="button"
                aria-label={`Pindah pengalaman ${idx + 1} ke atas`}
                onClick={() => onChange(moveItem(items, idx, 'up'))}
                disabled={idx === 0}
                className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
              >
                ↑
              </button>
              <button
                type="button"
                aria-label={`Pindah pengalaman ${idx + 1} ke bawah`}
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
              {isHighSchool ? 'Perusahaan / Instansi / Tempat PKL' : 'Perusahaan / Instansi'}
              <input
                type="text"
                placeholder={
                  isHighSchool
                    ? 'mis. PT Telkom Akses (PKL) / Kedai Kopi Lokal (Part-time)'
                    : 'mis. PT Solusi Digital / Lab Kampus'
                }
                value={item.company}
                onChange={(e) => updateItem(idx, { company: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Jabatan / Peran
              <input
                type="text"
                placeholder={
                  isHighSchool
                    ? 'mis. Peserta PKL Administrasi / Barista Part-time / Tutor Les'
                    : 'mis. Frontend Engineer Intern / Asisten Lab'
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
              Lokasi
              <input
                type="text"
                placeholder="mis. Surabaya"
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
              {isHighSchool
                ? 'Masih bekerja / PKL di sini (Saat ini)'
                : 'Masih bekerja / magang di sini (Saat ini)'}
            </label>
          </div>

          <label className="block text-xs font-medium text-slate-700">
            {isHighSchool
              ? 'Tugas Utama & Hasil Kerja (1 baris = 1 bullet)'
              : 'Poin Pencapaian (1 baris = 1 bullet)'}
            <textarea
              rows={3}
              placeholder={
                isHighSchool
                  ? 'mis. Membantu instalasi jaringan LAN dan pengecekan 20+ komputer kantor selama PKL.'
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
        {isHighSchool ? '+ Tambah Pengalaman / PKL' : '+ Tambah Pengalaman'}
      </button>
    </div>
  );
}
