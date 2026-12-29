import React, { useMemo, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { QUICK_REF_ROWS, TRAPS_DATA } from '../data/traps';
import { TOPICS, TopicId } from '../types';
import { CodeBox } from './CodeBox';

export const SummaryView: React.FC = () => {
  const [topicFilter, setTopicFilter] = useState<'all' | TopicId>('all');

  const traps = useMemo(() => {
    if (topicFilter === 'all') return TRAPS_DATA;
    return TRAPS_DATA.filter((t) => t.topic === topicFilter);
  }, [topicFilter]);

  const refRows = useMemo(() => {
    if (topicFilter === 'all') return QUICK_REF_ROWS;
    return QUICK_REF_ROWS.filter((r) => r.topic === topicFilter);
  }, [topicFilter]);

  const topicLabel = (id: TopicId) => TOPICS.find((t) => t.id === id)?.labelAr ?? id;

  return (
    <div className="space-y-4">
      {/* Topic Filter Chips */}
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
          الكل
        </button>
        {TOPICS.map((t) => (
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

      {/* Traps Section */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="text-[14.5px] font-bold text-[var(--text-primary)]">
            أشهر الفخاخ في الاختبار ({traps.length})
          </h2>
          <span className="text-[11.5px] text-[var(--text-secondary)]">Lecture 3</span>
        </div>

        <div className="space-y-3">
          {traps.map((trap) => (
            <article
              key={trap.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                  {trap.titleAr}
                </h3>
                <span className="shrink-0 rounded-md border border-[var(--border-subtle)] bg-[var(--chip-bg)] px-2 py-0.5 text-[10.5px] text-[var(--text-secondary)]">
                  {topicLabel(trap.topic)}
                </span>
              </div>

              <CodeBox label="Python" code={trap.snippet} copyable={false} compact />

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {/* Wrong Expectation Card */}
                <div className="rounded-xl border border-[#ef4444]/35 bg-[#ef4444]/[0.08] p-3 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#f87171]">
                    <XCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>التوقع الشائع الخاطئ</span>
                  </div>
                  <pre className="code-ltr rounded-lg bg-black/25 px-2.5 py-1.5 text-[12px] text-[#fca5a5]">
                    {trap.wrongExpectation}
                  </pre>
                  <p className="text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                    {trap.wrongReasonAr}
                  </p>
                </div>

                {/* Actual Output Card */}
                <div className="rounded-xl border border-[#10b981]/35 bg-[#10b981]/[0.08] p-3 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#34d399]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>الناتج الفعلي الصحيح</span>
                  </div>
                  <pre className="code-ltr rounded-lg bg-black/25 px-2.5 py-1.5 text-[12px] text-[#6ee7b7]">
                    {trap.actualOutput}
                  </pre>
                  <p className="text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                    {trap.actualReasonAr}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quick Reference Table */}
      <section className="space-y-2.5 pt-1">
        <h2 className="px-0.5 text-[14.5px] font-bold text-[var(--text-primary)]">
          مرجع الدوال والقواعد السريع
        </h2>

        <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)]">
          <div className="grid grid-cols-12 border-b border-[var(--border-subtle)] bg-[var(--app-bg-elev)] px-3 py-2 text-[11px] font-semibold text-[var(--text-secondary)]">
            <span className="col-span-5 text-left" dir="ltr">
              Syntax
            </span>
            <span className="col-span-3 text-center">الناتج</span>
            <span className="col-span-4 text-right">ملاحظة</span>
          </div>
          <div className="divide-y divide-[var(--border-subtle)]">
            {refRows.map((row, idx) => (
              <div
                key={`${row.syntax}-${idx}`}
                className="grid grid-cols-12 items-center gap-1.5 px-3 py-2.5 text-[11.5px]"
              >
                <code
                  className="code-ltr col-span-5 truncate text-[#93c5fd] font-medium"
                  title={row.syntax}
                >
                  {row.syntax}
                </code>
                <span className="col-span-3 truncate text-center font-mono text-[11px] text-[#34d399]" dir="ltr">
                  {row.result}
                </span>
                <span className="col-span-4 text-right text-[11px] text-[var(--text-secondary)] leading-snug">
                  {row.noteAr}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
