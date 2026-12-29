import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { MCQ_QUESTIONS } from '../data/mcq';
import { TF_QUESTIONS } from '../data/tf';
import { CODE_OUTPUT_EXAMPLES } from '../data/codeOutput';
import { CODING_PROBLEMS } from '../data/codingProblems';
import { PrimaryTab } from '../types';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onJumpToBank: (globalIndex: number) => void;
  onJumpToTab: (tab: PrimaryTab, query?: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onJumpToBank,
  onJumpToTab,
}) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { mcq: [], tf: [], examples: [], practical: [] };

    const mcq = MCQ_QUESTIONS.filter(
      (item) =>
        item.code.toLowerCase().includes(q) ||
        item.prompt.toLowerCase().includes(q) ||
        item.promptAr.toLowerCase().includes(q) ||
        Object.values(item.options).some((o) => o.toLowerCase().includes(q))
    ).slice(0, 8);

    const tf = TF_QUESTIONS.filter(
      (item) =>
        item.code.toLowerCase().includes(q) ||
        item.statement.toLowerCase().includes(q) ||
        item.statementAr.toLowerCase().includes(q)
    ).slice(0, 8);

    const examples = CODE_OUTPUT_EXAMPLES.filter(
      (ex) =>
        ex.badge.toLowerCase().includes(q) ||
        ex.titleAr.toLowerCase().includes(q) ||
        ex.code.toLowerCase().includes(q) ||
        ex.output.toLowerCase().includes(q)
    ).slice(0, 8);

    const practical = CODING_PROBLEMS.filter(
      (p) =>
        p.badge.toLowerCase().includes(q) ||
        p.titleEn.toLowerCase().includes(q) ||
        p.titleAr.toLowerCase().includes(q) ||
        p.statement.toLowerCase().includes(q) ||
        p.solutionCode.toLowerCase().includes(q)
    ).slice(0, 8);

    return { mcq, tf, examples, practical };
  }, [query]);

  if (!open) return null;

  const totalCount =
    results.mcq.length + results.tf.length + results.examples.length + results.practical.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 p-3 pt-14 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="بحث شامل"
    >
      <div
        className="w-full max-w-[520px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] px-3.5 py-2.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث في الأسئلة (Q048)، الأمثلة (range)، أو العملي (P16)..."
            className="w-full bg-transparent text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--chip-bg)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            aria-label="إغلاق البحث"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-3 space-y-3">
          {!query.trim() ? (
            <div className="py-8 text-center text-[13px] text-[var(--text-secondary)]">
              اكتب كلمة مفتاحية مثل <code className="code-ltr text-[#93c5fd]">range</code> أو{' '}
              <code className="code-ltr text-[#93c5fd]">sqrt</code> أو{' '}
              <code className="code-ltr text-[#93c5fd]">break</code> أو رقم سؤال مثل{' '}
              <code className="code-ltr text-[#93c5fd]">Q048</code>
            </div>
          ) : totalCount === 0 ? (
            <div className="py-8 text-center text-[13px] text-[var(--text-secondary)]">
              لا توجد نتائج مطابقة لعبارة "{query}"
            </div>
          ) : (
            <>
              {results.mcq.length > 0 && (
                <div>
                  <p className="mb-1.5 px-1 text-[11px] font-medium text-[var(--text-secondary)]">
                    بنك الأسئلة — MCQ
                  </p>
                  <div className="space-y-1">
                    {results.mcq.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => {
                          onJumpToBank(item.id - 1);
                          onClose();
                        }}
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--app-bg-elev)] px-3 py-2 text-right transition-colors hover:bg-[var(--chip-bg)]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[#60a5fa]" dir="ltr">
                            {item.code}
                          </span>
                          <span className="truncate text-[12px] text-[var(--text-secondary)]">
                            {item.promptAr}
                          </span>
                        </div>
                        <p className="code-ltr mt-0.5 truncate text-[12px] text-[var(--text-primary)]">
                          {item.prompt}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.tf.length > 0 && (
                <div>
                  <p className="mb-1.5 px-1 text-[11px] font-medium text-[var(--text-secondary)]">
                    بنك الأسئلة — True / False
                  </p>
                  <div className="space-y-1">
                    {results.tf.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => {
                          onJumpToBank(100 + item.id - 1);
                          onClose();
                        }}
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--app-bg-elev)] px-3 py-2 text-right transition-colors hover:bg-[var(--chip-bg)]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[#34d399]" dir="ltr">
                            {item.code}
                          </span>
                          <span className="truncate text-[12px] text-[var(--text-secondary)]">
                            {item.statementAr}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.practical.length > 0 && (
                <div>
                  <p className="mb-1.5 px-1 text-[11px] font-medium text-[var(--text-secondary)]">
                    العملي (20)
                  </p>
                  <div className="space-y-1">
                    {results.practical.map((p) => (
                      <button
                        key={p.badge}
                        type="button"
                        onClick={() => {
                          onJumpToTab('practical', p.badge);
                          onClose();
                        }}
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--app-bg-elev)] px-3 py-2 text-right transition-colors hover:bg-[var(--chip-bg)]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[#fbbf24]" dir="ltr">
                            {p.badge}
                          </span>
                          <span className="truncate text-[12.5px] text-[var(--text-primary)]">
                            {p.titleAr}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.examples.length > 0 && (
                <div>
                  <p className="mb-1.5 px-1 text-[11px] font-medium text-[var(--text-secondary)]">
                    الأمثلة (49)
                  </p>
                  <div className="space-y-1">
                    {results.examples.map((ex) => (
                      <button
                        key={ex.badge}
                        type="button"
                        onClick={() => {
                          onJumpToTab('examples', ex.badge);
                          onClose();
                        }}
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--app-bg-elev)] px-3 py-2 text-right transition-colors hover:bg-[var(--chip-bg)]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[#a78bfa]" dir="ltr">
                            {ex.badge}
                          </span>
                          <span className="truncate text-[12.5px] text-[var(--text-primary)]">
                            {ex.titleAr}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
