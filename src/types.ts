export type TopicId =
  | 'basics'
  | 'strings'
  | 'variables'
  | 'casting'
  | 'conditionals'
  | 'loops'
  | 'math';

export interface TopicMeta {
  id: TopicId;
  labelAr: string;
  labelEn: string;
}

export const TOPICS: TopicMeta[] = [
  { id: 'basics', labelAr: 'الطباعة والأساسيات', labelEn: 'Print & Basics' },
  { id: 'strings', labelAr: 'النصوص والتقطيع', labelEn: 'Strings & Slicing' },
  { id: 'variables', labelAr: 'المتغيرات والدمج', labelEn: 'Variables & Ops' },
  { id: 'casting', labelAr: 'التحويل والأنواع', labelEn: 'Types & Casting' },
  { id: 'conditionals', labelAr: 'الشروط والمنطق', labelEn: 'Conditions & Logic' },
  { id: 'loops', labelAr: 'الحلقات التكرارية', labelEn: 'Loops & range' },
  { id: 'math', labelAr: 'الرياضيات والدوال', labelEn: 'Math & Functions' },
];

export type OptionLetter = 'A' | 'B' | 'C' | 'D';

export interface McqItem {
  id: number; // 1..100 sequential
  code: string; // Q001..Q100
  section: 'mcq';
  topic: TopicId;
  prompt: string;
  promptAr: string;
  options: Record<OptionLetter, string>;
  optionsAr?: Record<OptionLetter, string>;
  answer: OptionLetter;
  explanationAr: string;
  discrepancyNote?: string;
}

export interface TfItem {
  id: number; // 1..100 sequential
  code: string; // TF001..TF100
  section: 'tf';
  topic: TopicId;
  statement: string;
  statementAr: string;
  answer: boolean;
  explanationAr: string;
  discrepancyNote?: string;
}

export type BankEntry =
  | { kind: 'mcq'; globalIndex: number; badge: string; item: McqItem }
  | { kind: 'tf'; globalIndex: number; badge: string; item: TfItem };

export interface CodeOutputExample {
  id: number; // 1..49 sequential
  badge: string; // Ex 01..Ex 49
  topic: TopicId;
  titleAr: string;
  code: string;
  output: string;
  summaryAr: string;
  lineByLineAr: string[];
  pdfNote?: string;
}

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface CodingProblem {
  id: number; // 1..20 sequential
  badge: string; // P01..P20
  topic: TopicId;
  difficulty: Difficulty;
  titleEn: string;
  titleAr: string;
  statement: string;
  statementAr: string;
  solutionCode: string;
  sampleStdin: string;
  expectedOutput: string;
  explanationAr: string;
  pdfNote?: string;
}

export interface TrapItem {
  id: number;
  topic: TopicId;
  titleAr: string;
  snippet: string;
  wrongExpectation: string;
  wrongReasonAr: string;
  actualOutput: string;
  actualReasonAr: string;
}

export interface QuickRefRow {
  topic: TopicId;
  syntax: string;
  result: string;
  noteAr: string;
}

export type PrimaryTab = 'bank' | 'practical' | 'examples' | 'summary';
export type BankSectionFilter = 'all' | 'mcq' | 'tf';
export type QuizMode = 'practice' | 'exam';
export type ThemeMode = 'dark' | 'light';

export interface PersistedState {
  version: number;
  mcqAnswers: Record<number, OptionLetter>;
  tfAnswers: Record<number, boolean>;
  bookmarkedBankKeys: string[]; // e.g., "mcq:12", "tf:5"
  savedExamples: number[];
  completedProblems: number[];
  examSubmitted: boolean;
  examRemainingSeconds: number;
  lastBankGlobalIndex: number;
  theme: ThemeMode;
  showArabicPrompt: boolean;
  translateOptions: boolean;
}

export interface ValidationReport {
  ok: boolean;
  counts: {
    mcq: number;
    tf: number;
    codeOutput: number;
    codingProblems: number;
  };
  errors: string[];
  discrepancies: Array<{ ref: string; message: string }>;
}
