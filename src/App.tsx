import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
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
    applyAudienceMode,
    replaceCV,
    resetToEmpty,
    loadSample,
  } = useCVState();
  const [alertMsg, setAlertMsg] = useState<string | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');

  useEffect(() => {
    if (!noticeMsg) return;
    const timer = window.setTimeout(() => setNoticeMsg(null), 3200);
    return () => window.clearTimeout(timer);
  }, [noticeMsg]);

  const handleLoadSample = (presetId: SamplePresetId) => {
    if (window.confirm('Muat contoh data CV? Perubahan saat ini akan diganti.')) {
      loadSample(presetId);
      setAlertMsg(null);
      setNoticeMsg('Contoh CV berhasil dimuat.');
    }
  };

  const handleReset = () => {
    if (window.confirm('Kosongkan seluruh isi CV?')) {
      resetToEmpty();
      setAlertMsg(null);
      setNoticeMsg('Isi CV berhasil dikosongkan.');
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
          setNoticeMsg('File JSON CV berhasil diimpor.');
        }}
        onImportError={(msg) => setAlertMsg(msg)}
        onExportJson={() => setNoticeMsg('Cadangan JSON CV berhasil diunduh.')}
        onLoadSample={handleLoadSample}
        onResetEmpty={handleReset}
      />

      {(alertMsg || saveError) && (
        <div
          role="alert"
          className="no-print mx-auto mt-3 flex max-w-[1440px] items-center justify-between gap-2 px-4"
        >
          <div className="flex w-full items-center justify-between gap-2 rounded border border-red-300 bg-red-50 px-4 py-2 text-xs text-red-800">
            <span>{alertMsg || saveError}</span>
            {alertMsg && (
              <button
                type="button"
                aria-label="Tutup pesan error"
                onClick={() => setAlertMsg(null)}
                className="rounded p-0.5 text-red-700 hover:bg-red-100"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {noticeMsg && !alertMsg && (
        <div
          role="status"
          aria-live="polite"
          className="no-print mx-auto mt-3 max-w-[1440px] px-4"
        >
          <div className="flex items-center justify-between gap-2 rounded border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs text-emerald-800">
            <span>{noticeMsg}</span>
            <button
              type="button"
              aria-label="Tutup notifikasi"
              onClick={() => setNoticeMsg(null)}
              className="rounded p-0.5 text-emerald-700 hover:bg-emerald-100"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Mode Switcher */}
      <div className="no-print sticky top-0 z-10 flex border-b border-slate-200 bg-white lg:hidden">
        <button
          type="button"
          onClick={() => setMobileTab('edit')}
          className={`min-h-[44px] flex-1 py-2 text-xs font-semibold ${
            mobileTab === 'edit' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-600'
          }`}
        >
          Edit Form
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('preview')}
          className={`min-h-[44px] flex-1 py-2 text-xs font-semibold ${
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
            onApplyAudienceMode={applyAudienceMode}
          />
        </div>

        <div
          className={`lg:col-span-7 ${
            mobileTab === 'edit' ? 'hidden lg:block' : 'block'
          } print:block!`}
        >
          <div className="lg:sticky lg:top-[132px]">
            <PreviewPane data={cv} />
          </div>
        </div>
      </main>
    </div>
  );
}
