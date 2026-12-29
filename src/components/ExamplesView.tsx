import React, { useMemo, useState } from 'react';
import { AlertTriangle, Bookmark, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { CODE_OUTPUT_EXAMPLES } from '../data/codeOutput';
import { TOPICS, TopicId } from '../types';
import { CodeBox } from './CodeBox';

interface ExamplesViewProps {
  savedIds: Set<number>;
  onToggleSave: (id: number) => void;
  initialSearch?: string;
}

export const ExamplesView: React.FC<ExamplesViewProps> = ({
  savedIds,
  onToggleSave,
  initialSearch = '',
}) => {
  const [search, setSearch] = useState(initialSearch);
  const [topicFilter, setTopicFilter] = useState<'all' | TopicId>('all');
  const [onlySaved, setOnlySaved] = useState(false);
  const [expandedEx, setExpandedEx] = useState<Set<number>>(() => new Set());

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CODE_OUTPUT_EXAMPLES.filter((ex) => {
      if (topicFilter !== 'all' && ex.topic !== topicFilter) return false;
      if (onlySaved && !savedIds.has(ex.id)) return false;
      if (!q) return true;
      return (
        ex.badge.toLowerCase().includes(q) ||
        ex.titleAr.toLowerCase().includes(q) ||
        ex.code.toLowerCase().includes(q) ||
        ex.output.toLowerCase().includes(q) ||
        ex.summaryAr.toLowerCase().includes(q)
      );
    });
  }, [search, topicFilter, onlySaved, savedIds]);

  const toggleExplain = (id: number) => {
    setExpandedEx((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const topicLabel = (id: TopicId) => TOPICS.find((t) => t.id === id)?.labelAr ?? id;

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ابحث في الأمثلة (Ex 01..Ex 49، range، sqrt...)"
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] py-2.5 pr-9 pl-3.5 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#1d6ff2] focus:outline-none"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setTopicFilter('all')}
          className={`rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap ${
            topicFilter === 'all'
              ? 'border-[#1d6ff2] bg-[#1d6ff2] text-white'
              : 'border-[var(--border-subtle)] bg-[var(--chip-bg)] text-[var(--text-secondary)]'
          }`}
        >
          الكل (49)
        </button>
        {TOPICS.filter((t) => CODE_OUTPUT_EXAMPLES.some((ex) => ex.topic === t.id)).map((t) => (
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

        <button
          type="button"
          onClick={() => setOnlySaved((v) => !v)}
          className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap ${
            onlySaved
              ? 'border-[#f59e0b] bg-[#f59e0b]/20 text-[#fbbf24]'
              : 'border-[var(--border-subtle)] bg-[var(--chip-bg)] text-[var(--text-secondary)]'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" fill={onlySaved ? 'currentColor' : 'none'} />
          <span className="tabular-nums">المحفوظة ({savedIds.size})</span>
        </button>
      </div>

      {/* Example Cards */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-8 text-center text-[13px] text-[var(--text-secondary)]">
            لا توجد أمثلة مطابقة للبحث أو التصفية.
          </div>
        ) : (
          filtered.map((ex) => {
            const isSaved = savedIds.has(ex.id);
            const showSteps = expandedEx.has(ex.id);

            return (
              <article
                key={ex.badge}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className="rounded-md border border-[#1d6ff2]/35 bg-[#1d6ff2]/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#60a5fa]"
                        dir="ltr"
                      >
                        {ex.badge}
                      </span>
                      <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--chip-bg)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]">
                        {topicLabel(ex.topic)}
                      </span>
                    </div>
                    <h3 className="text-[14px] font-semibold text-[var(--text-primary)]">
                      {ex.titleAr}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleSave(ex.id)}
                    aria-label={isSaved ? 'إزالة من المحفوظات' : 'حفظ المثال'}
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      isSaved
                        ? 'border-[#f59e0b]/50 bg-[#f59e0b]/15 text-[#f59e0b]'
                        : 'border-[var(--border-subtle)] bg-[var(--chip-bg)] text-[var(--text-secondary)] hover:text-[#f59e0b]'
                    }`}
                  >
                    <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <CodeBox label="Python" code={ex.code} compact />
                <CodeBox label="Expected Output" code={ex.output} variant="output" compact />

                {ex.pdfNote && (
                  <div className="flex items-start gap-2 rounded-xl border border-[#f59e0b]/35 bg-[#f59e0b]/[0.07] p-2.5 text-[11.5px] text-[#fde68a]">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#f59e0b] mt-0.5" />
                    <p>{ex.pdfNote}</p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => toggleExplain(ex.id)}
                  className="flex w-full items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--chip-bg)] px-3 py-2 text-[12px] font-medium text-[var(--text-primary)] hover:bg-[var(--chip-bg-alt)] transition-colors"
                >
                  <span>
                    {showSteps ? 'إخفاء الشرح سطرًا بسطر' : 'عرض الشرح سطرًا بسطر'}
                  </span>
                  {showSteps ? (
                    <ChevronUp className="h-4 w-4 text-[var(--text-secondary)]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[var(--text-secondary)]" />
                  )}
                </button>

                {showSteps && (
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--app-bg-elev)] p-3 space-y-2">
                    <p className="text-[12.5px] font-medium text-[var(--text-primary)]">
                      {ex.summaryAr}
                    </p>
                    <ol className="space-y-1.5 text-[12px] text-[var(--text-secondary)] list-decimal list-inside">
                      {ex.lineByLineAr.map((step, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {step}
                        </li>
                      ))}
                    </ol>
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
