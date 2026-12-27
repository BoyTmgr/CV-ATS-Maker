import { CVData } from '../../types/cv';
import { TemplateRenderer } from '../../templates/TemplateRenderer';

const MODE_BADGE: Record<CVData['meta']['audienceMode'], string> = {
  'high-school': 'Mode SMA / SMK',
  university: 'Mode Mahasiswa',
  professional: 'Mode Profesional',
};

function isCVEmpty(data: CVData): boolean {
  const hasProfile = Boolean(
    data.profile.fullName.trim() ||
      data.profile.targetRole.trim() ||
      data.profile.summary.trim() ||
      data.profile.email.trim() ||
      data.profile.phone.trim() ||
      data.profile.location.trim()
  );
  if (hasProfile) return false;
  return (
    data.experiences.length === 0 &&
    data.organizations.length === 0 &&
    data.educations.length === 0 &&
    data.skillGroups.length === 0 &&
    data.projects.length === 0 &&
    data.awards.length === 0 &&
    data.certifications.length === 0
  );
}

export function PreviewPane({ data }: { data: CVData }) {
  const paperDimensions =
    data.meta.paperSize === 'letter'
      ? 'w-full max-w-[215.9mm] min-h-[279.4mm]'
      : 'w-full max-w-[210mm] min-h-[297mm]';

  const paperLabel = data.meta.paperSize === 'letter' ? 'Letter (216 × 279 mm)' : 'A4 (210 × 297 mm)';
  const modeLabel = MODE_BADGE[data.meta.audienceMode ?? 'university'];
  const empty = isCVEmpty(data);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="no-print flex w-full max-w-[215.9mm] items-center justify-between px-1 text-[11px] text-slate-600">
        <span>Pratinjau Langsung • {paperLabel}</span>
        <span className="font-medium text-slate-700">{modeLabel}</span>
      </div>
      <div
        data-testid="cv-preview-sheet"
        className={`print-container bg-white p-5 shadow-md ring-1 ring-slate-200 sm:p-10 ${paperDimensions}`}
      >
        {empty ? (
          <div className="no-print flex min-h-[320px] flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50/70 p-8 text-center">
            <p className="text-sm font-semibold text-slate-800">Dokumen CV masih kosong</p>
            <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-600">
              Mulai ketik data pada panel editor di sebelah kiri, atau pilih salah satu template
              isian di menu <strong>Contoh CV...</strong> pada toolbar atas.
            </p>
          </div>
        ) : (
          <TemplateRenderer data={data} />
        )}
      </div>
    </div>
  );
}
