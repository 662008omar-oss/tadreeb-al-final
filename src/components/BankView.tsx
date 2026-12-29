import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Grid2x2,
  Languages,
  ListChecks,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  BankEntry,
  BankSectionFilter,
  OptionLetter,
  QuizMode,
  TOPICS,
  TopicId,
} from '../types';
import { RichText } from './RichText';
import { QuestionMapModal } from './QuestionMapModal';
import { formatTimer } from '../utils/storage';

interface BankViewProps {
  allEntries: BankEntry[];
  currentGlobalIndex: number;
  onSelectGlobalIndex: (idx: number) => void;
  mcqAnswers: Record<number, OptionLetter>;
  tfAnswers: Record<number, boolean>;
  bookmarkedKeys: Set<string>;
  onAnswerMcq: (id: number, choice: OptionLetter) => void;
  onAnswerTf: (id: number, choice: boolean) => void;
  onToggleBookmark: (key: string) => void;
  mode: QuizMode;
  onChangeMode: (mode: QuizMode) => void;
  examSubmitted: boolean;
  examRemainingSeconds: number;
  onSubmitExam: () => void;
  onRestartExam: () => void;
  translateOptions: boolean;
  onToggleTranslateOptions: () => void;
  showArabicPrompt: boolean;
  onToggleArabicPrompt: () => void;
}

const OPTION_LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D'];

export const BankView: React.FC<BankViewProps> = ({
  allEntries,
  currentGlobalIndex,
  onSelectGlobalIndex,
  mcqAnswers,
  tfAnswers,
  bookmarkedKeys,
  onAnswerMcq,
  onAnswerTf,
  onToggleBookmark,
  mode,
  onChangeMode,
  examSubmitted,
  examRemainingSeconds,
  onSubmitExam,
  onRestartExam,
  translateOptions,
  onToggleTranslateOptions,
  showArabicPrompt,
  onToggleArabicPrompt,
}) => {
  const [sectionFilter, setSectionFilter] = useState<BankSectionFilter>('all');
  const [topicFilter, setTopicFilter] = useState<'all' | TopicId>('all');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [showList, setShowList] = useState(false);

  const filteredEntries = useMemo(() => {
    return allEntries.filter((entry) => {
      if (sectionFilter !== 'all' && entry.kind !== sectionFilter) return false;
      if (topicFilter !== 'all' && entry.item.topic !== topicFilter) return false;
      if (onlyBookmarked && !bookmarkedKeys.has(`${entry.kind}:${entry.item.id}`)) return false;
      return true;
    });
  }, [allEntries, sectionFilter, topicFilter, onlyBookmarked, bookmarkedKeys]);

  // Ensure active question is inside filtered list when filters change
  const activePosInFiltered = filteredEntries.findIndex(
    (e) => e.globalIndex === currentGlobalIndex
  );
  const safePos = activePosInFiltered >= 0 ? activePosInFiltered : 0;
  const activeEntry = filteredEntries[safePos] ?? null;

  // Overall stats across all 200 questions
  const totalAnswered = Object.keys(mcqAnswers).length + Object.keys(tfAnswers).length;
  const progressPct = Math.round((totalAnswered / allEntries.length) * 100);

  const scoreStats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    allEntries.forEach((entry) => {
      if (entry.kind === 'mcq') {
        const picked = mcqAnswers[entry.item.id];
        if (picked !== undefined) {
          if (picked === entry.item.answer) correct += 1;
          else wrong += 1;
        }
      } else {
        const picked = tfAnswers[entry.item.id];
        if (picked !== undefined) {
          if (picked === entry.item.answer) correct += 1;
          else wrong += 1;
        }
      }
    });
    const pct = allEntries.length ? Math.round((correct / allEntries.length) * 100) : 0;
    const answeredPct = totalAnswered ? Math.round((correct / totalAnswered) * 100) : 0;
    return { correct, wrong, unanswered: allEntries.length - correct - wrong, pct, answeredPct };
  }, [allEntries, mcqAnswers, tfAnswers, totalAnswered]);

  const revealAnswer = mode === 'practice' || examSubmitted;

  const handlePrev = () => {
    if (safePos > 0) {
      onSelectGlobalIndex(filteredEntries[safePos - 1].globalIndex);
    }
  };

  const handleNext = () => {
    if (safePos < filteredEntries.length - 1) {
      onSelectGlobalIndex(filteredEntries[safePos + 1].globalIndex);
    }
  };

  const getTopicLabel = (id: TopicId) => TOPICS.find((t) => t.id === id)?.labelAr ?? id;

  return (
    <div className="space-y-3">
      {/* Progress Strip + Primary CTA */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2 text-[12.5px]">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[var(--text-primary)] tabular-nums">
              {totalAnswered} / {allEntries.length}
            </span>
            <span className="text-[var(--text-secondary)]">تمت الإجابة</span>
          </div>
          <span className="font-mono text-[12px] font-semibold text-[#60a5fa] tabular-nums" dir="ltr">
            {progressPct}%
          </span>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--chip-bg)]">
          <div
            className="h-full rounded-full bg-[#1d6ff2] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          {examSubmitted ? (
            <button
              type="button"
              onClick={onRestartExam}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--chip-bg)] px-4 py-2.5 text-[13px] font-semibold text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-[var(--chip-bg-alt)] transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              <span>بدء محاولة جديدة</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onSubmitExam}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1d6ff2] px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#2563eb] active:scale-[0.99] transition-all"
            >
              <span>تسليم وحساب النتيجة</span>
            </button>
          )}
        </div>
      </div>

      {/* Exam Result Banner */}
      {examSubmitted && (
        <div className="rounded-2xl border border-[#10b981]/35 bg-[#10b981]/[0.08] p-4 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-[14px] font-bold text-[#34d399]">نتيجة الاختبار النهائية</h3>
            <span className="font-mono text-[18px] font-bold text-[var(--text-primary)] tabular-nums" dir="ltr">
              {scoreStats.correct} / {allEntries.length} ({scoreStats.pct}%)
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[12px]">
            <div className="rounded-xl bg-[#10b981]/15 py-1.5 text-[#34d399] font-medium tabular-nums">
              صحيح: {scoreStats.correct}
            </div>
            <div className="rounded-xl bg-[#ef4444]/15 py-1.5 text-[#f87171] font-medium tabular-nums">
              خطأ: {scoreStats.wrong}
            </div>
            <div className="rounded-xl bg-[var(--chip-bg)] py-1.5 text-[var(--text-secondary)] font-medium tabular-nums">
              متروك: {scoreStats.unanswered}
            </div>
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSectionFilter('all')}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors border ${
              sectionFilter === 'all'
                ? 'border-[#1d6ff2] bg-[#1d6ff2] text-white'
                : 'border-[var(--border-subtle)] bg-[var(--chip-bg)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            الكل (200)
          </button>
          <button
            type="button"
            onClick={() => setSectionFilter('mcq')}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors border ${
              sectionFilter === 'mcq'
                ? 'border-[#1d6ff2] bg-[#1d6ff2] text-white'
                : 'border-[var(--border-subtle)] bg-[var(--chip-bg)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            MCQ (100)
          </button>
          <button
            type="button"
            onClick={() => setSectionFilter('tf')}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors border ${
              sectionFilter === 'tf'
                ? 'border-[#1d6ff2] bg-[#1d6ff2] text-white'
                : 'border-[var(--border-subtle)] bg-[var(--chip-bg)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            T/F (100)
          </button>

          <select
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value as 'all' | TopicId)}
            aria-label="تصفية حسب الموضوع"
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--chip-bg)] px-3 py-1.5 text-[12px] font-medium text-[var(--text-primary)] focus:border-[#1d6ff2] focus:outline-none"
          >
            <option value="all">كل الموضوعات</option>
            {TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.labelAr}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setOnlyBookmarked((v) => !v)}
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors border ${
              onlyBookmarked
                ? 'border-[#f59e0b] bg-[#f59e0b]/20 text-[#fbbf24]'
                : 'border-[var(--border-subtle)] bg-[var(--chip-bg)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" fill={onlyBookmarked ? 'currentColor' : 'none'} />
            <span className="tabular-nums">المعلّمة ({bookmarkedKeys.size})</span>
          </button>
        </div>

        {/* Mode Row */}
        <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-1">
          <button
            type="button"
            onClick={() => onChangeMode('practice')}
            className={`rounded-lg py-1.5 text-[12.5px] font-semibold transition-colors whitespace-nowrap ${
              mode === 'practice'
                ? 'bg-[#1d6ff2] text-white'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            تدريب فوري
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('exam')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[12.5px] font-semibold transition-colors whitespace-nowrap ${
              mode === 'exam'
                ? 'bg-[#1d6ff2] text-white'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span className="tabular-nums">
              وضع الامتحان {formatTimer(examRemainingSeconds)}
            </span>
          </button>
        </div>

        {/* Utility Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowList((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11.5px] font-medium transition-colors whitespace-nowrap ${
              showList
                ? 'border-[#1d6ff2] bg-[#1d6ff2]/15 text-[#60a5fa]'
                : 'border-[var(--border-subtle)] bg-[var(--chip-bg-alt)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <ListChecks className="h-3.5 w-3.5" />
            <span>قائمة الأسئلة</span>
          </button>

          <button
            type="button"
            onClick={onToggleTranslateOptions}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11.5px] font-medium transition-colors whitespace-nowrap ${
              translateOptions
                ? 'border-[#1d6ff2] bg-[#1d6ff2]/15 text-[#60a5fa]'
                : 'border-[var(--border-subtle)] bg-[var(--chip-bg-alt)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Languages className="h-3.5 w-3.5" />
            <span>ترجمة الخيارات</span>
          </button>

          <button
            type="button"
            onClick={() => setMapOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--chip-bg-alt)] px-2.5 py-1.5 text-[11.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
          >
            <Grid2x2 className="h-3.5 w-3.5" />
            <span>خريطة الأسئلة</span>
          </button>

          <button
            type="button"
            onClick={onToggleArabicPrompt}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11.5px] font-medium transition-colors whitespace-nowrap ${
              showArabicPrompt
                ? 'border-[#10b981]/40 bg-[#10b981]/10 text-[#34d399]'
                : 'border-[var(--border-subtle)] bg-[var(--chip-bg-alt)] text-[var(--text-secondary)]'
            }`}
          >
            <span>شرح عربي</span>
          </button>
        </div>
      </div>

      {/* Collapsible Question List View */}
      {showList && (
        <div className="max-h-72 overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-2 space-y-1">
          {filteredEntries.length === 0 ? (
            <p className="py-6 text-center text-[12.5px] text-[var(--text-secondary)]">
              لا توجد أسئلة مطابقة للفلاتر الحالية.
            </p>
          ) : (
            filteredEntries.map((entry, i) => {
              const key = `${entry.kind}:${entry.item.id}`;
              const isSelected = entry.globalIndex === activeEntry?.globalIndex;
              const isAnswered =
                entry.kind === 'mcq'
                  ? mcqAnswers[entry.item.id] !== undefined
                  : tfAnswers[entry.item.id] !== undefined;
              const isCorrect =
                isAnswered &&
                (entry.kind === 'mcq'
                  ? mcqAnswers[entry.item.id] === entry.item.answer
                  : tfAnswers[entry.item.id] === entry.item.answer);
              const label = entry.kind === 'mcq' ? entry.item.prompt : entry.item.statement;

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    onSelectGlobalIndex(entry.globalIndex);
                    setShowList(false);
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-right transition-colors ${
                    isSelected
                      ? 'bg-[#1d6ff2]/20 border border-[#1d6ff2]/50'
                      : 'hover:bg-[var(--chip-bg)] border border-transparent'
                  }`}
                >
                  <span className="font-mono text-[11px] font-semibold text-[#60a5fa] shrink-0 w-11 text-left" dir="ltr">
                    {entry.item.code}
                  </span>
                  <span className="truncate text-[12px] text-[var(--text-primary)] flex-1" dir="ltr">
                    {label}
                  </span>
                  {isAnswered && (
                    <span
                      className={`h-2 w-2 rounded-full shrink-0 ${
                        !revealAnswer ? 'bg-[#1d6ff2]' : isCorrect ? 'bg-[#10b981]' : 'bg-[#ef4444]'
                      }`}
                      title={`#${i + 1}`}
                    />
                  )}
                </button>
              );
            })
          )}
        </div>
      )}

      {/* Active Question Card */}
      {!activeEntry ? (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-8 text-center space-y-2">
          <p className="text-[14px] font-medium text-[var(--text-primary)]">
            لا توجد أسئلة مطابقة للتصفية الحالية
          </p>
          <p className="text-[12.5px] text-[var(--text-secondary)]">
            جرّب إلغاء تصفية "المعلّمة" أو اختيار "كل الموضوعات".
          </p>
        </div>
      ) : (
        <QuestionCard
          entry={activeEntry}
          totalInFilter={filteredEntries.length}
          positionInFilter={safePos + 1}
          isBookmarked={bookmarkedKeys.has(`${activeEntry.kind}:${activeEntry.item.id}`)}
          onToggleBookmark={() =>
            onToggleBookmark(`${activeEntry.kind}:${activeEntry.item.id}`)
          }
          mcqChoice={activeEntry.kind === 'mcq' ? mcqAnswers[activeEntry.item.id] : undefined}
          tfChoice={activeEntry.kind === 'tf' ? tfAnswers[activeEntry.item.id] : undefined}
          onAnswerMcq={(letter) => onAnswerMcq(activeEntry.item.id, letter)}
          onAnswerTf={(val) => onAnswerTf(activeEntry.item.id, val)}
          revealAnswer={revealAnswer}
          showArabicPrompt={showArabicPrompt}
          translateOptions={translateOptions}
          topicLabel={getTopicLabel(activeEntry.item.topic)}
          canPrev={safePos > 0}
          canNext={safePos < filteredEntries.length - 1}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}

      <QuestionMapModal
        open={mapOpen}
        onClose={() => setMapOpen(false)}
        entries={filteredEntries}
        currentGlobalIndex={activeEntry?.globalIndex ?? 0}
        onSelectGlobalIndex={onSelectGlobalIndex}
        mcqAnswers={mcqAnswers}
        tfAnswers={tfAnswers}
        bookmarkedKeys={bookmarkedKeys}
        mode={mode}
        examSubmitted={examSubmitted}
      />
    </div>
  );
};

interface QuestionCardProps {
  entry: BankEntry;
  positionInFilter: number;
  totalInFilter: number;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  mcqChoice?: OptionLetter;
  tfChoice?: boolean;
  onAnswerMcq: (choice: OptionLetter) => void;
  onAnswerTf: (choice: boolean) => void;
  revealAnswer: boolean;
  showArabicPrompt: boolean;
  translateOptions: boolean;
  topicLabel: string;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  entry,
  positionInFilter,
  totalInFilter,
  isBookmarked,
  onToggleBookmark,
  mcqChoice,
  tfChoice,
  onAnswerMcq,
  onAnswerTf,
  revealAnswer,
  showArabicPrompt,
  translateOptions,
  topicLabel,
  canPrev,
  canNext,
  onPrev,
  onNext,
}) => {
  const isMcq = entry.kind === 'mcq';
  const isAnswered = isMcq ? mcqChoice !== undefined : tfChoice !== undefined;
  const isCorrect = isAnswered
    ? isMcq
      ? mcqChoice === entry.item.answer
      : tfChoice === entry.item.answer
    : false;

  const badgeLabel = `Q${String(entry.globalIndex + 1).padStart(3, '0')} / 200`;

  return (
    <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4 sm:p-5 space-y-3.5">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="font-mono text-[12px] font-semibold text-[#60a5fa] bg-[#1d6ff2]/15 border border-[#1d6ff2]/30 rounded-lg px-2.5 py-1 tabular-nums whitespace-nowrap"
            dir="ltr"
          >
            {badgeLabel}
          </span>
          <span className="truncate rounded-lg bg-[var(--chip-bg)] border border-[var(--border-subtle)] px-2 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
            {isMcq ? 'MCQ' : 'T/F'} · {topicLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleBookmark}
          aria-label={isBookmarked ? 'إزالة العلامة' : 'تعليم السؤال'}
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
            isBookmarked
              ? 'border-[#f59e0b]/50 bg-[#f59e0b]/15 text-[#f59e0b]'
              : 'border-[var(--border-subtle)] bg-[var(--chip-bg)] text-[var(--text-secondary)] hover:text-[#f59e0b]'
          }`}
        >
          <Bookmark className="h-4 w-4" fill={isBookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Prompt */}
      <div className="space-y-1.5 pt-0.5">
        <p
          className="text-[15.5px] font-semibold leading-relaxed text-[var(--text-primary)]"
          dir="ltr"
        >
          <RichText text={isMcq ? entry.item.prompt : entry.item.statement} />
        </p>
        {showArabicPrompt && (
          <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
            <RichText text={isMcq ? entry.item.promptAr : entry.item.statementAr} />
          </p>
        )}
      </div>

      {/* Options */}
      <div className="space-y-2.5 pt-1">
        {isMcq ? (
          OPTION_LETTERS.map((letter) => {
            const optionText = entry.item.options[letter];
            const translated = entry.item.optionsAr?.[letter];
            const isPicked = mcqChoice === letter;
            const isRightOption = entry.item.answer === letter;

            let btnStyle =
              'border-[var(--border-subtle)] bg-[var(--chip-bg)] text-[var(--text-primary)] hover:bg-[var(--chip-bg-alt)] hover:border-[var(--border-strong)]';
            let badgeStyle =
              'border-[var(--border-subtle)] bg-[var(--app-bg-elev)] text-[var(--text-secondary)]';

            if (revealAnswer && isAnswered) {
              if (isRightOption) {
                btnStyle = 'border-[#10b981]/60 bg-[#10b981]/12 text-[var(--text-primary)]';
                badgeStyle = 'border-[#10b981]/60 bg-[#10b981] text-white';
              } else if (isPicked && !isRightOption) {
                btnStyle = 'border-[#ef4444]/60 bg-[#ef4444]/12 text-[var(--text-primary)]';
                badgeStyle = 'border-[#ef4444]/60 bg-[#ef4444] text-white';
              }
            } else if (isPicked) {
              btnStyle = 'border-[#1d6ff2] bg-[#1d6ff2]/18 text-[var(--text-primary)]';
              badgeStyle = 'border-[#1d6ff2] bg-[#1d6ff2] text-white';
            }

            return (
              <button
                key={letter}
                type="button"
                onClick={() => onAnswerMcq(letter)}
                className={`flex min-h-[52px] w-full items-center gap-3 rounded-xl border px-4 py-2.5 text-left transition-all active:scale-[0.995] ${btnStyle}`}
                dir="ltr"
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-[12px] font-bold transition-colors ${badgeStyle}`}
                >
                  {letter}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-[13.5px] leading-snug break-words">
                    {optionText}
                  </div>
                  {translateOptions && translated && (
                    <div
                      className="mt-0.5 text-[11.5px] text-[var(--text-secondary)] font-sans"
                      dir="rtl"
                    >
                      {translated}
                    </div>
                  )}
                </div>
                {revealAnswer && isAnswered && isRightOption && (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10b981]" />
                )}
                {revealAnswer && isAnswered && isPicked && !isRightOption && (
                  <XCircle className="h-4 w-4 shrink-0 text-[#ef4444]" />
                )}
              </button>
            );
          })
        ) : (
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {[
              { value: true, labelEn: 'True', labelAr: 'صحيح' },
              { value: false, labelEn: 'False', labelAr: 'خطأ' },
            ].map((opt) => {
              const isPicked = tfChoice === opt.value;
              const isRightOption = entry.item.answer === opt.value;

              let btnStyle =
                'border-[var(--border-subtle)] bg-[var(--chip-bg)] text-[var(--text-primary)] hover:bg-[var(--chip-bg-alt)]';

              if (revealAnswer && isAnswered) {
                if (isRightOption) {
                  btnStyle = 'border-[#10b981]/60 bg-[#10b981]/15 text-[#34d399]';
                } else if (isPicked && !isRightOption) {
                  btnStyle = 'border-[#ef4444]/60 bg-[#ef4444]/15 text-[#f87171]';
                }
              } else if (isPicked) {
                btnStyle = 'border-[#1d6ff2] bg-[#1d6ff2]/20 text-[#93c5fd]';
              }

              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  onClick={() => onAnswerTf(opt.value)}
                  className={`flex min-h-[54px] w-full items-center justify-between rounded-xl border px-4 py-3 text-[14px] font-semibold transition-all active:scale-[0.99] ${btnStyle}`}
                >
                  <span className="font-mono" dir="ltr">
                    {opt.labelEn}
                  </span>
                  <span className="flex items-center gap-1.5">
                    {translateOptions || showArabicPrompt ? (
                      <span className="text-[12.5px] opacity-90">{opt.labelAr}</span>
                    ) : null}
                    {revealAnswer && isAnswered && isRightOption && (
                      <CheckCircle2 className="h-4 w-4 text-[#10b981]" />
                    )}
                    {revealAnswer && isAnswered && isPicked && !isRightOption && (
                      <XCircle className="h-4 w-4 text-[#ef4444]" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Feedback Callout */}
      {revealAnswer && isAnswered && (
        <div
          className={`rounded-xl border p-3 text-[12.5px] leading-relaxed space-y-1.5 ${
            isCorrect
              ? 'border-[#10b981]/35 bg-[#10b981]/[0.08] text-[var(--text-primary)]'
              : 'border-[#ef4444]/35 bg-[#ef4444]/[0.08] text-[var(--text-primary)]'
          }`}
        >
          <div className="flex items-center gap-1.5 font-semibold">
            {isCorrect ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-[#10b981]" />
                <span className="text-[#34d399]">إجابة صحيحة</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-[#ef4444]" />
                <span className="text-[#f87171]">
                  إجابة غير صحيحة — الإجابة المعتمدة:{' '}
                  <span className="font-mono" dir="ltr">
                    {isMcq ? entry.item.answer : entry.item.answer ? 'True' : 'False'}
                  </span>
                </span>
              </>
            )}
          </div>
          <p className="text-[var(--text-secondary)]">
            <RichText text={entry.item.explanationAr} />
          </p>
        </div>
      )}

      {/* PDF Discrepancy Flag (only shown after reveal) */}
      {revealAnswer && isAnswered && entry.item.discrepancyNote && (
        <div className="flex items-start gap-2 rounded-xl border border-[#f59e0b]/40 bg-[#f59e0b]/[0.08] p-3 text-[12px] text-[#fde68a]">
          <AlertTriangle className="h-4 w-4 shrink-0 text-[#f59e0b] mt-0.5" />
          <p className="leading-relaxed">{entry.item.discrepancyNote}</p>
        </div>
      )}

      {/* Bottom Navigation Row */}
      <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
        <button
          type="button"
          onClick={onPrev}
          disabled={!canPrev}
          className="inline-flex h-10 items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--chip-bg)] px-3.5 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--chip-bg-alt)] disabled:opacity-40 disabled:pointer-events-none"
        >
          <ChevronRight className="h-4 w-4" />
          <span>السابق</span>
        </button>

        <span className="font-mono text-[12.5px] font-semibold text-[var(--text-secondary)] tabular-nums" dir="ltr">
          {positionInFilter} / {totalInFilter}
        </span>

        <button
          type="button"
          onClick={onNext}
          disabled={!canNext}
          className="inline-flex h-10 items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--chip-bg)] px-3.5 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--chip-bg-alt)] disabled:opacity-40 disabled:pointer-events-none"
        >
          <span>التالي</span>
          <ChevronLeft className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
};
