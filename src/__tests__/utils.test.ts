import { moveItem } from '../utils/reorder';
import { formatPeriod } from '../utils/formatDate';
import { parseCVJson, serializeCVJson } from '../utils/jsonIO';
import { buildPrintFilename } from '../utils/printPDF';
import { SAMPLE_CV } from '../data/sampleCV';

describe('Core Utilities', () => {
  it('reorders array items safely within bounds', () => {
    expect(moveItem(['a', 'b', 'c'], 1, 'up')).toEqual(['b', 'a', 'c']);
    expect(moveItem(['a', 'b', 'c'], 1, 'down')).toEqual(['a', 'c', 'b']);
    expect(moveItem(['a', 'b', 'c'], 0, 'up')).toEqual(['a', 'b', 'c']);
    expect(moveItem(['a', 'b', 'c'], 2, 'down')).toEqual(['a', 'b', 'c']);
  });

  it('formats YYYY-MM periods in Indonesian and English', () => {
    expect(formatPeriod('2024-02', '2025-08', false, 'id')).toBe('Feb 2024 – Agu 2025');
    expect(formatPeriod('2024-02', '', true, 'id')).toBe('Feb 2024 – Saat ini');
    expect(formatPeriod('2024-02', '', true, 'en')).toBe('Feb 2024 – Present');
  });

  it('validates and parses exported CV JSON while rejecting invalid JSON', () => {
    const raw = serializeCVJson(SAMPLE_CV);
    const parsed = parseCVJson(raw);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.data.profile.fullName).toBe('Raka Pratama');
    }

    const broken = parseCVJson('{"not":"a cv"}');
    expect(broken.ok).toBe(false);

    const syntaxErr = parseCVJson('{corrupt');
    expect(syntaxErr.ok).toBe(false);
  });

  it('builds sanitized PDF document titles', () => {
    expect(buildPrintFilename('Raka Pratama', 'Frontend Engineer')).toBe(
      'CV_Raka_Pratama_Frontend_Engineer'
    );
    expect(buildPrintFilename('', '')).toBe('CV_ATS_Maker');
  });
});
