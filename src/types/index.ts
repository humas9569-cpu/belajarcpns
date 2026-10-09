export type Role = "PARTICIPANT" | "ADMIN";

export type QuestionCategory = "TWK" | "TIU" | "TKP";

export type PackageStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type ContentStatus = "DRAFT" | "PUBLISHED";

export interface UserSession {
  id: string;
  email: string;
  name: string;
  role: Role;
}

export interface QuestionClientView {
  id: string;
  orderIndex: number;
  category: QuestionCategory;
  topic: string;
  questionText: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
  options: {
    id: string;
    label: string;
    optionText: string;
  }[];
  currentAnswer?: {
    selectedOptionId?: string | null;
    isFlaggedReview: boolean;
  };
}

export interface QuestionReviewItem {
  questionId: string;
  orderIndex: number;
  category: QuestionCategory;
  topic: string;
  questionText: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
  options: {
    id: string;
    label: string;
    optionText: string;
    scoreWeight?: number; // Nilai opsi TKP 1-5
  }[];
  userSelectedOptionId?: string | null;
  correctOptionId?: string | null; // Untuk TWK & TIU
  isCorrect?: boolean;             // Untuk TWK & TIU
  earnedScore?: number;            // Untuk TKP
  explanation: string;
  reference?: string | null;
}

export interface ExamScoreSummary {
  attemptId: string;
  twkScore: number;
  tiuScore: number;
  tkpScore: number;
  totalScore: number;
  isPassed: boolean;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  twkPassingGrade: number;
  tiuPassingGrade: number;
  tkpPassingGrade: number;
}
