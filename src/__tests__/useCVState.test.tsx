import { renderHook, act } from '@testing-library/react';
import { vi } from 'vitest';
import { useCVState, STORAGE_KEY } from '../hooks/useCVState';
import { SAMPLE_CV } from '../data/sampleCV';

describe('useCVState hook', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('initializes with sample CV on first visit and persists changes after 400ms debounce', () => {
    const { result } = renderHook(() => useCVState());
    expect(result.current.cv.profile.fullName).toBe(SAMPLE_CV.profile.fullName);

    act(() => {
      result.current.updateProfile({ fullName: 'Budi Santoso' });
    });

    expect(result.current.cv.profile.fullName).toBe('Budi Santoso');
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();

    act(() => {
      vi.advanceTimersByTime(400);
    });

    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    expect(saved.profile.fullName).toBe('Budi Santoso');
  });

  it('resets to empty default CV and loads sample CV cleanly', () => {
    const { result } = renderHook(() => useCVState());

    act(() => {
      result.current.resetToEmpty();
    });
    expect(result.current.cv.profile.fullName).toBe('');
    expect(result.current.cv.experiences).toHaveLength(0);

    act(() => {
      result.current.loadSample();
    });
    expect(result.current.cv.profile.fullName).toBe(SAMPLE_CV.profile.fullName);
  });

  it('switches audienceMode and applies recommended section ordering without erasing user data', () => {
    const { result } = renderHook(() => useCVState());
    const initialName = result.current.cv.profile.fullName;

    act(() => {
      result.current.applyAudienceMode('high-school');
    });

    expect(result.current.cv.meta.audienceMode).toBe('high-school');
    expect(result.current.cv.meta.sectionOrder[0]).toBe('education');
    expect(result.current.cv.meta.sectionOrder[1]).toBe('experience');
    expect(result.current.cv.meta.sectionOrder[2]).toBe('organizations');
    expect(result.current.cv.profile.fullName).toBe(initialName);
  });
});
