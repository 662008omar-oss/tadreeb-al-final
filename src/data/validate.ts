import { ValidationReport } from '../types';
import { MCQ_QUESTIONS } from './mcq';
import { TF_QUESTIONS } from './tf';
import { CODE_OUTPUT_EXAMPLES } from './codeOutput';
import { CODING_PROBLEMS } from './codingProblems';

const CHECKMARK_REGEX = /[✓✔☑]/;

export function runDataValidation(): ValidationReport {
  const errors: string[] = [];
  const discrepancies: Array<{ ref: string; message: string }> = [];

  // Exact counts check
  if (MCQ_QUESTIONS.length !== 100) {
    errors.push(`MCQ count mismatch: expected 100, got ${MCQ_QUESTIONS.length}`);
  }
  if (TF_QUESTIONS.length !== 100) {
    errors.push(`T/F count mismatch: expected 100, got ${TF_QUESTIONS.length}`);
  }
  if (CODE_OUTPUT_EXAMPLES.length !== 49) {
    errors.push(`Code output count mismatch: expected 49, got ${CODE_OUTPUT_EXAMPLES.length}`);
  }
  if (CODING_PROBLEMS.length !== 20) {
    errors.push(`Coding problems count mismatch: expected 20, got ${CODING_PROBLEMS.length}`);
  }

  // Sequential unique IDs + stripped checkmarks
  MCQ_QUESTIONS.forEach((q, idx) => {
    if (q.id !== idx + 1) {
      errors.push(`MCQ non-sequential id at index ${idx}: got ${q.id}`);
    }
    (['A', 'B', 'C', 'D'] as const).forEach((letter) => {
      const opt = q.options[letter];
      if (!opt || opt.trim().length === 0) {
        errors.push(`MCQ ${q.code} option ${letter} is empty`);
      }
      if (CHECKMARK_REGEX.test(opt)) {
        errors.push(`MCQ ${q.code} option ${letter} contains unstripped checkmark marker`);
      }
    });
    if (CHECKMARK_REGEX.test(q.prompt)) {
      errors.push(`MCQ ${q.code} prompt contains unstripped checkmark marker`);
    }
    if (q.discrepancyNote) {
      discrepancies.push({ ref: q.code, message: q.discrepancyNote });
    }
  });

  TF_QUESTIONS.forEach((q, idx) => {
    if (q.id !== idx + 1) {
      errors.push(`T/F non-sequential id at index ${idx}: got ${q.id}`);
    }
    if (q.discrepancyNote) {
      discrepancies.push({ ref: q.code, message: q.discrepancyNote });
    }
  });

  CODE_OUTPUT_EXAMPLES.forEach((ex, idx) => {
    if (ex.id !== idx + 1) {
      errors.push(`CodeOutput non-sequential id at index ${idx}: got ${ex.id}`);
    }
    if (ex.pdfNote) {
      discrepancies.push({ ref: ex.badge, message: ex.pdfNote });
    }
  });

  CODING_PROBLEMS.forEach((p, idx) => {
    if (p.id !== idx + 1) {
      errors.push(`CodingProblem non-sequential id at index ${idx}: got ${p.id}`);
    }
    if (p.pdfNote) {
      discrepancies.push({ ref: p.badge, message: p.pdfNote });
    }
  });

  return {
    ok: errors.length === 0,
    counts: {
      mcq: MCQ_QUESTIONS.length,
      tf: TF_QUESTIONS.length,
      codeOutput: CODE_OUTPUT_EXAMPLES.length,
      codingProblems: CODING_PROBLEMS.length,
    },
    errors,
    discrepancies,
  };
}
