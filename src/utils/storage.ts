import { PersistedState } from '../types';

export const STORAGE_KEY = 'delta_tm112_bank_v2';
export const EXAM_DURATION_SECONDS = 60 * 60; // 60:00

export function createDefaultState(): PersistedState {
  return {
    version: 2,
    mcqAnswers: {},
    tfAnswers: {},
    bookmarkedBankKeys: [],
    savedExamples: [],
    completedProblems: [],
    examSubmitted: false,
    examRemainingSeconds: EXAM_DURATION_SECONDS,
    lastBankGlobalIndex: 0,
    theme: 'dark',
    showArabicPrompt: true,
    translateOptions: false,
  };
}

export function loadState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const defaults = createDefaultState();
    return {
      ...defaults,
      ...parsed,
      version: 2,
      mcqAnswers: parsed.mcqAnswers && typeof parsed.mcqAnswers === 'object' ? parsed.mcqAnswers : {},
      tfAnswers: parsed.tfAnswers && typeof parsed.tfAnswers === 'object' ? parsed.tfAnswers : {},
      bookmarkedBankKeys: Array.isArray(parsed.bookmarkedBankKeys) ? parsed.bookmarkedBankKeys : [],
      savedExamples: Array.isArray(parsed.savedExamples) ? parsed.savedExamples : [],
      completedProblems: Array.isArray(parsed.completedProblems) ? parsed.completedProblems : [],
      examRemainingSeconds:
        typeof parsed.examRemainingSeconds === 'number' && parsed.examRemainingSeconds >= 0
          ? parsed.examRemainingSeconds
          : EXAM_DURATION_SECONDS,
      lastBankGlobalIndex:
        typeof parsed.lastBankGlobalIndex === 'number' && parsed.lastBankGlobalIndex >= 0
          ? Math.min(199, parsed.lastBankGlobalIndex)
          : 0,
      theme: parsed.theme === 'light' ? 'light' : 'dark',
    };
  } catch {
    return createDefaultState();
  }
}

export function saveState(state: PersistedState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function exportStateAsJson(state: PersistedState): void {
  const payload = JSON.stringify(
    {
      app: 'TM112_Python_Study_App',
      key: STORAGE_KEY,
      exportedAt: new Date().toISOString(),
      state,
    },
    null,
    2
  );
  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `tm112-progress-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function parseImportedState(rawJson: string): PersistedState | null {
  try {
    const parsed = JSON.parse(rawJson);
    const candidate = parsed && typeof parsed === 'object' && 'state' in parsed ? parsed.state : parsed;
    if (!candidate || typeof candidate !== 'object') return null;
    const defaults = createDefaultState();
    return {
      ...defaults,
      ...candidate,
      version: 2,
      mcqAnswers: candidate.mcqAnswers && typeof candidate.mcqAnswers === 'object' ? candidate.mcqAnswers : {},
      tfAnswers: candidate.tfAnswers && typeof candidate.tfAnswers === 'object' ? candidate.tfAnswers : {},
      bookmarkedBankKeys: Array.isArray(candidate.bookmarkedBankKeys) ? candidate.bookmarkedBankKeys : [],
      savedExamples: Array.isArray(candidate.savedExamples) ? candidate.savedExamples : [],
      completedProblems: Array.isArray(candidate.completedProblems) ? candidate.completedProblems : [],
      theme: candidate.theme === 'light' ? 'light' : 'dark',
    };
  } catch {
    return null;
  }
}

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
