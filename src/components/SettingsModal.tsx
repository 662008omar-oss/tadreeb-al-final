import React, { useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Download, Moon, RotateCcw, Sun, Upload, X } from 'lucide-react';
import { PersistedState, ThemeMode, ValidationReport } from '../types';
import { exportStateAsJson, parseImportedState, STORAGE_KEY } from '../utils/storage';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  state: PersistedState;
  validation: ValidationReport;
  onToggleTheme: (theme: ThemeMode) => void;
  onImportState: (next: PersistedState) => void;
  onResetAll: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  onClose,
  state,
  validation,
  onToggleTheme,
  onImportState,
  onResetAll,
}) => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const parsed = parseImportedState(text);
    if (!parsed) {
      setFeedback({ kind: 'err', text: 'ملف JSON غير صالح للاستيراد.' });
    } else {
      onImportState(parsed);
      setFeedback({ kind: 'ok', text: 'تم استيراد التقدم بنجاح.' });
    }
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="الإعدادات والبيانات"
    >
      <div
        className="w-full max-w-[500px] max-h-[88vh] overflow-hidden rounded-t-2xl border border-[var(--border-subtle)] bg-[var(--surface)] shadow-2xl sm:rounded-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
          <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">
            الإعدادات وإدارة التقدم
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--chip-bg)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            aria-label="إغلاق"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 space-y-4">
          {/* Theme */}
          <div className="space-y-2">
            <p className="text-[12px] font-medium text-[var(--text-secondary)]">المظهر</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onToggleTheme('dark')}
                className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-[13px] font-medium transition-colors ${
                  state.theme === 'dark'
                    ? 'border-[#1d6ff2] bg-[#1d6ff2]/15 text-[#60a5fa]'
                    : 'border-[var(--border-subtle)] bg-[var(--chip-bg)] text-[var(--text-secondary)]'
                }`}
              >
                <Moon className="h-4 w-4" />
                <span>داكن (الافتراضي)</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleTheme('light')}
                className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-[13px] font-medium transition-colors ${
                  state.theme === 'light'
                    ? 'border-[#1d6ff2] bg-[#1d6ff2]/15 text-[#1d6ff2]'
                    : 'border-[var(--border-subtle)] bg-[var(--chip-bg)] text-[var(--text-secondary)]'
                }`}
              >
                <Sun className="h-4 w-4" />
                <span>فاتح</span>
              </button>
            </div>
          </div>

          {/* Export / Import */}
          <div className="space-y-2">
            <p className="text-[12px] font-medium text-[var(--text-secondary)]">
              نسخة احتياطية (<code className="code-ltr text-[11px]">{STORAGE_KEY}</code>)
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  exportStateAsJson(state);
                  setFeedback({ kind: 'ok', text: 'تم تصدير ملف التقدم (JSON).' });
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--chip-bg)] py-2.5 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--chip-bg-alt)]"
              >
                <Download className="h-4 w-4" />
                <span>تصدير JSON</span>
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--chip-bg)] py-2.5 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--chip-bg-alt)]"
              >
                <Upload className="h-4 w-4" />
                <span>استيراد JSON</span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>
            {feedback && (
              <p
                className={`text-[12px] font-medium ${
                  feedback.kind === 'ok' ? 'text-[#34d399]' : 'text-[#f87171]'
                }`}
              >
                {feedback.text}
              </p>
            )}
          </div>

          {/* Reset */}
          <div className="space-y-2">
            <p className="text-[12px] font-medium text-[var(--text-secondary)]">إعادة الضبط</p>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#ef4444]/30 bg-[#ef4444]/10 py-2.5 text-[13px] font-medium text-[#f87171] hover:bg-[#ef4444]/15"
              >
                <RotateCcw className="h-4 w-4" />
                <span>مسح جميع الإجابات والتقدم</span>
              </button>
            ) : (
              <div className="rounded-xl border border-[#ef4444]/40 bg-[#ef4444]/10 p-3 space-y-2">
                <p className="text-[12.5px] text-[var(--text-primary)]">
                  هل أنت متأكد من مسح كل الإجابات والعلامات المرجعية والمحفوظات؟
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetAll();
                      setConfirmReset(false);
                      setFeedback({ kind: 'ok', text: 'تمت إعادة ضبط جميع البيانات.' });
                    }}
                    className="rounded-lg bg-[#ef4444] py-2 text-[12.5px] font-semibold text-white"
                  >
                    نعم، امسح الكل
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-lg bg-[var(--chip-bg)] py-2 text-[12.5px] font-medium text-[var(--text-primary)]"
                  >
                    إلغاء
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Data Integrity & PDF Discrepancy Audit */}
          <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-semibold text-[var(--text-primary)]">
                فحص سلامة البيانات وملاحظات الـ PDF
              </p>
              <span
                className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                  validation.ok ? 'text-[#34d399]' : 'text-[#f87171]'
                }`}
              >
                {validation.ok ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <AlertTriangle className="h-3.5 w-3.5" />
                )}
                {validation.ok ? 'سليم' : `${validation.errors.length} أخطاء`}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-1.5 text-center font-mono text-[11px]" dir="ltr">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--app-bg-elev)] p-2">
                <div className="font-bold text-[var(--text-primary)] tabular-nums">
                  {validation.counts.mcq}
                </div>
                <div className="text-[10px] text-[var(--text-secondary)]">MCQ</div>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--app-bg-elev)] p-2">
                <div className="font-bold text-[var(--text-primary)] tabular-nums">
                  {validation.counts.tf}
                </div>
                <div className="text-[10px] text-[var(--text-secondary)]">T/F</div>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--app-bg-elev)] p-2">
                <div className="font-bold text-[var(--text-primary)] tabular-nums">
                  {validation.counts.codeOutput}
                </div>
                <div className="text-[10px] text-[var(--text-secondary)]">Ex</div>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--app-bg-elev)] p-2">
                <div className="font-bold text-[var(--text-primary)] tabular-nums">
                  {validation.counts.codingProblems}
                </div>
                <div className="text-[10px] text-[var(--text-secondary)]">P</div>
              </div>
            </div>

            {validation.discrepancies.length > 0 && (
              <div className="rounded-xl border border-[#f59e0b]/30 bg-[#f59e0b]/[0.06] p-3 space-y-2">
                <p className="text-[11.5px] font-semibold text-[#fbbf24]">
                  ملاحظات واختلافات مرصودة في ملفات PDF الأصلية ({validation.discrepancies.length})
                </p>
                <ul className="space-y-1.5 text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
                  {validation.discrepancies.map((d) => (
                    <li key={d.ref}>
                      <span className="font-mono font-semibold text-[#fbbf24] ml-1.5" dir="ltr">
                        {d.ref}:
                      </span>
                      {d.message}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
