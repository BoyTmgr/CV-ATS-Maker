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
});
