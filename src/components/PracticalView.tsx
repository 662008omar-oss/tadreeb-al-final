import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, ChevronDown, ChevronUp, Circle } from 'lucide-react';
import { CODING_PROBLEMS } from '../data/codingProblems';
import { Difficulty, TOPICS, TopicId } from '../types';
import { CodeBox } from './CodeBox';
import { RichText } from './RichText';

interface PracticalViewProps {
  completedIds: Set<number>;
  onToggleComplete: (id: number) => void;
  initialSearch?: string;
}

const DIFF_LABELS: Record<Difficulty, { label: string; style: string }> = {
  easy: {
    label: 'سهل',
    style: 'border-[#10b981]/30 bg-[#10b981]/10 text-[#34d399]',
  },
  medium: {
    label: 'متوسط',
    style: 'border-[#f59e0b]/30 bg-[#f59e0b]/10 text-[#fbbf24]',
  },
  hard: {
    label: 'متقدم',
    style: 'border-[#ef4444]/30 bg-[#ef4444]/10 text-[#f87171]',
  },
};

export const PracticalView: React.FC<PracticalViewProps> = ({
  completedIds,
  onToggleComplete,
  initialSearch = '',
}) => {
  const [topicFilter, setTopicFilter] = useState<'all' | TopicId>('all');
  const [search, setSearch] = useState(initialSearch);
  const [expandedSolutions, setExpandedSolutions] = useState<Set<number>>(
    () => new Set([1])
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CODING_PROBLEMS.filter((p) => {
      if (topicFilter !== 'all' && p.topic !== topicFilter) return false;
      if (!q) return true;
      return (
        p.badge.toLowerCase().includes(q) ||
        p.titleEn.toLowerCase().includes(q) ||
        p.titleAr.toLowerCase().includes(q) ||
        p.statement.toLowerCase().includes(q) ||
        p.solutionCode.toLowerCase().includes(q)
      );
    });
  }, [topicFilter, search]);

  const toggleSolution = (id: number) => {
    setExpandedSolutions((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const progressPct = Math.round((completedIds.size / CODING_PROBLEMS.length) * 100);
  const topicLabel = (id: TopicId) => TOPICS.find((t) => t.id === id)?.labelAr ?? id;

  return (
    <div className="space-y-3">
      {/* Progress Strip */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5 space-y-2">
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="font-semibold text-[var(--text-primary)] tabular-nums">
            منجز {completedIds.size} / {CODING_PROBLEMS.length} مسألة عملية
          </span>
          <span className="font-mono text-[12px] font-semibold text-[#10b981] tabular-nums" dir="ltr">
            {progressPct}%
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--chip-bg)]">
          <div
            className="h-full rounded-full bg-[#10b981] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Search + Topic Filters */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="ابحث في المسائل العملية (P01..P20)..."
        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2.5 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#1d6ff2] focus:outline-none"
      />

      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setTopicFilter('all')}
          className={`rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap ${
            topicFilter === 'all'
              ? 'border-[#1d6ff2] bg-[#1d6ff2] text-white'
              : 'border-[var(--border-subtle)] bg-[var(--chip-bg)] text-[var(--text-secondary)]'
          }`}
        >
          الكل (20)
        </button>
        {TOPICS.filter((t) => CODING_PROBLEMS.some((p) => p.topic === t.id)).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTopicFilter(t.id)}
            className={`rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap ${
              topicFilter === t.id
                ? 'border-[#1d6ff2] bg-[#1d6ff2] text-white'
                : 'border-[var(--border-subtle)] bg-[var(--chip-bg)] text-[var(--text-secondary)]'
            }`}
          >
            {t.labelAr}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-8 text-center text-[13px] text-[var(--text-secondary)]">
            لا توجد مسائل مطابقة للبحث.
          </div>
        ) : (
          filtered.map((p) => {
            const done = completedIds.has(p.id);
            const open = expandedSolutions.has(p.id);
            const diff = DIFF_LABELS[p.difficulty];

            return (
              <article
                key={p.badge}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className="rounded-md border border-[#1d6ff2]/35 bg-[#1d6ff2]/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#60a5fa]"
                        dir="ltr"
                      >
                        {p.badge}
                      </span>
                      <span className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${diff.style}`}>
                        {diff.label}
                      </span>
                      <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--chip-bg)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]">
                        {topicLabel(p.topic)}
                      </span>
                    </div>
                    <h3 className="text-[14.5px] font-semibold text-[var(--text-primary)] leading-snug">
                      {p.titleAr}
                    </h3>
                    <p className="font-mono text-[11.5px] text-[var(--text-secondary)]" dir="ltr">
                      {p.titleEn}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleComplete(p.id)}
                    aria-label={done ? 'إلغاء الإنجاز' : 'تحديد كمنجز'}
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      done
                        ? 'border-[#10b981]/50 bg-[#10b981]/15 text-[#10b981]'
                        : 'border-[var(--border-subtle)] bg-[var(--chip-bg)] text-[var(--text-secondary)] hover:text-[#10b981]'
                    }`}
                  >
                    {done ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                  </button>
                </div>

                {/* Problem statement */}
                <div className="space-y-1 text-[13px] leading-relaxed">
                  <p className="text-[var(--text-primary)]" dir="ltr">
                    {p.statement}
                  </p>
                  <p className="text-[var(--text-secondary)]">{p.statementAr}</p>
                </div>

                {/* Toggle Solution */}
                <button
                  type="button"
                  onClick={() => toggleSolution(p.id)}
                  className="flex w-full items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--chip-bg)] px-3.5 py-2.5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--chip-bg-alt)]"
                >
                  <span>{open ? 'إخفاء الحل النموذجي' : 'عرض الحل النموذجي (Python 3)'}</span>
                  {open ? (
                    <ChevronUp className="h-4 w-4 text-[var(--text-secondary)]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[var(--text-secondary)]" />
                  )}
                </button>

                {open && (
                  <div className="space-y-2.5">
                    <CodeBox label="Reference Solution (Python 3)" code={p.solutionCode} />
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <CodeBox label="Sample stdin" code={p.sampleStdin} variant="stdin" compact />
                      <CodeBox
                        label="Expected Output"
                        code={p.expectedOutput}
                        variant="output"
                        compact
                      />
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--app-bg-elev)] p-3 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--text-primary)] ml-1">الشرح:</span>
                      <RichText text={p.explanationAr} />
                    </div>
                    {p.pdfNote && (
                      <div className="flex items-start gap-2 rounded-xl border border-[#f59e0b]/35 bg-[#f59e0b]/[0.07] p-2.5 text-[12px] text-[#fde68a]">
                        <AlertTriangle className="h-4 w-4 shrink-0 text-[#f59e0b] mt-0.5" />
                        <p>{p.pdfNote}</p>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </div>
  );
};
