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

export function ClassicATS({ data }: { data: CVData }) {
  const { profile, meta } = data;
  const labels = getCVLabels(meta.language, meta.audienceMode);

  return (
    <article
      style={getArticleFontStyle(meta.fontFamily)}
      className={`font-serif text-slate-900 ${FONT_SCALE_CLASS[meta.fontScale]} ${SPACING_SCALE_CLASS[meta.spacingScale]}`}
    >
      <header className="pb-1 text-center">
        <h1 className="text-[1.85em] font-bold tracking-tight text-slate-900">
          {profile.fullName || 'Nama Lengkap'}
        </h1>
        {profile.targetRole && (
          <p className="mt-0.5 text-[1.1em] font-medium text-slate-700">{profile.targetRole}</p>
        )}
        <ContactLine
          profile={profile}
          linkDisplayMode={meta.linkDisplayMode}
          separator=" | "
          className="mt-1 text-[0.92em] text-slate-700"
        />
      </header>

      {profile.summary && (
        <section className="space-y-1">
          <SectionHeading
            title={labels.summary}
            variant="classic"
            accentColor={meta.accentColor}
          />
          <p className="text-slate-800">
            <RichText text={profile.summary} />
          </p>
        </section>
      )}

      {renderOrderedSections(data, 'classic')}
    </article>
  );
}
