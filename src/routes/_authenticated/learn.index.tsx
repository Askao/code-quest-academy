import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { allowedTracks } from "@/lib/courses";
import { areLessonsInReview, topicLabel, type Board, type TrackKey } from "@/lib/game";
import {
  LESSONS,
  isLessonAssigned,
  isLessonComplete,
  isTopicComplete,
  tasksForLesson,
  topicsWithLessons,
} from "@/lib/content";
import { TopicRoadmap, type RoadmapTopic } from "@/components/TopicRoadmap";

export const Route = createFileRoute("/_authenticated/learn/")({
  head: () => ({
    meta: [
      { title: "Lessons — H-Code" },
      {
        name: "description",
        content:
          "Structured Python lesson paths for GCSE (OCR & AQA): teaching notes, worked examples and laddered practice tasks.",
      },
      { property: "og:title", content: "Lessons — H-Code" },
      {
        property: "og:description",
        content: "Work through Python topic by topic with worked examples and exam-style tasks.",
      },
    ],
  }),
  component: LearnIndex,
});

function LearnIndex() {
  const { user, isTeacher } = useAuth();
  // Free to switch, same as Practice - AQA isn't extra content behind a
  // teacher's say-so, it's an alternate view of the same GCSE track, and
  // teachers in particular have no class-membership row of their own to
  // auto-detect a board from, so they need a manual way in to preview it.
  const [board, setBoard] = useState<Board>("ocr");
  // GCSE or A level. Teachers can switch to preview A level lessons, including
  // ones still in review. Students see A level here once any of its lessons
  // have been approved and they're on A level (see tracksToShow).
  const [track, setTrack] = useState<TrackKey>("gcse");

  const { data: passed = new Set<string>() } = useQuery({
    queryKey: ["passed-slugs", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("attempts")
        .select("passed, challenges!inner(slug)")
        .eq("user_id", user!.id)
        .eq("passed", true);
      const rows = (data ?? []) as unknown as { challenges: { slug: string } }[];
      return new Set(rows.map((r) => r.challenges.slug));
    },
  });

  const { data: quizPassed = new Set<string>() } = useQuery({
    queryKey: ["quiz-passed-lessons", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("quiz_attempts")
        .select("lesson_slug")
        .eq("user_id", user!.id)
        .eq("passed", true);
      return new Set((data ?? []).map((r) => r.lesson_slug));
    },
  });

  // Mirrors learn.$lessonSlug.tsx: an enrolled student's lessons stay
  // locked until their teacher assigns them, on top of the mastery gate.
  // Teachers/admins are exempt (see isTeacher use below) - they need to
  // freely browse every lesson, not progress through it like a student.
  // Its own cache key: the lesson page caches its class rows in a different
  // shape under "class-ids", and sharing the key mixed the two up.
  const { data: classes = [], isFetched: classIdsFetched } = useQuery({
    queryKey: ["learn-classes", user?.id],
    enabled: !!user && !isTeacher,
    queryFn: async () => {
      const { data } = await supabase
        .from("class_members")
        .select("class_id, classes(track)")
        .eq("student_id", user!.id);
      return (data ?? []).map((r) => ({
        id: r.class_id,
        track: (r.classes?.track ?? "gcse") as TrackKey,
      }));
    },
  });
  const classIds = classes.map((c) => c.id);
  const enrolled = classIds.length > 0;
  // Teachers and students in no class switch freely; students in an A level
  // class see both; students only in GCSE classes see GCSE (lib/courses.ts).
  const tracks = allowedTracks({ isTeacher, classTracks: classes.map((c) => c.track) });
  const canSwitchTrack = tracks.length > 1;
  useEffect(() => {
    if (!tracks.includes(track)) setTrack("gcse");
  }, [tracks, track]);

  const { data: assignedSlugs = new Set<string>() } = useQuery({
    queryKey: ["assigned-lesson-slugs", classIds],
    enabled: enrolled && !isTeacher,
    queryFn: async () => {
      const { data } = await supabase
        .from("lesson_assignments")
        .select("lesson_slug")
        .in("class_id", classIds);
      return new Set((data ?? []).map((r) => r.lesson_slug));
    },
  });

  const topics = topicsWithLessons(track, track === "gcse" ? board : undefined, {
    includeReview: isTeacher,
  });
  const inReview = topics.filter((t) => areLessonsInReview(t));
  const roadmap: RoadmapTopic[] = topics.map((topic, i) => {
    const complete = isTopicComplete(track, topic, passed, quizPassed);
    // Enrolled students are gated per-lesson by teacher assignment instead
    // of topic order (see isLessonAssigned's doc comment) - a topic section
    // is never shown as locked to them, so an assigned lesson in it is
    // reachable regardless of what's come before.
    const prevComplete =
      isTeacher ||
      enrolled ||
      i === 0 ||
      isTopicComplete(track, topics[i - 1]!, passed, quizPassed);
    return {
      key: topic,
      label: topicLabel(topic),
      state: complete ? "complete" : prevComplete ? "current" : "locked",
    };
  });

  return (
    <div className="space-y-8">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          {canSwitchTrack ? (
            <div className="flex overflow-hidden rounded-md border border-border">
              {(["gcse", "alevel"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTrack(t)}
                  className={`px-2.5 py-1 font-mono text-xs ${
                    track === t
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t === "gcse" ? "GCSE" : "A LEVEL"}
                </button>
              ))}
            </div>
          ) : (
            <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
              GCSE ·
            </p>
          )}
          <div
            className={`flex overflow-hidden rounded-md border border-border ${track === "gcse" ? "" : "hidden"}`}
          >
            {(["ocr", "aqa"] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBoard(b)}
                className={`px-2.5 py-1 font-mono text-xs ${
                  board === b
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {b.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <h1 className="mt-2 text-3xl font-semibold">
          {track === "gcse" ? "Lesson paths" : "A level lesson paths"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          {track === "gcse"
            ? "Each topic runs from teaching notes and a worked example through to exam-style wording. Work down the list, or jump to whatever you need."
            : "The A level topics, on top of everything in GCSE. Switch to GCSE to go back over the foundations."}
        </p>
      </div>

      {isTeacher && inReview.length > 0 ? (
        <p className="rounded-lg border border-primary/40 bg-primary/10 px-4 py-3 text-sm">
          <strong>
            {inReview.length}{" "}
            {inReview.length === 1 ? "topic's lessons are" : "topics' lessons are"} waiting for
            review.
          </strong>{" "}
          Students can't see them yet, and they can't be set for a class. Read the notes and try the
          tasks; once a topic reads clearly, it can be approved.
        </p>
      ) : null}

      {!isTeacher && classIdsFetched && !enrolled ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-secondary px-4 py-3 text-sm">
          <span>In a class? Your teacher's code unlocks the lessons they've set for you.</span>
          <Link
            to="/dashboard"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Join a class
          </Link>
        </div>
      ) : null}

      {topics.length === 0 ? (
        <p className="panel p-6 text-sm text-muted-foreground">
          A level lessons are on their way. Until then, A level practice is on the Practise page,
          and every GCSE lesson is under GCSE.
        </p>
      ) : (
        <TopicRoadmap topics={roadmap} />
      )}

      <div className="space-y-6">
        {topics.map((topic, topicIndex) => {
          const lessons = LESSONS.filter((l) => l.track === track && l.topic === topic);
          const all = lessons.flatMap((l) => tasksForLesson(l.slug));
          const done = all.filter((t) => passed.has(t.slug)).length;
          const topicLocked = !enrolled && roadmap[topicIndex]!.state === "locked";
          return (
            <section
              key={topic}
              id={topic}
              className={`panel p-6 ${topicLocked ? "opacity-50" : ""}`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="flex items-center gap-2 text-xl font-semibold">
                  {topicLabel(topic)}
                  {topicLocked ? " (locked)" : ""}
                  {isTeacher && areLessonsInReview(topic) ? (
                    <span className="rounded-full border border-primary/50 px-2 py-0.5 font-mono text-[11px] font-normal text-primary">
                      In review
                    </span>
                  ) : null}
                </h2>
                <span className="font-mono text-xs text-muted-foreground">
                  {done}/{all.length} tasks passed
                </span>
              </div>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full bg-primary"
                  style={{ width: `${all.length ? (done / all.length) * 100 : 0}%` }}
                />
              </div>
              {topicLocked ? (
                <p className="mt-4 text-sm text-muted-foreground">
                  Complete {topicLabel(topics[topicIndex - 1]!)} first to unlock this topic.
                </p>
              ) : (
                <ol className="mt-5 grid gap-3 md:grid-cols-3">
                  {lessons.map((lesson, lessonIndex) => {
                    const tasks = tasksForLesson(lesson.slug);
                    const lessonDone = tasks.filter((t) => passed.has(t.slug)).length;
                    // Enrolled: assignment alone decides access, in either
                    // direction - it can open a lesson early or (unlike the
                    // mastery gate) still hold one back that's otherwise
                    // ready. Everyone else keeps the original in-order gate.
                    const notAssigned = enrolled && !isLessonAssigned(lesson.slug, assignedSlugs);
                    const masteryLocked =
                      lessonIndex > 0 &&
                      !isLessonComplete(lessons[lessonIndex - 1]!.slug, passed, quizPassed);
                    const lessonLocked = !isTeacher && (enrolled ? notAssigned : masteryLocked);
                    return (
                      <li key={lesson.slug}>
                        {lessonLocked ? (
                          <div className="block h-full rounded-xl border border-border p-4 opacity-50">
                            <span className="font-mono text-xs text-muted-foreground">
                              Lesson {lesson.order}
                            </span>
                            <h3 className="mt-1 font-medium">{lesson.title}</h3>
                            <p className="mt-1 text-xs text-muted-foreground">
                              {enrolled
                                ? "Your teacher hasn't set this lesson yet"
                                : `Complete lesson ${lesson.order - 1} first`}
                            </p>
                          </div>
                        ) : (
                          <Link
                            to="/learn/$lessonSlug"
                            params={{ lessonSlug: lesson.slug }}
                            className="block h-full rounded-xl border border-border p-4 transition-colors hover:border-primary/60 hover:bg-secondary/40"
                          >
                            <span className="font-mono text-xs text-muted-foreground">
                              Lesson {lesson.order}
                            </span>
                            <h3 className="mt-1 font-medium">{lesson.title}</h3>
                            <p className="mt-1 text-sm text-muted-foreground">{lesson.summary}</p>
                            <p className="mt-3 font-mono text-xs text-primary">
                              {lessonDone}/{tasks.length} tasks
                            </p>
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ol>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
