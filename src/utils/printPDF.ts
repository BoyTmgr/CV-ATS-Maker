import { PaperSize } from '../types/cv';

const PRINT_PAGE_STYLE_ID = 'cv-print-page-size';

export function buildPrintFilename(fullName: string, targetRole: string): string {
  const clean = [fullName, targetRole]
    .map((part) => part.trim().replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, ''))
    .filter(Boolean)
    .join('_');
  return clean ? `CV_${clean}` : 'CV_ATS_Maker';
}

function applyPrintPageSize(paperSize: PaperSize): void {
  let styleEl = document.getElementById(PRINT_PAGE_STYLE_ID) as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = PRINT_PAGE_STYLE_ID;
    document.head.appendChild(styleEl);
  }
  const pageSizeValue = paperSize === 'letter' ? 'letter' : 'A4';
  styleEl.textContent = `@page { size: ${pageSizeValue}; margin: 12mm; }`;
}

export function triggerPrintPDF(
  fullName: string,
  targetRole: string,
  paperSize: PaperSize = 'a4'
): void {
  applyPrintPageSize(paperSize);
  const previousTitle = document.title;
  document.title = buildPrintFilename(fullName, targetRole);
  window.print();
  document.title = previousTitle;
}
