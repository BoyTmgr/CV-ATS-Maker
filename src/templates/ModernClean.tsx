import { CVData } from '../types/cv';
import { getCVLabels } from '../data/labels';
import {
  FONT_SCALE_CLASS,
  SPACING_SCALE_CLASS,
  SectionHeading,
  renderOrderedSections,
} from './shared';

export function ModernClean({ data }: { data: CVData }) {
  const { profile, meta } = data;
  const labels = getCVLabels(meta.language);
  const contacts = [
    profile.email,
    profile.phone,
    profile.location,
    ...profile.links.map((l) => l.url || l.label),
  ].filter(Boolean);

  return (
    <article
      className={`font-sans text-slate-900 ${FONT_SCALE_CLASS[meta.fontScale]} ${SPACING_SCALE_CLASS[meta.spacingScale]}`}
    >
      <header className="flex items-center justify-between gap-4 border-b pb-3" style={{ borderColor: meta.accentColor }}>
        <div>
          <h1 className="text-[1.9em] font-extrabold tracking-tight" style={{ color: meta.accentColor }}>
            {profile.fullName || 'Nama Lengkap'}
          </h1>
          {profile.targetRole && (
            <p className="text-[1.12em] font-semibold text-slate-700">{profile.targetRole}</p>
          )}
          {contacts.length > 0 && (
            <p className="mt-1.5 text-[0.92em] text-slate-600">{contacts.join(' • ')}</p>
          )}
        </div>
        {profile.showPhoto && profile.photoDataUrl && (
          <img
            src={profile.photoDataUrl}
            alt={`Foto ${profile.fullName || 'Profil'}`}
            className="h-20 w-20 shrink-0 rounded-md object-cover border border-slate-200"
          />
        )}
      </header>

      {profile.summary && (
        <section className="space-y-1">
          <SectionHeading title={labels.summary} variant="modern" accentColor={meta.accentColor} />
          <p className="text-slate-800">{profile.summary}</p>
        </section>
      )}

      {renderOrderedSections(data, 'modern')}
    </article>
  );
}
