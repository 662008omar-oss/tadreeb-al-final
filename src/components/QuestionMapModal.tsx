import React from 'react';
import { X } from 'lucide-react';
import { BankEntry, OptionLetter, QuizMode } from '../types';

interface QuestionMapModalProps {
  open: boolean;
  onClose: () => void;
  entries: BankEntry[];
  currentGlobalIndex: number;
  onSelectGlobalIndex: (idx: number) => void;
  mcqAnswers: Record<number, OptionLetter>;
  tfAnswers: Record<number, boolean>;
  bookmarkedKeys: Set<string>;
  mode: QuizMode;
  examSubmitted: boolean;
}

export const QuestionMapModal: React.FC<QuestionMapModalProps> = ({
  open,
  onClose,
  entries,
  currentGlobalIndex,
  onSelectGlobalIndex,
  mcqAnswers,
  tfAnswers,
  bookmarkedKeys,
  mode,
  examSubmitted,
}) => {
  if (!open) return null;

  const revealResults = mode === 'practice' || examSubmitted;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="خريطة الأسئلة"
    >
      <div
        className="w-full max-w-[520px] max-h-[85vh] overflow-hidden rounded-t-2xl border border-[var(--border-subtle)] bg-[var(--surface)] shadow-2xl sm:rounded-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
          <div>
            <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">
              خريطة الأسئلة ({entries.length})
            </h2>
            <p className="text-[12px] text-[var(--text-secondary)]">اضغط على أي رقم للانتقال المباشر</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--chip-bg)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            aria-label="إغلاق"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-2.5 text-[11px] text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#1d6ff2]" />
            مجاب
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#f59e0b]" />
            معلّم
          </span>
          {revealResults && (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#10b981]" />
                صحيح
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#ef4444]" />
                خطأ
              </span>
            </>
          )}
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[var(--chip-bg)] border border-[var(--border-subtle)]" />
            لم يُجب
          </span>
        </div>

        <div className="overflow-y-auto p-4">
          <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-10" dir="ltr">
            {entries.map((entry) => {
              const key = `${entry.kind}:${entry.item.id}`;
              const isBookmarked = bookmarkedKeys.has(key);
              const isCurrent = entry.globalIndex === currentGlobalIndex;
              const isAnswered =
                entry.kind === 'mcq'
                  ? mcqAnswers[entry.item.id] !== undefined
                  : tfAnswers[entry.item.id] !== undefined;
              const isCorrect =
                isAnswered &&
                (entry.kind === 'mcq'
                  ? mcqAnswers[entry.item.id] === entry.item.answer
                  : tfAnswers[entry.item.id] === entry.item.answer);

              let cellClass =
                'bg-[var(--chip-bg)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:bg-[var(--chip-bg-alt)]';

              if (isAnswered) {
                if (revealResults) {
                  cellClass = isCorrect
                    ? 'bg-[#10b981]/20 text-[#34d399] border-[#10b981]/40'
                    : 'bg-[#ef4444]/20 text-[#f87171] border-[#ef4444]/40';
                } else {
                  cellClass = 'bg-[#1d6ff2]/25 text-[#93c5fd] border-[#1d6ff2]/50';
                }
              }

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    onSelectGlobalIndex(entry.globalIndex);
                    onClose();
                  }}
                  className={`relative flex h-9 items-center justify-center rounded-md border font-mono text-[11px] font-medium tabular-nums transition-colors ${cellClass} ${
                    isCurrent ? 'ring-2 ring-[#2563eb] ring-offset-1 ring-offset-[var(--surface)]' : ''
                  }`}
                  title={entry.badge}
                >
                  {entry.globalIndex + 1}
                  {isBookmarked && (
                    <span
                      className="absolute top-0.5 right-0.5 h-1.5 w-1.5 rounded-full bg-[#f59e0b]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
