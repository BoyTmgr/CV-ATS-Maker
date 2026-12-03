import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('CV ATS Maker full integration', () => {
  beforeEach(() => {
    localStorage.clear();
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
      within(previewRegion).getByText('Work & Organizational Experience')
    ).toBeInTheDocument();
  });
});
