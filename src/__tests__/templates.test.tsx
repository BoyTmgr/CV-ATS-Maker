import { render, screen } from '@testing-library/react';
import { TemplateRenderer } from '../templates/TemplateRenderer';
import { SAMPLE_CV } from '../data/sampleCV';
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
    expect(screen.getByText('Pengalaman Kerja & Organisasi')).toBeInTheDocument();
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
    expect(screen.getByText('Work & Organizational Experience')).toBeInTheDocument();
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
});
