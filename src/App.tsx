import { useState } from 'react';
import { useCVState } from './hooks/useCVState';
import { SamplePresetId } from './data/samplePresets';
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
    applySectionPreset,
    replaceCV,
    resetToEmpty,
    loadSample,
  } = useCVState();
  const [alertMsg, setAlertMsg] = useState<string | null>(null);
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');

  const handleLoadSample = (presetId: SamplePresetId) => {
    if (window.confirm('Muat contoh data CV? Perubahan saat ini akan diganti.')) {
      loadSample(presetId);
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
      <div className="no-print sticky top-0 z-10 flex border-b border-slate-200 bg-white lg:hidden">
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
          <EditorPanel
            cv={cv}
            setCV={setCV}
            onMoveSection={moveSection}
            onApplySectionPreset={applySectionPreset}
          />
        </div>

        <div
          className={`lg:col-span-7 ${
            mobileTab === 'edit' ? 'hidden lg:block' : 'block'
          } print:block!`}
        >
          <div className="lg:sticky lg:top-[116px]">
            <PreviewPane data={cv} />
          </div>
        </div>
      </main>
    </div>
  );
}
