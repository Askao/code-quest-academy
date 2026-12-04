import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { shuffle } from "@/lib/utils";
import { LessonNotes } from "@/components/LessonNotes";
import { WorkedExampleTrace } from "@/components/WorkedExampleTrace";
import { areLessonsInReview, topicLabel, type Board } from "@/lib/game";
import {
  getLesson,
  isLessonAssigned,
  isLessonComplete,
  isTopicComplete,
  lessonsForTopic,
  QUIZZES,
  quizForLesson,
  tasksForLesson,
  topicsWithLessons,
  type QuizQuestion,
  practiceTasksForLesson,
} from "@/lib/content";

const TIER_LABEL: Record<number, string> = {
  1: "Direct instruction",
  2: "Short context",
  3: "Scenario",
  4: "Exam-style",
};

/**
 * The same four-step colour mapping the homepage's "How a lesson works"
 * section uses (teaching notes → primary, worked example → accent,
 * practice tasks → success, quick check → warning) - reused here so the
 * actual page reads as the same shape the marketing page promised, and so
 * each section has a visual identity beyond "another grey box".
 */
const SECTION_TINT = {
  primary: { bg: "bg-primary/15", text: "text-primary" },
  accent: { bg: "bg-accent/15", text: "text-accent" },
  success: { bg: "bg-success/15", text: "text-success" },
  warning: { bg: "bg-warning/15", text: "text-warning" },
} as const;

export function SectionBadge({ n, tint }: { n: number; tint: keyof typeof SECTION_TINT }) {
  const c = SECTION_TINT[tint];
  return (
    <span
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${c.bg} font-mono text-sm font-semibold ${c.text}`}
    >
      {n}
    </span>
  );
}

const QUIZ_PASS_PERCENT = 70;

export const Route = createFileRoute("/_authenticated/learn/$lessonSlug")({
  head: () => ({
    meta: [
      { title: "Lesson — H-Code" },
      {
        name: "description",
        content: "Teaching notes, a worked example and laddered practice tasks for this topic.",
      },
      { property: "og:title", content: "Lesson — H-Code" },
      {
        property: "og:description",
        content: "Teaching notes, a worked example and laddered practice tasks for this topic.",
      },
    ],
  }),
  component: LessonPage,
});

function QuickCheck({ lessonSlug, alreadyPassed }: { lessonSlug: string; alreadyPassed: boolean }) {
  const { user } = useAuth();
  const qc = useQueryClient();
  const questions = quizForLesson(lessonSlug);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  // Authored content mostly lists the correct answer first (options[0]) -
  // shuffle per question so it isn't a giveaway, but only once per attempt
  // (not on every re-render triggered by picking an answer) so the choices
  // don't visibly reorder under the student mid-attempt. Bumping this on
  // retry re-shuffles rather than showing the same laid-out order again.
  const [attempt, setAttempt] = useState(0);
  const shuffledOptions = useMemo(
    () => questions.map((q) => shuffle(q.options)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lessonSlug, attempt],
  );

  if (questions.length === 0) return null;

  const submit = async () => {
    if (!user) return;
    const correct = questions.filter((q, i) => answers[i] === q.answer).length;
    setScore(correct);
    setSubmitted(true);
    const passed = correct / questions.length >= QUIZ_PASS_PERCENT / 100;
    const { error } = await supabase.from("quiz_attempts").insert({
      user_id: user.id,
      lesson_slug: lessonSlug,
      score: correct,
      total: questions.length,
      passed,
    });
    if (error) {
      toast.error(error.message);
      return;
    }
    if (passed) toast.success(`Quiz passed — ${correct}/${questions.length}`);
    void qc.invalidateQueries({ queryKey: ["quiz-passed-lessons", user.id] });
  };

  const retry = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
    setAttempt((a) => a + 1);
  };

  return (
    <section className="panel p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <SectionBadge n={3} tint="warning" />
          <h2 className="text-xl font-semibold">Quick check</h2>
        </div>
        {alreadyPassed ? <span className="font-mono text-xs text-primary">✓ passed</span> : null}
      </div>
      <p className="mt-2 text-base text-muted-foreground">
        A few questions to check the theory has landed, not just the code.
      </p>
      <ol className="mt-5 space-y-6">
        {questions.map((q, i) => (
          <li key={i}>
            <p className="text-base font-medium">{q.question}</p>
            <div className="mt-2.5 space-y-2">
              {shuffledOptions[i]!.map((option) => {
                const chosen = answers[i] === option;
                const showResult = submitted;
                const isCorrect = option === q.answer;
                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-center gap-2 rounded-md border p-2.5 text-base transition-colors ${
                      showResult
                        ? isCorrect
                          ? "border-success/50 bg-success/10"
                          : chosen
                            ? "border-destructive/50 bg-destructive/10"
                            : "border-border"
                        : chosen
                          ? "border-primary/60 bg-secondary/40"
                          : "border-border hover:bg-secondary/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`q-${lessonSlug}-${i}`}
                      className="accent-primary"
                      disabled={submitted}
                      checked={chosen}
                      onChange={() => setAnswers((a) => ({ ...a, [i]: option }))}
                    />
                    {option}
                  </label>
                );
              })}
            </div>
            {submitted ? (
              <p className="mt-1.5 text-xs text-muted-foreground">{q.explanation}</p>
            ) : null}
          </li>
        ))}
      </ol>
      {submitted ? (
        <div className="mt-5 flex items-center gap-3">
          <span className="font-mono text-sm">
            {score}/{questions.length} correct
          </span>
          <Button size="sm" variant="secondary" onClick={retry}>
            Try again
          </Button>
        </div>
      ) : (
        <Button
          className="mt-5"
          disabled={Object.keys(answers).length < questions.length}
          onClick={submit}
        >
          Submit answers
        </Button>
      )}
    </section>
  );
}

/**
 * A single question pulled from an earlier, already-passed lesson's quiz -
 * shown once a lesson is otherwise complete, before "Next lesson" appears.
 * Not persisted anywhere; the point is a light, low-stakes prompt each time
 * a student reaches this point, not a permanent record.
 */
function RecapCheck({ pool, onPassed }: { pool: QuizQuestion[]; onPassed: () => void }) {
  const [question] = useState(() => pool[Math.floor(Math.random() * pool.length)]!);
  const [options, setOptions] = useState(() => shuffle(question.options));
  const [answer, setAnswer] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const correct = answer === question.answer;

  const submit = () => {
    setSubmitted(true);
    if (answer === question.answer) onPassed();
  };

  const retry = () => {
    setAnswer(null);
    setSubmitted(false);
    setOptions(shuffle(question.options));
  };

  return (
    <div className="mt-5 rounded-lg border border-warning/40 bg-warning/5 p-4">
      <p className="text-sm font-medium text-warning">↺ Quick recap</p>
      <p className="mt-1 text-xs text-muted-foreground">
        One question from something you've already covered, before you move on.
      </p>
      <p className="mt-3 text-sm font-medium">{question.question}</p>
      <div className="mt-2 space-y-1.5">
        {options.map((option) => {
          const chosen = answer === option;
          const isCorrect = option === question.answer;
          return (
            <label
              key={option}
              className={`flex cursor-pointer items-center gap-2 rounded-md border p-2 text-sm transition-colors ${
                submitted
                  ? isCorrect
                    ? "border-success/50 bg-success/10"
                    : chosen
                      ? "border-destructive/50 bg-destructive/10"
                      : "border-border"
                  : chosen
                    ? "border-primary/60 bg-secondary/40"
                    : "border-border hover:bg-secondary/30"
              }`}
            >
              <input
                type="radio"
                name="recap-check"
                className="accent-primary"
                disabled={submitted}
                checked={chosen}
                onChange={() => setAnswer(option)}
              />
              {option}
            </label>
          );
        })}
      </div>
      {submitted ? (
        <p className="mt-2 text-xs text-muted-foreground">{question.explanation}</p>
      ) : null}
      {submitted && !correct ? (
        <Button size="sm" variant="secondary" className="mt-3" onClick={retry}>
          Try again
        </Button>
      ) : null}
      {!submitted ? (
        <Button size="sm" className="mt-3" disabled={!answer} onClick={submit}>
          Check
        </Button>
      ) : null}
    </div>
  );
}

function LessonPage() {
  const { lessonSlug } = Route.useParams();
  const { user, isTeacher } = useAuth();
  const lesson = getLesson(lessonSlug);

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

  // A student who belongs to a class gets a teacher-controlled gate on top
  // of the mastery gate below - lessons stay locked until assigned. A
  // self-signed-up user with no class rows has an empty classIds array and
  // skips this check entirely (see the `locked` computation). Teachers and
  // admins always see everything unlocked, regardless of class membership -
  // they need to freely browse/preview any lesson, not progress through it
  // like a student.
  const { data: memberships = [] } = useQuery({
    queryKey: ["class-ids", user?.id],
    enabled: !!user && !isTeacher,
    queryFn: async () => {
      const { data } = await supabase
        .from("class_members")
        .select("class_id, classes(board, track)")
        .eq("student_id", user!.id);
      return data ?? [];
    },
  });
  const classIds = memberships.map((m) => m.class_id);
  const enrolled = classIds.length > 0;
  // Same "any AQA class -> show AQA content" rule as the dashboard and
  // /learn index, so a databases lesson isn't in this page's gating
  // sequence for a student whose class(es) are all OCR.
  const gcseBoard: Board = memberships.some(
    (m) => m.classes?.track === "gcse" && m.classes?.board === "aqa",
  )
    ? "aqa"
    : "ocr";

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

  if (!lesson) {
    return (
      <div className="panel p-6">
        <p className="text-muted-foreground">That lesson doesn't exist.</p>
        <Button asChild className="mt-4">
          <Link to="/learn">Back to lessons</Link>
        </Button>
      </div>
    );
  }

  const tasks = tasksForLesson(lesson.slug);
  const requiredTasks = tasks.filter((t) => !t.stretch);
  const stretchTasks = tasks.filter((t) => t.stretch);
  // Teachers can open lessons still in review (see ALEVEL_TOPICS); students can't.
  const inReview = areLessonsInReview(lesson.topic);
  const siblings = lessonsForTopic(lesson.track, lesson.topic, { includeReview: isTeacher });
  const next = siblings.find((l) => l.order === lesson.order + 1);
  const done = tasks.filter((t) => passed.has(t.slug)).length;
  const lessonPractice = practiceTasksForLesson(lesson.track, lesson.topic, lesson.order);
  const lessonQuiz = quizForLesson(lesson.slug);
  const quizGateOpen = lessonQuiz.length === 0 || quizPassed.has(lesson.slug);
  const allRequiredPassed = requiredTasks.every((t) => passed.has(t.slug));
  const lessonComplete = allRequiredPassed && quizGateOpen;

  // A quick question from an earlier, already-passed lesson - required
  // once before "Next lesson" appears, so recap happens as part of moving
  // through the material rather than only via the separate /recap page.
  const recapPool = QUIZZES.filter(
    (q) => q.lessonSlug !== lesson.slug && quizPassed.has(q.lessonSlug),
  );
  const [recapPassed, setRecapPassed] = useState(false);
  useEffect(() => setRecapPassed(false), [lesson.slug]);

  const topicOrder = topicsWithLessons(
    lesson.track,
    lesson.track === "gcse" ? gcseBoard : undefined,
    { includeReview: isTeacher },
  );
  // topicOrder's elements are typed as the literal GCSE_TOPICS/ALEVEL_TOPICS
  // union (from game.ts's `as const` lists); lesson.topic is deliberately
  // loose (it comes straight off the JSON content), so indexOf needs a cast
  // here rather than tightening TaskContent/Lesson's topic type everywhere.
  const topicIndex = topicOrder.indexOf(lesson.topic as (typeof topicOrder)[number]);
  const previousTopicComplete =
    topicIndex <= 0 ||
    isTopicComplete(lesson.track, topicOrder[topicIndex - 1]!, passed, quizPassed);
  const previousSibling = siblings.find((l) => l.order === lesson.order - 1);
  const previousLessonComplete =
    !previousSibling || isLessonComplete(previousSibling.slug, passed, quizPassed);
  // Enrolled: assignment alone decides access, both ways - it can open a
  // lesson before earlier ones are done, and (unlike the mastery gate) can
  // still hold one back that's otherwise ready. Everyone else keeps the
  // original in-order gate. See isLessonAssigned's doc comment.
  const masteryLocked = !previousTopicComplete || !previousLessonComplete;
  const notAssigned = enrolled && !isLessonAssigned(lesson.slug, assignedSlugs);
  const locked = !isTeacher && (enrolled ? notAssigned : masteryLocked);

  if (inReview && !isTeacher) {
    return (
      <div className="panel p-6">
        <p className="font-medium">This lesson isn't available yet.</p>
        <p className="mt-2 text-sm text-muted-foreground">
          It's new, and your teacher is checking it before it opens.
        </p>
        <Button asChild className="mt-4">
          <Link to="/learn">Back to lessons</Link>
        </Button>
      </div>
    );
  }

  if (locked) {
    return (
      <div className="panel p-6">
        <p className="font-medium">This lesson is locked.</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {enrolled
            ? "Your teacher hasn't set this lesson yet."
            : !previousTopicComplete
              ? `Finish ${topicLabel(topicOrder[topicIndex - 1]!)} first.`
              : `Finish "${previousSibling?.title}" first.`}
        </p>
        <Button asChild className="mt-4">
          <Link to="/learn">Back to lessons</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <Link to="/learn" className="font-mono text-xs text-muted-foreground hover:text-foreground">
          ← Lessons
        </Link>
        <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
          {topicLabel(lesson.topic)} · lesson {lesson.order} of {siblings.length}
        </span>
      </div>

      {inReview ? (
        <p className="rounded-lg border border-primary/40 bg-primary/10 px-4 py-3 text-sm">
          <strong>In review.</strong> Students can't see this lesson yet. Once you've read it
          through and tried the tasks, it can be approved and opened to classes.
        </p>
      ) : null}

      <div className="space-y-6">
        <section className="panel p-6">
          <div className="flex items-start gap-3">
            <SectionBadge n={1} tint="primary" />
            <div>
              <h1 className="text-3xl font-semibold sm:text-4xl">{lesson.title}</h1>
              <p className="mt-1.5 text-base text-muted-foreground">{lesson.summary}</p>
            </div>
          </div>
          <div className="mt-6">
            <LessonNotes notes={lesson.notes} />
          </div>
        </section>

        <section className="panel p-6">
          <div className="flex items-center gap-3">
            <SectionBadge n={2} tint="accent" />
            <h2 className="text-xl font-semibold">Worked example</h2>
          </div>
          {lesson.worked_example_demo_input ? (
            <WorkedExampleTrace
              source={lesson.worked_example}
              demoInput={lesson.worked_example_demo_input}
            />
          ) : (
            <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-secondary/40 p-4 text-sm">
              <code>{lesson.worked_example}</code>
            </pre>
          )}
          {lesson.worked_example_note ? (
            <p className="mt-3 text-base text-muted-foreground">{lesson.worked_example_note}</p>
          ) : null}
        </section>

        <QuickCheck lessonSlug={lesson.slug} alreadyPassed={quizPassed.has(lesson.slug)} />

        <section className="panel p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <SectionBadge n={4} tint="success" />
              <h2 className="text-xl font-semibold">Practice tasks</h2>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {done}/{tasks.length} passed
            </span>
          </div>
          {!quizGateOpen ? (
            <div className="mt-4 rounded-lg border border-border p-4 opacity-60">
              <p className="font-medium">Locked</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Complete the quick check above first.
              </p>
            </div>
          ) : (
            <ol className="mt-4 space-y-2">
              {requiredTasks.map((task, i) => {
                const taskLocked = i > 0 && !passed.has(requiredTasks[i - 1]!.slug);
                if (taskLocked) {
                  return (
                    <li key={task.slug} className="rounded-lg border border-border p-3 opacity-50">
                      <span className="flex items-start gap-3">
                        <span className="text-xs text-muted-foreground">Locked</span>
                        <span className="min-w-0">
                          <span className="block font-medium">{task.title}</span>
                          <span className="mt-0.5 block text-xs text-muted-foreground">
                            Complete the previous task first
                          </span>
                        </span>
                      </span>
                    </li>
                  );
                }
                return (
                  <li key={task.slug}>
                    <Link
                      to="/play/$slug"
                      params={{ slug: task.slug }}
                      search={{
                        mode: "practice" as const,
                        track: task.track,
                        topic: task.topic,
                        lesson: lesson.slug,
                      }}
                      className="flex items-start gap-3 rounded-lg border border-border p-3 transition-colors hover:border-primary/60 hover:bg-secondary/40"
                    >
                      <span
                        className={passed.has(task.slug) ? "text-primary" : "text-muted-foreground"}
                      >
                        {passed.has(task.slug) ? "✓" : "○"}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-medium">
                          {task.title}
                          {task.part ? (
                            <span className="ml-1.5 font-mono text-xs text-muted-foreground">
                              Part {task.part}
                            </span>
                          ) : null}
                        </span>
                        <span className="mt-0.5 block font-mono text-xs text-muted-foreground">
                          {TIER_LABEL[task.tier]} · difficulty {task.difficulty}/5 · {task.xp} XP
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          )}
          {quizGateOpen && stretchTasks.length > 0 ? (
            <div className="mt-5 border-t border-border pt-4">
              <p className="text-sm font-medium text-primary">Extra challenge</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Optional — harder than you need for this lesson. Skip it or come back later.
              </p>
              {!allRequiredPassed ? (
                <div className="mt-3 rounded-lg border border-border p-3 opacity-50">
                  <span className="flex items-start gap-3">
                    <span className="text-xs text-muted-foreground">Locked</span>
                    <span className="text-sm text-muted-foreground">
                      Complete the practice tasks above first
                    </span>
                  </span>
                </div>
              ) : (
                <ol className="mt-3 space-y-2">
                  {stretchTasks.map((task) => (
                    <li key={task.slug}>
                      <Link
                        to="/play/$slug"
                        params={{ slug: task.slug }}
                        search={{
                          mode: "practice" as const,
                          track: task.track,
                          topic: task.topic,
                          lesson: lesson.slug,
                        }}
                        className="flex items-start gap-3 rounded-lg border border-primary/40 bg-primary/5 p-3 transition-colors hover:border-primary/70"
                      >
                        <span
                          className={
                            passed.has(task.slug) ? "text-primary" : "text-muted-foreground"
                          }
                        >
                          {passed.has(task.slug) ? "✓" : "+"}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-medium">{task.title}</span>
                          <span className="mt-0.5 block font-mono text-xs text-muted-foreground">
                            difficulty {task.difficulty}/5 · {task.xp} XP
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          ) : null}
          {lessonComplete && recapPool.length > 0 && !recapPassed ? (
            <RecapCheck pool={recapPool} onPassed={() => setRecapPassed(true)} />
          ) : next ? (
            <Button asChild variant="secondary" className="mt-5 w-full">
              <Link to="/learn/$lessonSlug" params={{ lessonSlug: next.slug }}>
                Next: {next.title}
              </Link>
            </Button>
          ) : null}
        </section>

        {lessonPractice.length > 0 ? (
          <section className="panel p-6" aria-labelledby="more-practice">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 id="more-practice" className="text-xl font-semibold">
                  More practice on this lesson
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Extra tasks on the same skills, easiest first. Do as many as you like, in any
                  order.
                </p>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {lessonPractice.filter((t) => passed.has(t.slug)).length}/{lessonPractice.length}{" "}
                passed
              </span>
            </div>
            {!lessonComplete && !isTeacher ? (
              <p className="mt-4 rounded-lg border border-border p-4 text-sm text-muted-foreground">
                Finish this lesson's tasks and quick check to unlock the extra practice.
              </p>
            ) : (
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {lessonPractice.map((task) => (
                  <li key={task.slug}>
                    <Link
                      to="/play/$slug"
                      params={{ slug: task.slug }}
                      search={{
                        mode: "practice" as const,
                        track: task.track,
                        topic: task.topic,
                      }}
                      className="flex h-full items-start gap-3 rounded-lg border border-border p-3 transition-colors hover:border-primary/60 hover:bg-secondary/40"
                    >
                      <span
                        className={passed.has(task.slug) ? "text-primary" : "text-muted-foreground"}
                      >
                        {passed.has(task.slug) ? "✓" : task.stretch ? "+" : "○"}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-medium">{task.title.replace("🌟 ", "")}</span>
                        <span className="mt-0.5 block font-mono text-xs text-muted-foreground">
                          {task.stretch ? "Extra challenge · " : ""}
                          difficulty {task.difficulty}/5 · {task.xp} XP
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ) : null}
      </div>
    </div>
  );
}
