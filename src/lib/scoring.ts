import { QuestionCategory } from "@/types";

export interface EvaluatedQuestion {
  questionId: string;
  category: QuestionCategory;
  selectedOptionId?: string | null;
  correctOptionId?: string | null; // Untuk TWK & TIU
  options: {
    id: string;
    isCorrect?: boolean;
    scoreWeight?: number; // 1-5 untuk TKP
  }[];
}

export interface ExamPassingGradeConfig {
  twkPassingGrade: number; // default: 65
  tiuPassingGrade: number; // default: 80
  tkpPassingGrade: number; // default: 166
}

export interface ScoreCalculationResult {
  twkScore: number;
  tiuScore: number;
  tkpScore: number;
  totalScore: number;
  isPassed: boolean;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
}

/**
 * Mesin Penilai Resmi SKD CPNS:
 * - TWK: Benar = 5 poin, Salah = 0 poin, Kosong = 0 poin.
 * - TIU: Benar = 5 poin, Salah = 0 poin, Kosong = 0 poin.
 * - TKP: Nilai sesuai bobot opsi yang dipilih (1 - 5 poin), Kosong = 0 poin.
 * - Passing Grade: Lulus jika TWK, TIU, dan TKP memenuhi ambang batas secara serentak.
 */
export function calculateSkdScore(
  questions: EvaluatedQuestion[],
  passingGrade: ExamPassingGradeConfig = {
    twkPassingGrade: 65,
    tiuPassingGrade: 80,
    tkpPassingGrade: 166,
  }
): ScoreCalculationResult {
  let twkScore = 0;
  let tiuScore = 0;
  let tkpScore = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  for (const q of questions) {
    if (!q.selectedOptionId) {
      unansweredCount++;
      continue;
    }

    if (q.category === "TWK" || q.category === "TIU") {
      const correctOption = q.options.find((opt) => opt.isCorrect);
      if (correctOption && correctOption.id === q.selectedOptionId) {
        const points = 5;
        if (q.category === "TWK") twkScore += points;
        else tiuScore += points;
        correctCount++;
      } else {
        incorrectCount++;
      }
    } else if (q.category === "TKP") {
      const selectedOption = q.options.find((opt) => opt.id === q.selectedOptionId);
      const points = selectedOption?.scoreWeight ?? 0;
      tkpScore += points;
      // Pada TKP, opsi bernilai 5 dianggap jawaban paling optimal
      if (points === 5) {
        correctCount++;
      } else {
        incorrectCount++;
      }
    }
  }

  const totalScore = twkScore + tiuScore + tkpScore;
  const isPassed =
    twkScore >= passingGrade.twkPassingGrade &&
    tiuScore >= passingGrade.tiuPassingGrade &&
    tkpScore >= passingGrade.tkpPassingGrade;

  return {
    twkScore,
    tiuScore,
    tkpScore,
    totalScore,
    isPassed,
    correctCount,
    incorrectCount,
    unansweredCount,
  };
}
