import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { EditorPanel } from '../components/editor/EditorPanel';
import { SAMPLE_CV } from '../data/sampleCV';
import { SECTION_ORDER_PRESETS } from '../hooks/useCVState';
import { CVData } from '../types/cv';
import { moveItem } from '../utils/reorder';

function Harness() {
  const [cv, setCV] = useState<CVData>(() => structuredClone(SAMPLE_CV));
  return (
    <EditorPanel
      cv={cv}
      setCV={setCV}
      onMoveSection={(idx, dir) =>
        setCV((prev) => ({
          ...prev,
          meta: {
            ...prev.meta,
            sectionOrder: moveItem(prev.meta.sectionOrder, idx, dir),
          },
        }))
      }
      onApplySectionPreset={(mode) =>
        setCV((prev) => ({
          ...prev,
          meta: {
            ...prev.meta,
            sectionOrder: [...SECTION_ORDER_PRESETS[mode]],
          },
        }))
      }
    />
  );
}

describe('EditorPanel', () => {
  it('updates fullName input and allows adding a new experience item', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    const nameInput = screen.getByLabelText(/Nama Lengkap/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'Siti Rahma');
    expect(nameInput).toHaveValue('Siti Rahma');

    const addExpBtn = screen.getByRole('button', { name: /\+ Tambah Pengalaman/i });
    await user.click(addExpBtn);
    expect(screen.getAllByLabelText(/Perusahaan \/ Instansi/i)).toHaveLength(2);
  });

  it('supports adding organizations and awards, active student education toggle, and student section preset', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    const addOrgBtn = screen.getByRole('button', {
      name: /\+ Tambah Organisasi \/ Kepanitiaan/i,
    });
    await user.click(addOrgBtn);
    expect(screen.getByLabelText(/^Organisasi \/ Kepanitiaan$/i)).toBeInTheDocument();

    const addAwardBtn = screen.getByRole('button', {
      name: /\+ Tambah Prestasi \/ Penghargaan/i,
    });
    await user.click(addAwardBtn);
    expect(screen.getByLabelText(/Nama Prestasi \/ Lomba \/ Beasiswa/i)).toBeInTheDocument();

    const activeEduCheckbox = screen.getByLabelText(/Masih berkuliah di sini/i);
    await user.click(activeEduCheckbox);
    expect(screen.getByLabelText(/Perkiraan Lulus/i)).toBeInTheDocument();

    const studentPresetBtn = screen.getByRole('button', { name: /Prioritas Mahasiswa/i });
    await user.click(studentPresetBtn);
    const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    // headings[0] is Profil Pribadi, headings[1] should now be Pendidikan
    expect(headings[1]).toBe('Pendidikan');
  });
});
