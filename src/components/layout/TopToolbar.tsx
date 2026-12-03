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
