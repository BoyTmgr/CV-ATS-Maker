import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { EditorPanel } from '../components/editor/EditorPanel';
import { SAMPLE_CV } from '../data/sampleCV';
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
    expect(screen.getAllByLabelText(/Perusahaan \/ Organisasi/i)).toHaveLength(2);
  });
});
