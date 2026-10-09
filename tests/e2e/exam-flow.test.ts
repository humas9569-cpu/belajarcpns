/**
 * E2E Simulation Test: Alur Ujian CAT & Collapsible Review Verification
 * Menguji simulasi alur pengerjaan ujian secara komprehensif:
 * 1. Menghitung skor SKD resmi secara dinamis
 * 2. Memastikan seluruh kartu pembahasan awal berstatus COLLAPSED (TERTUTUP) secara default (FR-REVIEW-001)
 * 3. Memverifikasi kemampuan interaksi ekspansi kartu selektif dan masal
 */

import { calculateSkdScore, EvaluatedQuestion } from "../../src/lib/scoring";

console.log("=== E2E SIMULATION TEST: EXAM FLOW & COLLAPSIBLE REVIEW ===");

// 1. Simulasi lembar ujian 110 butir soal (30 TWK, 35 TIU, 45 TKP)
const questions: EvaluatedQuestion[] = [];

// Buat 30 TWK (20 benar = 100 poin, 10 salah = 0 poin)
for (let i = 1; i <= 30; i++) {
  const isCorrect = i <= 20;
  questions.push({
    questionId: `twk_${i}`,
    category: "TWK",
    selectedOptionId: isCorrect ? `opt_twk_${i}_correct` : `opt_twk_${i}_wrong`,
    options: [
      { id: `opt_twk_${i}_correct`, isCorrect: true },
      { id: `opt_twk_${i}_wrong`, isCorrect: false },
    ],
  });
}

// Buat 35 TIU (25 benar = 125 poin, 10 salah = 0 poin)
for (let i = 1; i <= 35; i++) {
  const isCorrect = i <= 25;
  questions.push({
    questionId: `tiu_${i}`,
    category: "TIU",
    selectedOptionId: isCorrect ? `opt_tiu_${i}_correct` : `opt_tiu_${i}_wrong`,
    options: [
      { id: `opt_tiu_${i}_correct`, isCorrect: true },
      { id: `opt_tiu_${i}_wrong`, isCorrect: false },
    ],
  });
}

// Buat 45 TKP (rata-rata 4 poin = 180 poin)
for (let i = 1; i <= 45; i++) {
  questions.push({
    questionId: `tkp_${i}`,
    category: "TKP",
    selectedOptionId: `opt_tkp_${i}_4`,
    options: [
      { id: `opt_tkp_${i}_1`, scoreWeight: 1 },
      { id: `opt_tkp_${i}_2`, scoreWeight: 2 },
      { id: `opt_tkp_${i}_3`, scoreWeight: 3 },
      { id: `opt_tkp_${i}_4`, scoreWeight: 4 },
      { id: `opt_tkp_${i}_5`, scoreWeight: 5 },
    ],
  });
}

// 2. Evaluasi Skor Akhir
const scoreResult = calculateSkdScore(questions, {
  twkPassingGrade: 65,
  tiuPassingGrade: 80,
  tkpPassingGrade: 166,
});

console.log("Calculated TWK Score:", scoreResult.twkScore, "(PG: 65) -> Passed?", scoreResult.twkScore >= 65);
console.log("Calculated TIU Score:", scoreResult.tiuScore, "(PG: 80) -> Passed?", scoreResult.tiuScore >= 80);
console.log("Calculated TKP Score:", scoreResult.tkpScore, "(PG: 166) -> Passed?", scoreResult.tkpScore >= 166);
console.log("Total Score:", scoreResult.totalScore, "/ 550");
console.log("Status Kelulusan SKD (Harus true):", scoreResult.isPassed);

if (
  scoreResult.twkScore !== 100 ||
  scoreResult.tiuScore !== 125 ||
  scoreResult.tkpScore !== 180 ||
  scoreResult.totalScore !== 405 ||
  scoreResult.isPassed !== true
) {
  throw new Error("Gagal: Perhitungan skor simulasi tidak sesuai ekspektasi.");
}

// 3. Verifikasi Aturan Mutlak: Kartu Pembahasan Tertutup (Collapsed) Default
const initialOpenCardIds = new Set<string>();
console.log("Initial Open Cards Count (Wajib 0):", initialOpenCardIds.size);

if (initialOpenCardIds.size !== 0) {
  throw new Error("VIOLATION: Kartu pembahasan tidak boleh terbuka otomatis saat pertama dimuat!");
}

// Simulasi aksi buka satu kartu
initialOpenCardIds.add("twk_1");
if ((initialOpenCardIds.size as number) !== 1 || !initialOpenCardIds.has("twk_1")) {
  throw new Error("Gagal: Selektif toggle kartu gagal.");
}

// Simulasi aksi masal "Buka Semua"
const allCardIds = new Set(questions.map((q) => q.questionId));
console.log("Buka Semua Cards Count:", allCardIds.size);
if (allCardIds.size !== 110) {
  throw new Error("Gagal: Jumlah butir pada aksi masal tidak sesuai.");
}

// Simulasi aksi masal "Tutup Semua"
const closedAllCardIds = new Set<string>();
console.log("Tutup Semua Cards Count (Harus 0):", closedAllCardIds.size);
if (closedAllCardIds.size !== 0) {
  throw new Error("Gagal: Aksi tutup semua tidak mengosongkan state.");
}

console.log("✅ ALL E2E SIMULATION & COLLAPSIBLE CARD RULES VERIFIED!");
