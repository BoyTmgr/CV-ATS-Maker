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
