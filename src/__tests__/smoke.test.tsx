import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import App from '../App';

describe('CV ATS Maker full integration', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('syncs editor typing directly into the live CV preview and switches CV language', async () => {
    const user = userEvent.setup();
    render(<App />);

    const nameInput = screen.getByLabelText(/Nama Lengkap/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'Dewi Lestari');

    const previewRegion = screen.getByTestId('cv-preview-sheet');
    expect(within(previewRegion).getByText('Dewi Lestari')).toBeInTheDocument();

    const langSelect = screen.getByLabelText(/Bahasa CV/i);
    await user.selectOptions(langSelect, 'en');
    expect(
      within(previewRegion).getByText('Work & Internship Experience')
    ).toBeInTheDocument();
  });

  it('updates live preview font family when selecting Jenis Font in the toolbar', async () => {
    const user = userEvent.setup();
    render(<App />);

    const fontSelect = screen.getByLabelText(/Jenis Font/i);
    await user.selectOptions(fontSelect, 'times');

    const previewRegion = screen.getByTestId('cv-preview-sheet');
    const article = previewRegion.querySelector('article');
    expect(article?.style.fontFamily).toContain('Times New Roman');
  });

  it('loads student-org preset from Contoh CV selector and hides empty work section', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const user = userEvent.setup();
    render(<App />);

    const presetSelect = screen.getByLabelText(/Contoh CV/i);
    await user.selectOptions(presetSelect, 'student-org');

    const previewRegion = screen.getByTestId('cv-preview-sheet');
    expect(within(previewRegion).getByText('Organisasi & Kepanitiaan')).toBeInTheDocument();
    expect(within(previewRegion).getByText('Prestasi & Penghargaan')).toBeInTheDocument();
    expect(within(previewRegion).getByText('Agu 2024 – Saat ini')).toBeInTheDocument();
    expect(
      within(previewRegion).queryByText('Pengalaman Kerja & Magang')
    ).not.toBeInTheDocument();
  });

  it('switches hyperlink display mode between URL and short label from the toolbar', async () => {
    const user = userEvent.setup();
    render(<App />);

    const linkModeSelect = screen.getByLabelText(/Tampilan Tautan/i);
    await user.selectOptions(linkModeSelect, 'label');

    const previewRegion = screen.getByTestId('cv-preview-sheet');
    expect(within(previewRegion).getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://linkedin.com/in/rakapratama'
    );
  });

  it('loads SMK and SMA presets cleanly and renders high-school labels in live preview', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const user = userEvent.setup();
    render(<App />);

    const presetSelect = screen.getByLabelText(/Contoh CV/i);
    await user.selectOptions(presetSelect, 'smk-job');

    const previewRegion = screen.getByTestId('cv-preview-sheet');
    expect(within(previewRegion).getByText('Bagas Prakoso')).toBeInTheDocument();
    expect(within(previewRegion).getByText('Pengalaman Kerja, PKL & Magang')).toBeInTheDocument();
    expect(within(previewRegion).getByText(/Nilai Rata-Rata: 91\.4 \/ 100/i)).toBeInTheDocument();
    expect(within(previewRegion).queryByText(/\bIPK:/i)).not.toBeInTheDocument();

    await user.selectOptions(presetSelect, 'sma-general');
    expect(within(previewRegion).getByText('Aulia Ramadhani')).toBeInTheDocument();
    expect(
      within(previewRegion).getByText('Organisasi, Ekstrakurikuler & Kepanitiaan')
    ).toBeInTheDocument();
    expect(within(previewRegion).getByText(/Kelas XII \| Nilai Rata-Rata/i)).toBeInTheDocument();
  });

  it('only displays Warna Aksen control when Modern Clean template is active', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.queryByLabelText(/Warna Aksen/i)).not.toBeInTheDocument();

    const templateSelect = screen.getByLabelText(/Template CV/i);
    await user.selectOptions(templateSelect, 'modern-clean');
    expect(screen.getByLabelText(/Warna Aksen/i)).toBeInTheDocument();

    await user.selectOptions(templateSelect, 'minimalist');
    expect(screen.queryByLabelText(/Warna Aksen/i)).not.toBeInTheDocument();
  });

  it('supports toggling ATS readiness checklist and collapsing all editor sections', async () => {
    const user = userEvent.setup();
    render(<App />);

    const checklistToggle = screen.getByRole('button', { name: /Kelengkapan Dasar ATS/i });
    await user.click(checklistToggle);
    expect(screen.getByText(/Ringkasan profil singkat/i)).toBeInTheDocument();

    const collapseAllBtn = screen.getByRole('button', { name: /Tutup semua/i });
    await user.click(collapseAllBtn);
    expect(screen.getByRole('button', { name: /Buka semua/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /\+ Tambah Pengalaman/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Buka semua/i }));
    expect(screen.getByRole('button', { name: /\+ Tambah Pengalaman/i })).toBeInTheDocument();
  });

  it('shows a clean empty-state guide in PreviewPane after resetting CV data', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /^Reset$/i }));
    const previewRegion = screen.getByTestId('cv-preview-sheet');
    expect(within(previewRegion).getByText(/Dokumen CV masih kosong/i)).toBeInTheDocument();
  });
});
