import {
  auditPackage,
  hasBlockingErrors,
  importPackageFileSchema,
  importQuestionSchema,
  imageRefSchema,
  normalizeImportInput,
  orderForStorage,
  type AuditReport,
  type ImportQuestion,
} from "../../src/lib/validations/package-import";
import { questionSchema } from "../../src/lib/validations/question";
import { DEFAULT_PACKAGE_COMPOSITION, type PackageComposition } from "../../src/lib/exam-policy";
import { twkQuestions } from "../../prisma/data/twk-questions";
import { tiuQuestions } from "../../prisma/data/tiu-questions";
import { tkpQuestions } from "../../prisma/data/tkp-questions";
import { paket02Questions } from "../../prisma/data/paket-02-questions";

console.log("=== UNIT TEST: PACKAGE IMPORT GATE ===");

const LABELS = ["A", "B", "C", "D", "E"] as const;

function assert(condition: boolean, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function at<T>(items: readonly T[], index: number): T {
  const item = items[index];
  if (item === undefined) throw new Error(`Indeks ${index} di luar jangkauan`);
  return item;
}

function codes(report: AuditReport): string[] {
  return report.errors.map((e) => e.code);
}

function warnCodes(report: AuditReport): string[] {
  return report.warnings.map((w) => w.code);
}

// Teks opsi sengaja berpanjang sama agar kunci tidak pernah menjadi opsi terpanjang.
function makeQuestion(category: "TWK" | "TIU" | "TKP", n: number): ImportQuestion {
  return {
    category,
    topic: `Topik ${category}`,
    difficulty: "SEDANG",
    questionText: `Soal sintetis ${category} nomor ${String(n).padStart(3, "0")}`,
    imageUrl: null,
    imageAlt: null,
    explanation: "Pembahasan sintetis untuk pengujian.",
    reference: null,
    options: LABELS.map((label, j) => {
      const text = `Opsi ${label} soal ${category}-${String(n).padStart(3, "0")}`;
      if (category === "TKP") {
        return { label, optionText: text, isCorrect: false, scoreWeight: ((j + n) % 5) + 1 };
      }
      return { label, optionText: text, isCorrect: j === n % 5, scoreWeight: 0 };
    }),
  };
}

function makePackage(composition: PackageComposition): ImportQuestion[] {
  return [
    ...Array.from({ length: composition.TWK }, (_, i) => makeQuestion("TWK", i + 1)),
    ...Array.from({ length: composition.TIU }, (_, i) => makeQuestion("TIU", i + 1)),
    ...Array.from({ length: composition.TKP }, (_, i) => makeQuestion("TKP", i + 1)),
  ];
}

const full: PackageComposition = { ...DEFAULT_PACKAGE_COMPOSITION };


// 1. Paket valid
const valid = makePackage(full);
const validReport = auditPackage(valid, full);
assert(validReport.errors.length === 0, `Paket valid memiliki error: ${JSON.stringify(validReport.errors)}`);
assert(validReport.warnings.length === 0, `Paket valid memiliki warning: ${JSON.stringify(validReport.warnings)}`);
assert(validReport.total === 110, "Total soal paket valid harus 110");
assert(!hasBlockingErrors(validReport), "hasBlockingErrors harus false pada paket valid");
console.log("OK paket sintetis valid 30/35/45");

// 2. Satu kasus per aturan ERROR
{
  const pkg = makePackage(full);
  const first = at(pkg, 0);
  pkg[0] = { ...first, options: first.options.map((o, j) => (j === 1 ? { ...o, label: "A" } : o)) };
  const r = auditPackage(pkg, full);
  assert(codes(r).includes("LABEL_OPSI_TIDAK_VALID"), "Label duplikat harus error");
  const issue = r.errors.find((e) => e.code === "LABEL_OPSI_TIDAK_VALID");
  assert(issue?.questionIndex === 0 && issue.message.includes("nomor 1"), "Pesan label harus menyebut nomor soal 1");
}
{
  const pkg = makePackage(full);
  pkg[1] = { ...at(pkg, 1), options: at(pkg, 1).options.map((o) => ({ ...o, isCorrect: false })) };
  const r = auditPackage(pkg, full);
  assert(codes(r).includes("KUNCI_TIDAK_TEPAT_SATU") && r.errors[0]?.questionIndex === 1, "Tanpa kunci harus error");
}
{
  const pkg = makePackage(full);
  pkg[2] = { ...at(pkg, 2), options: at(pkg, 2).options.map((o) => ({ ...o, isCorrect: true })) };
  assert(codes(auditPackage(pkg, full)).includes("KUNCI_TIDAK_TEPAT_SATU"), "Dua kunci atau lebih harus error");
}
{
  const pkg = makePackage(full);
  const idx = pkg.findIndex((q) => q.category === "TKP");
  const base = at(pkg, idx);
  pkg[idx] = { ...base, options: base.options.map((o, j) => (j === 0 ? { ...o, scoreWeight: 0 } : o)) };
  const r = auditPackage(pkg, full);
  assert(codes(r).includes("TKP_BOBOT_TIDAK_VALID"), "Bobot TKP 0 harus error dan tidak dikoersi");
}
{
  const pkg = makePackage(full);
  const idx = pkg.findIndex((q) => q.category === "TKP");
  const base = at(pkg, idx);
  pkg[idx] = { ...base, options: base.options.map((o, j) => ({ ...o, scoreWeight: j === 0 ? 6 : o.scoreWeight })) };
  assert(codes(auditPackage(pkg, full)).includes("TKP_BOBOT_TIDAK_VALID"), "Bobot TKP 6 harus error");
}
{
  const pkg = makePackage(full);
  const idx = pkg.findIndex((q) => q.category === "TKP");
  const base = at(pkg, idx);
  pkg[idx] = { ...base, options: base.options.map((o) => ({ ...o, scoreWeight: o.scoreWeight === 5 ? 4 : o.scoreWeight })) };
  assert(codes(auditPackage(pkg, full)).includes("TKP_BOBOT_LIMA_TIDAK_TEPAT_SATU"), "TKP tanpa bobot 5 harus error");
}
{
  const pkg = makePackage(full).slice(1);
  const r = auditPackage(pkg, full);
  const issue = r.errors.find((e) => e.code === "KOMPOSISI_TIDAK_SESUAI");
  assert(issue !== undefined && issue.questionIndex === null, "Komposisi salah harus error tingkat paket");
  assert(issue.message.includes("TWK") && issue.message.includes("30") && issue.message.includes("29"), "Pesan komposisi harus memuat harapan dan aktual");
  assert(r.errors.filter((e) => e.code === "KOMPOSISI_TIDAK_SESUAI").length === 1, "Satu isu per kategori yang salah");
}
{
  const pkg = makePackage(full);
  pkg[5] = { ...at(pkg, 5), questionText: `  ${at(pkg, 0).questionText.toUpperCase().replace(/ /g, "   ")}  ` };
  const r = auditPackage(pkg, full);
  const issue = r.errors.find((e) => e.code === "SOAL_DUPLIKAT");
  assert(issue !== undefined && issue.questionIndex === 5 && issue.message.includes("nomor 1"), "Soal duplikat ternormalisasi harus error");
}
{
  // Templat figural: teks sama tetapi gambar berbeda bukan duplikat.
  const comp: PackageComposition = { TWK: 2, TIU: 0, TKP: 0 };
  const a: ImportQuestion = { ...makeQuestion("TWK", 1), questionText: "Gambar manakah yang tepat?", imageUrl: "/assets/soal/a.svg", imageAlt: "A" };
  const b: ImportQuestion = { ...a, imageUrl: "/assets/soal/b.svg" };
  assert(!codes(auditPackage([a, b], comp)).includes("SOAL_DUPLIKAT"), "Templat figural berbeda gambar bukan duplikat");
  assert(codes(auditPackage([a, { ...a }], comp)).includes("SOAL_DUPLIKAT"), "Figural identik harus duplikat");
}
console.log("OK aturan ERROR");

// 3. Warning
{
  const comp: PackageComposition = { TWK: 10, TIU: 0, TKP: 0 };
  const pkg = makePackage(comp).map((q) => ({
    ...q,
    options: q.options.map((o) => ({
      ...o,
      isCorrect: o.label === "A",
      optionText: o.label === "A" ? `${o.optionText} dengan tambahan keterangan yang jauh lebih panjang` : o.optionText,
    })),
  }));
  const r = auditPackage(pkg, comp);
  assert(r.errors.length === 0, `Tidak boleh ada error: ${JSON.stringify(r.errors)}`);
  const wc = warnCodes(r);
  assert(wc.includes("KUNCI_POSISI_TIMPANG"), "Kunci timpang harus warning");
  assert(wc.includes("KUNCI_HURUF_TIDAK_PERNAH"), "Huruf tak pernah jadi kunci harus warning");
  assert(wc.includes("KUNCI_OPSI_TERPANJANG"), "Kunci terpanjang harus warning");
  assert(!hasBlockingErrors(r), "Warning tidak boleh memblokir");

  const small = auditPackage(pkg.slice(0, 9), { TWK: 9, TIU: 0, TKP: 0 });
  assert(small.warnings.length === 0, "Pemeriksaan bias hanya untuk kategori minimal 10 soal");
}
{
  const comp: PackageComposition = { TWK: 0, TIU: 0, TKP: 10 };
  const pkg = makePackage(comp).map((q) => ({
    ...q,
    options: q.options.map((o) => ({
      ...o,
      optionText: o.scoreWeight === 5 ? `${o.optionText} dengan uraian yang sangat panjang sekali` : o.optionText,
    })),
  }));
  assert(warnCodes(auditPackage(pkg, comp)).includes("KUNCI_OPSI_TERPANJANG"), "TKP bobot 5 terpanjang harus warning");
}
{
  const comp: PackageComposition = { TWK: 0, TIU: 0, TKP: 1 };
  const base = makeQuestion("TKP", 1);
  const q: ImportQuestion = { ...base, options: base.options.map((o, j) => ({ ...o, scoreWeight: [1, 1, 2, 3, 5][j] })) };
  assert(warnCodes(auditPackage([q], comp)).includes("TKP_BOBOT_TIDAK_BERBEDA"), "Bobot TKP tidak berbeda harus warning");
}
{
  const comp: PackageComposition = { TWK: 1, TIU: 0, TKP: 0 };
  const base = makeQuestion("TWK", 1);
  const withImage: ImportQuestion = { ...base, imageUrl: "/assets/soal/a.svg", imageAlt: "  " };
  const r1 = auditPackage([withImage], comp);
  assert(warnCodes(r1).includes("ALT_GAMBAR_HILANG"), "Gambar tanpa alt harus warning");
  const optionImage: ImportQuestion = {
    ...base,
    options: base.options.map((o, j) => (j === 0 ? { ...o, optionText: "/assets/soal/o.svg" } : o)),
  };
  assert(warnCodes(auditPackage([optionImage], comp)).includes("ALT_GAMBAR_HILANG"), "Opsi gambar tanpa alt harus warning");
  const withAlt: ImportQuestion = { ...withImage, imageAlt: "Diagram figural" };
  assert(!warnCodes(auditPackage([withAlt], comp)).includes("ALT_GAMBAR_HILANG"), "Alt terisi tidak boleh warning");
}
console.log("OK aturan WARNING");

// 4. imageRefSchema
for (const ok of ["/assets/soal/a.svg", "https://x.id/a.png", "/assets/soal/Fig-1_a.webp"]) {
  assert(imageRefSchema.safeParse(ok).success, `Harus diterima: ${ok}`);
}
for (const bad of [
  "http://x.id/a.png",
  "javascript:alert(1)",
  "/assets/soal/../x.svg",
  "/etc/passwd",
  "data:image/png;base64,AAAA",
  "https://",
  "/assets/soal/a.exe",
]) {
  assert(!imageRefSchema.safeParse(bad).success, `Harus ditolak: ${bad}`);
}
assert(questionSchema.shape.imageUrl.safeParse("/assets/soal/a.svg").success, "questionSchema harus menerima path lokal");
assert(questionSchema.shape.imageUrl.safeParse("").success, "questionSchema harus menerima string kosong");
assert(questionSchema.shape.imageUrl.safeParse(null).success, "questionSchema harus menerima null");
assert(!questionSchema.shape.imageUrl.safeParse("http://x.id/a.png").success, "questionSchema harus menolak http");
console.log("OK imageRefSchema");

// 5. Skema impor, opsi gambar, bentuk lama, urutan
{
  const q = { ...makeQuestion("TWK", 1), number: 99, orderIndex: 7 };
  const parsed = importQuestionSchema.safeParse(q);
  assert(parsed.success, "Field number/orderIndex harus diabaikan tanpa error");

  const bad = makeQuestion("TWK", 1);
  const badOptions = { ...bad, options: bad.options.map((o, j) => (j === 0 ? { ...o, optionText: "/etc/passwd" } : o)) };
  assert(!importQuestionSchema.safeParse(badOptions).success, "Opsi gambar tak valid harus ditolak");

  const wrapped = importPackageFileSchema.safeParse(normalizeImportInput([makeQuestion("TWK", 1)], "Paket Impor"));
  assert(wrapped.success && wrapped.data.title === "Paket Impor", "Bentuk lama (array) harus dibungkus");

  const mixed = [makeQuestion("TKP", 1), makeQuestion("TWK", 1), makeQuestion("TIU", 1), makeQuestion("TWK", 2)];
  const ordered = orderForStorage(mixed).map((x) => `${x.category}${x.questionText.slice(-3)}`);
  assert(ordered.join(",") === "TWK001,TWK002,TIU001,TKP001", `Urutan penyimpanan salah: ${ordered.join(",")}`);
}
console.log("OK skema impor dan urutan");

// 6. Regresi Paket 01
{
  const raw = [...twkQuestions, ...tiuQuestions, ...tkpQuestions];
  const parsed = raw.map((q) => importQuestionSchema.safeParse(q));
  const failures = parsed.flatMap((p, i) => (p.success ? [] : [`soal ${i + 1}: ${p.error.issues.map((x) => x.message).join("; ")}`]));
  assert(failures.length === 0, `Skema menolak data Paket 01:\n${failures.join("\n")}`);
  const questions = parsed.flatMap((p) => (p.success ? [p.data] : []));
  const report = auditPackage(questions, DEFAULT_PACKAGE_COMPOSITION);
  assert(report.errors.length === 0, `Paket 01 memiliki error:\n${report.errors.map((e) => e.message).join("\n")}`);
  const tally = new Map<string, number>();
  for (const w of report.warnings) tally.set(w.code, (tally.get(w.code) ?? 0) + 1);
  console.log(
    `OK regresi Paket 01: ${report.total} soal, 0 error, ${report.warnings.length} warning`,
    JSON.stringify(Object.fromEntries(tally)),
  );
}

// 7. Regresi Paket 02 (berkas hasil ekspor produksi)
{
  const parsed = paket02Questions.map((q) => importQuestionSchema.safeParse(q));
  const failures = parsed.flatMap((p, i) => (p.success ? [] : [`soal ${i + 1}: ${p.error.issues.map((x) => x.message).join("; ")}`]));
  assert(failures.length === 0, `Skema menolak data Paket 02:\n${failures.join("\n")}`);
  const questions = parsed.flatMap((p) => (p.success ? [p.data] : []));
  const report = auditPackage(questions, DEFAULT_PACKAGE_COMPOSITION);
  assert(report.errors.length === 0, `Paket 02 memiliki error:\n${report.errors.map((e) => e.message).join("\n")}`);
  console.log(`OK regresi Paket 02: ${report.total} soal, 0 error, ${report.warnings.length} warning`);
}

console.log("✅ ALL PACKAGE IMPORT TESTS PASSED!");
