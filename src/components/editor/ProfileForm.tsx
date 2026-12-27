import React, { useRef, useState } from 'react';
import { CVAudienceMode, PersonalProfile, TemplateId } from '../../types/cv';
import { compressProfileImage } from '../../utils/imageCompress';

interface Props {
  profile: PersonalProfile;
  templateId: TemplateId;
  audienceMode: CVAudienceMode;
  onChange: (next: PersonalProfile) => void;
}

const TARGET_ROLE_PLACEHOLDERS: Record<CVAudienceMode, string> = {
  'high-school': 'mis. Lulusan SMK TKJ - Teknisi IT atau Siswa Kelas XII - Daftar Beasiswa',
  university: 'mis. Mahasiswa S1 - Melamar Magang UI/UX atau Staf Acara',
  professional: 'mis. Frontend Software Engineer / Data Analyst',
};

const SUMMARY_PLACEHOLDERS: Record<CVAudienceMode, string> = {
  'high-school':
    'Ceritakan jurusan/peminatan sekolah, pengalaman PKL, OSIS/ekskul, keahlian utama, dan tujuan melamar kerja, part-time, atau beasiswa.',
  university:
    'Ceritakan status kuliah, minat bidang, pengalaman organisasi/proyek, dan tujuan melamar magang atau pekerjaan.',
  professional:
    'Ringkas pengalaman kerja inti, keahlian utama, pencapaian terukur, dan posisi yang dituju.',
};

export function ProfileForm({ profile, templateId, audienceMode, onChange }: Props) {
  const [photoError, setPhotoError] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);

  const update = (patch: Partial<PersonalProfile>) => onChange({ ...profile, ...patch });

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressProfileImage(file);
      setPhotoError(null);
      update({ photoDataUrl: dataUrl, showPhoto: true });
    } catch (err) {
      setPhotoError(
        err instanceof Error ? err.message : 'Gagal memproses foto. Pastikan file berupa gambar.'
      );
    } finally {
      e.target.value = '';
    }
  };

  const handleRemovePhoto = () => {
    setPhotoError(null);
    if (photoInputRef.current) {
      photoInputRef.current.value = '';
    }
    update({ photoDataUrl: undefined, showPhoto: false });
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
            placeholder={TARGET_ROLE_PLACEHOLDERS[audienceMode]}
            value={profile.targetRole}
            onChange={(e) => update({ targetRole: e.target.value })}
            className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block text-xs font-medium text-slate-700">
          Email
          <input
            type="email"
            placeholder="nama.kamu@email.com"
            value={profile.email}
            onChange={(e) => update({ email: e.target.value })}
            className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block text-xs font-medium text-slate-700">
          Nomor Telepon / WhatsApp
          <input
            type="text"
            placeholder="+62 812-xxxx-xxxx"
            value={profile.phone}
            onChange={(e) => update({ phone: e.target.value })}
            className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block text-xs font-medium text-slate-700 sm:col-span-2">
          Lokasi / Kota Domisili
          <input
            type="text"
            placeholder="mis. Surabaya, Indonesia"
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
          placeholder={SUMMARY_PLACEHOLDERS[audienceMode]}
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
          <span className="text-xs font-medium text-slate-700">
            {audienceMode === 'high-school'
              ? 'Tautan (Opsional: Portofolio / LinkedIn / GitHub / Canva)'
              : 'Tautan (LinkedIn / GitHub / Portofolio / Behance)'}
          </span>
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
              placeholder="Label (mis. Portofolio)"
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
              ref={photoInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="ml-2 text-xs"
            />
          </label>
          {profile.photoDataUrl && (
            <>
              <label className="flex items-center gap-1.5 text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={profile.showPhoto}
                  onChange={(e) => update({ showPhoto: e.target.checked })}
                />
                Tampilkan Foto
              </label>
              <button
                type="button"
                onClick={handleRemovePhoto}
                className="rounded border border-red-200 bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700 hover:bg-red-100"
              >
                Hapus Foto
              </button>
            </>
          )}
        </div>
        {photoError && (
          <p role="alert" className="mt-1 text-[11px] font-medium text-red-700">
            {photoError}
          </p>
        )}
        {templateId === 'classic-ats' && (
          <p className="mt-1 text-[11px] text-amber-700">
            Catatan: Template Classic ATS-Friendly menyembunyikan foto secara otomatis sesuai standar mesin ATS.
          </p>
        )}
      </div>
    </div>
  );
}
