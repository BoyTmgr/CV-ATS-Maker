import React from 'react';
import { CVData, FontScale, SectionKey, SpacingScale } from '../types/cv';
import { getCVLabels } from '../data/labels';
import { formatPeriod } from '../utils/formatDate';

export const FONT_SCALE_CLASS: Record<FontScale, string> = {
  sm: 'text-[11px] leading-[1.45]',
  md: 'text-[12.5px] leading-[1.5]',
  lg: 'text-[14px] leading-[1.55]',
};

export const SPACING_SCALE_CLASS: Record<SpacingScale, string> = {
  compact: 'space-y-2.5',
  normal: 'space-y-4',
  relaxed: 'space-y-5.5',
};

export interface SectionHeadingProps {
  title: string;
  variant: 'classic' | 'modern' | 'minimalist';
  accentColor: string;
}

export function SectionHeading({ title, variant, accentColor }: SectionHeadingProps) {
  if (variant === 'classic') {
    return (
      <h2 className="border-b border-slate-900 pb-0.5 text-[1.05em] font-bold uppercase tracking-wider text-slate-900">
        {title}
      </h2>
    );
  }
  if (variant === 'modern') {
    return (
      <h2
        className="border-b-2 pb-1 text-[1.05em] font-bold uppercase tracking-wide"
        style={{ color: accentColor, borderColor: accentColor }}
      >
        {title}
      </h2>
    );
  }
  return (
    <h2 className="text-[0.95em] font-semibold uppercase tracking-[0.18em] text-slate-500">
      {title}
    </h2>
  );
}

export function renderOrderedSections(
  data: CVData,
  variant: 'classic' | 'modern' | 'minimalist'
): React.ReactNode[] {
  const labels = getCVLabels(data.meta.language);
  const { accentColor, language } = data.meta;

  const renderSection = (key: SectionKey): React.ReactNode => {
    switch (key) {
      case 'experience':
        if (data.experiences.length === 0) return null;
        return (
          <section key="experience" className="space-y-2">
            <SectionHeading title={labels.experience} variant={variant} accentColor={accentColor} />
            <div className="space-y-2.5">
              {data.experiences.map((exp) => (
                <div key={exp.id} className="cv-keep-together">
                  <div className="flex items-baseline justify-between gap-2 font-semibold text-slate-900">
                    <span>{exp.role}{exp.company ? ` — ${exp.company}` : ''}</span>
                    <span className="shrink-0 text-[0.92em] font-normal text-slate-600">
                      {formatPeriod(exp.startDate, exp.endDate, exp.isCurrent, language)}
                    </span>
                  </div>
                  {exp.location && (
                    <div className="text-[0.92em] italic text-slate-600">{exp.location}</div>
                  )}
                  {exp.highlights.filter(Boolean).length > 0 && (
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-800">
                      {exp.highlights.filter(Boolean).map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'education':
        if (data.educations.length === 0) return null;
        return (
          <section key="education" className="space-y-2">
            <SectionHeading title={labels.education} variant={variant} accentColor={accentColor} />
            <div className="space-y-2.5">
              {data.educations.map((edu) => (
                <div key={edu.id} className="cv-keep-together">
                  <div className="flex items-baseline justify-between gap-2 font-semibold text-slate-900">
                    <span>{edu.institution}</span>
                    <span className="shrink-0 text-[0.92em] font-normal text-slate-600">
                      {formatPeriod(edu.startDate, edu.endDate, false, language)}
                    </span>
                  </div>
                  <div className="text-slate-800">
                    {[edu.degree, edu.fieldOfStudy].filter(Boolean).join(' — ')}
                    {edu.gpa ? ` (${labels.gpa}: ${edu.gpa})` : ''}
                  </div>
                  {edu.highlights.filter(Boolean).length > 0 && (
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-800">
                      {edu.highlights.filter(Boolean).map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'skills':
        if (data.skillGroups.length === 0) return null;
        return (
          <section key="skills" className="cv-keep-together space-y-1.5">
            <SectionHeading title={labels.skills} variant={variant} accentColor={accentColor} />
            <div className="space-y-1">
              {data.skillGroups.map((grp) => (
                <div key={grp.id}>
                  <span className="font-semibold text-slate-900">{grp.category}: </span>
                  <span className="text-slate-800">{grp.items.filter(Boolean).join(', ')}</span>
                </div>
              ))}
            </div>
          </section>
        );

      case 'projects':
        if (data.projects.length === 0) return null;
        return (
          <section key="projects" className="space-y-2">
            <SectionHeading title={labels.projects} variant={variant} accentColor={accentColor} />
            <div className="space-y-2.5">
              {data.projects.map((prj) => (
                <div key={prj.id} className="cv-keep-together">
                  <div className="flex items-baseline justify-between gap-2 font-semibold text-slate-900">
                    <span>
                      {prj.name}
                      {prj.role ? ` — ${prj.role}` : ''}
                    </span>
                    <span className="shrink-0 text-[0.92em] font-normal text-slate-600">
                      {prj.year}
                    </span>
                  </div>
                  {prj.url && <div className="text-[0.9em] text-slate-600">{prj.url}</div>}
                  {prj.description && <p className="mt-0.5 text-slate-800">{prj.description}</p>}
                  {prj.highlights.filter(Boolean).length > 0 && (
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-800">
                      {prj.highlights.filter(Boolean).map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'certifications':
        if (data.certifications.length === 0) return null;
        return (
          <section key="certifications" className="cv-keep-together space-y-1.5">
            <SectionHeading
              title={labels.certifications}
              variant={variant}
              accentColor={accentColor}
            />
            <ul className="space-y-1">
              {data.certifications.map((crt) => (
                <li key={crt.id} className="flex items-baseline justify-between gap-2">
                  <span>
                    <strong className="font-semibold text-slate-900">{crt.name}</strong>
                    {crt.issuer ? ` — ${crt.issuer}` : ''}
                    {crt.credentialUrl ? ` (${crt.credentialUrl})` : ''}
                  </span>
                  <span className="shrink-0 text-[0.92em] text-slate-600">{crt.year}</span>
                </li>
              ))}
            </ul>
          </section>
        );
    }
  };

  return data.meta.sectionOrder.map(renderSection).filter(Boolean);
}
