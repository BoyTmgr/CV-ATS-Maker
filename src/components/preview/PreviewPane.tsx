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
