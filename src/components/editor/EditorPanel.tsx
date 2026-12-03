import React from 'react';
import { CVData, SectionKey } from '../../types/cv';
import { ProfileForm } from './ProfileForm';
import { ExperienceForm } from './ExperienceForm';
import { EducationForm } from './EducationForm';
import { SkillsForm } from './SkillsForm';
import { ProjectsForm } from './ProjectsForm';
import { CertificationsForm } from './CertificationsForm';

const SECTION_TITLES: Record<SectionKey, string> = {
  experience: 'Pengalaman Kerja & Organisasi',
  education: 'Pendidikan',
  skills: 'Keahlian (Skills)',
  projects: 'Proyek',
  certifications: 'Sertifikasi',
};

interface Props {
  cv: CVData;
  setCV: React.Dispatch<React.SetStateAction<CVData>>;
  onMoveSection: (index: number, direction: 'up' | 'down') => void;
}

export function EditorPanel({ cv, setCV, onMoveSection }: Props) {
  const renderSectionBody = (key: SectionKey) => {
    switch (key) {
      case 'experience':
        return (
          <ExperienceForm
            items={cv.experiences}
            onChange={(experiences) => setCV((prev) => ({ ...prev, experiences }))}
          />
        );
      case 'education':
        return (
          <EducationForm
            items={cv.educations}
            onChange={(educations) => setCV((prev) => ({ ...prev, educations }))}
          />
        );
      case 'skills':
        return (
          <SkillsForm
            items={cv.skillGroups}
            onChange={(skillGroups) => setCV((prev) => ({ ...prev, skillGroups }))}
          />
        );
      case 'projects':
        return (
          <ProjectsForm
            items={cv.projects}
            onChange={(projects) => setCV((prev) => ({ ...prev, projects }))}
          />
        );
      case 'certifications':
        return (
          <CertificationsForm
            items={cv.certifications}
            onChange={(certifications) => setCV((prev) => ({ ...prev, certifications }))}
          />
        );
    }
  };

  return (
    <div className="space-y-4">
      <ProfileForm
        profile={cv.profile}
        templateId={cv.meta.templateId}
        onChange={(profile) => setCV((prev) => ({ ...prev, profile }))}
      />

      {cv.meta.sectionOrder.map((key, idx) => (
        <section
          key={key}
          className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 shadow-xs"
        >
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <h2 className="text-base font-semibold text-slate-900">{SECTION_TITLES[key]}</h2>
            <div className="flex items-center gap-1 text-xs">
              <button
                type="button"
                title="Pindah section ke atas"
                onClick={() => onMoveSection(idx, 'up')}
                disabled={idx === 0}
                className="rounded border border-slate-300 px-2 py-0.5 disabled:opacity-40"
              >
                ↑ Section
              </button>
              <button
                type="button"
                title="Pindah section ke bawah"
                onClick={() => onMoveSection(idx, 'down')}
                disabled={idx === cv.meta.sectionOrder.length - 1}
                className="rounded border border-slate-300 px-2 py-0.5 disabled:opacity-40"
              >
                ↓ Section
              </button>
            </div>
          </div>
          {renderSectionBody(key)}
        </section>
      ))}
    </div>
  );
}
