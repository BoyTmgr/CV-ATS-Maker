import { CVAudienceMode, CertificationItem } from '../../types/cv';
import { moveItem } from '../../utils/reorder';

interface Props {
  items: CertificationItem[];
  audienceMode: CVAudienceMode;
  onChange: (next: CertificationItem[]) => void;
}

export function CertificationsForm({ items, audienceMode, onChange }: Props) {
  const isHighSchool = audienceMode === 'high-school';

  const addItem = () => {
    onChange([
      ...items,
      { id: crypto.randomUUID(), name: '', issuer: '', year: '', credentialUrl: '' },
    ]);
  };

  const updateItem = (idx: number, patch: Partial<CertificationItem>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {items.map((crt, idx) => (
        <div key={crt.id} className="space-y-2 rounded border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">
              {isHighSchool ? `Sertifikasi / Pelatihan #${idx + 1}` : `Sertifikasi #${idx + 1}`}
            </span>
            <div className="flex items-center gap-1.5 text-xs">
              <button
                type="button"
                aria-label={`Pindah sertifikasi ${idx + 1} ke atas`}
                onClick={() => onChange(moveItem(items, idx, 'up'))}
                disabled={idx === 0}
                className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
              >
                ↑
              </button>
              <button
                type="button"
                aria-label={`Pindah sertifikasi ${idx + 1} ke bawah`}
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
              {isHighSchool ? 'Nama Sertifikat / Uji Kompetensi / Pelatihan' : 'Nama Sertifikasi'}
              <input
                type="text"
                placeholder={
                  isHighSchool
                    ? 'mis. Sertifikat Kompetensi BNSP / UKK / Kursus Microsoft Excel'
                    : 'mis. Google Data Analytics Certificate'
                }
                value={crt.name}
                onChange={(e) => updateItem(idx, { name: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Penerbit / Lembaga
              <input
                type="text"
                placeholder={isHighSchool ? 'mis. BNSP / LSP P1 / MySkill' : 'mis. Coursera / Dicoding'}
                value={crt.issuer}
                onChange={(e) => updateItem(idx, { issuer: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Tahun
              <input
                type="text"
                placeholder="mis. 2026"
                value={crt.year}
                onChange={(e) => updateItem(idx, { year: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              URL Kredensial (Opsional)
              <input
                type="text"
                value={crt.credentialUrl || ''}
                onChange={(e) => updateItem(idx, { credentialUrl: e.target.value })}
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
        {isHighSchool ? '+ Tambah Sertifikasi / Pelatihan' : '+ Tambah Sertifikasi'}
      </button>
    </div>
  );
}
