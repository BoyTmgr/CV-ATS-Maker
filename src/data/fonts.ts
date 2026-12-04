import { FontFamily } from '../types/cv';

export interface FontOption {
  id: FontFamily;
  label: string;
  cssFamily?: string;
}

export const FONT_OPTIONS: readonly FontOption[] = [
  { id: 'default', label: 'Bawaan Template' },
  {
    id: 'inter',
    label: 'Inter (Modern Sans)',
    cssFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
  },
  {
    id: 'roboto',
    label: 'Roboto (Clean Sans)',
    cssFamily: "'Roboto', Arial, Helvetica, sans-serif",
  },
  {
    id: 'arial',
    label: 'Arial (ATS Classic Sans)',
    cssFamily: 'Arial, Helvetica, sans-serif',
  },
  {
    id: 'calibri',
    label: 'Calibri (Corporate Sans)',
    cssFamily: "'Calibri', 'Carlito', 'Segoe UI', Arial, sans-serif",
  },
  {
    id: 'georgia',
    label: 'Georgia (Classic Serif)',
    cssFamily: "Georgia, Cambria, 'Times New Roman', serif",
  },
  {
    id: 'times',
    label: 'Times New Roman (Formal Serif)',
    cssFamily: "'Times New Roman', Times, Georgia, serif",
  },
  {
    id: 'merriweather',
    label: 'Merriweather (Editorial Serif)',
    cssFamily: "'Merriweather', Georgia, serif",
  },
];

export function isValidFontFamily(value: unknown): value is FontFamily {
  return typeof value === 'string' && FONT_OPTIONS.some((font) => font.id === value);
}

export function getFontCssFamily(fontFamily?: FontFamily): string | undefined {
  if (!fontFamily || fontFamily === 'default') return undefined;
  return FONT_OPTIONS.find((font) => font.id === fontFamily)?.cssFamily;
}
