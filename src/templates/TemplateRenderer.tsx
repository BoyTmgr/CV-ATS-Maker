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
