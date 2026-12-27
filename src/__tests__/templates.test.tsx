import { render, screen } from '@testing-library/react';
import { TemplateRenderer } from '../templates/TemplateRenderer';
import { SAMPLE_CV } from '../data/sampleCV';
import { getSamplePreset } from '../data/samplePresets';
import { CVData } from '../types/cv';

describe('CV Templates', () => {
  it('renders ClassicATS with Indonesian labels and hides photo even if enabled', () => {
    const data: CVData = {
      ...structuredClone(SAMPLE_CV),
      meta: { ...SAMPLE_CV.meta, templateId: 'classic-ats', language: 'id' },
      profile: {
        ...SAMPLE_CV.profile,
        photoDataUrl: 'data:image/jpeg;base64,fake',
        showPhoto: true,
      },
    };
    render(<TemplateRenderer data={data} />);
    expect(screen.getByText('Raka Pratama')).toBeInTheDocument();
    expect(screen.getByText('Pengalaman Kerja & Magang')).toBeInTheDocument();
    expect(screen.queryByAltText(/Foto/i)).not.toBeInTheDocument();
  });

  it('switches section headings when language is English and renders photo on ModernClean', () => {
    const data: CVData = {
      ...structuredClone(SAMPLE_CV),
      meta: { ...SAMPLE_CV.meta, templateId: 'modern-clean', language: 'en' },
      profile: {
        ...SAMPLE_CV.profile,
        photoDataUrl: 'data:image/jpeg;base64,fake',
        showPhoto: true,
      },
    };
    render(<TemplateRenderer data={data} />);
    expect(screen.getByText('Work & Internship Experience')).toBeInTheDocument();
    expect(screen.getByAltText(/Raka Pratama/i)).toBeInTheDocument();
  });

  it('hides empty sections automatically', () => {
    const data: CVData = {
      ...structuredClone(SAMPLE_CV),
      projects: [],
      certifications: [],
    };
    render(<TemplateRenderer data={data} />);
    expect(screen.queryByText('Proyek')).not.toBeInTheDocument();
    expect(screen.queryByText('Sertifikasi')).not.toBeInTheDocument();
  });

  it('leaves inline fontFamily empty on default and applies chosen font stack on templates', () => {
    const defaultData: CVData = {
      ...structuredClone(SAMPLE_CV),
      meta: { ...SAMPLE_CV.meta, templateId: 'classic-ats', fontFamily: 'default' },
    };
    const { container, rerender } = render(<TemplateRenderer data={defaultData} />);
    expect(container.querySelector('article')?.style.fontFamily).toBe('');

    const georgiaModern: CVData = {
      ...structuredClone(SAMPLE_CV),
      meta: { ...SAMPLE_CV.meta, templateId: 'modern-clean', fontFamily: 'georgia' },
    };
    rerender(<TemplateRenderer data={georgiaModern} />);
    expect(container.querySelector('article')?.style.fontFamily).toContain('Georgia');

    const interClassic: CVData = {
      ...structuredClone(SAMPLE_CV),
      meta: { ...SAMPLE_CV.meta, templateId: 'classic-ats', fontFamily: 'inter' },
    };
    rerender(<TemplateRenderer data={interClassic} />);
    expect(container.querySelector('article')?.style.fontFamily).toContain('Inter');
  });

  it('renders active student details, organizations, awards, and switches to English labels', () => {
    const studentInternId = getSamplePreset('student-intern');
    const { rerender } = render(<TemplateRenderer data={studentInternId} />);

    expect(screen.getByText('Organisasi & Kepanitiaan')).toBeInTheDocument();
    expect(screen.getByText('Prestasi & Penghargaan')).toBeInTheDocument();
    expect(screen.getByText(/Mata Kuliah Relevan:/i)).toBeInTheDocument();
    expect(screen.getByText(/Semester 6 \| IPK:/i)).toBeInTheDocument();
    expect(screen.getByText(/Perkiraan Jul 2027/i)).toBeInTheDocument();

    const studentInternEn: CVData = {
      ...studentInternId,
      meta: { ...studentInternId.meta, language: 'en' },
    };
    rerender(<TemplateRenderer data={studentInternEn} />);
    expect(screen.getByText('Organizations & Committees')).toBeInTheDocument();
    expect(screen.getByText('Honors & Awards')).toBeInTheDocument();
    expect(screen.getByText(/Relevant Coursework:/i)).toBeInTheDocument();
    expect(screen.getByText(/Expected Jul 2027/i)).toBeInTheDocument();
  });

  it('hides work experience when empty on student-org preset while keeping organizations and awards', () => {
    const studentOrg = getSamplePreset('student-org');
    render(<TemplateRenderer data={studentOrg} />);

    expect(screen.queryByText('Pengalaman Kerja & Magang')).not.toBeInTheDocument();
    expect(screen.getByText('Organisasi & Kepanitiaan')).toBeInTheDocument();
    expect(screen.getByText('Prestasi & Penghargaan')).toBeInTheDocument();
  });

  it('renders header without bottom divider border across all templates', () => {
    const templates = ['classic-ats', 'modern-clean', 'minimalist'] as const;
    for (const templateId of templates) {
      const data: CVData = {
        ...structuredClone(SAMPLE_CV),
        meta: { ...SAMPLE_CV.meta, templateId },
      };
      const { container, unmount } = render(<TemplateRenderer data={data} />);
      const header = container.querySelector('header');
      expect(header).not.toBeNull();
      expect(header?.className).not.toMatch(/\bborder-b(?:-2)?\b/);
      unmount();
    }
  });

  it('renders active clickable hyperlinks in url mode and label mode across ID and EN', () => {
    const urlModeData: CVData = {
      ...structuredClone(SAMPLE_CV),
      meta: { ...SAMPLE_CV.meta, templateId: 'classic-ats', language: 'id', linkDisplayMode: 'url' },
    };
    const { rerender } = render(<TemplateRenderer data={urlModeData} />);

    expect(screen.getByRole('link', { name: 'raka.pratama@example.com' })).toHaveAttribute(
      'href',
      'mailto:raka.pratama@example.com'
    );
    expect(screen.getByRole('link', { name: 'linkedin.com/in/rakapratama' })).toHaveAttribute(
      'href',
      'https://linkedin.com/in/rakapratama'
    );
    expect(
      screen.getByRole('link', { name: 'github.com/rakapratama/klinik-antrean' })
    ).toHaveAttribute('href', 'https://github.com/rakapratama/klinik-antrean');
    expect(screen.getByRole('link', { name: 'coursera.org/verify/example123' })).toHaveAttribute(
      'href',
      'https://coursera.org/verify/example123'
    );

    const labelModeId: CVData = {
      ...urlModeData,
      meta: { ...urlModeData.meta, linkDisplayMode: 'label' },
    };
    rerender(<TemplateRenderer data={labelModeId} />);
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://linkedin.com/in/rakapratama'
    );
    expect(screen.getByRole('link', { name: 'Lihat Proyek' })).toHaveAttribute(
      'href',
      'https://github.com/rakapratama/klinik-antrean'
    );
    expect(screen.getByRole('link', { name: 'Lihat Kredensial' })).toHaveAttribute(
      'href',
      'https://coursera.org/verify/example123'
    );

    const labelModeEn: CVData = {
      ...labelModeId,
      meta: { ...labelModeId.meta, language: 'en' },
    };
    rerender(<TemplateRenderer data={labelModeEn} />);
    expect(screen.getByRole('link', { name: 'View Project' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View Credential' })).toBeInTheDocument();
  });

  it('renders inline markdown links in summary and bullets while blocking unsafe schemes', () => {
    const data: CVData = {
      ...structuredClone(SAMPLE_CV),
      profile: {
        ...SAMPLE_CV.profile,
        summary: 'Cek [Portofolio](portfolio.example.com) dan [Bad](javascript:alert(1)).',
      },
      experiences: [
        {
          ...SAMPLE_CV.experiences[0],
          highlights: ['Membangun [Dashboard](https://demo.example.com) untuk tim.'],
        },
      ],
    };
    render(<TemplateRenderer data={data} />);

    expect(screen.getByRole('link', { name: 'Portofolio' })).toHaveAttribute(
      'href',
      'https://portfolio.example.com'
    );
    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute(
      'href',
      'https://demo.example.com'
    );
    expect(screen.queryByRole('link', { name: 'Bad' })).not.toBeInTheDocument();
  });

  it('renders high-school SMK and SMA presets with average score, subjects, PKL, and extracurricular labels in ID and EN', () => {
    const smkData = getSamplePreset('smk-job');
    const { rerender } = render(<TemplateRenderer data={smkData} />);

    expect(screen.getByText('Pengalaman Kerja, PKL & Magang')).toBeInTheDocument();
    expect(screen.getByText('Organisasi, Ekstrakurikuler & Kepanitiaan')).toBeInTheDocument();
    expect(screen.getByText('Sertifikasi & Pelatihan')).toBeInTheDocument();
    expect(screen.getByText(/Nilai Rata-Rata:\s*91\.4 \/ 100/i)).toBeInTheDocument();
    expect(screen.getByText(/Mata Pelajaran \/ Kompetensi Relevan:/i)).toBeInTheDocument();
    expect(screen.queryByText(/\bIPK:/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Mata Kuliah Relevan:/i)).not.toBeInTheDocument();

    const smkEn: CVData = {
      ...smkData,
      meta: { ...smkData.meta, language: 'en' },
    };
    rerender(<TemplateRenderer data={smkEn} />);
    expect(screen.getByText('Work, Internship & Practical Experience')).toBeInTheDocument();
    expect(screen.getByText('Organizations & Extracurricular Activities')).toBeInTheDocument();
    expect(screen.getByText('Certifications & Training')).toBeInTheDocument();
    expect(screen.getByText(/Average Score:\s*91\.4 \/ 100/i)).toBeInTheDocument();
    expect(screen.getByText(/Relevant Subjects & Competencies:/i)).toBeInTheDocument();

    const smaData = getSamplePreset('sma-general');
    rerender(<TemplateRenderer data={smaData} />);
    expect(screen.getByText(/Kelas XII \| Nilai Rata-Rata:\s*92\.8 \/ 100/i)).toBeInTheDocument();
    expect(screen.getByText(/Perkiraan Mei 2027/i)).toBeInTheDocument();
  });

  it('supports mixed college GPA and high-school average score inside one CV without conflict', () => {
    const data: CVData = {
      ...structuredClone(SAMPLE_CV),
      meta: { ...SAMPLE_CV.meta, audienceMode: 'university', language: 'id' },
      educations: [
        {
          id: 'edu-uni',
          institution: 'Telkom University Surabaya',
          degree: 'S1',
          fieldOfStudy: 'Sains Data',
          startDate: '2024-08',
          endDate: '2028-07',
          isCurrent: true,
          semester: 'Semester 5',
          gpa: '3.90 / 4.00',
          scoreType: 'gpa',
          relevantCoursework: 'Statistika, Basis Data',
          highlights: [],
        },
        {
          id: 'edu-sma',
          institution: 'SMA Negeri 1 Parlilitan',
          degree: 'SMA',
          fieldOfStudy: 'MIPA',
          startDate: '2021-07',
          endDate: '2024-05',
          isCurrent: false,
          gpa: '91.0 / 100',
          scoreType: 'average',
          relevantCoursework: 'Matematika, Fisika',
          highlights: [],
        },
      ],
    };

    render(<TemplateRenderer data={data} />);
    expect(screen.getByText(/Semester 5 \| IPK: 3\.90 \/ 4\.00/i)).toBeInTheDocument();
    expect(screen.getByText(/Nilai Rata-Rata: 91\.0 \/ 100/i)).toBeInTheDocument();
    expect(screen.getByText(/Mata Kuliah Relevan:/i)).toBeInTheDocument();
    expect(screen.getByText(/Mata Pelajaran \/ Kompetensi Relevan:/i)).toBeInTheDocument();
  });

  it('skips blank draft entries so empty skill groups or empty items do not render stray colons', () => {
    const data: CVData = {
      ...structuredClone(SAMPLE_CV),
      skillGroups: [
        { id: 'blank-skl', category: '', items: [] },
        { id: 'only-space', category: '   ', items: ['  '] },
      ],
      awards: [{ id: 'blank-awd', title: '', issuer: '', year: '', description: '' }],
    };

    render(<TemplateRenderer data={data} />);
    expect(screen.queryByText('Keahlian')).not.toBeInTheDocument();
    expect(screen.queryByText('Prestasi & Penghargaan')).not.toBeInTheDocument();
  });
});
