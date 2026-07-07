export type ActiveScreen =
  | "home"
  | "subjects"
  | "saved"
  | "profile"
  | "subject-home"
  | "memorize"
  | "analytics"
  | "quiz"
  | "gpa"
  | "formulas"
  | "papers"
  | "groups";

export interface Subject {
  id: string;
  name: string;
  progress: number; // 0 to 100
  completedChapters: number;
  totalChapters: number;
  themeColor: string; // hex or Tailwind class
  accentColor: string; // Tailwind bg color (e.g., bg-emerald-500)
  icon: string; // Lucide icon name
  iconBg: string; // Tailwind icon container color
  details: string; // e.g., "Compulsory Science & Technology"
}

export interface Chapter {
  id: string;
  name: string;
  category: "PHYSICS" | "CHEMISTRY" | "BIOLOGY" | "GEOLOGY" | "ASTRONOMY" | "MATH" | "TRIGONOMETRY" | "ALGEBRA" | "STATISTICS" | "GRAMMAR" | "WRITING" | "LITERATURE";
  important: boolean;
  description: string;
  questionsCount: number;
  videosCount: number;
  progress: number; // 0 to 100
}

export interface Formula {
  id: string;
  name: string;
  category: string;
  formulaText: string;
  description: string;
  application: string;
  example: string;
  subject: string;
}

export interface PastPaper {
  id: string;
  year: number;
  subject: string;
  fullMarks: number;
  time: string;
  solved: boolean;
  type: "Solved" | "Unsolved";
  pdfUrl?: string;
}

export interface QuizQuestion {
  id: string;
  subject: string;
  text: string;
  options: string[];
  correctAnswer: number; // Index in options
  points: number;
  badge?: string;
  badgeReason?: string;
}

export interface SavedItem {
  id: string;
  type: "formula" | "question" | "paper" | "chapter";
  item: any;
}

export interface GpaSubject {
  id: string;
  name: string;
  creditHour: number;
  currentGrade: string; // e.g., "A", "B+", "A+", "C"
  targetGrade: string;
  icon: string;
}

export interface StudyGroup {
  id: string;
  name: string;
  membersCount: string;
  description: string;
  tags: string[];
  joined: boolean;
  subject: string;
}

export interface Doubt {
  id: string;
  title: string;
  replies: number;
  groupName: string;
  color: string;
}

export interface CompareResult {
  score: number;
  strengths: string[];
  mistakes: {
    incorrectText: string;
    correctTerm: string;
    explanation: string;
  }[];
  missingKeywords: string[];
  coachingTip: string;
}
