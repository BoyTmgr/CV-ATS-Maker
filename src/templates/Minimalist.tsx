import { CVData } from '../types/cv';
import { getCVLabels } from '../data/labels';
import {
  ContactLine,
  FONT_SCALE_CLASS,
  RichText,
  SPACING_SCALE_CLASS,
  SectionHeading,
  getArticleFontStyle,
  renderOrderedSections,
} from './shared';

export function Minimalist({ data }: { data: CVData }) {
  const { profile, meta } = data;
  const labels = getCVLabels(meta.language, meta.audienceMode);

  return (
    <article
      style={getArticleFontStyle(meta.fontFamily)}
      className={`font-sans text-slate-900 ${FONT_SCALE_CLASS[meta.fontScale]} ${SPACING_SCALE_CLASS[meta.spacingScale]}`}
    >
      <header className="flex items-start justify-between gap-4 pb-2">
        <div>
          <h1 className="text-[1.8em] font-light tracking-tight text-slate-900">
            {profile.fullName || 'Nama Lengkap'}
          </h1>
          {profile.targetRole && (
            <p className="text-[1.05em] text-slate-500">{profile.targetRole}</p>
          )}
          <ContactLine
            profile={profile}
            linkDisplayMode={meta.linkDisplayMode}
            separator="  ·  "
            className="mt-1 text-[0.9em] text-slate-500"
          />
        </div>
        {profile.showPhoto && profile.photoDataUrl && (
          <img
            src={profile.photoDataUrl}
            alt={`Foto ${profile.fullName || 'Profil'}`}
            className="h-16 w-16 shrink-0 rounded-full object-cover"
          />
        )}
      </header>

      {profile.summary && (
        <section className="space-y-1">
          <SectionHeading
            title={labels.summary}
            variant="minimalist"
            accentColor={meta.accentColor}
          />
          <p className="text-slate-800">
            <RichText text={profile.summary} />
          </p>
        </section>
      )}

      {renderOrderedSections(data, 'minimalist')}
    </article>
  );
}
