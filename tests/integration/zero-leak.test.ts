/**
 * Integration Test: Zero-Leak Data Projection
 * Menguji modul NYATA src/lib/exam/zero-leak.ts (bukan salinan) serta berkas
 * pemakainya, agar regresi pada proyeksi soal aktif (isCompleted == false)
 * yang membocorkan isCorrect, scoreWeight, explanation, atau reference
 * langsung terdeteksi. Tidak membutuhkan database maupun server Next.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  EXAM_OPTION_SELECT,
  EXAM_QUESTION_SELECT,
  FORBIDDEN_OPTION_FIELDS,
  FORBIDDEN_QUESTION_FIELDS,
  toExamQuestionPayload,
} from "../../src/lib/exam/zero-leak";

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`VIOLATION: ${message}`);
  }
}

console.log("=== INTEGRATION TEST: ZERO-LEAK ANSWER POLICY ===");

// 1. Select Prisma tidak boleh memuat field rahasia (termasuk select opsi bersarang)
const questionSelectKeys = Object.keys(EXAM_QUESTION_SELECT);
const optionSelectKeys = Object.keys(EXAM_OPTION_SELECT);
const nestedOptionSelectKeys = Object.keys(EXAM_QUESTION_SELECT.options.select);

for (const field of FORBIDDEN_QUESTION_FIELDS) {
  assert(!questionSelectKeys.includes(field), `select soal memuat ${field}`);
}
for (const field of FORBIDDEN_OPTION_FIELDS) {
  assert(!optionSelectKeys.includes(field), `select opsi memuat ${field}`);
  assert(!nestedOptionSelectKeys.includes(field), `select opsi bersarang memuat ${field}`);
  assert(!questionSelectKeys.includes(field), `select soal memuat ${field}`);
}

const requiredQuestionFields = [
  "id",
  "category",
  "topic",
  "difficulty",
  "questionText",
  "imageUrl",
  "imageAlt",
  "options",
];
for (const field of requiredQuestionFields) {
  assert(questionSelectKeys.includes(field), `select soal kehilangan field ${field}`);
}
for (const field of ["id", "label", "optionText"]) {
  assert(optionSelectKeys.includes(field), `select opsi kehilangan field ${field}`);
}
assert(
  EXAM_QUESTION_SELECT.options.orderBy.label === "asc",
  "opsi harus tetap diurutkan berdasarkan label"
);

// 2. Mapper membuang field rahasia walaupun objek mentah memuatnya
const SENTINELS = [
  "SENTINEL_EXPLANATION_RAHASIA",
  "SENTINEL_REFERENCE_RAHASIA",
  "SENTINEL_CORRECT_FLAG",
  "SENTINEL_SCORE_WEIGHT",
];

const rawDbQuestion = {
  id: "q_101",
  category: "TWK" as const,
  topic: "Pancasila",
  difficulty: "SEDANG",
  questionText: "Contoh teks soal ujian",
  imageUrl: null,
  imageAlt: null,
  explanation: SENTINELS[0],
  reference: SENTINELS[1],
  options: [
    {
      id: "opt_1",
      label: "A",
      optionText: "Opsi A",
      isCorrect: SENTINELS[2],
      scoreWeight: SENTINELS[3],
    },
    {
      id: "opt_2",
      label: "B",
      optionText: "Opsi B",
      isCorrect: SENTINELS[2],
      scoreWeight: SENTINELS[3],
    },
  ],
};

const payload = toExamQuestionPayload(rawDbQuestion, 7);
const serialized = JSON.stringify(payload);

for (const field of [...FORBIDDEN_QUESTION_FIELDS, ...FORBIDDEN_OPTION_FIELDS]) {
  assert(!serialized.includes(`"${field}"`), `kunci ${field} bocor ke payload`);
}
for (const sentinel of SENTINELS) {
  assert(!serialized.includes(sentinel), `nilai rahasia ${sentinel} bocor ke payload`);
}

// Bentuk keluaran tetap: urutan kunci dan nilai tidak berubah
assert(
  Object.keys(payload).join(",") ===
    "id,orderIndex,category,topic,difficulty,questionText,imageUrl,imageAlt,options",
  "urutan atau himpunan kunci payload soal berubah"
);
assert(payload.orderIndex === 7, "orderIndex tidak diteruskan");
assert(payload.options.length === 2, "jumlah opsi berubah");
payload.options.forEach((opt) => {
  assert(
    Object.keys(opt).join(",") === "id,label,optionText",
    `kunci opsi ${opt.label} berubah`
  );
});
assert(payload.options[0].label === "A" && payload.options[1].label === "B", "urutan opsi berubah");

// 3. Tripwire: berkas pemakai tidak boleh punya select sendiri yang memuat field rahasia
const callSites = [
  "src/app/api/exam/[attemptId]/questions/route.ts",
  "src/app/(participant)/dashboard/ujian/[examId]/kerjakan/page.tsx",
];
const forbiddenSnippets = [
  "isCorrect: true",
  "scoreWeight: true",
  "explanation: true",
  "reference: true",
];

for (const relPath of callSites) {
  const source = readFileSync(resolve(__dirname, "../..", relPath), "utf8");
  for (const snippet of forbiddenSnippets) {
    assert(!source.includes(snippet), `${relPath} memuat "${snippet}"`);
  }
  assert(
    source.includes("@/lib/exam/zero-leak"),
    `${relPath} tidak mengimpor modul bersama zero-leak`
  );
  assert(source.includes("EXAM_QUESTION_SELECT"), `${relPath} tidak memakai EXAM_QUESTION_SELECT`);
  assert(source.includes("toExamQuestionPayload"), `${relPath} tidak memakai toExamQuestionPayload`);
}

console.log("✅ ALL ZERO-LEAK ASSERTIONS PASSED! No keys or explanations leaked.");
