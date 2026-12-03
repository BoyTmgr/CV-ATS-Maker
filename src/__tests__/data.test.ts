import { DEFAULT_CV } from '../data/defaultCV';
import { SAMPLE_CV } from '../data/sampleCV';
import { getCVLabels } from '../data/labels';

describe('CV Data & Labels', () => {
  it('provides complete default CV structure with classic-ats template', () => {
    expect(DEFAULT_CV.meta.templateId).toBe('classic-ats');
    expect(DEFAULT_CV.meta.language).toBe('id');
    expect(DEFAULT_CV.meta.sectionOrder).toEqual([
      'experience',
      'education',
      'skills',
      'projects',
      'certifications',
    ]);
  });

  it('provides realistic populated sample CV data', () => {
    expect(SAMPLE_CV.profile.fullName.length).toBeGreaterThan(0);
    expect(SAMPLE_CV.experiences.length).toBeGreaterThan(0);
    expect(SAMPLE_CV.educations.length).toBeGreaterThan(0);
    expect(SAMPLE_CV.skillGroups.length).toBeGreaterThan(0);
  });

  it('returns Indonesian and English section labels accurately', () => {
    expect(getCVLabels('id').experience).toBe('Pengalaman Kerja & Organisasi');
    expect(getCVLabels('en').experience).toBe('Work & Organizational Experience');
    expect(getCVLabels('id').present).toBe('Saat ini');
    expect(getCVLabels('en').present).toBe('Present');
  });
});
