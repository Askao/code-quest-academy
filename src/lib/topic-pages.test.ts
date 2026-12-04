import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { GCSE_TOPICS } from "./game.ts";
import { TOPIC_PAGES, topicPageBySlug, topicPagePath } from "./topic-pages.ts";

const sitemap = fs.readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const samples = JSON.parse(
  fs.readFileSync(new URL("../content/topic-page-samples.json", import.meta.url), "utf8"),
) as Record<string, { examQuestions: number; sample: { id: string } | null }>;
const bank = ["ocr", "aqa"].flatMap(
  (b) =>
    JSON.parse(
      fs.readFileSync(new URL(`../content/assessments/${b}.json`, import.meta.url), "utf8"),
    ) as { id: string; topic: string }[],
);

test("every GCSE topic has exactly one public page, with a clean, unique address", () => {
  for (const t of GCSE_TOPICS) {
    assert.equal(TOPIC_PAGES.filter((p) => p.topic === t.key).length, 1, `${t.key}: no page`);
  }
  assert.equal(new Set(TOPIC_PAGES.map((p) => p.slug)).size, TOPIC_PAGES.length);
  for (const p of TOPIC_PAGES) {
    assert.match(p.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, `${p.slug}: not a clean address`);
    assert.equal(topicPageBySlug(p.slug), p);
    assert.equal(topicPagePath(p.topic), `/gcse-python/${p.slug}`);
  }
  assert.equal(topicPageBySlug("nope"), null);
});

test("titles and descriptions are a sensible length for search results", () => {
  for (const p of TOPIC_PAGES) {
    assert.ok(p.title.length <= 75, `${p.slug}: title is ${p.title.length} characters`);
    assert.ok(
      p.description.length >= 80 && p.description.length <= 170,
      `${p.slug}: description is ${p.description.length} characters`,
    );
    assert.ok(/GCSE/.test(p.title), `${p.slug}: title should say GCSE`);
  }
});

test("the sitemap lists the topic list and every topic page", () => {
  assert.ok(sitemap.includes("<loc>https://www.hcodeacademy.co.uk/gcse-python</loc>"));
  for (const p of TOPIC_PAGES) {
    assert.ok(
      sitemap.includes(`<loc>https://www.hcodeacademy.co.uk/gcse-python/${p.slug}</loc>`),
      `${p.slug}: not in the sitemap`,
    );
  }
});

test("the exam samples are up to date with the question bank", () => {
  for (const [topic, s] of Object.entries(samples)) {
    assert.equal(
      s.examQuestions,
      bank.filter((q) => q.topic === topic).length,
      `${topic}: run node scripts/build-topic-page-samples.mjs`,
    );
    if (s.sample)
      assert.ok(
        bank.some((q) => q.id === s.sample!.id),
        `${topic}: sample gone`,
      );
  }
});
