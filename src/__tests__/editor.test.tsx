import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { EditorPanel } from '../components/editor/EditorPanel';
import { SAMPLE_CV } from '../data/sampleCV';
import { SECTION_ORDER_PRESETS } from '../hooks/useCVState';
import { CVAudienceMode, CVData } from '../types/cv';
import { moveItem } from '../utils/reorder';

function Harness({ initial }: { initial?: CVData }) {
  const [cv, setCV] = useState<CVData>(() => structuredClone(initial ?? SAMPLE_CV));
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
      onApplyAudienceMode={(mode: CVAudienceMode) =>
        setCV((prev) => ({
          ...prev,
          meta: {
            ...prev.meta,
            audienceMode: mode,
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

  it('supports adding organizations and awards, active student education toggle, and university profile mode', async () => {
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

    const uniModeBtn = screen.getByRole('button', { name: /^Mahasiswa$/i });
    await user.click(uniModeBtn);
    const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(headings[1]).toBe('Pendidikan');
  });

  it('switches to SMA / SMK audience mode with high-school labels, scoreType selector, and smooth skills comma typing', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    const hsModeBtn = screen.getByRole('button', { name: /SMA \/ SMK/i });
    await user.click(hsModeBtn);

    expect(screen.getByLabelText(/Nama Sekolah \(SMA \/ SMK \/ MA\)/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Masih bersekolah di sini \(Siswa Aktif\)/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Kelas \/ Status/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Mata Pelajaran \/ Kompetensi Relevan/i)).toBeInTheDocument();

    const scoreTypeSelect = screen.getByLabelText(/Jenis Nilai/i);
    await user.selectOptions(scoreTypeSelect, 'average');
    expect(scoreTypeSelect).toHaveValue('average');

    // Verify typing commas and spaces in SkillsForm does not eat trailing punctuation
    const skillInputs = screen.getAllByLabelText(/Daftar Keahlian/i);
    await user.clear(skillInputs[0]);
    await user.type(skillInputs[0], 'Excel, Word, ');
    expect(skillInputs[0]).toHaveValue('Excel, Word, ');
  });

  it('allows removing an uploaded profile photo cleanly', async () => {
    const user = userEvent.setup();
    const withPhoto: CVData = {
      ...structuredClone(SAMPLE_CV),
      profile: {
        ...SAMPLE_CV.profile,
        photoDataUrl: 'data:image/jpeg;base64,fake',
        showPhoto: true,
      },
    };
    render(<Harness initial={withPhoto} />);

    const removePhotoBtn = screen.getByRole('button', { name: /Hapus Foto/i });
    await user.click(removePhotoBtn);
    expect(screen.queryByRole('button', { name: /Hapus Foto/i })).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/Tampilkan Foto/i)).not.toBeInTheDocument();
  });

  it('auto-switches a newly added education entry to average score when typing SMA or SMK degree in university mode', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    await user.click(screen.getByRole('button', { name: /^Mahasiswa$/i }));
    await user.click(screen.getByRole('button', { name: /\+ Tambah Pendidikan/i }));

    const degreeInputs = screen.getAllByLabelText(/Jenjang/i);
    await user.type(degreeInputs[1], 'SMK');

    const scoreTypeSelects = screen.getAllByLabelText(/Jenis Nilai/i);
    expect(scoreTypeSelects[1]).toHaveValue('average');
  });
});
