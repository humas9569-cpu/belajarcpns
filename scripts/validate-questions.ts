import { twkQuestions } from "../prisma/data/twk-questions";
import { tiuQuestions } from "../prisma/data/tiu-questions";
import { tkpQuestions } from "../prisma/data/tkp-questions";

const errors: string[] = [];

twkQuestions.forEach((q, idx) => {
  if (q.options.length !== 5) errors.push("TWK[" + idx + "] options count: " + q.options.length);
  const correctCount = q.options.filter((o) => o.isCorrect).length;
  if (correctCount !== 1) errors.push("TWK[" + idx + "] correct count: " + correctCount);
});

tiuQuestions.forEach((q, idx) => {
  if (q.options.length !== 5) errors.push("TIU[" + idx + "] options count: " + q.options.length);
  const correctCount = q.options.filter((o) => o.isCorrect).length;
  if (correctCount !== 1) errors.push("TIU[" + idx + "] correct count: " + correctCount);
});

tkpQuestions.forEach((q, idx) => {
  if (q.options.length !== 5) errors.push("TKP[" + idx + "] options count: " + q.options.length);
  const weights = q.options
    .map((o) => o.scoreWeight)
    .sort((a, b) => (a ?? 0) - (b ?? 0))
    .join(",");
  if (weights !== "1,2,3,4,5") errors.push("TKP[" + idx + "] weights mismatch: " + weights);
});

if (errors.length > 0) {
  console.error("Validation errors found (" + errors.length + "):", errors);
  process.exit(1);
} else {
  console.log("ALL 110 QUESTIONS PASSED VALIDATION! (TWK & TIU: 1 correct each, TKP: weights 1-5 exact)");
}
