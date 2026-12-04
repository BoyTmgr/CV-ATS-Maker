import React from 'react';
import { PersonalProfile, TemplateId } from '../../types/cv';
import { compressProfileImage } from '../../utils/imageCompress';

interface Props {
  profile: PersonalProfile;
  templateId: TemplateId;
  onChange: (next: PersonalProfile) => void;
}

export function ProfileForm({ profile, templateId, onChange }: Props) {
  const update = (patch: Partial<PersonalProfile>) => onChange({ ...profile, ...patch });

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await compressProfileImage(file);
    update({ photoDataUrl: dataUrl, showPhoto: true });
  };

  const addLink = () => {
    update({
      links: [...profile.links, { id: crypto.randomUUID(), label: '', url: '' }],
    });
  };

  return (
    <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 shadow-xs">
      <h2 className="text-base font-semibold text-slate-900">Profil Pribadi</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block text-xs font-medium text-slate-700">
          Nama Lengkap
          <input
            type="text"
            value={profile.fullName}
            onChange={(e) => update({ fullName: e.target.value })}
            className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block text-xs font-medium text-slate-700">
          Posisi / Peran Target
          <input
            type="text"
            placeholder="mis. Mahasiswa S1 — Melamar Magang UI/UX atau Staf Acara"
            value={profile.targetRole}
            onChange={(e) => update({ targetRole: e.target.value })}
            className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block text-xs font-medium text-slate-700">
          Email
          <input
            type="email"
            value={profile.email}
            onChange={(e) => update({ email: e.target.value })}
            className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block text-xs font-medium text-slate-700">
          Nomor Telepon
          <input
            type="text"
            value={profile.phone}
            onChange={(e) => update({ phone: e.target.value })}
            className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block text-xs font-medium text-slate-700 sm:col-span-2">
          Lokasi / Kota
          <input
            type="text"
            value={profile.location}
            onChange={(e) => update({ location: e.target.value })}
            className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
      </div>

      <label className="block text-xs font-medium text-slate-700">
        Ringkasan Singkat (Summary)
        <textarea
          rows={3}
          placeholder="Ceritakan status kuliah/pengalaman, minat bidang, dan tujuan melamar magang, organisasi, atau pekerjaan."
          value={profile.summary}
          onChange={(e) => update({ summary: e.target.value })}
          className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm"
        />
        <p className="mt-1 text-[11px] font-normal text-slate-500">
          Tip: Sisipkan tautan di ringkasan atau poin pencapaian dengan format{' '}
          <code className="rounded bg-slate-100 px-1">[teks](https://link.com)</code>.
        </p>
      </label>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-700">Tautan (LinkedIn / GitHub / Portofolio / Behance)</span>
          <button
            type="button"
            onClick={addLink}
            className="text-xs font-medium text-blue-600 hover:underline"
          >
            + Tambah Tautan
          </button>
        </div>
        {profile.links.map((lnk, idx) => (
          <div key={lnk.id} className="flex gap-2">
            <input
              type="text"
              placeholder="Label (mis. GitHub)"
              value={lnk.label}
              onChange={(e) => {
                const next = [...profile.links];
                next[idx] = { ...lnk, label: e.target.value };
                update({ links: next });
              }}
              className="w-1/3 rounded border border-slate-300 px-2 py-1 text-sm"
            />
            <input
              type="text"
              placeholder="URL (github.com/username)"
              value={lnk.url}
              onChange={(e) => {
                const next = [...profile.links];
                next[idx] = { ...lnk, url: e.target.value };
                update({ links: next });
              }}
              className="flex-1 rounded border border-slate-300 px-2 py-1 text-sm"
            />
            <button
              type="button"
              onClick={() => update({ links: profile.links.filter((_, i) => i !== idx) })}
              className="text-xs text-red-600 hover:underline"
            >
              Hapus
            </button>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-100 pt-2">
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-xs font-medium text-slate-700">
            Foto Profil (Opsional):
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="ml-2 text-xs"
            />
          </label>
          {profile.photoDataUrl && (
            <label className="flex items-center gap-1.5 text-xs text-slate-700">
              <input
                type="checkbox"
                checked={profile.showPhoto}
                onChange={(e) => update({ showPhoto: e.target.checked })}
              />
              Tampilkan Foto
            </label>
          )}
        </div>
        {templateId === 'classic-ats' && (
          <p className="mt-1 text-[11px] text-amber-700">
            Catatan: Template Classic ATS-Friendly menyembunyikan foto secara otomatis sesuai standar mesin ATS.
          </p>
        )}
      </div>
    </div>
  );
}
