import React, { useEffect, useMemo, useState } from 'react';
import { Moon, Search, Settings, Sun } from 'lucide-react';
import { MCQ_QUESTIONS } from './data/mcq';
import { TF_QUESTIONS } from './data/tf';
import { runDataValidation } from './data/validate';
import {
  BankEntry,
  OptionLetter,
  PersistedState,
  PrimaryTab,
  QuizMode,
  ThemeMode,
} from './types';
import {
  createDefaultState,
  EXAM_DURATION_SECONDS,
  loadState,
  saveState,
} from './utils/storage';
import { BankView } from './components/BankView';
import { PracticalView } from './components/PracticalView';
import { ExamplesView } from './components/ExamplesView';
import { SummaryView } from './components/SummaryView';
import { SearchModal } from './components/SearchModal';
import { SettingsModal } from './components/SettingsModal';

const TABS: Array<{ id: PrimaryTab; label: string }> = [
  { id: 'bank', label: 'بنك الـ 200' },
  { id: 'practical', label: 'العملي (20)' },
  { id: 'examples', label: 'الأمثلة (49)' },
  { id: 'summary', label: 'الملخص' },
];

export default function App() {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [activeTab, setActiveTab] = useState<PrimaryTab>('bank');
  const [mode, setMode] = useState<QuizMode>('practice');
  const [searchOpen, setSearchOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [tabSearchSeed, setTabSearchSeed] = useState<{
    tab: PrimaryTab;
    query: string;
    nonce: number;
  }>({ tab: 'practical', query: '', nonce: 0 });

  // Sequential combined 200-question bank: MCQ 1..100, then T/F 1..100
  const allEntries: BankEntry[] = useMemo(() => {
    const mcqEntries: BankEntry[] = MCQ_QUESTIONS.map((item, idx) => ({
      kind: 'mcq',
      globalIndex: idx,
      badge: `Q${String(idx + 1).padStart(3, '0')}`,
      item,
    }));
    const tfEntries: BankEntry[] = TF_QUESTIONS.map((item, idx) => ({
      kind: 'tf',
      globalIndex: 100 + idx,
      badge: `Q${String(101 + idx).padStart(3, '0')}`,
      item,
    }));
    return [...mcqEntries, ...tfEntries];
  }, []);

  // Dev data validation check
  const validation = useMemo(() => runDataValidation(), []);

  useEffect(() => {
    if (import.meta.env.DEV) {
      if (!validation.ok) {
        console.error('[TM112 Data Validation Errors]', validation.errors);
      } else {
        console.info(
          `[TM112 Data Validation OK] MCQ=${validation.counts.mcq}, TF=${validation.counts.tf}, Examples=${validation.counts.codeOutput}, Practical=${validation.counts.codingProblems}, PDF notes=${validation.discrepancies.length}`
        );
      }
    }
  }, [validation]);

  // Persist to localStorage (delta_tm112_bank_v2)
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
  }, [state.theme]);

  // Exam countdown timer
  useEffect(() => {
    if (mode !== 'exam' || state.examSubmitted || state.examRemainingSeconds <= 0) {
      return;
    }
    const timer = window.setInterval(() => {
      setState((prev) => {
        if (prev.examSubmitted || prev.examRemainingSeconds <= 1) {
          return { ...prev, examRemainingSeconds: 0, examSubmitted: true };
        }
        return { ...prev, examRemainingSeconds: prev.examRemainingSeconds - 1 };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, state.examSubmitted, state.examRemainingSeconds > 0]);

  const bookmarkedSet = useMemo(
    () => new Set(state.bookmarkedBankKeys),
    [state.bookmarkedBankKeys]
  );
  const savedExamplesSet = useMemo(() => new Set(state.savedExamples), [state.savedExamples]);
  const completedProblemsSet = useMemo(
    () => new Set(state.completedProblems),
    [state.completedProblems]
  );

  const handleSelectGlobalIndex = (idx: number) => {
    setState((prev) => ({ ...prev, lastBankGlobalIndex: idx }));
  };

  const handleAnswerMcq = (id: number, choice: OptionLetter) => {
    setState((prev) => ({
      ...prev,
      mcqAnswers: { ...prev.mcqAnswers, [id]: choice },
    }));
  };

  const handleAnswerTf = (id: number, choice: boolean) => {
    setState((prev) => ({
      ...prev,
      tfAnswers: { ...prev.tfAnswers, [id]: choice },
    }));
  };

  const handleToggleBookmark = (key: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedBankKeys.includes(key);
      return {
        ...prev,
        bookmarkedBankKeys: exists
          ? prev.bookmarkedBankKeys.filter((k) => k !== key)
          : [...prev.bookmarkedBankKeys, key],
      };
    });
  };

  const handleToggleSavedExample = (id: number) => {
    setState((prev) => {
      const exists = prev.savedExamples.includes(id);
      return {
        ...prev,
        savedExamples: exists
          ? prev.savedExamples.filter((k) => k !== id)
          : [...prev.savedExamples, id],
      };
    });
  };

  const handleToggleCompletedProblem = (id: number) => {
    setState((prev) => {
      const exists = prev.completedProblems.includes(id);
      return {
        ...prev,
        completedProblems: exists
          ? prev.completedProblems.filter((k) => k !== id)
          : [...prev.completedProblems, id],
      };
    });
  };

  const handleSubmitExam = () => {
    setState((prev) => ({ ...prev, examSubmitted: true }));
  };

  const handleRestartExam = () => {
    setState((prev) => ({
      ...prev,
      mcqAnswers: {},
      tfAnswers: {},
      examSubmitted: false,
      examRemainingSeconds: EXAM_DURATION_SECONDS,
      lastBankGlobalIndex: 0,
    }));
  };

  const handleToggleTheme = (theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  };

  const handleResetAll = () => {
    setState(createDefaultState());
    setMode('practice');
  };

  const handleJumpToBank = (globalIndex: number) => {
    setActiveTab('bank');
    handleSelectGlobalIndex(globalIndex);
  };

  const handleJumpToTab = (tab: PrimaryTab, query?: string) => {
    setActiveTab(tab);
    if (query !== undefined) {
      setTabSearchSeed({ tab, query, nonce: Date.now() });
    }
  };

  return (
    <div className="min-h-dvh bg-[var(--app-bg)] text-[var(--text-primary)] flex flex-col">
      <div className="mx-auto flex w-full max-w-[520px] flex-1 flex-col">
        {/* Top Sticky Header (~56px) */}
        <header className="sticky top-0 z-30 flex h-[56px] items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--app-bg)]/90 px-3.5 backdrop-blur-md">
          <div className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-1.5">
            <span className="font-mono text-[12px] font-bold tracking-tight text-[#60a5fa]" dir="ltr">
              TM112
            </span>
            <span className="text-[12.5px] font-semibold text-[var(--text-primary)]">بايثون</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="بحث شامل"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] hover:bg-[var(--chip-bg)]"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleToggleTheme(state.theme === 'dark' ? 'light' : 'dark')}
              aria-label={state.theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] hover:bg-[var(--chip-bg)]"
            >
              {state.theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="الإعدادات والبيانات"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] hover:bg-[var(--chip-bg)]"
            >
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Primary 4-Tab Segmented Bar (~44px, rounded-xl) */}
        <div className="px-3.5 pt-3 pb-2.5">
          <nav
            className="grid h-[44px] grid-cols-4 gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-1"
            aria-label="التنقل الرئيسي"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center rounded-lg px-1 text-[11.5px] font-semibold whitespace-nowrap transition-colors sm:text-[12px] ${
                    active
                      ? 'bg-[#1d6ff2] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--chip-bg)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Main Content */}
        <main className="flex-1 px-3.5 pb-6">
          {activeTab === 'bank' && (
            <BankView
              allEntries={allEntries}
              currentGlobalIndex={state.lastBankGlobalIndex}
              onSelectGlobalIndex={handleSelectGlobalIndex}
              mcqAnswers={state.mcqAnswers}
              tfAnswers={state.tfAnswers}
              bookmarkedKeys={bookmarkedSet}
              onAnswerMcq={handleAnswerMcq}
              onAnswerTf={handleAnswerTf}
              onToggleBookmark={handleToggleBookmark}
              mode={mode}
              onChangeMode={setMode}
              examSubmitted={state.examSubmitted}
              examRemainingSeconds={state.examRemainingSeconds}
              onSubmitExam={handleSubmitExam}
              onRestartExam={handleRestartExam}
              translateOptions={state.translateOptions}
              onToggleTranslateOptions={() =>
                setState((prev) => ({ ...prev, translateOptions: !prev.translateOptions }))
              }
              showArabicPrompt={state.showArabicPrompt}
              onToggleArabicPrompt={() =>
                setState((prev) => ({ ...prev, showArabicPrompt: !prev.showArabicPrompt }))
              }
            />
          )}

          {activeTab === 'practical' && (
            <PracticalView
              key={`practical-${tabSearchSeed.tab === 'practical' ? tabSearchSeed.nonce : 0}`}
              completedIds={completedProblemsSet}
              onToggleComplete={handleToggleCompletedProblem}
              initialSearch={tabSearchSeed.tab === 'practical' ? tabSearchSeed.query : ''}
            />
          )}

          {activeTab === 'examples' && (
            <ExamplesView
              key={`examples-${tabSearchSeed.tab === 'examples' ? tabSearchSeed.nonce : 0}`}
              savedIds={savedExamplesSet}
              onToggleSave={handleToggleSavedExample}
              initialSearch={tabSearchSeed.tab === 'examples' ? tabSearchSeed.query : ''}
            />
          )}

          {activeTab === 'summary' && <SummaryView />}
        </main>

        {/* Centered Single-Line Footer */}
        <footer className="border-t border-[var(--border-subtle)] px-3.5 py-4 text-center">
          <p className="font-mono text-[11px] text-[var(--text-muted)]" dir="ltr">
            TM112 / AOU • Lecture 3 • localStorage
          </p>
        </footer>
      </div>

      {/* Modals */}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onJumpToBank={handleJumpToBank}
        onJumpToTab={handleJumpToTab}
      />

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        state={state}
        validation={validation}
        onToggleTheme={handleToggleTheme}
        onImportState={(next) => setState(next)}
        onResetAll={handleResetAll}
      />
    </div>
  );
}
