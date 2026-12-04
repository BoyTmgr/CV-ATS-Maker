import { moveItem } from '../utils/reorder';
import { formatEducationPeriod, formatPeriod } from '../utils/formatDate';
import { parseCVJson, serializeCVJson } from '../utils/jsonIO';
import { buildPrintFilename } from '../utils/printPDF';
import { normalizeEmailHref, normalizeHref, parseInlineLinks } from '../utils/links';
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

  it('formats active and expected graduation education periods in ID and EN', () => {
    expect(formatEducationPeriod('2023-08', '', true, 'id')).toBe('Agu 2023 – Saat ini');
    expect(formatEducationPeriod('2023-08', '', true, 'en')).toBe('Aug 2023 – Present');
    expect(formatEducationPeriod('2023-08', '2027-07', true, 'id')).toBe(
      'Agu 2023 – Perkiraan Jul 2027'
    );
    expect(formatEducationPeriod('2023-08', '2027-07', true, 'en')).toBe(
      'Aug 2023 – Expected Jul 2027'
    );
    expect(formatEducationPeriod('2021-08', '2025-07', false, 'id')).toBe('Agu 2021 – Jul 2025');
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

  it('defaults meta.fontFamily to default when parsing legacy JSON without fontFamily', () => {
    const legacy = structuredClone(SAMPLE_CV) as unknown as {
      meta: Record<string, unknown>;
    };
    delete legacy.meta.fontFamily;
    const raw = JSON.stringify(legacy);
    const parsed = parseCVJson(raw);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.data.meta.fontFamily).toBe('default');
    }
  });

  it('normalizes legacy JSON missing organizations, awards, and new sectionOrder keys', () => {
    const legacy = structuredClone(SAMPLE_CV) as unknown as Record<string, unknown> & {
      meta: Record<string, unknown>;
    };
    delete legacy.organizations;
    delete legacy.awards;
    delete legacy.meta.linkDisplayMode;
    legacy.meta.sectionOrder = [
      'experience',
      'education',
      'skills',
      'projects',
      'certifications',
    ];
    const parsed = parseCVJson(JSON.stringify(legacy));
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.data.organizations).toEqual([]);
      expect(parsed.data.awards).toEqual([]);
      expect(parsed.data.meta.linkDisplayMode).toBe('url');
      expect(parsed.data.meta.sectionOrder).toEqual([
        'experience',
        'education',
        'skills',
        'projects',
        'certifications',
        'organizations',
        'awards',
      ]);
    }
  });

  it('normalizes safe URLs and emails while rejecting dangerous schemes', () => {
    expect(normalizeHref('github.com/raka')).toBe('https://github.com/raka');
    expect(normalizeHref('https://example.com/cv')).toBe('https://example.com/cv');
    expect(normalizeHref('http://example.com')).toBe('http://example.com');
    expect(normalizeHref('mailto:a@b.com')).toBe('mailto:a@b.com');
    expect(normalizeHref('javascript:alert(1)')).toBeNull();
    expect(normalizeHref('data:text/html,hi')).toBeNull();
    expect(normalizeHref('')).toBeNull();

    expect(normalizeEmailHref('raka@example.com')).toBe('mailto:raka@example.com');
    expect(normalizeEmailHref('not-an-email')).toBeNull();
  });

  it('parses inline markdown links and keeps unsafe links as plain text', () => {
    expect(parseInlineLinks('Lihat [Demo](demo.app) dan [Repo](https://github.com/a/b).')).toEqual([
      { type: 'text', text: 'Lihat ' },
      { type: 'link', label: 'Demo', href: 'https://demo.app' },
      { type: 'text', text: ' dan ' },
      { type: 'link', label: 'Repo', href: 'https://github.com/a/b' },
      { type: 'text', text: '.' },
    ]);

    expect(parseInlineLinks('Jangan klik [XSS](javascript:alert(1))')).toEqual([
      { type: 'text', text: 'Jangan klik ' },
      { type: 'text', text: '[XSS](javascript:alert(1))' },
    ]);
  });

  it('builds sanitized PDF document titles', () => {
    expect(buildPrintFilename('Raka Pratama', 'Frontend Engineer')).toBe(
      'CV_Raka_Pratama_Frontend_Engineer'
    );
    expect(buildPrintFilename('', '')).toBe('CV_ATS_Maker');
  });
});
