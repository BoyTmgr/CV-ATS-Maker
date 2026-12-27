import React from 'react';
import {
  CVData,
  FontFamily,
  FontScale,
  LinkDisplayMode,
  PersonalProfile,
  SectionKey,
  SpacingScale,
} from '../types/cv';
import { getCVLabels } from '../data/labels';
import { getFontCssFamily } from '../data/fonts';
import { formatEducationPeriod, formatPeriod } from '../utils/formatDate';
import { isHighSchoolEducationItem, resolveEducationScoreType } from '../utils/education';
import { normalizeEmailHref, normalizeHref, parseInlineLinks } from '../utils/links';

const LINK_CLASS =
  'cv-link underline decoration-slate-400 underline-offset-2 hover:text-blue-700';

export function RichText({ text }: { text: string }) {
  return (
    <>
      {parseInlineLinks(text).map((seg, idx) =>
        seg.type === 'link' ? (
          <a
            key={idx}
            href={seg.href}
            target="_blank"
            rel="noopener noreferrer"
            className={LINK_CLASS}
          >
            {seg.label}
          </a>
        ) : (
          <React.Fragment key={idx}>{seg.text}</React.Fragment>
        )
      )}
    </>
  );
}

export function ContactLine({
  profile,
  linkDisplayMode,
  separator,
  className,
}: {
  profile: PersonalProfile;
  linkDisplayMode?: LinkDisplayMode;
  separator: string;
  className: string;
}) {
  const mode: LinkDisplayMode = linkDisplayMode ?? 'url';
  const items: React.ReactNode[] = [];

  if (profile.email.trim()) {
    const mailto = normalizeEmailHref(profile.email);
    items.push(
      mailto ? (
        <a key="email" href={mailto} className="cv-link hover:underline">
          {profile.email.trim()}
        </a>
      ) : (
        <span key="email">{profile.email.trim()}</span>
      )
    );
  }

  if (profile.phone.trim()) {
    items.push(<span key="phone">{profile.phone.trim()}</span>);
  }

  if (profile.location.trim()) {
    items.push(<span key="location">{profile.location.trim()}</span>);
  }

  for (const lnk of profile.links) {
    const rawUrl = lnk.url.trim();
    const rawLabel = lnk.label.trim();
    if (!rawUrl && !rawLabel) continue;

    const href = normalizeHref(rawUrl);
    const displayText = mode === 'label' ? rawLabel || rawUrl : rawUrl || rawLabel;

    items.push(
      href ? (
        <a
          key={lnk.id}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={LINK_CLASS}
        >
          {displayText}
        </a>
      ) : (
        <span key={lnk.id}>{displayText}</span>
      )
    );
  }

  if (items.length === 0) return null;

  return (
    <p className={className}>
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          {idx > 0 && separator}
          {item}
        </React.Fragment>
      ))}
    </p>
  );
}

export function getArticleFontStyle(fontFamily?: FontFamily): React.CSSProperties | undefined {
  const cssFamily = getFontCssFamily(fontFamily);
  return cssFamily ? { fontFamily: cssFamily } : undefined;
}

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

function cleanBullets(highlights: string[]): string[] {
  return highlights.map((pt) => pt.trim()).filter(Boolean);
}

export function renderOrderedSections(
  data: CVData,
  variant: 'classic' | 'modern' | 'minimalist'
): React.ReactNode[] {
  const audienceMode = data.meta.audienceMode ?? 'university';
  const labels = getCVLabels(data.meta.language, audienceMode);
  const { accentColor, language } = data.meta;
  const linkDisplayMode: LinkDisplayMode = data.meta.linkDisplayMode ?? 'url';

  const renderSection = (key: SectionKey): React.ReactNode => {
    switch (key) {
      case 'experience': {
        const visibleExperiences = data.experiences.filter(
          (exp) =>
            exp.role.trim() ||
            exp.company.trim() ||
            exp.location.trim() ||
            cleanBullets(exp.highlights).length > 0
        );
        if (visibleExperiences.length === 0) return null;
        return (
          <section key="experience" className="space-y-2">
            <SectionHeading title={labels.experience} variant={variant} accentColor={accentColor} />
            <div className="space-y-2.5">
              {visibleExperiences.map((exp) => {
                const bullets = cleanBullets(exp.highlights);
                const titleText = [exp.role.trim(), exp.company.trim()].filter(Boolean).join(' - ');
                return (
                  <div key={exp.id} className="cv-keep-together">
                    <div className="flex items-baseline justify-between gap-2 font-semibold text-slate-900">
                      <span>{titleText}</span>
                      <span className="shrink-0 text-[0.92em] font-normal text-slate-600">
                        {formatPeriod(exp.startDate, exp.endDate, exp.isCurrent, language)}
                      </span>
                    </div>
                    {exp.location.trim() && (
                      <div className="text-[0.92em] italic text-slate-600">{exp.location}</div>
                    )}
                    {bullets.length > 0 && (
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-800">
                        {bullets.map((pt, i) => (
                          <li key={i}>
                            <RichText text={pt} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      }

      case 'organizations': {
        const visibleOrgs = data.organizations.filter(
          (org) =>
            org.role.trim() ||
            org.organization.trim() ||
            org.location.trim() ||
            cleanBullets(org.highlights).length > 0
        );
        if (visibleOrgs.length === 0) return null;
        return (
          <section key="organizations" className="space-y-2">
            <SectionHeading
              title={labels.organizations}
              variant={variant}
              accentColor={accentColor}
            />
            <div className="space-y-2.5">
              {visibleOrgs.map((org) => {
                const bullets = cleanBullets(org.highlights);
                const titleText = [org.role.trim(), org.organization.trim()]
                  .filter(Boolean)
                  .join(' - ');
                return (
                  <div key={org.id} className="cv-keep-together">
                    <div className="flex items-baseline justify-between gap-2 font-semibold text-slate-900">
                      <span>{titleText}</span>
                      <span className="shrink-0 text-[0.92em] font-normal text-slate-600">
                        {formatPeriod(org.startDate, org.endDate, org.isCurrent, language)}
                      </span>
                    </div>
                    {org.location.trim() && (
                      <div className="text-[0.92em] italic text-slate-600">{org.location}</div>
                    )}
                    {bullets.length > 0 && (
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-800">
                        {bullets.map((pt, i) => (
                          <li key={i}>
                            <RichText text={pt} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      }

      case 'education': {
        const visibleEducations = data.educations.filter(
          (edu) =>
            edu.institution.trim() ||
            edu.degree.trim() ||
            edu.fieldOfStudy.trim() ||
            edu.gpa?.trim() ||
            edu.relevantCoursework?.trim() ||
            cleanBullets(edu.highlights).length > 0
        );
        if (visibleEducations.length === 0) return null;
        return (
          <section key="education" className="space-y-2">
            <SectionHeading title={labels.education} variant={variant} accentColor={accentColor} />
            <div className="space-y-2.5">
              {visibleEducations.map((edu) => {
                const scoreType = resolveEducationScoreType(edu, audienceMode);
                const scoreLabel = scoreType === 'average' ? labels.averageScore : labels.gpa;
                const courseworkLabel = isHighSchoolEducationItem(edu, audienceMode)
                  ? labels.relevantSubjects
                  : labels.relevantCoursework;
                const eduMeta = [
                  edu.semester?.trim(),
                  edu.gpa?.trim() ? `${scoreLabel}: ${edu.gpa.trim()}` : '',
                ].filter(Boolean);
                const bullets = cleanBullets(edu.highlights);
                const degreeLine = [edu.degree.trim(), edu.fieldOfStudy.trim()]
                  .filter(Boolean)
                  .join(' - ');

                return (
                  <div key={edu.id} className="cv-keep-together">
                    <div className="flex items-baseline justify-between gap-2 font-semibold text-slate-900">
                      <span>{edu.institution}</span>
                      <span className="shrink-0 text-[0.92em] font-normal text-slate-600">
                        {formatEducationPeriod(
                          edu.startDate,
                          edu.endDate,
                          Boolean(edu.isCurrent),
                          language
                        )}
                      </span>
                    </div>
                    {(degreeLine || eduMeta.length > 0) && (
                      <div className="text-slate-800">
                        {degreeLine}
                        {eduMeta.length > 0
                          ? degreeLine
                            ? ` (${eduMeta.join(' | ')})`
                            : eduMeta.join(' | ')
                          : ''}
                      </div>
                    )}
                    {edu.relevantCoursework?.trim() && (
                      <div className="mt-0.5 text-[0.94em] text-slate-700">
                        <span className="font-medium text-slate-900">{courseworkLabel}: </span>
                        {edu.relevantCoursework}
                      </div>
                    )}
                    {bullets.length > 0 && (
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-800">
                        {bullets.map((pt, i) => (
                          <li key={i}>
                            <RichText text={pt} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      }

      case 'skills': {
        const visibleGroups = data.skillGroups
          .map((grp) => ({
            id: grp.id,
            category: grp.category.trim(),
            items: grp.items.map((item) => item.trim()).filter(Boolean),
          }))
          .filter((grp) => grp.category || grp.items.length > 0);
        if (visibleGroups.length === 0) return null;
        return (
          <section key="skills" className="cv-keep-together space-y-1.5">
            <SectionHeading title={labels.skills} variant={variant} accentColor={accentColor} />
            <div className="space-y-1">
              {visibleGroups.map((grp) => (
                <div key={grp.id}>
                  {grp.category && (
                    <span className="font-semibold text-slate-900">
                      {grp.category}
                      {grp.items.length > 0 ? ': ' : ''}
                    </span>
                  )}
                  {grp.items.length > 0 && (
                    <span className="text-slate-800">{grp.items.join(', ')}</span>
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      }

      case 'projects': {
        const visibleProjects = data.projects.filter(
          (prj) =>
            prj.name.trim() ||
            prj.role.trim() ||
            prj.description.trim() ||
            cleanBullets(prj.highlights).length > 0
        );
        if (visibleProjects.length === 0) return null;
        return (
          <section key="projects" className="space-y-2">
            <SectionHeading title={labels.projects} variant={variant} accentColor={accentColor} />
            <div className="space-y-2.5">
              {visibleProjects.map((prj) => {
                const projectHref = prj.url ? normalizeHref(prj.url) : null;
                const bullets = cleanBullets(prj.highlights);
                const titleText = [prj.name.trim(), prj.role.trim()].filter(Boolean).join(' - ');
                return (
                  <div key={prj.id} className="cv-keep-together">
                    <div className="flex items-baseline justify-between gap-2 font-semibold text-slate-900">
                      <span>{titleText}</span>
                      <span className="shrink-0 text-[0.92em] font-normal text-slate-600">
                        {prj.year}
                      </span>
                    </div>
                    {prj.url?.trim() && (
                      <div className="text-[0.9em] text-slate-600">
                        {projectHref ? (
                          <a
                            href={projectHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={LINK_CLASS}
                          >
                            {linkDisplayMode === 'label' ? labels.viewProject : prj.url.trim()}
                          </a>
                        ) : (
                          prj.url
                        )}
                      </div>
                    )}
                    {prj.description.trim() && (
                      <p className="mt-0.5 text-slate-800">
                        <RichText text={prj.description} />
                      </p>
                    )}
                    {bullets.length > 0 && (
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-800">
                        {bullets.map((pt, i) => (
                          <li key={i}>
                            <RichText text={pt} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      }

      case 'awards': {
        const visibleAwards = data.awards.filter(
          (award) => award.title.trim() || award.issuer.trim() || award.description?.trim()
        );
        if (visibleAwards.length === 0) return null;
        return (
          <section key="awards" className="cv-keep-together space-y-1.5">
            <SectionHeading title={labels.awards} variant={variant} accentColor={accentColor} />
            <ul className="space-y-1.5">
              {visibleAwards.map((award) => (
                <li key={award.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span>
                      <strong className="font-semibold text-slate-900">{award.title}</strong>
                      {award.issuer.trim() ? ` - ${award.issuer.trim()}` : ''}
                    </span>
                    <span className="shrink-0 text-[0.92em] text-slate-600">{award.year}</span>
                  </div>
                  {award.description?.trim() && (
                    <p className="text-[0.94em] text-slate-700">
                      <RichText text={award.description} />
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        );
      }

      case 'certifications': {
        const visibleCerts = data.certifications.filter(
          (crt) => crt.name.trim() || crt.issuer.trim()
        );
        if (visibleCerts.length === 0) return null;
        return (
          <section key="certifications" className="cv-keep-together space-y-1.5">
            <SectionHeading
              title={labels.certifications}
              variant={variant}
              accentColor={accentColor}
            />
            <ul className="space-y-1">
              {visibleCerts.map((crt) => {
                const credentialHref = crt.credentialUrl ? normalizeHref(crt.credentialUrl) : null;
                return (
                  <li key={crt.id} className="flex items-baseline justify-between gap-2">
                    <span>
                      <strong className="font-semibold text-slate-900">{crt.name}</strong>
                      {crt.issuer.trim() ? ` - ${crt.issuer.trim()}` : ''}
                      {crt.credentialUrl?.trim() && (
                        <>
                          {' ('}
                          {credentialHref ? (
                            <a
                              href={credentialHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={LINK_CLASS}
                            >
                              {linkDisplayMode === 'label'
                                ? labels.viewCredential
                                : crt.credentialUrl.trim()}
                            </a>
                          ) : (
                            crt.credentialUrl
                          )}
                          {')'}
                        </>
                      )}
                    </span>
                    <span className="shrink-0 text-[0.92em] text-slate-600">{crt.year}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      }
    }
  };

  return data.meta.sectionOrder.map(renderSection).filter(Boolean);
}
