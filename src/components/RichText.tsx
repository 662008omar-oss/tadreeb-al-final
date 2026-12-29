import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
}

export const RichText: React.FC<RichTextProps> = ({ text, className = '' }) => {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
          const code = part.slice(1, -1);
          return (
            <code
              key={idx}
              className="code-ltr mx-0.5 inline-block rounded-md bg-[var(--chip-bg-alt)] px-1.5 py-0.5 text-[0.86em] font-medium text-[#93c5fd] dark:text-[#93c5fd] border border-[var(--border-subtle)]"
            >
              {code}
            </code>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
