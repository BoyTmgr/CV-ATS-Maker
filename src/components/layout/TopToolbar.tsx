import React, { useRef } from 'react';
import { Download, FileText, Printer, RotateCcw, Upload } from 'lucide-react';
import {
  CVData,
  CVLanguage,
  CVMeta,
  FontFamily,
  FontScale,
  LinkDisplayMode,
  PaperSize,
  SpacingScale,
  TemplateId,
} from '../../types/cv';
import { FONT_OPTIONS } from '../../data/fonts';
import { SAMPLE_PRESETS, SamplePresetId } from '../../data/samplePresets';
import { downloadCVJson, parseCVJson } from '../../utils/jsonIO';
import { triggerPrintPDF } from '../../utils/printPDF';

interface Props {
  cv: CVData;
  updateMeta: (patch: Partial<CVMeta>) => void;
  onImportCV: (data: CVData) => void;
  onImportError: (msg: string) => void;
  onExportJson?: () => void;
  onLoadSample: (presetId: SamplePresetId) => void;
  onResetEmpty: () => void;
}

const SELECT_CLASS =
  'h-8 rounded-md border border-slate-200 bg-white px-2 text-xs text-slate-800 shadow-2xs hover:border-slate-300 focus:border-blue-500 focus:outline-none';

const LABEL_CLASS = 'flex items-center gap-1.5 text-[11px] font-medium text-slate-600';

const SECONDARY_BTN_CLASS =
  'inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50';

export function TopToolbar({
  cv,
  updateMeta,
  onImportCV,
  onImportError,
  onExportJson,
  onLoadSample,
  onResetEmpty,
}: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const highSchoolPresets = SAMPLE_PRESETS.filter((p) => p.group === 'high-school');
  const higherEdPresets = SAMPLE_PRESETS.filter((p) => p.group === 'higher-ed');
  const supportsAccentColor = cv.meta.templateId === 'modern-clean';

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

  const handleExportJson = () => {
    downloadCVJson(cv);
    onExportJson?.();
  };

  return (
    <header className="no-print border-b border-slate-200 bg-white/95 backdrop-blur-xs lg:sticky lg:top-0 lg:z-20">
      {/* Tier 1: Brand & File/Export Actions */}
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white shadow-2xs">
            <FileText className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-base leading-tight font-bold tracking-tight text-slate-900">
              CV ATS Maker
            </h1>
            <p className="inline-flex items-center gap-1.5 text-[11px] text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Auto-save lokal aktif • SMA/SMK, Mahasiswa &amp; Kerja
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Contoh CV"
            value=""
            onChange={(e) => {
              if (e.target.value) {
                onLoadSample(e.target.value as SamplePresetId);
              }
            }}
            className="h-8 rounded-md border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-100 focus:border-blue-500 focus:bg-white focus:outline-none"
          >
            <option value="">Contoh CV...</option>
            <optgroup label="Pelajar &amp; Lulusan SMA / SMK">
              {highSchoolPresets.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="Mahasiswa &amp; Lulusan Kuliah">
              {higherEdPresets.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.label}
                </option>
              ))}
            </optgroup>
          </select>

          <div className="hidden h-5 w-px bg-slate-200 sm:block" aria-hidden="true" />

          <div className="flex flex-wrap items-center gap-1.5">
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
              className={SECONDARY_BTN_CLASS}
            >
              <Upload className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              Impor JSON
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className={SECONDARY_BTN_CLASS}
            >
              <Download className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              Simpan JSON
            </button>
            <button
              type="button"
              onClick={onResetEmpty}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              triggerPrintPDF(cv.profile.fullName, cv.profile.targetRole, cv.meta.paperSize)
            }
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-blue-600 px-3.5 text-xs font-semibold text-white shadow-xs hover:bg-blue-700"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Unduh PDF
          </button>
        </div>
      </div>

      {/* Tier 2: Formatting & Style Ribbon */}
      <div className="border-t border-slate-100 bg-slate-50/80">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2">
          {/* Group 1: Layout & Language */}
          <div className="flex flex-wrap items-center gap-2.5">
            <label className={LABEL_CLASS}>
              <span>Template</span>
              <select
                aria-label="Template CV"
                value={cv.meta.templateId}
                onChange={(e) => updateMeta({ templateId: e.target.value as TemplateId })}
                className={SELECT_CLASS}
              >
                <option value="classic-ats">Classic ATS-Friendly</option>
                <option value="modern-clean">Modern Clean</option>
                <option value="minimalist">Minimalist</option>
              </select>
            </label>

            <label className={LABEL_CLASS}>
              <span>Bahasa</span>
              <select
                aria-label="Bahasa CV"
                value={cv.meta.language}
                onChange={(e) => updateMeta({ language: e.target.value as CVLanguage })}
                className={SELECT_CLASS}
              >
                <option value="id">Indonesia (ID)</option>
                <option value="en">English (EN)</option>
              </select>
            </label>

            <label className={LABEL_CLASS}>
              <span>Kertas</span>
              <select
                aria-label="Ukuran Kertas"
                value={cv.meta.paperSize}
                onChange={(e) => updateMeta({ paperSize: e.target.value as PaperSize })}
                className={SELECT_CLASS}
              >
                <option value="a4">A4</option>
                <option value="letter">Letter</option>
              </select>
            </label>
          </div>

          <div className="hidden h-5 w-px bg-slate-200 md:block" aria-hidden="true" />

          {/* Group 2: Typography & Spacing */}
          <div className="flex flex-wrap items-center gap-2.5">
            <label className={LABEL_CLASS}>
              <span>Font</span>
              <select
                aria-label="Jenis Font"
                value={cv.meta.fontFamily ?? 'default'}
                onChange={(e) => updateMeta({ fontFamily: e.target.value as FontFamily })}
                className={SELECT_CLASS}
              >
                {FONT_OPTIONS.map((font) => (
                  <option key={font.id} value={font.id}>
                    {font.label}
                  </option>
                ))}
              </select>
            </label>

            <label className={LABEL_CLASS}>
              <span>Ukuran</span>
              <select
                aria-label="Ukuran Font"
                value={cv.meta.fontScale}
                onChange={(e) => updateMeta({ fontScale: e.target.value as FontScale })}
                className={SELECT_CLASS}
              >
                <option value="sm">Kecil</option>
                <option value="md">Normal</option>
                <option value="lg">Besar</option>
              </select>
            </label>

            <label className={LABEL_CLASS}>
              <span>Spasi</span>
              <select
                aria-label="Ukuran Spasi"
                value={cv.meta.spacingScale}
                onChange={(e) => updateMeta({ spacingScale: e.target.value as SpacingScale })}
                className={SELECT_CLASS}
              >
                <option value="compact">Rapat</option>
                <option value="normal">Normal</option>
                <option value="relaxed">Lega</option>
              </select>
            </label>
          </div>

          <div className="hidden h-5 w-px bg-slate-200 md:block" aria-hidden="true" />

          {/* Group 3: Links & Accent */}
          <div className="flex flex-wrap items-center gap-2.5">
            <label className={LABEL_CLASS}>
              <span>Tautan</span>
              <select
                aria-label="Tampilan Tautan"
                value={cv.meta.linkDisplayMode ?? 'url'}
                onChange={(e) => updateMeta({ linkDisplayMode: e.target.value as LinkDisplayMode })}
                className={SELECT_CLASS}
              >
                <option value="url">URL Lengkap</option>
                <option value="label">Label Singkat</option>
              </select>
            </label>

            {supportsAccentColor && (
              <label className="flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 text-[11px] font-medium text-slate-600 shadow-2xs hover:border-slate-300">
                <span>Warna Aksen</span>
                <input
                  aria-label="Warna Aksen"
                  type="color"
                  value={cv.meta.accentColor}
                  onChange={(e) => updateMeta({ accentColor: e.target.value })}
                  className="h-5 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                />
              </label>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
