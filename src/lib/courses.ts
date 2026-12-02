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
 * The tracks a student's dashboard shows, GCSE first. GCSE is open to everyone
 * (a teacher can set it for an A level class), so it is shown unless the
 * student chose A level only and has never touched GCSE. A level appears when
 * the student chose it, is in an A level class, or has A level skill progress.
 */
export function tracksToShow(opts: {
  course: Course | null;
  classTracks: readonly TrackKey[];
  skillTracks: readonly TrackKey[];
}): TrackKey[] {
  const seen = (track: TrackKey) =>
    opts.classTracks.includes(track) || opts.skillTracks.includes(track);
  const showGcse = opts.course !== "alevel" || seen("gcse");
  const showAlevel = opts.course === "alevel" || opts.course === "both" || seen("alevel");
  const tracks: TrackKey[] = [];
  if (showGcse) tracks.push("gcse");
  if (showAlevel) tracks.push("alevel");
  return tracks;
}
