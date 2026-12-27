<div align="center">

# CV ATS Maker

**A privacy-first, real-time ATS-friendly CV & Resume Builder built for high school/vocational (SMA/SMK) students, university students, fresh graduates, and job seekers.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-2563eb?style=for-the-badge&logo=github&logoColor=white)](https://boytmgr.github.io/CV-ATS-Maker/)
[![Deploy to GitHub Pages](https://github.com/BoyTmgr/CV-ATS-Maker/actions/workflows/deploy.yml/badge.svg)](https://github.com/BoyTmgr/CV-ATS-Maker/actions/workflows/deploy.yml)

![React 19](https://img.shields.io/badge/React-19.0-61dafb?style=flat-square&logo=react&logoColor=0f172a)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Vite 6](https://img.shields.io/badge/Vite-6.1-646cff?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-3.0-6e9f18?style=flat-square&logo=vitest&logoColor=white)

</div>

---

## Why CV ATS Maker?

Most free online resume builders fall into two traps: either they force users to sign up and pay before downloading, or they export PDFs by rasterizing an HTML canvas into a flat image—making the text unreadable to **Applicant Tracking Systems (ATS)** and breaking clickable links.

**CV ATS Maker** solves this with a **100% client-side, single-source architecture**:
- **True Selectable-Text PDFs:** Uses browser-native `@media print` stylesheets bound directly to the live preview DOM, guaranteeing 1:1 fidelity with crisp vector typography, clickable hyperlinks, and clean ATS text extraction.
- **Zero-Backend Privacy:** All personal data stays strictly in your browser (`localStorage` + `.json` backups)—no accounts, tracking, or servers.
- **Built for Active Students & Graduates Alike:** Supports active enrollment status, expected graduation dates, semester & relevant coursework, campus organizations/committees, and honors/awards alongside professional work & internship history.

---

## Key Features

### ATS-First Native PDF & 3 Single-Source Templates
- **Classic ATS-Friendly:** Traditional single-column serif layout designed for strict ATS parsers (automatically hides profile photos to adhere to ATS best practices).
- **Modern Clean:** Contemporary sans-serif layout with customizable accent colors and optional profile photo.
- **Minimalist:** Clean, whitespace-focused layout with refined typography and optional circular photo.
- **Automatic Empty-Section Hiding:** Any unpopulated section (e.g., *Work Experience* for students applying to campus committees) is omitted cleanly from both live preview and PDF output.

### High School (SMA/SMK), University Student & Graduate Support
- **3 Audience Profile Modes (`SMA / SMK`, `Mahasiswa`, `Profesional`):** Switching modes adapts section headings (e.g., *Pengalaman Kerja, PKL & Magang*, *Organisasi, Ekstrakurikuler & Kepanitiaan*, *Sertifikasi & Pelatihan*), contextual form placeholders, and recommended section order without erasing user input.
- **Smart Per-Item Education Formatting:** Supports both **Nilai Rata-Rata / Average Score** (scale 100 for SMA/SMK/MA) and **IPK / GPA** (scale 4.00 for university), plus **Mata Pelajaran / Kompetensi Relevan** vs **Mata Kuliah Relevan**, active student/pupil status, expected graduation, and class/semester details.
- **5 Curated Sample Presets:** Includes **Lulusan SMK - Melamar Kerja / PKL**, **Siswa / Lulusan SMA - Beasiswa, OSIS & Part-time**, **Mahasiswa - Daftar Magang**, **Mahasiswa - Organisasi / Kepanitiaan**, and **Fresh Graduate / Pencari Kerja**.
- **ATS Readiness Checklist & Collapsible Editor:** Live checklist tracking essential ATS items plus collapsible section accordions with item badges and `↑`/`↓` reordering.

### Typography, Language & Layout Controls
- **8 Curated ATS-Safe Fonts:** *Template Default*, *Inter*, *Roboto*, *Arial*, *Calibri*, *Georgia*, *Times New Roman*, and *Merriweather* (with Google Fonts preloaded for web consistency).
- **Fine-Grained Controls:** Font scale (`sm` / `md` / `lg`), section spacing (`compact` / `normal` / `relaxed`), paper size (`A4` / `Letter`), and customizable accent color.
- **Bilingual CV Labels (`ID` / `EN`):** Switch all section headings, date month abbreviations, `GPA`/`IPK`, `Present`/`Saat ini`, and `Expected`/`Perkiraan` labels instantaneously.

### Active Hyperlinks & XSS Sanitization
- **Clickable PDF & Preview Links:** Email (`mailto:`), profile links (LinkedIn, GitHub, Portfolio), project URLs, and certification credentials render as native clickable `<a>` links preserved in exported PDFs.
- **URL vs Short Label Toggle:** Choose between displaying full URLs (print-friendly) or concise labels (*LinkedIn*, *GitHub*, *Lihat Proyek* / *View Project*, *Lihat Kredensial* / *View Credential*).
- **Inline Markdown Links:** Embed `[text](https://example.com)` links inside the profile summary, project/award descriptions, and bullet points, backed by strict URL scheme sanitization blocking unsafe protocols (`javascript:`, `data:`, etc.).

### Local-First Persistence & Media Optimization
- **0ms Live Preview + 400ms Debounced Auto-Save:** Keystrokes update the live sheet instantaneously while persisting safely to `localStorage` with storage-quota error handling.
- **Backward-Compatible JSON Import/Export:** Export `.json` backups anytime and re-import older schemas seamlessly (automatically normalizing legacy drafts).
- **Client-Side Photo Compression:** Automatically resizes and compresses uploaded profile photos via HTML5 Canvas (`max 300px`, JPEG 0.8) so `localStorage` stays fast and lightweight.

---

## Architecture

```mermaid
flowchart LR
    Toolbar["TopToolbar (Presets, Style, JSON I/O, Print)"] --> State["useCVState Hook (0ms UI + 400ms LocalStorage)"]
    Editor["EditorPanel (Structured Forms & Reorder)"] --> State
    State --> Preview["PreviewPane / TemplateRenderer"]
    Preview --> Templates["ClassicATS / ModernClean / Minimalist"]
    Templates --> Print["@media print -> Selectable-Text PDF"]
    State --> JsonIO["jsonIO (Schema Validation & Normalization)"]
```

### Engineering Highlights
- **Test-Driven Development (TDD):** Built test-first with **6 Vitest test suites (44 unit & integration tests)** covering data schemas, high-school/university smart formatting, bilingual labels, URL sanitization, `useCVState` debounce timers, template rendering, editor interactions, and full end-to-end app integration.
- **Schema Normalization:** `parseCVJson` gracefully upgrades legacy `localStorage` drafts and `.json` exports missing newer fields (`fontFamily`, `linkDisplayMode`, `organizations`, `awards`, or updated `sectionOrder` keys).
- **Consistent Two-Tier Studio UI:** Clean separation between primary document/export actions and grouped formatting controls, paired with responsive desktop split-screen and mobile tab switching.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React `19.0` + TypeScript `~5.7.2` |
| Build Tool | Vite `^6.1.0` |
| Styling | Tailwind CSS `^4.0.6` (`@tailwindcss/vite`) + custom `@media print` CSS |
| Icons | Lucide React `^0.475.0` |
| Testing | Vitest `^3.0.5`, React Testing Library `^16.2.0`, `@testing-library/user-event`, `jsdom` |
| CI/CD | GitHub Actions → GitHub Pages (`actions/deploy-pages@v4`) |

---

## Project Structure

```text
.
├── .github/workflows/
│   └── deploy.yml                  # Automated test, build & GitHub Pages deployment
├── index.html                      # Entry HTML & Google Fonts preloads
├── vite.config.ts                  # Vite & Vitest configuration (dynamic base path)
└── src/
    ├── App.tsx                     # Responsive split-screen layout & mobile tab switcher
    ├── index.css                   # Tailwind CSS v4 entry + print styles import
    ├── main.tsx                    # React 19 root mount
    ├── types/cv.ts                 # Strict TypeScript schema for CVData & CVMeta
    ├── hooks/useCVState.ts         # Centralized state & 400ms debounced localStorage
    ├── data/
    │   ├── defaultCV.ts            # Empty starter schema
    │   ├── fonts.ts                # Curated ATS-friendly font stacks
    │   ├── labels.ts               # Bilingual ID/EN section & metadata labels
    │   ├── sampleCV.ts             # Fresh graduate sample CV
    │   └── samplePresets.ts        # Student Internship, Student Org & Graduate presets
    ├── utils/
    │   ├── formatDate.ts           # Bilingual date & expected graduation formatting
    │   ├── imageCompress.ts        # Canvas-based profile photo compression
    │   ├── jsonIO.ts               # JSON export, validation & legacy normalization
    │   ├── links.ts                # URL/email normalization & inline Markdown parser
    │   ├── printPDF.ts             # Sanitized PDF filename & native print trigger
    │   └── reorder.ts              # Immutable array move helper
    ├── templates/
    │   ├── shared.tsx              # Shared section renderer, RichText & ContactLine
    │   ├── ClassicATS.tsx          # Classic serif ATS template
    │   ├── ModernClean.tsx         # Modern sans-serif template with accent & photo
    │   ├── Minimalist.tsx          # Minimalist whitespace template
    │   └── TemplateRenderer.tsx    # Dynamic template switcher
    ├── components/
    │   ├── layout/TopToolbar.tsx   # Two-tier studio toolbar & formatting ribbon
    │   ├── preview/PreviewPane.tsx # Real-time A4/Letter preview container
    │   └── editor/                 # Profile, Experience, Orgs, Education, Skills, Projects, Awards, Certs
    ├── styles/print.css            # Native @media print rules & link styling
    └── __tests__/                  # 6 Vitest unit & integration test suites
```

---

## Getting Started

### Prerequisites
- **Node.js** `>= 20` (tested on Node `22` / `24`) and **npm**

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/BoyTmgr/CV-ATS-Maker.git
cd CV-ATS-Maker

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

> **Windows PowerShell note:** If PowerShell blocks `npm.ps1` due to execution policy, use `npm.cmd run dev` (and `npm.cmd test` / `npm.cmd run build`) or run `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`.

### Testing & Production Build

```bash
# Run all 6 Vitest suites (44 tests)
npm test

# Type-check with TypeScript and build production bundle
npm run build
```

---

## Deployment (GitHub Pages)

This repository includes an automated CI/CD pipeline in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) that runs on every push to `main`:

1. Installs dependencies (`npm ci`)
2. Runs the full test suite (`npm test`)
3. Builds the static bundle with `VITE_BASE_PATH=/CV-ATS-Maker/`
4. Publishes `./dist` to GitHub Pages

To enable it on a fork or fresh repository, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**. Once deployed, the app is live at:

**https://boytmgr.github.io/CV-ATS-Maker/**
