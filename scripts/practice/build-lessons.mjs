// Builds a topic's lessons, quiz questions and lesson tasks from an authoring file, with every expected output
// produced by running the reference solution in real Pyodide (0.26.4).
//
//   npm i --no-save pyodide@0.26.4
//   TRACK=alevel node scripts/practice/build-lessons.mjs "<topic>" <authoring.mjs> [--write]
//
// The authoring file exports:
//   lessons: [{ title, summary, notes, worked_example, worked_example_note, worked_example_demo_input }]
//   quiz:    [{ lesson, question, options: [3 or 4], answer, explanation }]
//   tasks:   [{ lesson, key: "01" | "02" | "03" | "stretch", tier, difficulty, xp, title, brief, hints: [a, b],
//              inputs: [stdin, ...], solution, starter? }]   (key "stretch" marks the optional extra challenge)
// Without --write it prints each worked example's output and every task's input and output so they can be read
// against the wording. With --write it saves lessons, quiz and tasks into src/content/<track>-<topic>.json (the
// practice and homework pools are kept) and, if MIGRATION=<file>.sql is set, writes the migration for the task rows.
import { loadPyodide } from "pyodide";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const repo = new URL("../../", import.meta.url).href.replace("file:///", "");
const [topic, file] = process.argv.slice(2);
const TRACK = process.env.TRACK ?? "alevel";
const fileTopic = topic.replace(/\s+/g, "-");
const write = process.argv.includes("--write");
const { lessons, quiz, tasks } = await import(pathToFileURL(path.resolve(file)).href);

const py = await loadPyodide();
py.runPython(`
import json as __json__
def __make_test_input__(lines_json):
    __lines = __json__.loads(lines_json)
    __cursor = [0]
    def input(prompt=""):
        if __cursor[0] < len(__lines):
            __value = __lines[__cursor[0]]
            __cursor[0] += 1
            return __value
        return ""
    return input
`);
async function run(code, stdin) {
  const lines = stdin.length ? stdin.split("\n") : [];
  const out = [];
  py.setStdout({ batched: (s) => out.push(s) });
  py.setStderr({ batched: (s) => out.push(s) });
  const ns = py.globals.get("dict")();
  ns.set("input", py.globals.get("__make_test_input__")(JSON.stringify(lines)));
  try {
    await py.runPythonAsync(code, { globals: ns });
    return { output: out.join("\n").replace(/\n+$/, "") };
  } catch (e) {
    return { error: String(e.message).split("\n").slice(-2).join(" | ") };
  }
}
const q = (s) => "'" + String(s).replaceAll("'", "''") + "'";
let bad = 0;

// ---- lessons: every worked example must run on its demo input and print something
for (const [i, l] of lessons.entries()) {
  const r = await run(l.worked_example, (l.worked_example_demo_input ?? []).join("\n"));
  console.log(`\n--- lesson ${i + 1}: ${l.title}\n  worked example => ${r.error ? "ERROR " + r.error : JSON.stringify(r.output)}`);
  if (r.error || !r.output) bad++;
  if (!l.notes || l.notes.length < 400) { bad++; console.log("  NOTES TOO SHORT"); }
  if (!l.worked_example_note) { bad++; console.log("  NEEDS A WORKED EXAMPLE NOTE"); }
}
// ---- quiz: answer among 3 or 4 different options; at least 3 questions per lesson
for (const qq of quiz) {
  const ok = qq.options.includes(qq.answer) && new Set(qq.options).size === qq.options.length &&
    qq.options.length >= 3 && qq.options.length <= 4 && qq.lesson >= 1 && qq.lesson <= lessons.length && qq.explanation;
  if (!ok) { bad++; console.log("  BAD QUIZ QUESTION:", qq.question); }
}
for (let l = 1; l <= lessons.length; l++) {
  const n = quiz.filter((x) => x.lesson === l).length;
  if (n < 3) { bad++; console.log(`  lesson ${l} has only ${n} quiz questions (need 3)`); }
}
// ---- tasks
const rows = [];
const built = [];
for (const t of tasks) {
  const slug = `${TRACK}-${fileTopic}-t${t.lesson}-${t.key}`;
  console.log(`\n=== ${slug}  ${t.title}  (tier ${t.tier}, d${t.difficulty}${t.key === "stretch" ? ", stretch" : ""})`);
  const tests = [];
  for (const stdin of t.inputs) {
    const r = await run(t.solution, stdin);
    if (r.error) { bad++; console.log(`  ERROR on ${JSON.stringify(stdin)}: ${r.error}`); continue; }
    if (r.output.trim() === "") { bad++; console.log(`  EMPTY output for ${JSON.stringify(stdin)}`); continue; }
    tests.push({ stdin, expect: r.output });
    console.log(`  ${JSON.stringify(stdin).padEnd(40)} => ${JSON.stringify(r.output)}`);
  }
  if (tests.length < 3) { bad++; console.log("  TOO FEW TESTS"); }
  if (new Set(tests.map((x) => x.expect)).size < 2) { bad++; console.log("  EVERY TEST GIVES THE SAME ANSWER"); }
  if (t.hints.length < 2) { bad++; console.log("  NEEDS TWO HINTS"); }
  const empty = await run("", t.inputs[0]);
  if (!empty.error && empty.output === tests[0]?.expect) { bad++; console.log("  AN EMPTY PROGRAM PASSES"); }
  built.push({
    slug, lesson: t.lesson, tier: t.tier, difficulty: t.difficulty, xp: t.xp, ...(t.key === "stretch" ? { stretch: true } : {}),
    title: t.title, brief: t.brief, starter: t.starter ?? "", hints: t.hints, tests,
  });
  rows.push(`(${q(slug)}, ${q(TRACK)}, ${q(topic)}, ${q(t.title)}, 'See lesson content.', ${t.difficulty}, ${t.xp})`);
}
for (let l = 1; l <= lessons.length; l++) {
  const required = tasks.filter((t) => t.lesson === l && t.key !== "stretch").length;
  const stretch = tasks.filter((t) => t.lesson === l && t.key === "stretch").length;
  if (required < 3 || stretch < 1) { bad++; console.log(`  lesson ${l}: needs 3 required tasks and a stretch task (has ${required} and ${stretch})`); }
}

console.log(`\n${lessons.length} lessons, ${quiz.length} quiz questions, ${tasks.length} tasks, ${bad} problem(s)`);
if (write && !bad) {
  const contentPath = `${repo}src/content/${TRACK}-${fileTopic}.json`;
  const raw = fs.readFileSync(contentPath, "utf8");
  const data = JSON.parse(raw);
  data.lessons = lessons.map((l, i) => ({ slug: `${TRACK}-${fileTopic}-${i + 1}`, ...l }));
  data.quiz = quiz.map((x) => ({
    lessonSlug: `${TRACK}-${fileTopic}-${x.lesson}`, question: x.question, options: x.options, answer: x.answer, explanation: x.explanation,
  }));
  data.tasks = built.sort((a, b) => a.slug.localeCompare(b.slug, "en", { numeric: true }));
  const text = JSON.stringify(data, null, 2) + "\n";
  fs.writeFileSync(contentPath, raw.includes("\r\n") ? text.replace(/\n/g, "\r\n") : text);
  console.log("written:", contentPath);
  const name = process.env.MIGRATION;
  if (name) {
    fs.writeFileSync(
      `${repo}supabase/migrations/${name}`,
      `-- Lesson tasks for ${TRACK} ${topic}: rows so attempts, XP and skill tracking have something to point at.\n-- Wording, hints and tests are in src/content/${TRACK}-${fileTopic}.json; every task's reference solution was run\n-- against its exact test cases in Pyodide 0.26.4. Idempotent.\ninsert into public.challenges (slug, track, topic, title, brief, difficulty, xp) values\n${rows.join(",\n")}\non conflict (slug) do nothing;\n`,
    );
    console.log("wrote migration", name);
  }
}
process.exit(bad ? 1 : 0);
