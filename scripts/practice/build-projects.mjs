// Adds multi-part GCSE projects (Part A, B, C) to the content files from an authoring file, with every expected
// output produced by running the reference solution (Python in Pyodide 0.26.4, SQL in sql.js).
//
//   npm i --no-save pyodide@0.26.4 sql.js
//   node scripts/practice/build-projects.mjs <authoring.mjs> [--write]
//
// An authoring file exports `projects`: { topic, group, title, sql?, parts: [{ part, subtitle, tier, difficulty, xp,
// brief, hints: [a, b], inputs: [stdin, ...] + solution (Python)  |  schema + query (SQL) }] }.
// Without --write it prints every input and output so they can be read against the brief. With --write it adds the
// parts to `projectTasks` in src/content/gcse-<topic>.json and writes the migration (MIGRATION=<file>.sql).
import { loadPyodide } from "pyodide";
import initSqlJs from "sql.js";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const repo = new URL("../../", import.meta.url).href.replace("file:///", "");
const file = process.argv[2];
const write = process.argv.includes("--write");
const { projects } = await import(pathToFileURL(path.resolve(file)).href);

const py = await loadPyodide();
py.runPython(`
import json as __json__, os as __os__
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
def __clean_workdir__():
    for __name in __os__.listdir("."):
        __path = __os__.path.join(".", __name)
        if __os__.path.isfile(__path):
            try:
                __os__.remove(__path)
            except OSError:
                pass
`);
async function runPython(code, stdin) {
  py.runPython("__clean_workdir__()");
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

const SQL = await initSqlJs();
function runSql(script) {
  const db = new SQL.Database();
  try {
    const results = db.exec(script);
    const last = results[results.length - 1];
    if (!last) return { output: "" };
    return { output: last.values.map((row) => row.map((c) => String(c ?? "")).join(", ")).join("\n").trim() };
  } catch (e) {
    return { error: String(e.message) };
  } finally {
    db.close();
  }
}

const q = (s) => "'" + String(s).replaceAll("'", "''") + "'";
let bad = 0;
const rows = [];
const perTopic = new Map();

for (const project of projects) {
  const target = `${repo}src/content/gcse-${project.topic}.json`;
  if (!perTopic.has(project.topic)) perTopic.set(project.topic, JSON.parse(fs.readFileSync(target, "utf8")));
  const data = perTopic.get(project.topic);
  const existing = (data.projectTasks ?? []).filter((t) => t.group !== project.group);
  const added = [];
  for (const p of project.parts) {
    const slug = `gcse-${project.topic}-proj1${p.part.toLowerCase()}`;
    console.log(`\n=== ${slug}  ${project.title} - Part ${p.part}: ${p.subtitle}`);
    const tests = [];
    if (project.sql) {
      const r = runSql(p.schema + p.query);
      if (r.error || r.output === "") { bad++; console.log("  PROBLEM:", r.error ?? "empty result"); continue; }
      console.log(`  ${p.query}\n${r.output.split("\n").map((l) => "    " + l).join("\n")}`);
      tests.push({ expect: r.output });
    } else {
      for (const stdin of p.inputs) {
        const r = await runPython(p.solution, stdin);
        if (r.error) { bad++; console.log(`  ERROR on ${JSON.stringify(stdin)}: ${r.error}`); continue; }
        if (r.output.trim() === "") { bad++; console.log(`  EMPTY output for ${JSON.stringify(stdin)}`); continue; }
        tests.push({ stdin, expect: r.output });
        console.log(`  ${JSON.stringify(stdin).padEnd(44)} => ${JSON.stringify(r.output)}`);
      }
      if (tests.length < 3) { bad++; console.log("  TOO FEW TESTS"); }
      if (new Set(tests.map((t) => t.expect)).size < 2) { bad++; console.log("  EVERY TEST GIVES THE SAME ANSWER"); }
      const empty = await runPython("", p.inputs[0]);
      if (!empty.error && empty.output === tests[0]?.expect) { bad++; console.log("  AN EMPTY PROGRAM PASSES"); }
    }
    if (p.hints.length < 2) { bad++; console.log("  NEEDS TWO HINTS"); }
    added.push({
      slug, tier: p.tier, difficulty: p.difficulty, xp: p.xp, group: project.group, part: p.part,
      title: `${project.title} — Part ${p.part}: ${p.subtitle}`, brief: p.brief,
      starter: project.sql ? p.schema : "", hints: p.hints, tests,
    });
    rows.push(`(${q(slug)}, 'gcse', ${q(project.topic)}, ${q(`${project.title} — Part ${p.part}`)}, 'See lesson content.', ${p.difficulty}, ${p.xp}, true)`);
  }
  data.projectTasks = [...existing, ...added];
}

console.log(`\n${projects.length} projects, ${bad} problem(s)`);
if (write && !bad) {
  for (const [topic, data] of perTopic) {
    const target = `${repo}src/content/gcse-${topic}.json`;
    const raw = fs.readFileSync(target, "utf8");
    const text = JSON.stringify(data, null, 2) + "\n";
    fs.writeFileSync(target, raw.includes("\r\n") ? text.replace(/\n/g, "\r\n") : text);
  }
  const name = process.env.MIGRATION;
  if (name) {
    fs.writeFileSync(
      `${repo}supabase/migrations/${name}`,
      `-- Capstone projects for Getting started, Files, Databases, Robust programs and Searching & sorting: a three-part\n-- build each. Wording, hints and tests are in src/content/gcse-*.json; every reference solution was run against its\n-- exact test cases (Pyodide 0.26.4 for Python, sql.js for SQL). Idempotent.\ninsert into public.challenges (slug, track, topic, title, brief, difficulty, xp, is_project) values\n${rows.join(",\n")}\non conflict (slug) do nothing;\n`,
    );
    console.log("wrote migration", name);
  }
}
process.exit(bad ? 1 : 0);
