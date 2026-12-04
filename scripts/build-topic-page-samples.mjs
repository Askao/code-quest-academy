// Picks one exam-style question per GCSE topic for the public topic pages
// (src/routes/gcse-python.$slug.tsx), and counts each topic's questions, so
// those pages don't have to load the whole question bank.
//
//   node scripts/build-topic-page-samples.mjs
//
// Run again whenever src/content/assessments/*.json changes; a test checks
// the two still agree.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (board) =>
  JSON.parse(fs.readFileSync(path.join(root, `src/content/assessments/${board}.json`), "utf8"));
const questions = [...read("ocr"), ...read("aqa")];

const out = {};
for (const q of questions) {
  const t = (out[q.topic] ??= { examQuestions: 0, sample: null });
  t.examQuestions += 1;
}
for (const [topic, t] of Object.entries(out)) {
  // A short, written question that shows the style: OCR first, then AQA.
  const pick =
    questions.find(
      (q) =>
        q.topic === topic && q.board === "ocr" && q.format === "text" && Number(q.ability) === 1,
    ) ??
    questions.find(
      (q) =>
        q.topic === topic && q.board === "aqa" && q.format === "text" && Number(q.ability) === 1,
    ) ??
    null;
  t.sample = pick && {
    id: pick.id,
    board: pick.board,
    question: pick.question,
    marks: Number(pick.marks),
    markScheme: pick.markScheme.map((m) => ({ text: m.text, marks: Number(m.marks) })),
  };
}
const dest = path.join(root, "src/content/topic-page-samples.json");
fs.writeFileSync(dest, JSON.stringify(out, null, 2) + "\n");
console.log(`Wrote ${path.relative(root, dest)}: ${Object.keys(out).length} topics`);
