import { test } from "node:test";
import assert from "node:assert/strict";
import { isCourse, tracksToShow } from "./courses.ts";

test("a student with no choice and no history sees GCSE only", () => {
  assert.deepEqual(tracksToShow({ course: null, classTracks: [], skillTracks: [] }), ["gcse"]);
});

test("A level appears for an A level class, or once A level tasks have been done", () => {
  assert.deepEqual(tracksToShow({ course: null, classTracks: ["alevel"], skillTracks: [] }), [
    "gcse",
    "alevel",
  ]);
  assert.deepEqual(tracksToShow({ course: null, classTracks: [], skillTracks: ["alevel"] }), [
    "gcse",
    "alevel",
  ]);
});

test("choosing A level adds it; choosing both shows both", () => {
  assert.deepEqual(tracksToShow({ course: "alevel", classTracks: [], skillTracks: [] }), [
    "alevel",
  ]);
  assert.deepEqual(tracksToShow({ course: "both", classTracks: [], skillTracks: [] }), [
    "gcse",
    "alevel",
  ]);
});

test("A level only still shows GCSE if the student has GCSE history or a GCSE class", () => {
  assert.deepEqual(tracksToShow({ course: "alevel", classTracks: ["gcse"], skillTracks: [] }), [
    "gcse",
    "alevel",
  ]);
  assert.deepEqual(tracksToShow({ course: "alevel", classTracks: [], skillTracks: ["gcse"] }), [
    "gcse",
    "alevel",
  ]);
});

test("choosing GCSE does not hide A level from someone already in an A level class", () => {
  assert.deepEqual(tracksToShow({ course: "gcse", classTracks: ["alevel"], skillTracks: [] }), [
    "gcse",
    "alevel",
  ]);
});

test("isCourse only accepts the three values", () => {
  assert.ok(isCourse("gcse") && isCourse("alevel") && isCourse("both"));
  assert.ok(!isCourse("") && !isCourse(null) && !isCourse("GCSE"));
});
