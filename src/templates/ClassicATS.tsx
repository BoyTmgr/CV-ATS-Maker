import { CVData } from '../types/cv';
import { getCVLabels } from '../data/labels';
import {
  FONT_SCALE_CLASS,
  SPACING_SCALE_CLASS,
  SectionHeading,
  renderOrderedSections,
} from './shared';

export function ClassicATS({ data }: { data: CVData }) {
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
      className={`font-serif text-slate-900 ${FONT_SCALE_CLASS[meta.fontScale]} ${SPACING_SCALE_CLASS[meta.spacingScale]}`}
    >
      <header className="border-b-2 border-slate-900 pb-2.5 text-center">
        <h1 className="text-[1.85em] font-bold tracking-tight text-slate-900">
          {profile.fullName || 'Nama Lengkap'}
        </h1>
        {profile.targetRole && (
          <p className="mt-0.5 text-[1.1em] font-medium text-slate-700">{profile.targetRole}</p>
        )}
        {contacts.length > 0 && (
          <p className="mt-1 text-[0.92em] text-slate-700">{contacts.join(' | ')}</p>
        )}
      </header>

      {profile.summary && (
        <section className="space-y-1">
          <SectionHeading
            title={labels.summary}
            variant="classic"
            accentColor={meta.accentColor}
          />
          <p className="text-slate-800">{profile.summary}</p>
        </section>
      )}

      {renderOrderedSections(data, 'classic')}
    </article>
  );
}
