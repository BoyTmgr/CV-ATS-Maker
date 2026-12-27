import { DEFAULT_CV } from '../data/defaultCV';
import { SAMPLE_CV } from '../data/sampleCV';
import { getCVLabels } from '../data/labels';
import { FONT_OPTIONS, getFontCssFamily } from '../data/fonts';
import { SAMPLE_PRESETS, getSamplePreset } from '../data/samplePresets';

describe('CV Data & Labels', () => {
  it('provides complete default CV structure with classic-ats template', () => {
    expect(DEFAULT_CV.meta.templateId).toBe('classic-ats');
    expect(DEFAULT_CV.meta.language).toBe('id');
    expect(DEFAULT_CV.meta.fontFamily).toBe('default');
    expect(DEFAULT_CV.meta.audienceMode).toBe('university');
    expect(DEFAULT_CV.meta.sectionOrder).toEqual([
      'education',
      'experience',
      'organizations',
      'projects',
      'skills',
      'awards',
      'certifications',
    ]);
  });

  it('provides curated ATS-friendly font options and CSS font stacks', () => {
    const ids = FONT_OPTIONS.map((font) => font.id);
    expect(ids).toEqual([
      'default',
      'inter',
      'roboto',
      'arial',
      'calibri',
      'georgia',
      'times',
      'merriweather',
    ]);
    expect(getFontCssFamily('default')).toBeUndefined();
    expect(getFontCssFamily('georgia')).toContain('Georgia');
  });

  it('provides realistic populated sample CV data', () => {
    expect(SAMPLE_CV.profile.fullName.length).toBeGreaterThan(0);
    expect(SAMPLE_CV.experiences.length).toBeGreaterThan(0);
    expect(SAMPLE_CV.educations.length).toBeGreaterThan(0);
    expect(SAMPLE_CV.skillGroups.length).toBeGreaterThan(0);
  });

  it('returns Indonesian and English section labels tailored for high-school vs university modes', () => {
    expect(getCVLabels('id').experience).toBe('Pengalaman Kerja & Magang');
    expect(getCVLabels('en').experience).toBe('Work & Internship Experience');
    expect(getCVLabels('id').organizations).toBe('Organisasi & Kepanitiaan');
    expect(getCVLabels('en').organizations).toBe('Organizations & Committees');
    expect(getCVLabels('id').awards).toBe('Prestasi & Penghargaan');
    expect(getCVLabels('en').awards).toBe('Honors & Awards');
    expect(getCVLabels('id').present).toBe('Saat ini');
    expect(getCVLabels('en').present).toBe('Present');
    expect(getCVLabels('id').expected).toBe('Perkiraan');
    expect(getCVLabels('en').expected).toBe('Expected');
    expect(getCVLabels('id').relevantCoursework).toBe('Mata Kuliah Relevan');
    expect(getCVLabels('en').relevantCoursework).toBe('Relevant Coursework');
    expect(getCVLabels('id').averageScore).toBe('Nilai Rata-Rata');
    expect(getCVLabels('en').averageScore).toBe('Average Score');
    expect(getCVLabels('id').relevantSubjects).toBe('Mata Pelajaran / Kompetensi Relevan');
    expect(getCVLabels('en').relevantSubjects).toBe('Relevant Subjects & Competencies');

    const hsId = getCVLabels('id', 'high-school');
    expect(hsId.experience).toBe('Pengalaman Kerja, PKL & Magang');
    expect(hsId.organizations).toBe('Organisasi, Ekstrakurikuler & Kepanitiaan');
    expect(hsId.certifications).toBe('Sertifikasi & Pelatihan');

    const hsEn = getCVLabels('en', 'high-school');
    expect(hsEn.experience).toBe('Work, Internship & Practical Experience');
    expect(hsEn.organizations).toBe('Organizations & Extracurricular Activities');
    expect(hsEn.certifications).toBe('Certifications & Training');
  });

  it('provides 5 sample presets covering SMA/SMK, active university students, and fresh graduates', () => {
    expect(SAMPLE_PRESETS.map((p) => p.id)).toEqual([
      'smk-job',
      'sma-general',
      'student-intern',
      'student-org',
      'fresh-grad',
    ]);

    const smk = getSamplePreset('smk-job');
    expect(smk.meta.audienceMode).toBe('high-school');
    expect(smk.meta.sectionOrder[0]).toBe('education');
    expect(smk.educations[0].degree).toBe('SMK');
    expect(smk.educations[0].scoreType).toBe('average');
    expect(smk.experiences.length).toBeGreaterThan(0);
    expect(smk.certifications.length).toBeGreaterThan(0);

    const sma = getSamplePreset('sma-general');
    expect(sma.meta.audienceMode).toBe('high-school');
    expect(sma.meta.sectionOrder[0]).toBe('education');
    expect(sma.educations[0].degree).toBe('SMA');
    expect(sma.educations[0].isCurrent).toBe(true);
    expect(sma.educations[0].scoreType).toBe('average');
    expect(sma.organizations.length).toBeGreaterThan(0);
    expect(sma.awards.length).toBeGreaterThan(0);

    const intern = getSamplePreset('student-intern');
    expect(intern.meta.audienceMode).toBe('university');
    expect(intern.meta.sectionOrder[0]).toBe('education');
    expect(intern.educations[0].isCurrent).toBe(true);
    expect(intern.organizations.length).toBeGreaterThan(0);
    expect(intern.awards.length).toBeGreaterThan(0);

    const org = getSamplePreset('student-org');
    expect(org.meta.audienceMode).toBe('university');
    expect(org.meta.sectionOrder[0]).toBe('education');
    expect(org.experiences).toHaveLength(0);
    expect(org.organizations.length).toBeGreaterThan(0);
    expect(org.awards.length).toBeGreaterThan(0);

    const grad = getSamplePreset('fresh-grad');
    expect(grad.meta.audienceMode).toBe('professional');
    expect(grad.meta.sectionOrder[0]).toBe('experience');
  });
});
