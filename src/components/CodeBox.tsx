import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBoxProps {
  label: string;
  code: string;
  variant?: 'default' | 'stdin' | 'output' | 'trap';
  copyable?: boolean;
  compact?: boolean;
}

export const CodeBox: React.FC<CodeBoxProps> = ({
  label,
  code,
  variant = 'default',
  copyable = true,
  compact = false,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard fallback omitted
    }
  };

  const styles =
    variant === 'output'
      ? 'border-[#10b981]/30 bg-[#10b981]/[0.07]'
      : variant === 'trap'
      ? 'border-[#ef4444]/30 bg-[#ef4444]/[0.07]'
      : variant === 'stdin'
      ? 'border-[#f59e0b]/25 bg-[#f59e0b]/[0.05]'
      : 'border-[var(--border-subtle)] bg-[var(--app-bg-elev)]';

  const labelColor =
    variant === 'output'
      ? 'text-[#34d399]'
      : variant === 'trap'
      ? 'text-[#f87171]'
      : variant === 'stdin'
      ? 'text-[#fbbf24]'
      : 'text-[var(--text-secondary)]';

  return (
    <div
      className={`overflow-hidden rounded-xl border ${styles} ${
        variant === 'default' ? 'bg-[var(--app-bg-elev)]' : ''
      }`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-3 py-1.5">
        <span className={`font-mono text-[11px] font-medium tracking-wide ${labelColor}`} dir="ltr">
          {label}
        </span>
        {copyable && (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--chip-bg)] hover:text-[var(--text-primary)]"
            aria-label={`Copy ${label}`}
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-[#10b981]" />
                <span>تم</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        )}
      </div>
      <pre
        className={`code-ltr overflow-x-auto whitespace-pre leading-relaxed text-[var(--text-primary)] ${
          compact ? 'px-3 py-2 text-[12px]' : 'px-3.5 py-2.5 text-[12.5px]'
        }`}
      >
        {code}
      </pre>
    </div>
  );
};
