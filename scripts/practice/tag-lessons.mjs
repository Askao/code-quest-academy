// Tags every practice task with the lesson it practises (`lesson`: 1 = the topic's first lesson).
//   node scripts/practice/tag-lessons.mjs          prints how many core tasks each lesson has
//   node scripts/practice/tag-lessons.mjs --write  saves the tags into src/content/gcse-<topic>.json
//
// A task belongs to the lesson that teaches the technique it mainly needs. The lists below were
// made by reading each task against its topic's lesson notes. Anything not listed in a topic goes to the
// topic's `rest` lesson (usually the exam-style one). Stretch tasks follow the same lists and are not
// counted towards a lesson's set.
import fs from "node:fs";

const repo = new URL("../../", import.meta.url).href.replace("file:///", "");

// topic -> { lessonNumber: [task keys], rest: lessonNumber }
const MAP = {
  "getting-started": {
    1: ["21", "22", "23", "24", "25"],
    2: ["26", "27", "28", "29", "30"],
    3: ["01", "02", "04", "31", "32", "33", "34"],
    rest: 4,
  },
  fundamentals: { 1: ["21", "22", "23", "24", "25"], 2: ["18", "26", "27", "28", "29"], rest: 3 },
  sequencing: {
    1: ["01", "02", "03", "14", "15"],
    2: ["04", "09", "11", "12", "13", "16", "17", "18", "19"],
    rest: 3,
  },
  selection: {
    1: ["01", "03", "06", "11", "12"],
    2: ["05", "13", "21", "22", "23"],
    3: ["02", "04", "07", "08", "09", "14", "15", "16", "17", "18", "19"],
    rest: 4,
  },
  iteration: {
    1: ["01", "03", "06", "11", "12"],
    2: ["02", "05", "07", "09", "13", "17", "20", "s2"],
    3: ["04", "08", "14", "15", "16"],
    4: ["18", "19", "21", "22", "23", "s3", "s4"],
    rest: 5,
  },
  "combining-techniques": {
    1: ["01", "02", "06", "07", "10"],
    2: ["03", "04", "08", "09", "11"],
    rest: 3,
  },
  lists: {
    1: ["01", "07", "11", "12", "14"],
    2: ["02", "03", "06", "13", "15", "16", "17"],
    rest: 3,
  },
  strings: {
    1: ["01", "04", "11", "13", "14", "15"],
    2: ["02", "03", "06", "07", "08", "12"],
    rest: 3,
  },
  functions: {
    1: ["01", "02", "03", "06", "11", "12", "13"],
    2: ["04", "05", "07", "08", "14", "15"],
    rest: 3,
  },
  files: {
    1: ["01", "02", "06", "11", "12", "13", "14"],
    2: ["03", "04", "07", "15", "16", "17"],
    rest: 3,
  },
  databases: { 1: ["02", "03", "11", "12", "13"], rest: 2 },
  "searching-sorting": {
    1: ["01", "02", "04", "05", "23"],
    2: ["03", "06", "07", "08", "24"],
    3: ["09", "10", "11", "12", "13"],
    5: ["25", "26", "27", "28", "29", "s1", "s2"],
    rest: 4,
  },
  "robust-programs": {
    2: ["09", "13", "14", "15", "16", "18", "19"],
    3: ["17", "28", "29", "30", "31"],
    4: ["20", "21", "22", "23", "24", "25"],
    5: ["26", "27", "32", "33", "34", "s3", "s4"],
    rest: 1,
  },
};

const write = process.argv.includes("--write");
let problems = 0;
for (const [topic, map] of Object.entries(MAP)) {
  const file = `${repo}src/content/gcse-${topic}.json`;
  const raw = fs.readFileSync(file, "utf8");
  const crlf = raw.includes("\r\n");
  const data = JSON.parse(raw);
  const lessonOf = new Map();
  for (const [lesson, keys] of Object.entries(map)) {
    if (lesson === "rest") continue;
    for (const k of keys) {
      if (lessonOf.has(k)) { problems++; console.log(`  ${topic}: ${k} is listed twice`); }
      lessonOf.set(k, Number(lesson));
    }
  }
  const counts = {};
  const known = new Set();
  data.practiceTasks = data.practiceTasks.map((t) => {
    const key = t.slug.replace(`gcse-${topic}-p-`, "");
    known.add(key);
    const lesson = lessonOf.get(key) ?? map.rest;
    if (!t.stretch) counts[lesson] = (counts[lesson] ?? 0) + 1;
    const { slug, lesson: _old, ...others } = t;
    return { slug, lesson, ...others };
  });
  for (const k of lessonOf.keys()) if (!known.has(k)) { problems++; console.log(`  ${topic}: no task ${k}`); }
  const lessons = data.lessons.length;
  const line = Array.from({ length: lessons }, (_, i) => `L${i + 1}:${counts[i + 1] ?? 0}`).join("  ");
  console.log(`${topic.padEnd(22)} ${line}`);
  if (write) {
    const text = JSON.stringify(data, null, 2) + "\n";
    fs.writeFileSync(file, crlf ? text.replace(/\n/g, "\r\n") : text);
  }
}
if (problems) process.exit(1);
