import { useEffect, useRef, useState } from 'react';
import { CVAudienceMode, CVData, CVMeta, PersonalProfile, SectionKey } from '../types/cv';
import { DEFAULT_CV } from '../data/defaultCV';
import { SAMPLE_CV } from '../data/sampleCV';
import { SamplePresetId, getSamplePreset } from '../data/samplePresets';
import { parseCVJson } from '../utils/jsonIO';
import { moveItem } from '../utils/reorder';

export const STORAGE_KEY = 'cv_ats_maker_draft_v1';

export const SECTION_ORDER_PRESETS: Record<CVAudienceMode, SectionKey[]> = {
  'high-school': [
    'education',
    'experience',
    'organizations',
    'skills',
    'awards',
    'projects',
    'certifications',
  ],
  university: [
    'education',
    'organizations',
    'projects',
    'awards',
    'experience',
    'skills',
    'certifications',
  ],
  professional: [
    'experience',
    'education',
    'skills',
    'projects',
    'organizations',
    'awards',
    'certifications',
  ],
};

function loadInitialCV(): CVData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(SAMPLE_CV);
    const parsed = parseCVJson(raw);
    return parsed.ok ? parsed.data : structuredClone(SAMPLE_CV);
  } catch {
    return structuredClone(SAMPLE_CV);
  }
}

export function useCVState() {
  const [cv, setCV] = useState<CVData>(loadInitialCV);
  const [saveError, setSaveError] = useState<string | null>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cv));
        setSaveError(null);
      } catch {
        setSaveError('Penyimpanan lokal penuh. Kurangi ukuran foto atau ekspor ke JSON.');
      }
    }, 400);

    return () => window.clearTimeout(timer);
  }, [cv]);

  const updateMeta = (patch: Partial<CVMeta>) => {
    setCV((prev) => ({ ...prev, meta: { ...prev.meta, ...patch } }));
  };

  const updateProfile = (patch: Partial<PersonalProfile>) => {
    setCV((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    setCV((prev) => ({
      ...prev,
      meta: {
        ...prev.meta,
        sectionOrder: moveItem<SectionKey>(prev.meta.sectionOrder, index, direction),
      },
    }));
  };

  const applyAudienceMode = (mode: CVAudienceMode) => {
    setCV((prev) => ({
      ...prev,
      meta: {
        ...prev.meta,
        audienceMode: mode,
        sectionOrder: [...SECTION_ORDER_PRESETS[mode]],
      },
    }));
  };

  const applySectionPreset = (mode: CVAudienceMode | 'student') => {
    applyAudienceMode(mode === 'student' ? 'university' : mode);
  };

  const replaceCV = (next: CVData) => setCV(structuredClone(next));
  const resetToEmpty = () => setCV(structuredClone(DEFAULT_CV));
  const loadSample = (presetId?: SamplePresetId) => {
    setCV(presetId ? getSamplePreset(presetId) : structuredClone(SAMPLE_CV));
  };

  return {
    cv,
    setCV,
    saveError,
    updateMeta,
    updateProfile,
    moveSection,
    applyAudienceMode,
    applySectionPreset,
    replaceCV,
    resetToEmpty,
    loadSample,
  };
}
