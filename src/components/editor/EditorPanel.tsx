import React from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { CVData, SectionKey } from '../../types/cv';
import { ProfileForm } from './ProfileForm';
import { ExperienceForm } from './ExperienceForm';
import { OrganizationsForm } from './OrganizationsForm';
import { EducationForm } from './EducationForm';
import { SkillsForm } from './SkillsForm';
import { ProjectsForm } from './ProjectsForm';
import { AwardsForm } from './AwardsForm';
import { CertificationsForm } from './CertificationsForm';

const SECTION_TITLES: Record<SectionKey, string> = {
  experience: 'Pengalaman Kerja & Magang',
  organizations: 'Organisasi & Kepanitiaan',
  education: 'Pendidikan',
  skills: 'Keahlian (Skills)',
  projects: 'Proyek',
  awards: 'Prestasi & Penghargaan',
  certifications: 'Sertifikasi',
};

interface Props {
  cv: CVData;
  setCV: React.Dispatch<React.SetStateAction<CVData>>;
  onMoveSection: (index: number, direction: 'up' | 'down') => void;
  onApplySectionPreset?: (mode: 'student' | 'professional') => void;
}

export function EditorPanel({ cv, setCV, onMoveSection, onApplySectionPreset }: Props) {
  const renderSectionBody = (key: SectionKey) => {
    switch (key) {
      case 'experience':
        return (
          <ExperienceForm
            items={cv.experiences}
            onChange={(experiences) => setCV((prev) => ({ ...prev, experiences }))}
          />
        );
      case 'organizations':
        return (
          <OrganizationsForm
            items={cv.organizations}
            onChange={(organizations) => setCV((prev) => ({ ...prev, organizations }))}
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
      case 'awards':
        return (
          <AwardsForm
            items={cv.awards}
            onChange={(awards) => setCV((prev) => ({ ...prev, awards }))}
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

      {onApplySectionPreset && (() => {
        const isStudentFirst = cv.meta.sectionOrder[0] === 'education';
        return (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs shadow-xs">
            <span className="font-medium text-slate-700">Urutan cepat:</span>
            <div className="inline-flex rounded-md bg-slate-100 p-0.5">
              <button
                type="button"
                onClick={() => onApplySectionPreset('student')}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-medium transition-colors ${
                  isStudentFirst
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900'
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                Prioritas Mahasiswa
              </button>
              <button
                type="button"
                onClick={() => onApplySectionPreset('professional')}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-medium transition-colors ${
                  !isStudentFirst
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900'
                }`}
              >
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                Prioritas Kerja
              </button>
            </div>
          </div>
        );
      })()}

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
