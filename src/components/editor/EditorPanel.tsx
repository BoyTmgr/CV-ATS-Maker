import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  GraduationCap,
  School,
} from 'lucide-react';
import { CVAudienceMode, CVData, SectionKey } from '../../types/cv';
import { getCVLabels } from '../../data/labels';
import { ProfileForm } from './ProfileForm';
import { ExperienceForm } from './ExperienceForm';
import { OrganizationsForm } from './OrganizationsForm';
import { EducationForm } from './EducationForm';
import { SkillsForm } from './SkillsForm';
import { ProjectsForm } from './ProjectsForm';
import { AwardsForm } from './AwardsForm';
import { CertificationsForm } from './CertificationsForm';

interface Props {
  cv: CVData;
  setCV: React.Dispatch<React.SetStateAction<CVData>>;
  onMoveSection: (index: number, direction: 'up' | 'down') => void;
  onApplyAudienceMode?: (mode: CVAudienceMode) => void;
}

const MODE_META: Record<
  CVAudienceMode,
  { label: string; hint: string; icon: React.ComponentType<{ className?: string }> }
> = {
  'high-school': {
    label: 'SMA / SMK',
    hint: 'Menyesuaikan label ke Nilai Rata-Rata, Mata Pelajaran, PKL, OSIS & Ekskul, serta Sertifikasi/Pelatihan.',
    icon: School,
  },
  university: {
    label: 'Mahasiswa',
    hint: 'Memprioritaskan Pendidikan (IPK & Mata Kuliah), Organisasi Kampus, Proyek, dan Prestasi.',
    icon: GraduationCap,
  },
  professional: {
    label: 'Profesional',
    hint: 'Memprioritaskan Pengalaman Kerja di posisi teratas untuk fresh graduate dan pencari kerja.',
    icon: Briefcase,
  },
};

function getSectionCount(cv: CVData, key: SectionKey): number {
  switch (key) {
    case 'experience':
      return cv.experiences.filter((e) => e.role.trim() || e.company.trim()).length;
    case 'organizations':
      return cv.organizations.filter((o) => o.role.trim() || o.organization.trim()).length;
    case 'education':
      return cv.educations.filter((e) => e.institution.trim() || e.degree.trim()).length;
    case 'skills':
      return cv.skillGroups.filter(
        (g) => g.category.trim() || g.items.some((item) => item.trim().length > 0)
      ).length;
    case 'projects':
      return cv.projects.filter((p) => p.name.trim() || p.description.trim()).length;
    case 'awards':
      return cv.awards.filter((a) => a.title.trim()).length;
    case 'certifications':
      return cv.certifications.filter((c) => c.name.trim()).length;
  }
}

export function EditorPanel({ cv, setCV, onMoveSection, onApplyAudienceMode }: Props) {
  const audienceMode: CVAudienceMode = cv.meta.audienceMode ?? 'university';
  const sectionLabels = getCVLabels('id', audienceMode);
  const [collapsed, setCollapsed] = useState<Partial<Record<SectionKey, boolean>>>({});
  const [showChecklist, setShowChecklist] = useState(false);

  const checklist = useMemo(() => {
    const hasContact = Boolean(
      cv.profile.fullName.trim() && (cv.profile.email.trim() || cv.profile.phone.trim())
    );
    const hasSummary = cv.profile.summary.trim().length >= 30;
    const hasEducation = getSectionCount(cv, 'education') > 0;
    const hasActivity =
      getSectionCount(cv, 'experience') > 0 ||
      getSectionCount(cv, 'organizations') > 0 ||
      getSectionCount(cv, 'projects') > 0;
    const hasSkills = getSectionCount(cv, 'skills') > 0;

    return [
      {
        id: 'contact',
        done: hasContact,
        label: 'Nama lengkap serta email atau nomor telepon/WA aktif',
      },
      {
        id: 'summary',
        done: hasSummary,
        label: 'Ringkasan profil singkat (minimal 1-2 kalimat)',
      },
      {
        id: 'education',
        done: hasEducation,
        label:
          audienceMode === 'high-school'
            ? 'Riwayat sekolah (SMA/SMK/MA) dan jurusan/peminatan'
            : 'Riwayat pendidikan terakhir',
      },
      {
        id: 'activity',
        done: hasActivity,
        label:
          audienceMode === 'high-school'
            ? 'Minimal 1 aktivitas: PKL, part-time, OSIS/ekskul, atau proyek sekolah'
            : 'Minimal 1 pengalaman kerja, magang, organisasi, atau proyek',
      },
      {
        id: 'skills',
        done: hasSkills,
        label: 'Daftar keahlian (hard skills, tools, soft skills, atau bahasa)',
      },
    ];
  }, [cv, audienceMode]);

  const completedCount = checklist.filter((item) => item.done).length;
  const allCollapsed = cv.meta.sectionOrder.every((key) => Boolean(collapsed[key]));

  const toggleSection = (key: SectionKey) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleAllSections = () => {
    if (allCollapsed) {
      setCollapsed({});
    } else {
      const next: Partial<Record<SectionKey, boolean>> = {};
      for (const key of cv.meta.sectionOrder) {
        next[key] = true;
      }
      setCollapsed(next);
    }
  };

  const getSectionTitle = (key: SectionKey): string => {
    switch (key) {
      case 'experience':
        return sectionLabels.experience;
      case 'organizations':
        return sectionLabels.organizations;
      case 'education':
        return sectionLabels.education;
      case 'skills':
        return 'Keahlian (Skills)';
      case 'projects':
        return sectionLabels.projects;
      case 'awards':
        return sectionLabels.awards;
      case 'certifications':
        return sectionLabels.certifications;
    }
  };

  const renderSectionBody = (key: SectionKey) => {
    switch (key) {
      case 'experience':
        return (
          <ExperienceForm
            items={cv.experiences}
            audienceMode={audienceMode}
            onChange={(experiences) => setCV((prev) => ({ ...prev, experiences }))}
          />
        );
      case 'organizations':
        return (
          <OrganizationsForm
            items={cv.organizations}
            audienceMode={audienceMode}
            onChange={(organizations) => setCV((prev) => ({ ...prev, organizations }))}
          />
        );
      case 'education':
        return (
          <EducationForm
            items={cv.educations}
            audienceMode={audienceMode}
            onChange={(educations) => setCV((prev) => ({ ...prev, educations }))}
          />
        );
      case 'skills':
        return (
          <SkillsForm
            items={cv.skillGroups}
            audienceMode={audienceMode}
            onChange={(skillGroups) => setCV((prev) => ({ ...prev, skillGroups }))}
          />
        );
      case 'projects':
        return (
          <ProjectsForm
            items={cv.projects}
            audienceMode={audienceMode}
            onChange={(projects) => setCV((prev) => ({ ...prev, projects }))}
          />
        );
      case 'awards':
        return (
          <AwardsForm
            items={cv.awards}
            audienceMode={audienceMode}
            onChange={(awards) => setCV((prev) => ({ ...prev, awards }))}
          />
        );
      case 'certifications':
        return (
          <CertificationsForm
            items={cv.certifications}
            audienceMode={audienceMode}
            onChange={(certifications) => setCV((prev) => ({ ...prev, certifications }))}
          />
        );
    }
  };

  return (
    <div className="space-y-4">
      {onApplyAudienceMode && (
        <div className="space-y-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-slate-800">Mode Profil CV</span>
            <div className="inline-flex flex-wrap rounded-md bg-slate-100 p-0.5" role="group" aria-label="Mode Profil CV">
              {(['high-school', 'university', 'professional'] as const).map((mode) => {
                const { label, icon: Icon } = MODE_META[mode];
                const isActive = audienceMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onApplyAudienceMode(mode)}
                    className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-2xs'
                        : 'text-slate-600 hover:bg-white hover:text-slate-900'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-500">
            {MODE_META[audienceMode].hint}
          </p>
        </div>
      )}

      {/* ATS Completeness Summary */}
      <div className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs shadow-xs">
        <button
          type="button"
          onClick={() => setShowChecklist((prev) => !prev)}
          aria-expanded={showChecklist}
          className="flex w-full items-center justify-between gap-2 text-left"
        >
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            {showChecklist ? (
              <ChevronDown className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            )}
            Kelengkapan Dasar ATS
          </span>
          <span
            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
              completedCount === checklist.length
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-amber-50 text-amber-800'
            }`}
          >
            {completedCount}/{checklist.length} terpenuhi
          </span>
        </button>

        {showChecklist && (
          <ul className="mt-2.5 space-y-1.5 border-t border-slate-100 pt-2 text-[11px] text-slate-600">
            {checklist.map((item) => (
              <li key={item.id} className="flex items-start gap-1.5">
                {item.done ? (
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                ) : (
                  <Circle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                )}
                <span className={item.done ? 'text-slate-700' : 'text-slate-500'}>
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <ProfileForm
        profile={cv.profile}
        templateId={cv.meta.templateId}
        audienceMode={audienceMode}
        onChange={(profile) => setCV((prev) => ({ ...prev, profile }))}
      />

      <div className="flex items-center justify-between px-1 text-xs text-slate-600">
        <span className="font-medium">Bagian Isi CV</span>
        <button
          type="button"
          onClick={toggleAllSections}
          className="font-medium text-blue-600 hover:underline"
        >
          {allCollapsed ? 'Buka semua' : 'Tutup semua'}
        </button>
      </div>

      {cv.meta.sectionOrder.map((key, idx) => {
        const isCollapsed = Boolean(collapsed[key]);
        const itemCount = getSectionCount(cv, key);

        return (
          <section
            key={key}
            className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 shadow-xs"
          >
            <div
              className={`flex items-center justify-between gap-2 ${
                isCollapsed ? '' : 'border-b border-slate-100 pb-2'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleSection(key)}
                aria-expanded={!isCollapsed}
                className="flex min-w-0 flex-1 items-center gap-1.5 text-left"
              >
                {isCollapsed ? (
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                )}
                <h2 className="truncate text-base font-semibold text-slate-900">
                  {getSectionTitle(key)}
                </h2>
                <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-600">
                  {itemCount}
                </span>
              </button>

              <div className="flex shrink-0 items-center gap-1 text-xs">
                <button
                  type="button"
                  title="Pindah section ke atas"
                  aria-label={`Pindah bagian ${getSectionTitle(key)} ke atas`}
                  onClick={() => onMoveSection(idx, 'up')}
                  disabled={idx === 0}
                  className="rounded border border-slate-300 px-2 py-0.5 disabled:opacity-40"
                >
                  ↑ Section
                </button>
                <button
                  type="button"
                  title="Pindah section ke bawah"
                  aria-label={`Pindah bagian ${getSectionTitle(key)} ke bawah`}
                  onClick={() => onMoveSection(idx, 'down')}
                  disabled={idx === cv.meta.sectionOrder.length - 1}
                  className="rounded border border-slate-300 px-2 py-0.5 disabled:opacity-40"
                >
                  ↓ Section
                </button>
              </div>
            </div>
            {!isCollapsed && renderSectionBody(key)}
          </section>
        );
      })}
    </div>
  );
}
