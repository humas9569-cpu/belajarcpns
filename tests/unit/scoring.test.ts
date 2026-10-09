import { calculateSkdScore, EvaluatedQuestion } from "../../src/lib/scoring";

// Mock data pengujian scoring SKD
const sampleQuestions: EvaluatedQuestion[] = [
  // TWK 1: Jawaban Benar (+5)
  {
    questionId: "q_twk_1",
    category: "TWK",
    selectedOptionId: "opt_a",
    options: [
      { id: "opt_a", isCorrect: true },
      { id: "opt_b", isCorrect: false },
    ],
  },
  // TWK 2: Jawaban Salah (0)
  {
    questionId: "q_twk_2",
    category: "TWK",
    selectedOptionId: "opt_b",
    options: [
      { id: "opt_a", isCorrect: true },
      { id: "opt_b", isCorrect: false },
    ],
  },
  // TIU 1: Jawaban Benar (+5)
  {
    questionId: "q_tiu_1",
    category: "TIU",
    selectedOptionId: "opt_x",
    options: [
      { id: "opt_x", isCorrect: true },
      { id: "opt_y", isCorrect: false },
    ],
  },
  // TKP 1: Opsi Bobot 4
  {
    questionId: "q_tkp_1",
    category: "TKP",
    selectedOptionId: "opt_tkp_c",
    options: [
      { id: "opt_tkp_a", scoreWeight: 1 },
      { id: "opt_tkp_b", scoreWeight: 2 },
      { id: "opt_tkp_c", scoreWeight: 4 },
      { id: "opt_tkp_d", scoreWeight: 5 },
      { id: "opt_tkp_e", scoreWeight: 3 },
    ],
  },
  // TKP 2: Tidak Dijawab (0)
  {
    questionId: "q_tkp_2",
    category: "TKP",
    selectedOptionId: null,
    options: [
      { id: "opt_tkp_1", scoreWeight: 5 },
      { id: "opt_tkp_2", scoreWeight: 1 },
    ],
  },
];

console.log("=== UNIT TEST: SCORING ENGINE ===");
const result = calculateSkdScore(sampleQuestions, {
  twkPassingGrade: 5,
  tiuPassingGrade: 5,
  tkpPassingGrade: 4,
});

console.log("TWK Score (Expected 5):", result.twkScore);
console.log("TIU Score (Expected 5):", result.tiuScore);
console.log("TKP Score (Expected 4):", result.tkpScore);
console.log("Total Score (Expected 14):", result.totalScore);
console.log("isPassed (Expected true):", result.isPassed);
console.log("Unanswered (Expected 1):", result.unansweredCount);

if (
  result.twkScore === 5 &&
  result.tiuScore === 5 &&
  result.tkpScore === 4 &&
  result.totalScore === 14 &&
  result.isPassed === true &&
  result.unansweredCount === 1
) {
  console.log("✅ ALL SCORING ASSERTIONS PASSED!");
} else {
  console.error("❌ SCORING ASSERTIONS FAILED!");
  process.exit(1);
}
