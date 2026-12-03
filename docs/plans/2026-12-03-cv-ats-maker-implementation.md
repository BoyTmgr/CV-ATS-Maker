# CV ATS Maker (MVP) Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a client-side ATS-friendly CV Builder web application with structured editing, real-time A4/Letter preview, 3 templates, ID/EN label switching, LocalStorage auto-save, JSON import/export, and native text-based PDF export.

**Architecture:** Single-page application powered by React + TypeScript + Vite + Tailwind CSS. Uses a centralized `useCVState` hook (0ms live preview updates + 400ms debounced `LocalStorage` persistence) and single-source HTML/CSS templates paired with `@media print` rules so the live preview and exported ATS-readable PDF remain 100% identical.

**Tech Stack:** Vite, React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React (`lucide-react`), Vitest, React Testing Library (`@testing-library/react`, `@testing-library/user-event`, `jsdom`).

**Skills Referenced:** `@test-driven-development`, `@verification-before-completion`

---

### Task 1: Project Scaffolding & Vitest Setup

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `vite.config.ts`
- Create: `index.html`
- Create: `src/index.css`
- Create: `src/test/setup.ts`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Test: `src/__tests__/smoke.test.tsx`

**Step 1: Write configuration & scaffolding files**

`package.json`:
```json
{
  "name": "cv-ats-maker",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "lucide-react": "^0.475.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4.0.6",
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.2.0",
    "@testing-library/user-event": "^14.6.1",
    "@types/node": "^22.13.4",
    "@types/react": "^19.0.8",
    "@types/react-dom": "^19.0.3",
    "@vitejs/plugin-react": "^4.3.4",
    "jsdom": "^26.0.0",
    "tailwindcss": "^4.0.6",
    "typescript": "~5.7.2",
    "vite": "^6.1.0",
    "vitest": "^3.0.5"
  }
}
```

`tsconfig.json`:
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "types": ["vitest/globals", "@testing-library/jest-dom"]
  },
  "include": ["src"]
}
```

`vite.config.ts`:
```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
  },
});
```

`index.html`:
```html
<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>CV ATS Maker</title>
  </head>
  <body class="bg-slate-100 text-slate-900 antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

`src/index.css`:
```css
@import "tailwindcss";
```

`src/test/setup.ts`:
```ts
import '@testing-library/jest-dom';
```

**Step 2: Write the failing smoke test (before creating `src/App.tsx`)**

`src/__tests__/smoke.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App smoke test', () => {
  it('renders application title', () => {
    render(<App />);
    expect(screen.getByText(/CV ATS Maker/i)).toBeInTheDocument();
  });
});
```

**Step 3: Install dependencies and verify test fails**

Run: `npm install && npm test`
Expected: FAIL because `../App` does not exist yet.

**Step 4: Write minimal `src/App.tsx` and `src/main.tsx`**

`src/App.tsx`:
```tsx
export default function App() {
  return (
    <main className="min-h-screen p-6">
      <h1 className="text-2xl font-bold">CV ATS Maker</h1>
    </main>
  );
}
```

`src/main.tsx`:
```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

**Step 5: Run test to verify it passes and commit**

Run: `npm test`
Expected: PASS (1 test passed)

```bash
git add package.json package-lock.json tsconfig.json vite.config.ts index.html src/
git commit -m "chore: scaffold Vite React TypeScript Tailwind and Vitest"
```

---

### Task 2: CV Data Schema, Bilingual Labels, Default & Sample Data

**Files:**
- Create: `src/types/cv.ts`
- Create: `src/data/labels.ts`
- Create: `src/data/defaultCV.ts`
- Create: `src/data/sampleCV.ts`
- Test: `src/__tests__/data.test.ts`

**Step 1: Write the failing test**

`src/__tests__/data.test.ts`:
```ts
import { DEFAULT_CV } from '../data/defaultCV';
import { SAMPLE_CV } from '../data/sampleCV';
import { getCVLabels } from '../data/labels';

describe('CV Data & Labels', () => {
  it('provides complete default CV structure with classic-ats template', () => {
    expect(DEFAULT_CV.meta.templateId).toBe('classic-ats');
    expect(DEFAULT_CV.meta.language).toBe('id');
    expect(DEFAULT_CV.meta.sectionOrder).toEqual([
      'experience',
      'education',
      'skills',
      'projects',
      'certifications',
    ]);
  });

  it('provides realistic populated sample CV data', () => {
    expect(SAMPLE_CV.profile.fullName.length).toBeGreaterThan(0);
    expect(SAMPLE_CV.experiences.length).toBeGreaterThan(0);
    expect(SAMPLE_CV.educations.length).toBeGreaterThan(0);
    expect(SAMPLE_CV.skillGroups.length).toBeGreaterThan(0);
  });

  it('returns Indonesian and English section labels accurately', () => {
    expect(getCVLabels('id').experience).toBe('Pengalaman Kerja & Organisasi');
    expect(getCVLabels('en').experience).toBe('Work & Organizational Experience');
    expect(getCVLabels('id').present).toBe('Saat ini');
    expect(getCVLabels('en').present).toBe('Present');
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npx vitest run src/__tests__/data.test.ts`
Expected: FAIL with module resolution error.

**Step 3: Write minimal implementation**

`src/types/cv.ts`:
```ts
export type TemplateId = 'classic-ats' | 'modern-clean' | 'minimalist';
export type CVLanguage = 'id' | 'en';
export type PaperSize = 'a4' | 'letter';
export type FontScale = 'sm' | 'md' | 'lg';
export type SpacingScale = 'compact' | 'normal' | 'relaxed';
export type SectionKey =
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications';

export interface ProfileLink {
  id: string;
  label: string;
  url: string;
}

export interface PersonalProfile {
  fullName: string;
  targetRole: string;
  summary: string;
  email: string;
  phone: string;
  location: string;
  links: ProfileLink[];
  photoDataUrl?: string;
  showPhoto: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string; // YYYY-MM
  endDate: string;   // YYYY-MM
  isCurrent: boolean;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  year: string;
  url?: string;
  description: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

export interface CVMeta {
  templateId: TemplateId;
  language: CVLanguage;
  paperSize: PaperSize;
  accentColor: string;
  fontScale: FontScale;
  spacingScale: SpacingScale;
  sectionOrder: SectionKey[];
}

export interface CVData {
  meta: CVMeta;
  profile: PersonalProfile;
  experiences: ExperienceItem[];
  educations: EducationItem[];
  skillGroups: SkillGroup[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
}
```

`src/data/labels.ts`:
```ts
import { CVLanguage } from '../types/cv';

export interface CVSectionLabels {
  summary: string;
  experience: string;
  education: string;
  skills: string;
  projects: string;
  certifications: string;
  present: string;
  gpa: string;
}

const LABELS: Record<CVLanguage, CVSectionLabels> = {
  id: {
    summary: 'Ringkasan Profil',
    experience: 'Pengalaman Kerja & Organisasi',
    education: 'Pendidikan',
    skills: 'Keahlian',
    projects: 'Proyek',
    certifications: 'Sertifikasi',
    present: 'Saat ini',
    gpa: 'IPK',
  },
  en: {
    summary: 'Professional Summary',
    experience: 'Work & Organizational Experience',
    education: 'Education',
    skills: 'Skills',
    projects: 'Projects',
    certifications: 'Certifications',
    present: 'Present',
    gpa: 'GPA',
  },
};

export function getCVLabels(lang: CVLanguage): CVSectionLabels {
  return LABELS[lang];
}
```

`src/data/defaultCV.ts`:
```ts
import { CVData } from '../types/cv';

export const DEFAULT_CV: CVData = {
  meta: {
    templateId: 'classic-ats',
    language: 'id',
    paperSize: 'a4',
    accentColor: '#1d4ed8',
    fontScale: 'md',
    spacingScale: 'normal',
    sectionOrder: [
      'experience',
      'education',
      'skills',
      'projects',
      'certifications',
    ],
  },
  profile: {
    fullName: '',
    targetRole: '',
    summary: '',
    email: '',
    phone: '',
    location: '',
    links: [],
    photoDataUrl: undefined,
    showPhoto: false,
  },
  experiences: [],
  educations: [],
  skillGroups: [],
  projects: [],
  certifications: [],
};
```

`src/data/sampleCV.ts`:
```ts
import { CVData } from '../types/cv';

export const SAMPLE_CV: CVData = {
  meta: {
    templateId: 'classic-ats',
    language: 'id',
    paperSize: 'a4',
    accentColor: '#1d4ed8',
    fontScale: 'md',
    spacingScale: 'normal',
    sectionOrder: [
      'experience',
      'education',
      'skills',
      'projects',
      'certifications',
    ],
  },
  profile: {
    fullName: 'Raka Pratama',
    targetRole: 'Frontend Software Engineer',
    summary:
      'Lulusan Teknik Informatika dengan pengalaman magang membangun aplikasi web menggunakan React dan TypeScript. Terbiasa berkolaborasi dalam tim Agile dan mengoptimalkan performa antarmuka pengguna.',
    email: 'raka.pratama@example.com',
    phone: '+62 812-3456-7890',
    location: 'Jakarta, Indonesia',
    links: [
      { id: 'lnk-1', label: 'LinkedIn', url: 'linkedin.com/in/rakapratama' },
      { id: 'lnk-2', label: 'GitHub', url: 'github.com/rakapratama' },
    ],
    photoDataUrl: undefined,
    showPhoto: false,
  },
  experiences: [
    {
      id: 'exp-1',
      company: 'PT Solusi Digital Nusantara',
      role: 'Frontend Engineer Intern',
      location: 'Jakarta',
      startDate: '2025-02',
      endDate: '2025-08',
      isCurrent: false,
      highlights: [
        'Mengembangkan 12 komponen dashboard analitik menggunakan React dan TypeScript.',
        'Mempercepat waktu muat halaman utama sebesar 28% melalui code-splitting.',
      ],
    },
  ],
  educations: [
    {
      id: 'edu-1',
      institution: 'Universitas Indonesia',
      degree: 'S1',
      fieldOfStudy: 'Ilmu Komputer',
      startDate: '2021-08',
      endDate: '2025-07',
      gpa: '3.82 / 4.00',
      highlights: [
        'Asisten Dosen Pemrograman Web semester genap 2024.',
      ],
    },
  ],
  skillGroups: [
    {
      id: 'skl-1',
      category: 'Technical Skills',
      items: ['TypeScript', 'React', 'Tailwind CSS', 'REST API', 'Git'],
    },
    {
      id: 'skl-2',
      category: 'Languages',
      items: ['Bahasa Indonesia (Native)', 'English (Professional)'],
    },
  ],
  projects: [
    {
      id: 'prj-1',
      name: 'Sistem Antrean Klinik Online',
      role: 'Lead Frontend Developer',
      year: '2024',
      url: 'github.com/rakapratama/klinik-antrean',
      description: 'Aplikasi reservasi antrean pasien berbasis web real-time.',
      highlights: [
        'Digunakan oleh 150+ mahasiswa pada simulasi pameran karya akhir.',
      ],
    },
  ],
  certifications: [
    {
      id: 'crt-1',
      name: 'Meta Front-End Developer Certificate',
      issuer: 'Coursera',
      year: '2024',
      credentialUrl: 'coursera.org/verify/example123',
    },
  ],
};
```

**Step 4: Run test to verify it passes**

Run: `npx vitest run src/__tests__/data.test.ts`
Expected: PASS (3 tests passed)

**Step 5: Commit**

```bash
git add src/types/cv.ts src/data/ src/__tests__/data.test.ts
git commit -m "feat: add CV TypeScript schema, bilingual labels, default and sample data"
```

---

### Task 3: Core Utilities (Reorder, Date Formatting, JSON I/O, Print PDF, Image Compression)

**Files:**
- Create: `src/utils/reorder.ts`
- Create: `src/utils/formatDate.ts`
- Create: `src/utils/jsonIO.ts`
- Create: `src/utils/printPDF.ts`
- Create: `src/utils/imageCompress.ts`
- Test: `src/__tests__/utils.test.ts`

**Step 1: Write the failing tests**

`src/__tests__/utils.test.ts`:
```ts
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
```

**Step 2: Run test to verify it fails**

Run: `npx vitest run src/__tests__/utils.test.ts`
Expected: FAIL with missing utility modules.

**Step 3: Write minimal implementations**

`src/utils/reorder.ts`:
```ts
export function moveItem<T>(
  items: readonly T[],
  index: number,
  direction: 'up' | 'down'
): T[] {
  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  if (index < 0 || index >= items.length || targetIndex < 0 || targetIndex >= items.length) {
    return [...items];
  }
  const next = [...items];
  const [moved] = next.splice(index, 1);
  next.splice(targetIndex, 0, moved);
  return next;
}
```

`src/utils/formatDate.ts`:
```ts
import { CVLanguage } from '../types/cv';
import { getCVLabels } from '../data/labels';

const MONTHS: Record<CVLanguage, string[]> = {
  id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

export function formatYearMonth(value: string, lang: CVLanguage): string {
  if (!value) return '';
  const match = /^(\d{4})-(\d{2})$/.exec(value.trim());
  if (!match) return value;
  const year = match[1];
  const monthIdx = Number(match[2]) - 1;
  if (monthIdx < 0 || monthIdx > 11) return value;
  return `${MONTHS[lang][monthIdx]} ${year}`;
}

export function formatPeriod(
  startDate: string,
  endDate: string,
  isCurrent: boolean,
  lang: CVLanguage
): string {
  const start = formatYearMonth(startDate, lang);
  const end = isCurrent ? getCVLabels(lang).present : formatYearMonth(endDate, lang);
  if (start && end) return `${start} – ${end}`;
  return start || end;
}
```

`src/utils/jsonIO.ts`:
```ts
import { CVData } from '../types/cv';

export type ParseCVResult =
  | { ok: true; data: CVData }
  | { ok: false; error: string };

export function serializeCVJson(data: CVData): string {
  return JSON.stringify(data, null, 2);
}

export function parseCVJson(raw: string): ParseCVResult {
  try {
    const parsed = JSON.parse(raw) as Partial<CVData>;
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !parsed.meta ||
      typeof parsed.meta.templateId !== 'string' ||
      !parsed.profile ||
      typeof parsed.profile.fullName !== 'string' ||
      !Array.isArray(parsed.experiences) ||
      !Array.isArray(parsed.educations) ||
      !Array.isArray(parsed.skillGroups) ||
      !Array.isArray(parsed.projects) ||
      !Array.isArray(parsed.certifications)
    ) {
      return {
        ok: false,
        error: 'Format file JSON tidak sesuai dengan struktur CV ATS Maker.',
      };
    }
    return { ok: true, data: parsed as CVData };
  } catch {
    return {
      ok: false,
      error: 'File JSON rusak atau tidak dapat dibaca.',
    };
  }
}

export function downloadCVJson(data: CVData, filename = 'cv-backup.json'): void {
  const blob = new Blob([serializeCVJson(data)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
```

`src/utils/printPDF.ts`:
```ts
export function buildPrintFilename(fullName: string, targetRole: string): string {
  const clean = [fullName, targetRole]
    .map((part) => part.trim().replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, ''))
    .filter(Boolean)
    .join('_');
  return clean ? `CV_${clean}` : 'CV_ATS_Maker';
}

export function triggerPrintPDF(fullName: string, targetRole: string): void {
  const previousTitle = document.title;
  document.title = buildPrintFilename(fullName, targetRole);
  window.print();
  document.title = previousTitle;
}
```

`src/utils/imageCompress.ts`:
```ts
export function compressProfileImage(file: File, maxSize = 300): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('File bukan gambar yang valid.'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas tidak tersedia.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
```

**Step 4: Run test to verify it passes**

Run: `npx vitest run src/__tests__/utils.test.ts`
Expected: PASS (4 tests passed)

**Step 5: Commit**

```bash
git add src/utils/ src/__tests__/utils.test.ts
git commit -m "feat: add reorder, date format, JSON validation, print, and image utilities"
```

---

### Task 4: Central CV State & Debounced LocalStorage Hook (`useCVState`)

**Files:**
- Create: `src/hooks/useCVState.ts`
- Test: `src/__tests__/useCVState.test.tsx`

**Step 1: Write the failing test**

`src/__tests__/useCVState.test.tsx`:
```tsx
import { renderHook, act } from '@testing-library/react';
import { vi } from 'vitest';
import { useCVState, STORAGE_KEY } from '../hooks/useCVState';
import { SAMPLE_CV } from '../data/sampleCV';

describe('useCVState hook', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('initializes with sample CV on first visit and persists changes after 400ms debounce', () => {
    const { result } = renderHook(() => useCVState());
    expect(result.current.cv.profile.fullName).toBe(SAMPLE_CV.profile.fullName);

    act(() => {
      result.current.updateProfile({ fullName: 'Budi Santoso' });
    });

    expect(result.current.cv.profile.fullName).toBe('Budi Santoso');
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();

    act(() => {
      vi.advanceTimersByTime(400);
    });

    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    expect(saved.profile.fullName).toBe('Budi Santoso');
  });

  it('resets to empty default CV and loads sample CV cleanly', () => {
    const { result } = renderHook(() => useCVState());

    act(() => {
      result.current.resetToEmpty();
    });
    expect(result.current.cv.profile.fullName).toBe('');
    expect(result.current.cv.experiences).toHaveLength(0);

    act(() => {
      result.current.loadSample();
    });
    expect(result.current.cv.profile.fullName).toBe(SAMPLE_CV.profile.fullName);
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npx vitest run src/__tests__/useCVState.test.tsx`
Expected: FAIL because `useCVState` does not exist yet.

**Step 3: Write minimal implementation**

`src/hooks/useCVState.ts`:
```ts
import { useEffect, useRef, useState } from 'react';
import { CVData, CVMeta, PersonalProfile, SectionKey } from '../types/cv';
import { DEFAULT_CV } from '../data/defaultCV';
import { SAMPLE_CV } from '../data/sampleCV';
import { parseCVJson } from '../utils/jsonIO';
import { moveItem } from '../utils/reorder';

export const STORAGE_KEY = 'cv_ats_maker_draft_v1';

function loadInitialCV(): CVData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(SAMPLE_CV);
    const parsed = parseCVJson(raw);
    return parsed.ok ? parsed.data : structuredClone(SAMPLE_CV);
  } catch {
    return structuredClone(SAMPLE_CV);
  }
}

export function useCVState() {
  const [cv, setCV] = useState<CVData>(loadInitialCV);
  const [saveError, setSaveError] = useState<string | null>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cv));
        setSaveError(null);
      } catch {
        setSaveError('Penyimpanan lokal penuh. Kurangi ukuran foto atau ekspor ke JSON.');
      }
    }, 400);

    return () => window.clearTimeout(timer);
  }, [cv]);

  const updateMeta = (patch: Partial<CVMeta>) => {
    setCV((prev) => ({ ...prev, meta: { ...prev.meta, ...patch } }));
  };

  const updateProfile = (patch: Partial<PersonalProfile>) => {
    setCV((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    setCV((prev) => ({
      ...prev,
      meta: {
        ...prev.meta,
        sectionOrder: moveItem<SectionKey>(prev.meta.sectionOrder, index, direction),
      },
    }));
  };

  const replaceCV = (next: CVData) => setCV(structuredClone(next));
  const resetToEmpty = () => setCV(structuredClone(DEFAULT_CV));
  const loadSample = () => setCV(structuredClone(SAMPLE_CV));

  return {
    cv,
    setCV,
    saveError,
    updateMeta,
    updateProfile,
    moveSection,
    replaceCV,
    resetToEmpty,
    loadSample,
  };
}
```

**Step 4: Run test to verify it passes**

Run: `npx vitest run src/__tests__/useCVState.test.tsx`
Expected: PASS (2 tests passed)

**Step 5: Commit**

```bash
git add src/hooks/useCVState.ts src/__tests__/useCVState.test.tsx
git commit -m "feat: add centralized useCVState hook with debounced LocalStorage auto-save"
```

---

### Task 5: ATS-Friendly CV Templates (`ClassicATS`, `ModernClean`, `Minimalist`, & `TemplateRenderer`)

**Files:**
- Create: `src/templates/shared.tsx`
- Create: `src/templates/ClassicATS.tsx`
- Create: `src/templates/ModernClean.tsx`
- Create: `src/templates/Minimalist.tsx`
- Create: `src/templates/TemplateRenderer.tsx`
- Test: `src/__tests__/templates.test.tsx`

**Step 1: Write the failing test**

`src/__tests__/templates.test.tsx`:
```tsx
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
```

**Step 2: Run test to verify it fails**

Run: `npx vitest run src/__tests__/templates.test.tsx`
Expected: FAIL because template components do not exist yet.

**Step 3: Write minimal implementation**

`src/templates/shared.tsx`:
```tsx
import React from 'react';
import { CVData, FontScale, SectionKey, SpacingScale } from '../types/cv';
import { getCVLabels } from '../data/labels';
import { formatPeriod } from '../utils/formatDate';

export const FONT_SCALE_CLASS: Record<FontScale, string> = {
  sm: 'text-[11px] leading-[1.45]',
  md: 'text-[12.5px] leading-[1.5]',
  lg: 'text-[14px] leading-[1.55]',
};

export const SPACING_SCALE_CLASS: Record<SpacingScale, string> = {
  compact: 'space-y-2.5',
  normal: 'space-y-4',
  relaxed: 'space-y-5.5',
};

export interface SectionHeadingProps {
  title: string;
  variant: 'classic' | 'modern' | 'minimalist';
  accentColor: string;
}

export function SectionHeading({ title, variant, accentColor }: SectionHeadingProps) {
  if (variant === 'classic') {
    return (
      <h2 className="border-b border-slate-900 pb-0.5 text-[1.05em] font-bold uppercase tracking-wider text-slate-900">
        {title}
      </h2>
    );
  }
  if (variant === 'modern') {
    return (
      <h2
        className="border-b-2 pb-1 text-[1.05em] font-bold uppercase tracking-wide"
        style={{ color: accentColor, borderColor: accentColor }}
      >
        {title}
      </h2>
    );
  }
  return (
    <h2 className="text-[0.95em] font-semibold uppercase tracking-[0.18em] text-slate-500">
      {title}
    </h2>
  );
}

export function renderOrderedSections(
  data: CVData,
  variant: 'classic' | 'modern' | 'minimalist'
): React.ReactNode[] {
  const labels = getCVLabels(data.meta.language);
  const { accentColor, language } = data.meta;

  const renderSection = (key: SectionKey): React.ReactNode => {
    switch (key) {
      case 'experience':
        if (data.experiences.length === 0) return null;
        return (
          <section key="experience" className="space-y-2">
            <SectionHeading title={labels.experience} variant={variant} accentColor={accentColor} />
            <div className="space-y-2.5">
              {data.experiences.map((exp) => (
                <div key={exp.id} className="cv-keep-together">
                  <div className="flex items-baseline justify-between gap-2 font-semibold text-slate-900">
                    <span>{exp.role}{exp.company ? ` — ${exp.company}` : ''}</span>
                    <span className="shrink-0 text-[0.92em] font-normal text-slate-600">
                      {formatPeriod(exp.startDate, exp.endDate, exp.isCurrent, language)}
                    </span>
                  </div>
                  {exp.location && (
                    <div className="text-[0.92em] italic text-slate-600">{exp.location}</div>
                  )}
                  {exp.highlights.filter(Boolean).length > 0 && (
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-800">
                      {exp.highlights.filter(Boolean).map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'education':
        if (data.educations.length === 0) return null;
        return (
          <section key="education" className="space-y-2">
            <SectionHeading title={labels.education} variant={variant} accentColor={accentColor} />
            <div className="space-y-2.5">
              {data.educations.map((edu) => (
                <div key={edu.id} className="cv-keep-together">
                  <div className="flex items-baseline justify-between gap-2 font-semibold text-slate-900">
                    <span>{edu.institution}</span>
                    <span className="shrink-0 text-[0.92em] font-normal text-slate-600">
                      {formatPeriod(edu.startDate, edu.endDate, false, language)}
                    </span>
                  </div>
                  <div className="text-slate-800">
                    {[edu.degree, edu.fieldOfStudy].filter(Boolean).join(' — ')}
                    {edu.gpa ? ` (${labels.gpa}: ${edu.gpa})` : ''}
                  </div>
                  {edu.highlights.filter(Boolean).length > 0 && (
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-800">
                      {edu.highlights.filter(Boolean).map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'skills':
        if (data.skillGroups.length === 0) return null;
        return (
          <section key="skills" className="cv-keep-together space-y-1.5">
            <SectionHeading title={labels.skills} variant={variant} accentColor={accentColor} />
            <div className="space-y-1">
              {data.skillGroups.map((grp) => (
                <div key={grp.id}>
                  <span className="font-semibold text-slate-900">{grp.category}: </span>
                  <span className="text-slate-800">{grp.items.filter(Boolean).join(', ')}</span>
                </div>
              ))}
            </div>
          </section>
        );

      case 'projects':
        if (data.projects.length === 0) return null;
        return (
          <section key="projects" className="space-y-2">
            <SectionHeading title={labels.projects} variant={variant} accentColor={accentColor} />
            <div className="space-y-2.5">
              {data.projects.map((prj) => (
                <div key={prj.id} className="cv-keep-together">
                  <div className="flex items-baseline justify-between gap-2 font-semibold text-slate-900">
                    <span>
                      {prj.name}
                      {prj.role ? ` — ${prj.role}` : ''}
                    </span>
                    <span className="shrink-0 text-[0.92em] font-normal text-slate-600">
                      {prj.year}
                    </span>
                  </div>
                  {prj.url && <div className="text-[0.9em] text-slate-600">{prj.url}</div>}
                  {prj.description && <p className="mt-0.5 text-slate-800">{prj.description}</p>}
                  {prj.highlights.filter(Boolean).length > 0 && (
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-800">
                      {prj.highlights.filter(Boolean).map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'certifications':
        if (data.certifications.length === 0) return null;
        return (
          <section key="certifications" className="cv-keep-together space-y-1.5">
            <SectionHeading
              title={labels.certifications}
              variant={variant}
              accentColor={accentColor}
            />
            <ul className="space-y-1">
              {data.certifications.map((crt) => (
                <li key={crt.id} className="flex items-baseline justify-between gap-2">
                  <span>
                    <strong className="font-semibold text-slate-900">{crt.name}</strong>
                    {crt.issuer ? ` — ${crt.issuer}` : ''}
                    {crt.credentialUrl ? ` (${crt.credentialUrl})` : ''}
                  </span>
                  <span className="shrink-0 text-[0.92em] text-slate-600">{crt.year}</span>
                </li>
              ))}
            </ul>
          </section>
        );
    }
  };

  return data.meta.sectionOrder.map(renderSection).filter(Boolean);
}
```

`src/templates/ClassicATS.tsx`:
```tsx
import { CVData } from '../types/cv';
import { getCVLabels } from '../data/labels';
import {
  FONT_SCALE_CLASS,
  SPACING_SCALE_CLASS,
  SectionHeading,
  renderOrderedSections,
} from './shared';

export function ClassicATS({ data }: { data: CVData }) {
  const { profile, meta } = data;
  const labels = getCVLabels(meta.language);
  const contacts = [
    profile.email,
    profile.phone,
    profile.location,
    ...profile.links.map((l) => l.url || l.label),
  ].filter(Boolean);

  return (
    <article
      className={`font-serif text-slate-900 ${FONT_SCALE_CLASS[meta.fontScale]} ${SPACING_SCALE_CLASS[meta.spacingScale]}`}
    >
      <header className="border-b-2 border-slate-900 pb-2.5 text-center">
        <h1 className="text-[1.85em] font-bold tracking-tight text-slate-900">
          {profile.fullName || 'Nama Lengkap'}
        </h1>
        {profile.targetRole && (
          <p className="mt-0.5 text-[1.1em] font-medium text-slate-700">{profile.targetRole}</p>
        )}
        {contacts.length > 0 && (
          <p className="mt-1 text-[0.92em] text-slate-700">{contacts.join(' | ')}</p>
        )}
      </header>

      {profile.summary && (
        <section className="space-y-1">
          <SectionHeading
            title={labels.summary}
            variant="classic"
            accentColor={meta.accentColor}
          />
          <p className="text-slate-800">{profile.summary}</p>
        </section>
      )}

      {renderOrderedSections(data, 'classic')}
    </article>
  );
}
```

`src/templates/ModernClean.tsx`:
```tsx
import { CVData } from '../types/cv';
import { getCVLabels } from '../data/labels';
import {
  FONT_SCALE_CLASS,
  SPACING_SCALE_CLASS,
  SectionHeading,
  renderOrderedSections,
} from './shared';

export function ModernClean({ data }: { data: CVData }) {
  const { profile, meta } = data;
  const labels = getCVLabels(meta.language);
  const contacts = [
    profile.email,
    profile.phone,
    profile.location,
    ...profile.links.map((l) => l.url || l.label),
  ].filter(Boolean);

  return (
    <article
      className={`font-sans text-slate-900 ${FONT_SCALE_CLASS[meta.fontScale]} ${SPACING_SCALE_CLASS[meta.spacingScale]}`}
    >
      <header className="flex items-center justify-between gap-4 border-b pb-3" style={{ borderColor: meta.accentColor }}>
        <div>
          <h1 className="text-[1.9em] font-extrabold tracking-tight" style={{ color: meta.accentColor }}>
            {profile.fullName || 'Nama Lengkap'}
          </h1>
          {profile.targetRole && (
            <p className="text-[1.12em] font-semibold text-slate-700">{profile.targetRole}</p>
          )}
          {contacts.length > 0 && (
            <p className="mt-1.5 text-[0.92em] text-slate-600">{contacts.join(' • ')}</p>
          )}
        </div>
        {profile.showPhoto && profile.photoDataUrl && (
          <img
            src={profile.photoDataUrl}
            alt={`Foto ${profile.fullName || 'Profil'}`}
            className="h-20 w-20 shrink-0 rounded-md object-cover border border-slate-200"
          />
        )}
      </header>

      {profile.summary && (
        <section className="space-y-1">
          <SectionHeading title={labels.summary} variant="modern" accentColor={meta.accentColor} />
          <p className="text-slate-800">{profile.summary}</p>
        </section>
      )}

      {renderOrderedSections(data, 'modern')}
    </article>
  );
}
```

`src/templates/Minimalist.tsx`:
```tsx
import { CVData } from '../types/cv';
import { getCVLabels } from '../data/labels';
import {
  FONT_SCALE_CLASS,
  SPACING_SCALE_CLASS,
  SectionHeading,
  renderOrderedSections,
} from './shared';

export function Minimalist({ data }: { data: CVData }) {
  const { profile, meta } = data;
  const labels = getCVLabels(meta.language);
  const contacts = [
    profile.email,
    profile.phone,
    profile.location,
    ...profile.links.map((l) => l.url || l.label),
  ].filter(Boolean);

  return (
    <article
      className={`font-sans text-slate-900 ${FONT_SCALE_CLASS[meta.fontScale]} ${SPACING_SCALE_CLASS[meta.spacingScale]}`}
    >
      <header className="flex items-start justify-between gap-4 pb-2">
        <div>
          <h1 className="text-[1.8em] font-light tracking-tight text-slate-900">
            {profile.fullName || 'Nama Lengkap'}
          </h1>
          {profile.targetRole && (
            <p className="text-[1.05em] text-slate-500">{profile.targetRole}</p>
          )}
          {contacts.length > 0 && (
            <p className="mt-1 text-[0.9em] text-slate-500">{contacts.join('  ·  ')}</p>
          )}
        </div>
        {profile.showPhoto && profile.photoDataUrl && (
          <img
            src={profile.photoDataUrl}
            alt={`Foto ${profile.fullName || 'Profil'}`}
            className="h-16 w-16 shrink-0 rounded-full object-cover"
          />
        )}
      </header>

      {profile.summary && (
        <section className="space-y-1">
          <SectionHeading
            title={labels.summary}
            variant="minimalist"
            accentColor={meta.accentColor}
          />
          <p className="text-slate-800">{profile.summary}</p>
        </section>
      )}

      {renderOrderedSections(data, 'minimalist')}
    </article>
  );
}
```

`src/templates/TemplateRenderer.tsx`:
```tsx
import { CVData } from '../types/cv';
import { ClassicATS } from './ClassicATS';
import { ModernClean } from './ModernClean';
import { Minimalist } from './Minimalist';

export function TemplateRenderer({ data }: { data: CVData }) {
  switch (data.meta.templateId) {
    case 'modern-clean':
      return <ModernClean data={data} />;
    case 'minimalist':
      return <Minimalist data={data} />;
    case 'classic-ats':
    default:
      return <ClassicATS data={data} />;
  }
}
```

**Step 4: Run test to verify it passes**

Run: `npx vitest run src/__tests__/templates.test.tsx`
Expected: PASS (3 tests passed)

**Step 5: Commit**

```bash
git add src/templates/ src/__tests__/templates.test.tsx
git commit -m "feat: implement ClassicATS, ModernClean, and Minimalist CV templates"
```

---

### Task 6: Structured Editor Forms & Section/Item Reordering

**Files:**
- Create: `src/components/editor/ProfileForm.tsx`
- Create: `src/components/editor/ExperienceForm.tsx`
- Create: `src/components/editor/EducationForm.tsx`
- Create: `src/components/editor/SkillsForm.tsx`
- Create: `src/components/editor/ProjectsForm.tsx`
- Create: `src/components/editor/CertificationsForm.tsx`
- Create: `src/components/editor/EditorPanel.tsx`
- Test: `src/__tests__/editor.test.tsx`

**Step 1: Write the failing test**

`src/__tests__/editor.test.tsx`:
```tsx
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
```

**Step 2: Run test to verify it fails**

Run: `npx vitest run src/__tests__/editor.test.tsx`
Expected: FAIL because `EditorPanel` does not exist yet.

**Step 3: Write minimal implementation**

`src/components/editor/ProfileForm.tsx`:
```tsx
import React from 'react';
import { PersonalProfile, TemplateId } from '../../types/cv';
import { compressProfileImage } from '../../utils/imageCompress';

interface Props {
  profile: PersonalProfile;
  templateId: TemplateId;
  onChange: (next: PersonalProfile) => void;
}

export function ProfileForm({ profile, templateId, onChange }: Props) {
  const update = (patch: Partial<PersonalProfile>) => onChange({ ...profile, ...patch });

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await compressProfileImage(file);
    update({ photoDataUrl: dataUrl, showPhoto: true });
  };

  const addLink = () => {
    update({
      links: [...profile.links, { id: crypto.randomUUID(), label: '', url: '' }],
    });
  };

  return (
    <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 shadow-xs">
      <h2 className="text-base font-semibold text-slate-900">Profil Pribadi</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block text-xs font-medium text-slate-700">
          Nama Lengkap
          <input
            type="text"
            value={profile.fullName}
            onChange={(e) => update({ fullName: e.target.value })}
            className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block text-xs font-medium text-slate-700">
          Posisi / Peran Target
          <input
            type="text"
            value={profile.targetRole}
            onChange={(e) => update({ targetRole: e.target.value })}
            className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block text-xs font-medium text-slate-700">
          Email
          <input
            type="email"
            value={profile.email}
            onChange={(e) => update({ email: e.target.value })}
            className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block text-xs font-medium text-slate-700">
          Nomor Telepon
          <input
            type="text"
            value={profile.phone}
            onChange={(e) => update({ phone: e.target.value })}
            className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block text-xs font-medium text-slate-700 sm:col-span-2">
          Lokasi / Kota
          <input
            type="text"
            value={profile.location}
            onChange={(e) => update({ location: e.target.value })}
            className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
      </div>

      <label className="block text-xs font-medium text-slate-700">
        Ringkasan Singkat (Summary)
        <textarea
          rows={3}
          value={profile.summary}
          onChange={(e) => update({ summary: e.target.value })}
          className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm"
        />
      </label>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-700">Tautan (LinkedIn / GitHub / Portofolio)</span>
          <button
            type="button"
            onClick={addLink}
            className="text-xs font-medium text-blue-600 hover:underline"
          >
            + Tambah Tautan
          </button>
        </div>
        {profile.links.map((lnk, idx) => (
          <div key={lnk.id} className="flex gap-2">
            <input
              type="text"
              placeholder="Label (mis. GitHub)"
              value={lnk.label}
              onChange={(e) => {
                const next = [...profile.links];
                next[idx] = { ...lnk, label: e.target.value };
                update({ links: next });
              }}
              className="w-1/3 rounded border border-slate-300 px-2 py-1 text-sm"
            />
            <input
              type="text"
              placeholder="URL (github.com/username)"
              value={lnk.url}
              onChange={(e) => {
                const next = [...profile.links];
                next[idx] = { ...lnk, url: e.target.value };
                update({ links: next });
              }}
              className="flex-1 rounded border border-slate-300 px-2 py-1 text-sm"
            />
            <button
              type="button"
              onClick={() => update({ links: profile.links.filter((_, i) => i !== idx) })}
              className="text-xs text-red-600 hover:underline"
            >
              Hapus
            </button>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-100 pt-2">
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-xs font-medium text-slate-700">
            Foto Profil (Opsional):
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="ml-2 text-xs"
            />
          </label>
          {profile.photoDataUrl && (
            <label className="flex items-center gap-1.5 text-xs text-slate-700">
              <input
                type="checkbox"
                checked={profile.showPhoto}
                onChange={(e) => update({ showPhoto: e.target.checked })}
              />
              Tampilkan Foto
            </label>
          )}
        </div>
        {templateId === 'classic-ats' && (
          <p className="mt-1 text-[11px] text-amber-700">
            Catatan: Template Classic ATS-Friendly menyembunyikan foto secara otomatis sesuai standar mesin ATS.
          </p>
        )}
      </div>
    </div>
  );
}
```

`src/components/editor/ExperienceForm.tsx`:
```tsx
import { ExperienceItem } from '../../types/cv';
import { moveItem } from '../../utils/reorder';

interface Props {
  items: ExperienceItem[];
  onChange: (next: ExperienceItem[]) => void;
}

export function ExperienceForm({ items, onChange }: Props) {
  const addItem = () => {
    onChange([
      ...items,
      {
        id: crypto.randomUUID(),
        company: '',
        role: '',
        location: '',
        startDate: '',
        endDate: '',
        isCurrent: false,
        highlights: [''],
      },
    ]);
  };

  const updateItem = (idx: number, patch: Partial<ExperienceItem>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={item.id} className="space-y-2 rounded border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">Pengalaman #{idx + 1}</span>
            <div className="flex items-center gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => onChange(moveItem(items, idx, 'up'))}
                disabled={idx === 0}
                className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => onChange(moveItem(items, idx, 'down'))}
                disabled={idx === items.length - 1}
                className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
              >
                ↓
              </button>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                className="text-red-600 hover:underline"
              >
                Hapus
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <label className="block text-xs font-medium text-slate-700">
              Perusahaan / Organisasi
              <input
                type="text"
                value={item.company}
                onChange={(e) => updateItem(idx, { company: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Jabatan / Peran
              <input
                type="text"
                value={item.role}
                onChange={(e) => updateItem(idx, { role: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Mulai (YYYY-MM)
              <input
                type="month"
                value={item.startDate}
                onChange={(e) => updateItem(idx, { startDate: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Selesai (YYYY-MM)
              <input
                type="month"
                disabled={item.isCurrent}
                value={item.endDate}
                onChange={(e) => updateItem(idx, { endDate: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm disabled:bg-slate-100"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Lokasi
              <input
                type="text"
                value={item.location}
                onChange={(e) => updateItem(idx, { location: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="flex items-center gap-2 pt-4 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={item.isCurrent}
                onChange={(e) => updateItem(idx, { isCurrent: e.target.checked })}
              />
              Masih bekerja di sini (Saat ini)
            </label>
          </div>

          <label className="block text-xs font-medium text-slate-700">
            Poin Pencapaian (1 baris = 1 bullet)
            <textarea
              rows={3}
              value={item.highlights.join('\n')}
              onChange={(e) => updateItem(idx, { highlights: e.target.value.split('\n') })}
              className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
            />
          </label>
        </div>
      ))}

      <button
        type="button"
        onClick={addItem}
        className="w-full rounded border border-dashed border-blue-400 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50"
      >
        + Tambah Pengalaman
      </button>
    </div>
  );
}
```

`src/components/editor/EducationForm.tsx`:
```tsx
import { EducationItem } from '../../types/cv';
import { moveItem } from '../../utils/reorder';

interface Props {
  items: EducationItem[];
  onChange: (next: EducationItem[]) => void;
}

export function EducationForm({ items, onChange }: Props) {
  const addItem = () => {
    onChange([
      ...items,
      {
        id: crypto.randomUUID(),
        institution: '',
        degree: '',
        fieldOfStudy: '',
        startDate: '',
        endDate: '',
        gpa: '',
        highlights: [],
      },
    ]);
  };

  const updateItem = (idx: number, patch: Partial<EducationItem>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={item.id} className="space-y-2 rounded border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">Pendidikan #{idx + 1}</span>
            <div className="flex items-center gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => onChange(moveItem(items, idx, 'up'))}
                disabled={idx === 0}
                className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => onChange(moveItem(items, idx, 'down'))}
                disabled={idx === items.length - 1}
                className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
              >
                ↓
              </button>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                className="text-red-600 hover:underline"
              >
                Hapus
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <label className="block text-xs font-medium text-slate-700 sm:col-span-2">
              Institusi / Universitas
              <input
                type="text"
                value={item.institution}
                onChange={(e) => updateItem(idx, { institution: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Jenjang (mis. S1 / D3)
              <input
                type="text"
                value={item.degree}
                onChange={(e) => updateItem(idx, { degree: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Jurusan
              <input
                type="text"
                value={item.fieldOfStudy}
                onChange={(e) => updateItem(idx, { fieldOfStudy: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Mulai (YYYY-MM)
              <input
                type="month"
                value={item.startDate}
                onChange={(e) => updateItem(idx, { startDate: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Selesai (YYYY-MM)
              <input
                type="month"
                value={item.endDate}
                onChange={(e) => updateItem(idx, { endDate: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700 sm:col-span-2">
              IPK / Nilai (Opsional)
              <input
                type="text"
                value={item.gpa || ''}
                onChange={(e) => updateItem(idx, { gpa: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
          </div>

          <label className="block text-xs font-medium text-slate-700">
            Prestasi / Aktivitas Relevan (1 baris = 1 bullet)
            <textarea
              rows={2}
              value={item.highlights.join('\n')}
              onChange={(e) => updateItem(idx, { highlights: e.target.value.split('\n') })}
              className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
            />
          </label>
        </div>
      ))}

      <button
        type="button"
        onClick={addItem}
        className="w-full rounded border border-dashed border-blue-400 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50"
      >
        + Tambah Pendidikan
      </button>
    </div>
  );
}
```

`src/components/editor/SkillsForm.tsx`:
```tsx
import { SkillGroup } from '../../types/cv';
import { moveItem } from '../../utils/reorder';

interface Props {
  items: SkillGroup[];
  onChange: (next: SkillGroup[]) => void;
}

export function SkillsForm({ items, onChange }: Props) {
  const addGroup = () => {
    onChange([...items, { id: crypto.randomUUID(), category: '', items: [] }]);
  };

  const updateGroup = (idx: number, patch: Partial<SkillGroup>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {items.map((grp, idx) => (
        <div key={grp.id} className="space-y-2 rounded border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">Kelompok Keahlian #{idx + 1}</span>
            <div className="flex items-center gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => onChange(moveItem(items, idx, 'up'))}
                disabled={idx === 0}
                className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => onChange(moveItem(items, idx, 'down'))}
                disabled={idx === items.length - 1}
                className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
              >
                ↓
              </button>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                className="text-red-600 hover:underline"
              >
                Hapus
              </button>
            </div>
          </div>

          <label className="block text-xs font-medium text-slate-700">
            Kategori (mis. Technical Skills, Tools, Languages)
            <input
              type="text"
              value={grp.category}
              onChange={(e) => updateGroup(idx, { category: e.target.value })}
              className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
            />
          </label>
          <label className="block text-xs font-medium text-slate-700">
            Daftar Keahlian (pisahkan dengan koma)
            <input
              type="text"
              value={grp.items.join(', ')}
              onChange={(e) =>
                updateGroup(idx, {
                  items: e.target.value.split(',').map((s) => s.trim()),
                })
              }
              className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
            />
          </label>
        </div>
      ))}

      <button
        type="button"
        onClick={addGroup}
        className="w-full rounded border border-dashed border-blue-400 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50"
      >
        + Tambah Kelompok Keahlian
      </button>
    </div>
  );
}
```

`src/components/editor/ProjectsForm.tsx`:
```tsx
import { ProjectItem } from '../../types/cv';
import { moveItem } from '../../utils/reorder';

interface Props {
  items: ProjectItem[];
  onChange: (next: ProjectItem[]) => void;
}

export function ProjectsForm({ items, onChange }: Props) {
  const addItem = () => {
    onChange([
      ...items,
      {
        id: crypto.randomUUID(),
        name: '',
        role: '',
        year: '',
        url: '',
        description: '',
        highlights: [],
      },
    ]);
  };

  const updateItem = (idx: number, patch: Partial<ProjectItem>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {items.map((prj, idx) => (
        <div key={prj.id} className="space-y-2 rounded border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">Proyek #{idx + 1}</span>
            <div className="flex items-center gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => onChange(moveItem(items, idx, 'up'))}
                disabled={idx === 0}
                className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => onChange(moveItem(items, idx, 'down'))}
                disabled={idx === items.length - 1}
                className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
              >
                ↓
              </button>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                className="text-red-600 hover:underline"
              >
                Hapus
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <label className="block text-xs font-medium text-slate-700">
              Nama Proyek
              <input
                type="text"
                value={prj.name}
                onChange={(e) => updateItem(idx, { name: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Peran
              <input
                type="text"
                value={prj.role}
                onChange={(e) => updateItem(idx, { role: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Tahun
              <input
                type="text"
                value={prj.year}
                onChange={(e) => updateItem(idx, { year: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Tautan / Repo (Opsional)
              <input
                type="text"
                value={prj.url || ''}
                onChange={(e) => updateItem(idx, { url: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
          </div>
          <label className="block text-xs font-medium text-slate-700">
            Deskripsi Singkat
            <input
              type="text"
              value={prj.description}
              onChange={(e) => updateItem(idx, { description: e.target.value })}
              className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
            />
          </label>
          <label className="block text-xs font-medium text-slate-700">
            Poin Hasil / Dampak (1 baris = 1 bullet)
            <textarea
              rows={2}
              value={prj.highlights.join('\n')}
              onChange={(e) => updateItem(idx, { highlights: e.target.value.split('\n') })}
              className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
            />
          </label>
        </div>
      ))}

      <button
        type="button"
        onClick={addItem}
        className="w-full rounded border border-dashed border-blue-400 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50"
      >
        + Tambah Proyek
      </button>
    </div>
  );
}
```

`src/components/editor/CertificationsForm.tsx`:
```tsx
import { CertificationItem } from '../../types/cv';
import { moveItem } from '../../utils/reorder';

interface Props {
  items: CertificationItem[];
  onChange: (next: CertificationItem[]) => void;
}

export function CertificationsForm({ items, onChange }: Props) {
  const addItem = () => {
    onChange([
      ...items,
      { id: crypto.randomUUID(), name: '', issuer: '', year: '', credentialUrl: '' },
    ]);
  };

  const updateItem = (idx: number, patch: Partial<CertificationItem>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {items.map((crt, idx) => (
        <div key={crt.id} className="space-y-2 rounded border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">Sertifikasi #{idx + 1}</span>
            <div className="flex items-center gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => onChange(moveItem(items, idx, 'up'))}
                disabled={idx === 0}
                className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => onChange(moveItem(items, idx, 'down'))}
                disabled={idx === items.length - 1}
                className="rounded border border-slate-300 px-1.5 py-0.5 disabled:opacity-40"
              >
                ↓
              </button>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                className="text-red-600 hover:underline"
              >
                Hapus
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <label className="block text-xs font-medium text-slate-700">
              Nama Sertifikasi
              <input
                type="text"
                value={crt.name}
                onChange={(e) => updateItem(idx, { name: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Penerbit
              <input
                type="text"
                value={crt.issuer}
                onChange={(e) => updateItem(idx, { issuer: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Tahun
              <input
                type="text"
                value={crt.year}
                onChange={(e) => updateItem(idx, { year: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              URL Kredensial (Opsional)
              <input
                type="text"
                value={crt.credentialUrl || ''}
                onChange={(e) => updateItem(idx, { credentialUrl: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm"
              />
            </label>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addItem}
        className="w-full rounded border border-dashed border-blue-400 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50"
      >
        + Tambah Sertifikasi
      </button>
    </div>
  );
}
```

`src/components/editor/EditorPanel.tsx`:
```tsx
import React from 'react';
import { CVData, SectionKey } from '../../types/cv';
import { ProfileForm } from './ProfileForm';
import { ExperienceForm } from './ExperienceForm';
import { EducationForm } from './EducationForm';
import { SkillsForm } from './SkillsForm';
import { ProjectsForm } from './ProjectsForm';
import { CertificationsForm } from './CertificationsForm';

const SECTION_TITLES: Record<SectionKey, string> = {
  experience: 'Pengalaman Kerja & Organisasi',
  education: 'Pendidikan',
  skills: 'Keahlian (Skills)',
  projects: 'Proyek',
  certifications: 'Sertifikasi',
};

interface Props {
  cv: CVData;
  setCV: React.Dispatch<React.SetStateAction<CVData>>;
  onMoveSection: (index: number, direction: 'up' | 'down') => void;
}

export function EditorPanel({ cv, setCV, onMoveSection }: Props) {
  const renderSectionBody = (key: SectionKey) => {
    switch (key) {
      case 'experience':
        return (
          <ExperienceForm
            items={cv.experiences}
            onChange={(experiences) => setCV((prev) => ({ ...prev, experiences }))}
          />
        );
      case 'education':
        return (
          <EducationForm
            items={cv.educations}
            onChange={(educations) => setCV((prev) => ({ ...prev, educations }))}
          />
        );
      case 'skills':
        return (
          <SkillsForm
            items={cv.skillGroups}
            onChange={(skillGroups) => setCV((prev) => ({ ...prev, skillGroups }))}
          />
        );
      case 'projects':
        return (
          <ProjectsForm
            items={cv.projects}
            onChange={(projects) => setCV((prev) => ({ ...prev, projects }))}
          />
        );
      case 'certifications':
        return (
          <CertificationsForm
            items={cv.certifications}
            onChange={(certifications) => setCV((prev) => ({ ...prev, certifications }))}
          />
        );
    }
  };

  return (
    <div className="space-y-4">
      <ProfileForm
        profile={cv.profile}
        templateId={cv.meta.templateId}
        onChange={(profile) => setCV((prev) => ({ ...prev, profile }))}
      />

      {cv.meta.sectionOrder.map((key, idx) => (
        <section
          key={key}
          className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 shadow-xs"
        >
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <h2 className="text-base font-semibold text-slate-900">{SECTION_TITLES[key]}</h2>
            <div className="flex items-center gap-1 text-xs">
              <button
                type="button"
                title="Pindah section ke atas"
                onClick={() => onMoveSection(idx, 'up')}
                disabled={idx === 0}
                className="rounded border border-slate-300 px-2 py-0.5 disabled:opacity-40"
              >
                ↑ Section
              </button>
              <button
                type="button"
                title="Pindah section ke bawah"
                onClick={() => onMoveSection(idx, 'down')}
                disabled={idx === cv.meta.sectionOrder.length - 1}
                className="rounded border border-slate-300 px-2 py-0.5 disabled:opacity-40"
              >
                ↓ Section
              </button>
            </div>
          </div>
          {renderSectionBody(key)}
        </section>
      ))}
    </div>
  );
}
```

**Step 4: Run test to verify it passes**

Run: `npx vitest run src/__tests__/editor.test.tsx`
Expected: PASS (1 test passed)

**Step 5: Commit**

```bash
git add src/components/editor/ src/__tests__/editor.test.tsx
git commit -m "feat: add structured CV editor forms with section and item reordering"
```

---

### Task 7: Top Toolbar, Responsive Preview Pane, Print Stylesheet, & Full App Integration

**Files:**
- Create: `src/styles/print.css`
- Create: `src/components/layout/TopToolbar.tsx`
- Create: `src/components/preview/PreviewPane.tsx`
- Modify: `src/index.css`
- Modify: `src/App.tsx`
- Modify: `src/__tests__/smoke.test.tsx`

**Step 1: Write the failing end-to-end integration test**

Update `src/__tests__/smoke.test.tsx`:
```tsx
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
```

**Step 2: Run test to verify it fails**

Run: `npx vitest run src/__tests__/smoke.test.tsx`
Expected: FAIL because `App.tsx` does not yet render `EditorPanel`, `TopToolbar`, and `PreviewPane`.

**Step 3: Write `print.css`, `TopToolbar`, `PreviewPane`, and wire `App.tsx`**

`src/styles/print.css`:
```css
.cv-keep-together {
  break-inside: avoid;
  page-break-inside: avoid;
}

@media print {
  @page {
    margin: 12mm;
  }

  body {
    background: #ffffff !important;
  }

  .no-print {
    display: none !important;
  }

  .print-container {
    padding: 0 !important;
    margin: 0 !important;
    box-shadow: none !important;
    border: none !important;
    width: 100% !important;
    max-width: none !important;
    min-height: 0 !important;
  }
}
```

Update `src/index.css`:
```css
@import "tailwindcss";
@import "./styles/print.css";
```

`src/components/layout/TopToolbar.tsx`:
```tsx
import React, { useRef } from 'react';
import {
  CVData,
  CVLanguage,
  CVMeta,
  FontScale,
  PaperSize,
  SpacingScale,
  TemplateId,
} from '../../types/cv';
import { downloadCVJson, parseCVJson } from '../../utils/jsonIO';
import { triggerPrintPDF } from '../../utils/printPDF';

interface Props {
  cv: CVData;
  updateMeta: (patch: Partial<CVMeta>) => void;
  onImportCV: (data: CVData) => void;
  onImportError: (msg: string) => void;
  onLoadSample: () => void;
  onResetEmpty: () => void;
}

export function TopToolbar({
  cv,
  updateMeta,
  onImportCV,
  onImportError,
  onLoadSample,
  onResetEmpty,
}: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = parseCVJson(text);
    if (res.ok) {
      onImportCV(res.data);
    } else {
      onImportError(res.error);
    }
    e.target.value = '';
  };

  return (
    <header className="no-print sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900">CV ATS Maker</h1>
          <p className="text-xs text-slate-500">Auto-save lokal aktif • Siap cetak PDF ramah ATS</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <label className="flex items-center gap-1 font-medium text-slate-700">
            Template
            <select
              aria-label="Template CV"
              value={cv.meta.templateId}
              onChange={(e) => updateMeta({ templateId: e.target.value as TemplateId })}
              className="rounded border border-slate-300 bg-white px-2 py-1"
            >
              <option value="classic-ats">Classic ATS-Friendly</option>
              <option value="modern-clean">Modern Clean</option>
              <option value="minimalist">Minimalist</option>
            </select>
          </label>

          <label className="flex items-center gap-1 font-medium text-slate-700">
            Bahasa CV
            <select
              aria-label="Bahasa CV"
              value={cv.meta.language}
              onChange={(e) => updateMeta({ language: e.target.value as CVLanguage })}
              className="rounded border border-slate-300 bg-white px-2 py-1"
            >
              <option value="id">Indonesia (ID)</option>
              <option value="en">English (EN)</option>
            </select>
          </label>

          <label className="flex items-center gap-1 font-medium text-slate-700">
            Kertas
            <select
              aria-label="Ukuran Kertas"
              value={cv.meta.paperSize}
              onChange={(e) => updateMeta({ paperSize: e.target.value as PaperSize })}
              className="rounded border border-slate-300 bg-white px-2 py-1"
            >
              <option value="a4">A4</option>
              <option value="letter">Letter</option>
            </select>
          </label>

          <label className="flex items-center gap-1 font-medium text-slate-700">
            Font
            <select
              aria-label="Ukuran Font"
              value={cv.meta.fontScale}
              onChange={(e) => updateMeta({ fontScale: e.target.value as FontScale })}
              className="rounded border border-slate-300 bg-white px-2 py-1"
            >
              <option value="sm">Kecil</option>
              <option value="md">Normal</option>
              <option value="lg">Besar</option>
            </select>
          </label>

          <label className="flex items-center gap-1 font-medium text-slate-700">
            Spasi
            <select
              aria-label="Ukuran Spasi"
              value={cv.meta.spacingScale}
              onChange={(e) => updateMeta({ spacingScale: e.target.value as SpacingScale })}
              className="rounded border border-slate-300 bg-white px-2 py-1"
            >
              <option value="compact">Rapat</option>
              <option value="normal">Normal</option>
              <option value="relaxed">Lega</option>
            </select>
          </label>

          <label className="flex items-center gap-1 font-medium text-slate-700">
            Warna
            <input
              aria-label="Warna Aksen"
              type="color"
              value={cv.meta.accentColor}
              onChange={(e) => updateMeta({ accentColor: e.target.value })}
              className="h-6 w-7 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={onLoadSample}
            className="rounded border border-slate-300 px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50"
          >
            Contoh Data
          </button>
          <button
            type="button"
            onClick={onResetEmpty}
            className="rounded border border-slate-300 px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50"
          >
            Reset
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded border border-slate-300 px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50"
          >
            Impor JSON
          </button>
          <button
            type="button"
            onClick={() => downloadCVJson(cv)}
            className="rounded border border-slate-300 px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50"
          >
            Simpan JSON
          </button>
          <button
            type="button"
            onClick={() => triggerPrintPDF(cv.profile.fullName, cv.profile.targetRole)}
            className="rounded bg-blue-600 px-3.5 py-1.5 font-semibold text-white hover:bg-blue-700"
          >
            Unduh PDF
          </button>
        </div>
      </div>
    </header>
  );
}
```

`src/components/preview/PreviewPane.tsx`:
```tsx
import { CVData } from '../../types/cv';
import { TemplateRenderer } from '../../templates/TemplateRenderer';

export function PreviewPane({ data }: { data: CVData }) {
  const paperDimensions =
    data.meta.paperSize === 'letter'
      ? 'w-full max-w-[215.9mm] min-h-[279.4mm]'
      : 'w-full max-w-[210mm] min-h-[297mm]';

  return (
    <div className="flex justify-center">
      <div
        data-testid="cv-preview-sheet"
        className={`print-container bg-white p-8 shadow-md ring-1 ring-slate-200 sm:p-10 ${paperDimensions}`}
      >
        <TemplateRenderer data={data} />
      </div>
    </div>
  );
}
```

`src/App.tsx`:
```tsx
import { useState } from 'react';
import { useCVState } from './hooks/useCVState';
import { TopToolbar } from './components/layout/TopToolbar';
import { EditorPanel } from './components/editor/EditorPanel';
import { PreviewPane } from './components/preview/PreviewPane';

export default function App() {
  const {
    cv,
    setCV,
    saveError,
    updateMeta,
    moveSection,
    replaceCV,
    resetToEmpty,
    loadSample,
  } = useCVState();
  const [alertMsg, setAlertMsg] = useState<string | null>(null);
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');

  const handleLoadSample = () => {
    if (window.confirm('Muat contoh data CV? Perubahan saat ini akan diganti.')) {
      loadSample();
    }
  };

  const handleReset = () => {
    if (window.confirm('Kosongkan seluruh isi CV?')) {
      resetToEmpty();
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <TopToolbar
        cv={cv}
        updateMeta={updateMeta}
        onImportCV={(data) => {
          replaceCV(data);
          setAlertMsg(null);
        }}
        onImportError={(msg) => setAlertMsg(msg)}
        onLoadSample={handleLoadSample}
        onResetEmpty={handleReset}
      />

      {(alertMsg || saveError) && (
        <div
          role="alert"
          className="no-print mx-auto mt-3 max-w-[1440px] rounded border border-red-300 bg-red-50 px-4 py-2 text-xs text-red-800"
        >
          {alertMsg || saveError}
        </div>
      )}

      {/* Mobile Mode Switcher */}
      <div className="no-print sticky top-[61px] z-10 flex border-b border-slate-200 bg-white lg:hidden">
        <button
          type="button"
          onClick={() => setMobileTab('edit')}
          className={`flex-1 py-2 text-xs font-semibold ${
            mobileTab === 'edit' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-600'
          }`}
        >
          Edit Form
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('preview')}
          className={`flex-1 py-2 text-xs font-semibold ${
            mobileTab === 'preview'
              ? 'border-b-2 border-blue-600 text-blue-600'
              : 'text-slate-600'
          }`}
        >
          Live Preview
        </button>
      </div>

      <main className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 p-4 lg:grid-cols-12">
        <div
          className={`no-print lg:col-span-5 ${
            mobileTab === 'preview' ? 'hidden lg:block' : 'block'
          }`}
        >
          <EditorPanel cv={cv} setCV={setCV} onMoveSection={moveSection} />
        </div>

        <div
          className={`lg:col-span-7 ${
            mobileTab === 'edit' ? 'hidden lg:block' : 'block'
          } print:block!`}
        >
          <div className="lg:sticky lg:top-20">
            <PreviewPane data={cv} />
          </div>
        </div>
      </main>
    </div>
  );
}
```

**Step 4: Run full test suite & production build to verify everything passes**

Run: `npm test && npm run build`
Expected:
- All Vitest test suites PASS (`data`, `utils`, `useCVState`, `templates`, `editor`, `smoke`)
- `tsc -b && vite build` succeeds with zero TypeScript or bundling errors.

**Step 5: Commit**

```bash
git add src/
git commit -m "feat: integrate TopToolbar, PreviewPane, print styles, and responsive split-screen layout"
```
