import type { TrackKey } from "./game";

/** Which course a student says they are studying (account page). Optional:
 * nothing is stored until they choose, and the site still shows A level to
 * anyone in an A level class or who has done A level tasks. */
export type Course = "gcse" | "alevel" | "both";

export const COURSES: { id: Course; label: string; hint: string }[] = [
  { id: "gcse", label: "GCSE", hint: "Lessons and practice for GCSE computer science" },
  { id: "alevel", label: "A level", hint: "Recursion, objects, algorithms and data structures" },
  { id: "both", label: "Both", hint: "Show GCSE and A level together" },
];

export function isCourse(value: unknown): value is Course {
  return value === "gcse" || value === "alevel" || value === "both";
}

/**
 * Which courses someone may switch between on Lessons and Practise:
 * - teachers, and students in no class: both, freely;
 * - students in an A level class: both (GCSE is the foundations of A level);
 * - students only in GCSE classes: GCSE only.
 */
export function allowedTracks(opts: {
  isTeacher: boolean;
  classTracks: readonly TrackKey[];
}): TrackKey[] {
  if (opts.isTeacher || opts.classTracks.length === 0 || opts.classTracks.includes("alevel")) {
    return ["gcse", "alevel"];
  }
  return ["gcse"];
}

/**
 * The tracks a student's dashboard shows, GCSE first.
 * - In an A level class: both.
 * - Only in GCSE classes: GCSE.
 * - In no class: GCSE unless they chose A level only and have never touched
 *   GCSE; A level when they chose it or have A level progress.
 */
export function tracksToShow(opts: {
  course: Course | null;
  classTracks: readonly TrackKey[];
  skillTracks: readonly TrackKey[];
}): TrackKey[] {
  if (opts.classTracks.includes("alevel")) return ["gcse", "alevel"];
  if (opts.classTracks.length > 0) return ["gcse"];
  const showGcse = opts.course !== "alevel" || opts.skillTracks.includes("gcse");
  const showAlevel =
    opts.course === "alevel" || opts.course === "both" || opts.skillTracks.includes("alevel");
  const tracks: TrackKey[] = [];
  if (showGcse) tracks.push("gcse");
  if (showAlevel) tracks.push("alevel");
  return tracks;
}
