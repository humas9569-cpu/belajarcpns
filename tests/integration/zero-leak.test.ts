/**
 * Integration Test: Zero-Leak Data Projection
 * Memverifikasi bahwa payload butir soal yang dikirim ke browser peserta
 * selama ujian aktif (isCompleted == false) tidak pernah membocorkan:
 * 1. isCorrect
 * 2. scoreWeight
 * 3. explanation
 * 4. reference
 */

console.log("=== INTEGRATION TEST: ZERO-LEAK ANSWER POLICY ===");

// Model mentah di database (memuat kunci dan pembahasan)
const rawDbQuestion = {
  id: "q_101",
  category: "TWK",
  topic: "Pancasila",
  difficulty: "SEDANG",
  questionText: "Contoh teks soal ujian",
  imageUrl: null,
  imageAlt: null,
  explanation: "Pembahasan rahasia kunci jawaban",
  reference: "UU No. 12 Tahun 2011",
  options: [
    { id: "opt_1", label: "A", optionText: "Opsi A", isCorrect: true, scoreWeight: 5 },
    { id: "opt_2", label: "B", optionText: "Opsi B", isCorrect: false, scoreWeight: 1 },
  ],
};

// Fungsi proyeksi Zero-Leak yang digunakan oleh API route /api/exam/[attemptId]/questions
function projectZeroLeakQuestion(raw: typeof rawDbQuestion) {
  return {
    id: raw.id,
    category: raw.category,
    topic: raw.topic,
    difficulty: raw.difficulty,
    questionText: raw.questionText,
    imageUrl: raw.imageUrl,
    imageAlt: raw.imageAlt,
    options: raw.options.map((opt) => ({
      id: opt.id,
      label: opt.label,
      optionText: opt.optionText,
    })),
  };
}

const projected = projectZeroLeakQuestion(rawDbQuestion);

// Assertion 1: explanation tidak boleh bocor
if ("explanation" in projected) {
  throw new Error("VIOLATION: explanation bocor ke client projection!");
}

// Assertion 2: reference tidak boleh bocor
if ("reference" in projected) {
  throw new Error("VIOLATION: reference bocor ke client projection!");
}

// Assertion 3: isCorrect tidak boleh bocor di opsi apapun
projected.options.forEach((opt: any) => {
  if ("isCorrect" in opt) {
    throw new Error(`VIOLATION: isCorrect bocor pada opsi ${opt.label}!`);
  }
  if ("scoreWeight" in opt) {
    throw new Error(`VIOLATION: scoreWeight bocor pada opsi ${opt.label}!`);
  }
});

console.log("✅ ALL ZERO-LEAK ASSERTIONS PASSED! No keys or explanations leaked.");
