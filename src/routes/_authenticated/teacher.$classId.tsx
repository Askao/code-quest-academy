import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Fragment, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { sb } from "@/lib/assessments-db";
import { pagedIn } from "@/lib/paged-in";
import { HomeworkMessageBox } from "@/components/HomeworkMessageBox";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AssessmentsPanel } from "@/components/AssessmentsPanel";
import { ClassReport } from "@/components/ClassReport";
import { Markbook } from "@/components/Markbook";
import { RevisionSummaryPanel } from "@/components/RevisionSummaryPanel";
import { notifyHomeworkSet, notifyMessage } from "@/lib/homework-notify";
import { fillMissingHomeworkForClass } from "@/lib/homework-late-join";
import { FlagsGuide } from "@/components/FlagsGuide";
import { STRUGGLING_THRESHOLD, strugglingTooltip, strugglingTopics } from "@/lib/flags";
import { teacherHomeworkArchiveReason } from "@/lib/archive";
import { ResetProgressControl } from "@/components/ResetProgressControl";
import {
  levelFromXp,
  skillPercent,
  topicLabel,
  topicsFor,
  type Board,
  type TrackKey,
} from "@/lib/game";
import { resetProgress } from "@/lib/progress";
import { pickFreshHomeworkSet } from "@/lib/homework-picks";
import { assignedHomeworkTaskIds, passedHomeworkTaskIds } from "@/lib/homework-history";
import { downloadCsv } from "@/lib/csv";
import {
  corePracticeTasksForTopic,
  getLesson,
  homeworkSlugsUpToLesson,
  isLessonComplete,
  isTaskInReview,
  lessonsForTopic,
  projectGroupsForTopic,
  tasksForLesson,
  topicsWithLessons,
} from "@/lib/content";

const EFFORT_COUNT: Record<string, number> = { low: 4, medium: 6, high: 8 };

export const Route = createFileRoute("/_authenticated/teacher/$classId")({
  head: () => ({
    meta: [
      { title: "Class — H-Code" },
      { name: "description", content: "Class roster, skill levels and homework." },
      { property: "og:title", content: "Class — H-Code" },
      { property: "og:description", content: "Class roster, skill levels and homework." },
    ],
  }),
  component: ClassDetail,
});

function ClassDetail() {
  const { classId } = Route.useParams();
  const { user, isAdmin, schoolId } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [title, setTitle] = useState("");
  const [instructions, setInstructions] = useState("");
  const [dueAt, setDueAt] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  // Only meaningful (and only shown) with exactly one topic selected, since
  // lesson numbers are relative to a single topic's own lesson list. "" =
  // no cap, draw from that topic's whole homework pool as before.
  const [homeworkMaxLesson, setHomeworkMaxLesson] = useState<number | "">("");
  const [effort, setEffort] = useState("medium");
  const [allowingSlug, setAllowingSlug] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [expandedStudent, setExpandedStudent] = useState<string | null>(null);
  const [expandedLesson, setExpandedLesson] = useState<string | null>(null);
  const [confirmUnassign, setConfirmUnassign] = useState<string | null>(null);
  const [unassigning, setUnassigning] = useState(false);
  const [confirmRemoveStudent, setConfirmRemoveStudent] = useState<string | null>(null);
  const [removingStudent, setRemovingStudent] = useState(false);
  const [expandedHomework, setExpandedHomework] = useState<string | null>(null);
  const [coTeacherEmail, setCoTeacherEmail] = useState("");
  const [addingCoTeacher, setAddingCoTeacher] = useState(false);
  const [renamingClass, setRenamingClass] = useState(false);
  const [classNameDraft, setClassNameDraft] = useState("");
  const [savingClassName, setSavingClassName] = useState(false);

  const { data } = useQuery({
    queryKey: ["class", classId],
    queryFn: async () => {
      const cls = await supabase.from("classes").select("*").eq("id", classId).maybeSingle();
      const trackLocal = (cls.data?.track ?? "gcse") as TrackKey;
      const boardLocal = (cls.data?.board ?? "ocr") as Board;
      const coTeachersRes = await supabase
        .from("class_co_teachers")
        .select("id, teacher_id")
        .eq("class_id", classId);
      const coTeacherIds = (coTeachersRes.data ?? []).map((c) => c.teacher_id);
      const ownerId = cls.data?.teacher_id;
      const profileLookupIds = [...coTeacherIds, ...(ownerId ? [ownerId] : [])];
      const coTeacherProfilesRes = profileLookupIds.length
        ? await supabase.from("profiles").select("id, full_name, email").in("id", profileLookupIds)
        : { data: [] };
      const ownerName = (coTeacherProfilesRes.data ?? []).find((p) => p.id === ownerId)?.full_name;
      const coTeachers = (coTeachersRes.data ?? []).map((c) => ({
        id: c.id,
        teacherId: c.teacher_id,
        name:
          (coTeacherProfilesRes.data ?? []).find((p) => p.id === c.teacher_id)?.full_name ??
          "Teacher",
        email: (coTeacherProfilesRes.data ?? []).find((p) => p.id === c.teacher_id)?.email ?? "",
      }));
      const members = await supabase
        .from("class_members")
        .select("student_id")
        .eq("class_id", classId);
      const memberIds = (members.data ?? []).map((m) => m.student_id);
      // A class_members row can outlive a student being promoted to
      // teacher (the admin Users table doesn't clean that up) - exclude
      // staff by role so a colleague never shows up as a "student" here.
      const rosterRolesRes = memberIds.length
        ? await supabase
            .from("user_roles")
            .select("user_id")
            .in("user_id", memberIds)
            .in("role", ["teacher", "admin"])
        : { data: [] };
      const rosterStaffIds = new Set((rosterRolesRes.data ?? []).map((r) => r.user_id));
      const ids = memberIds.filter((id) => !rosterStaffIds.has(id));
      const [profiles, stats, skills, attempts, homework] = await Promise.all([
        ids.length
          ? supabase.from("profiles").select("id, full_name, email").in("id", ids)
          : Promise.resolve({ data: [] }),
        ids.length
          ? supabase.from("stats").select("*").in("user_id", ids)
          : Promise.resolve({ data: [] }),
        ids.length
          ? supabase.from("skills").select("*").in("user_id", ids)
          : Promise.resolve({ data: [] }),
        // Complete per-student totals computed in the database. This used to
        // be the newest 500 attempts class-wide, which a few students
        // replaying finished tasks could fill, leaving everyone else at 0%.
        ids.length
          ? sb.rpc("class_attempt_summary", { _class_id: classId })
          : Promise.resolve({ data: [] }),
        supabase
          .from("homework")
          .select("*")
          .eq("class_id", classId)
          .order("created_at", { ascending: false }),
      ]);
      const lessonAssignmentsRes = await supabase
        .from("lesson_assignments")
        .select("id, lesson_slug, created_at")
        .eq("class_id", classId)
        .order("created_at", { ascending: false });
      const assignedLessonSlugs = (lessonAssignmentsRes.data ?? []).map((a) => a.lesson_slug);

      // Same `isLessonComplete` the student-facing gate uses, so this
      // tracker and the actual unlock condition can never disagree about
      // what "done" means. The passed-task-slugs fetch also feeds the
      // practice/project completion below, so it runs whenever there are
      // students at all, not just when a lesson's been assigned - the quiz
      // fetch stays lesson-gated since nothing else uses it.
      //
      // Both go through pagedIn rather than a plain .select().in(): a class
      // with any real history quickly passes PostgREST's 1000-row response
      // cap, and a query with no .range() doesn't error when that happens -
      // it just quietly hands back the first page, in whatever order the
      // database feels like, for a handful of students and nobody else.
      // That's exactly what "lessons show no progress even though students
      // have done the work" looks like, so this isn't optional here.
      const [passedTaskRows, quizPassedRows] = await Promise.all([
        ids.length
          ? pagedIn<{ user_id: string; challenges: { slug: string } }>(
              supabase,
              "attempts",
              "user_id, challenges!inner(slug)",
              "user_id",
              ids,
            )
          : Promise.resolve([]),
        ids.length && assignedLessonSlugs.length
          ? pagedIn<{ user_id: string; lesson_slug: string }>(
              supabase,
              "quiz_attempts",
              "user_id, lesson_slug",
              "user_id",
              ids,
            )
          : Promise.resolve([]),
      ]);
      const passedTaskSlugsByUser = new Map<string, Set<string>>();
      for (const row of passedTaskRows) {
        const set = passedTaskSlugsByUser.get(row.user_id) ?? new Set<string>();
        set.add(row.challenges.slug);
        passedTaskSlugsByUser.set(row.user_id, set);
      }
      const quizPassedByUser = new Map<string, Set<string>>();
      for (const row of quizPassedRows) {
        const set = quizPassedByUser.get(row.user_id) ?? new Set<string>();
        set.add(row.lesson_slug);
        quizPassedByUser.set(row.user_id, set);
      }
      const students = (profiles.data ?? []).map((p) => {
        const s = (stats.data ?? []).find((x) => x.user_id === p.id);
        const mine = (skills.data ?? []).filter((k) => k.user_id === p.id);
        const avg = mine.length ? mine.reduce((a, b) => a + Number(b.level), 0) / mine.length : 1;
        const summary = (
          (attempts.data ?? []) as {
            user_id: string;
            attempts: number;
            passed: number;
            last_attempt: string | null;
          }[]
        ).find((a) => a.user_id === p.id);
        const accuracy = summary?.attempts
          ? Math.round((summary.passed / summary.attempts) * 100)
          : 0;
        // stats.last_active only moves on a passed daily recap (see
        // progress.ts's own comment on why) - it's the right source for the
        // streak, but reused here it made "Last active" look wrong for any
        // student grinding Practice or homework without ever doing a recap.
        // summary.last_attempt is their newest Test click across every mode.
        // Falls back to last_active for a student with no attempts at all.
        const lastActive = summary?.last_attempt ?? s?.last_active ?? null;
        // Automatic struggling detection: three fails in a row on any topic
        // (see consecutive_fails in src/lib/progress.ts) - surfaced here
        // instead of relying on a student to self-report being stuck.
        const strugglingIn = strugglingTopics(mine);
        const struggling = strugglingIn.length > 0;

        // Practice and Projects sit outside the lesson path entirely, so
        // they were previously invisible on this page even though they're
        // real progress a teacher would want to see - computed per topic
        // (for the expanded student row) and summed (for the roster's
        // quick-glance columns) from the same passed-slugs set the lesson
        // tracker above already builds, against the topic's authored pool
        // (see practiceTasksForTopic/projectGroupsForTopic in content.ts).
        // Uses the core pool only (stretch tasks excluded), matching the
        // student-facing COMPLETED badge, so "Ready for more" below fires
        // at the same point a student's own /practice page would show it.
        const passedSlugs = passedTaskSlugsByUser.get(p.id) ?? new Set<string>();
        const practiceByTopic: Record<string, { done: number; total: number }> = {};
        const projectsByTopic: Record<string, { done: number; total: number }> = {};
        // Both tracks are filled in, so the page can flip between GCSE and
        // A level (topic keys never overlap between the two). The totals and
        // "ready for more" below stay about the class's own track only.
        for (const tr of ["gcse", "alevel"] as const) {
          for (const t of topicsFor(tr, boardLocal)) {
            const pool = corePracticeTasksForTopic(tr, t.key);
            practiceByTopic[t.key] = {
              done: pool.filter((task) => passedSlugs.has(task.slug)).length,
              total: pool.length,
            };
            const groups = projectGroupsForTopic(tr, t.key);
            projectsByTopic[t.key] = {
              done: groups.filter((g) => g.slugs.every((slug) => passedSlugs.has(slug))).length,
              total: groups.length,
            };
          }
        }
        const classTopicKeys = new Set<string>(topicsFor(trackLocal, boardLocal).map((t) => t.key));
        const sumOwnTrack = (byTopic: Record<string, { done: number; total: number }>) =>
          Object.entries(byTopic)
            .filter(([key]) => classTopicKeys.has(key))
            .reduce((acc, [, v]) => ({ done: acc.done + v.done, total: acc.total + v.total }), {
              done: 0,
              total: 0,
            });
        const practiceTotals = sumOwnTrack(practiceByTopic);
        const projectTotals = sumOwnTrack(projectsByTopic);

        // The mirror case to "struggling": a student who's cleared every
        // practice task in every topic (same bar the student-facing Reset
        // gate on /practice uses) has nothing left the platform can give
        // them - worth surfacing to a teacher just as much as one who's
        // stuck, since in a multi-year course "ready for more" is a signal
        // to act on, not a quiet success to overlook.
        const readyForMore =
          practiceTotals.total > 0 && practiceTotals.done === practiceTotals.total;

        return {
          id: p.id,
          name: p.full_name ?? p.email ?? "Student",
          xp: s?.xp ?? 0,
          streak: s?.streak_days ?? 0,
          avg,
          accuracy,
          lastActive,
          skills: mine,
          struggling,
          strugglingTopics: strugglingIn,
          readyForMore,
          practiceByTopic,
          projectsByTopic,
          practiceTotals,
          projectTotals,
        };
      });
      // Alphabetical by name (case-insensitive, "en-GB" so accented letters
      // sort with their base letter), so the roster, CSV export and every
      // per-student breakdown below read in the same predictable order
      // instead of whatever order the database returned them in.
      const byName = new Intl.Collator("en-GB", { sensitivity: "base", numeric: true });
      students.sort((a, b) => byName.compare(a.name, b.name));

      // Personalized assignments: each student can have their own list of
      // challenges for a given homework (see setHomework below). Legacy
      // homework created before this existed has no assignment rows, so it
      // falls back to the shared h.challenge_ids for every student.
      const homeworkIds = (homework.data ?? []).map((h) => h.id);
      const assignments = homeworkIds.length
        ? await supabase
            .from("homework_assignments")
            .select("homework_id, student_id, challenge_ids")
            .in("homework_id", homeworkIds)
        : { data: [] };
      const assignmentByKey = new Map(
        (assignments.data ?? []).map((a) => [`${a.homework_id}:${a.student_id}`, a.challenge_ids]),
      );

      // Homework completion: which of a homework's challenges has each
      // student actually passed. The attempt summary above only has per-student
      // totals, so it can't answer this — fetch passed attempts for exactly the challenges set as
      // homework instead.
      const homeworkChallengeIds = Array.from(
        new Set([
          ...(homework.data ?? []).flatMap((h) => h.challenge_ids ?? []),
          ...(assignments.data ?? []).flatMap((a) => a.challenge_ids ?? []),
        ]),
      );
      const [passedForHomework, homeworkChallengesRes] = await Promise.all([
        ids.length && homeworkChallengeIds.length
          ? supabase
              .from("attempts")
              .select("user_id, challenge_id")
              .in("user_id", ids)
              .in("challenge_id", homeworkChallengeIds)
              .eq("passed", true)
          : Promise.resolve({ data: [] }),
        // Titles for each homework's specific tasks, so the per-student
        // breakdown below can name exactly what's done/not done instead of
        // only a done/total count - homework is personalised per student
        // (see assignmentByKey), so this can't reuse tasksForLesson().
        homeworkChallengeIds.length
          ? supabase.from("challenges").select("id, title").in("id", homeworkChallengeIds)
          : Promise.resolve({ data: [] }),
      ]);
      const passedSet = new Set(
        (passedForHomework.data ?? []).map((a) => `${a.user_id}:${a.challenge_id}`),
      );
      const homeworkChallengeTitleById = new Map(
        (homeworkChallengesRes.data ?? []).map((c) => [c.id, c.title]),
      );

      // "I'm stuck" flags a student can leave against a specific homework
      // (see homework.$homeworkId.tsx) - only shown to them once they've
      // genuinely attempted and failed something, not on first load.
      const helpRequestsRes = homeworkIds.length
        ? await supabase
            .from("homework_help_requests")
            .select("*")
            .in("homework_id", homeworkIds)
            .order("created_at", { ascending: false })
        : { data: [] };
      const nameById = new Map(students.map((s) => [s.id, s.name]));
      const helpRequestsByHomework = new Map<string, typeof helpRequestsRes.data>();
      for (const r of helpRequestsRes.data ?? []) {
        const list = helpRequestsByHomework.get(r.homework_id) ?? [];
        list.push(r);
        helpRequestsByHomework.set(r.homework_id, list);
      }

      return {
        cls: cls.data,
        coTeachers,
        ownerName,
        students,
        lessonAssignments: (lessonAssignmentsRes.data ?? []).map((a) => {
          // Every student sees the same tasks for a given lesson (unlike
          // homework, which is personalised per student) - so a single task
          // list drives a shared student x task grid below, rather than a
          // per-student "N done" tick that hides which task is the gap.
          const lessonTasks = tasksForLesson(a.lesson_slug);
          return {
            id: a.id,
            lessonSlug: a.lesson_slug,
            createdAt: a.created_at,
            tasks: lessonTasks.map((t) => ({ slug: t.slug, title: t.title, stretch: !!t.stretch })),
            completion: students.map((s) => {
              const passed = passedTaskSlugsByUser.get(s.id) ?? new Set<string>();
              return {
                id: s.id,
                name: s.name,
                complete: isLessonComplete(
                  a.lesson_slug,
                  passed,
                  quizPassedByUser.get(s.id) ?? new Set<string>(),
                ),
                taskResults: lessonTasks.map((t) => passed.has(t.slug)),
              };
            }),
          };
        }),
        homework: (homework.data ?? []).map((h) => ({
          ...h,
          completion: students.map((s) => {
            const personal = assignmentByKey.get(`${h.id}:${s.id}`);
            const challengeIds = personal ?? h.challenge_ids ?? [];
            return {
              id: s.id,
              name: s.name,
              done: challengeIds.filter((cid) => passedSet.has(`${s.id}:${cid}`)).length,
              total: challengeIds.length,
              // Homework is personalised per student (see assignmentByKey
              // above), so unlike lessons this can't be one shared table -
              // each student's own task list, named and marked individually.
              tasks: challengeIds.map((cid) => ({
                id: cid,
                title: homeworkChallengeTitleById.get(cid) ?? "Task",
                passed: passedSet.has(`${s.id}:${cid}`),
              })),
            };
          }),
          helpRequests: (helpRequestsByHomework.get(h.id) ?? []).map((r) => ({
            id: r.id,
            studentName: nameById.get(r.student_id) ?? "Student",
            message: r.message,
            tasksDone: r.tasks_done_at_request,
            tasksTotal: r.tasks_total_at_request,
            resolved: r.resolved,
            createdAt: r.created_at,
          })),
        })),
      };
    },
  });

  // The class's own track says which content it is built around, but a
  // teacher can flip to the other track to set work from it (an A level class
  // can still be given GCSE homework and lessons, and the reverse). Students
  // in the class can open both tracks' content either way.
  const classTrack = (data?.cls?.track ?? "gcse") as TrackKey;
  const [trackView, setTrackView] = useState<TrackKey | null>(null);
  const track = trackView ?? classTrack;
  const board = (data?.cls?.board ?? "ocr") as Board;

  // A student-by-student skill breakdown already exists below, but it only
  // answers "how is this one student doing" - a teacher deciding what to
  // re-teach next needs the other lens: "how is the class doing on this
  // topic". Computed client-side from the same skills rows already fetched
  // above, so it costs nothing extra to query.
  const topicSummary = topicsFor(track, board).map((t) => {
    const levels = (data?.students ?? [])
      .map((s) => s.skills.find((k) => k.topic === t.key && k.track === track))
      .filter((k): k is NonNullable<typeof k> => !!k);
    const avgPercent = levels.length
      ? Math.round(
          levels.reduce((sum, k) => sum + skillPercent(Number(k.level)), 0) / levels.length,
        )
      : null;
    const strugglingCount = levels.filter(
      (k) => (k.consecutive_fails ?? 0) >= STRUGGLING_THRESHOLD,
    ).length;
    return { key: t.key, label: t.label, avgPercent, strugglingCount };
  });

  // classes SELECT RLS allows the teacher, class members, AND admins to read
  // a class row (members need that to check assignment/homework gates on
  // their own /learn page) - so it doesn't by itself keep a student out of
  // this teacher-only management page. Gate it here explicitly.
  // isPrimaryOwner: the original owner or an admin - gates Danger Zone and
  // adding/removing co-teachers, so a colleague covering the class can't
  // remove the owner's access or delete it.
  // hasAccess: owner, admin, an explicitly-added co-teacher, OR anyone at
  // the same school (automatic, see is_class_teacher()) - gates the rest
  // of the page (roster, homework, lessons), the actual "cover this
  // class" access.
  const isPrimaryOwner = !!data?.cls && (data.cls.teacher_id === user?.id || isAdmin);
  const isCoTeacher = (data?.coTeachers ?? []).some((t) => t.teacherId === user?.id);
  const isSameSchool = !!data?.cls?.school_id && !!schoolId && data.cls.school_id === schoolId;
  const hasAccess = isPrimaryOwner || isCoTeacher || isSameSchool;

  // A student who joined after some homework was set has no task list for it
  // until one is built. Build them here, for everyone in the class at once,
  // so a late joiner never shows up as "no tasks" just because they haven't
  // logged in yet (they'd also get theirs on their own next login).
  const lateJoinKey = `${data?.students.length ?? 0}:${data?.homework.length ?? 0}`;
  const lateJoinChecked = useRef<string | null>(null);
  useEffect(() => {
    if (!data || !hasAccess || data.homework.length === 0 || data.students.length === 0) return;
    const key = `${classId}:${lateJoinKey}`;
    if (lateJoinChecked.current === key) return;
    lateJoinChecked.current = key;
    fillMissingHomeworkForClass(classId)
      .then((created) => {
        if (created === 0) return;
        toast.info(
          `Set the homework for ${created} student${created === 1 ? "" : "s"} who joined after it was set.`,
        );
        void qc.invalidateQueries({ queryKey: ["class", classId] });
      })
      .catch((e) => console.error("fillMissingHomeworkForClass failed", e));
  }, [data, hasAccess, classId, lateJoinKey, qc]);

  const setHomework = async () => {
    if (!title.trim()) {
      toast.error("Give the homework a title");
      return;
    }
    const students = data?.students ?? [];
    if (students.length === 0) {
      toast.error("No students in this class yet");
      return;
    }
    // Homework pulls exclusively from the homework-only task pool (see
    // src/content/*.json's "homeworkTasks" arrays) - never the same tasks
    // a student has already met in a lesson or Practice.
    let query = supabase
      .from("challenges")
      .select("id, slug, difficulty, topic")
      .eq("track", track)
      .eq("homework_only", true);
    if (selectedTopics.length > 0) query = query.in("topic", selectedTopics);
    const { data: rawRows } = await query;
    const rawPool = (rawRows ?? []).filter((c) => !isTaskInReview(c.slug));
    // A lesson cap only makes sense against a single topic's own lesson
    // list - only applied when exactly one topic is selected, so it can't
    // silently narrow a multi-topic pool by a lesson number from the wrong
    // topic.
    const pool =
      selectedTopics.length === 1 && homeworkMaxLesson !== ""
        ? (() => {
            const allowed = new Set(
              homeworkSlugsUpToLesson(track, selectedTopics[0]!, homeworkMaxLesson),
            );
            return rawPool.filter((c) => allowed.has(c.slug));
          })()
        : rawPool;
    if (!pool || pool.length === 0) {
      toast.error("No homework tasks available for those topics yet");
      return;
    }
    const count = EFFORT_COUNT[effort] ?? 4;

    // Never re-set a task a student has already passed (in an earlier
    // homework or anywhere else), and prefer ones they haven't been given
    // before - see pickFreshHomeworkSet. Each student gets challenges picked
    // at their own level for the selected topics (their overall average
    // level when no topic is selected, meaning "all topics") - not the same
    // list for the whole class. With several topics selected, level is the
    // average of their skill across just those topics, and the picker draws
    // a genuine mix across them.
    let passedBy: Map<string, Set<string>>;
    let assignedBy: Map<string, Set<string>>;
    try {
      [passedBy, assignedBy] = await Promise.all([
        passedHomeworkTaskIds(students.map((s) => s.id)),
        assignedHomeworkTaskIds({ classId }),
      ]);
    } catch (e) {
      toast.error(
        e instanceof Error ? e.message : "Could not check what students have already done",
      );
      return;
    }
    const none = new Set<string>();
    const picks = students.map((s) => {
      const level =
        selectedTopics.length > 0
          ? selectedTopics.reduce(
              (sum, t) =>
                sum + Number(s.skills.find((k) => k.topic === t && k.track === track)?.level ?? 2),
              0,
            ) / selectedTopics.length
          : s.avg || 2;
      return {
        student: s,
        ids: pickFreshHomeworkSet({
          pool,
          level,
          count,
          passed: passedBy.get(s.id) ?? none,
          alreadyAssigned: assignedBy.get(s.id) ?? none,
        }),
      };
    });
    const withTasks = picks.filter((p) => p.ids.length > 0);
    if (withTasks.length === 0) {
      toast.error(
        "Every student in this class has already completed all the tasks in that selection. Choose another topic or a later lesson.",
      );
      return;
    }

    const { data: hw, error: hwError } = await supabase
      .from("homework")
      .insert({
        class_id: classId,
        title: title.trim(),
        instructions: instructions.trim(),
        adaptive: true,
        // Remembered so a student who joins the class later can be given
        // their own list from the same pool (see claim_homework_assignment).
        pool_ids: pool.map((c) => c.id),
        topics: selectedTopics,
        task_count: count,
        ...(dueAt ? { due_at: new Date(dueAt).toISOString() } : {}),
      })
      .select("id")
      .single();
    if (hwError || !hw) {
      toast.error(hwError?.message ?? "Could not create homework");
      return;
    }

    const { error } = await supabase.from("homework_assignments").insert(
      withTasks.map((p) => ({
        homework_id: hw.id,
        student_id: p.student.id,
        challenge_ids: p.ids,
      })),
    );
    if (error) {
      await supabase.from("homework").delete().eq("id", hw.id);
      toast.error(error.message);
      return;
    }
    const short = picks.filter((p) => p.ids.length < count);
    if (short.length > 0) {
      toast.warning(
        `Homework set - but ${short.length} student${short.length === 1 ? "" : "s"} got fewer than ${count} tasks (or none) because they've already done most of this pool: ${short
          .map((p) => p.student.name)
          .join(", ")}`,
        { duration: 12000 },
      );
    } else {
      toast.success("Homework set");
    }
    setTitle("");
    setInstructions("");
    setDueAt("");
    setSelectedTopics([]);
    setHomeworkMaxLesson("");
    void qc.invalidateQueries({ queryKey: ["class", classId] });
    // Email the class. Not awaited: the teacher's form is already done, and a
    // whole class takes a few seconds to send.
    void notifyHomeworkSet(hw.id).then((outcome) => {
      const message = notifyMessage(outcome);
      if (message) toast.info(message);
    });
  };

  type LessonAssignment = NonNullable<typeof data>["lessonAssignments"][number];

  // Ticking a lesson opens it for the class straight away.
  const allowLessons = async (slugs: string[]) => {
    if (slugs.length === 0) return;
    setAllowingSlug(slugs[0]!);
    const { error } = await supabase
      .from("lesson_assignments")
      .insert(slugs.map((lesson_slug) => ({ class_id: classId, lesson_slug })));
    setAllowingSlug(null);
    if (error) {
      toast.error(error.code === "23505" ? "Already allowed for this class" : error.message);
    } else {
      toast.success(slugs.length === 1 ? "Lesson allowed" : `${slugs.length} lessons allowed`);
    }
    void qc.invalidateQueries({ queryKey: ["class", classId] });
  };

  // Un-ticking is different: it wipes every student's progress on the lesson,
  // so it asks first (see renderUnassignConfirm) instead of acting on the click.
  const unassignLesson = async (a: LessonAssignment) => {
    const lesson = getLesson(a.lessonSlug);
    setUnassigning(true);
    try {
      await supabase.from("lesson_assignments").delete().eq("id", a.id);
      if (lesson) {
        const taskSlugs = a.tasks.map((t) => t.slug);
        const results = await Promise.all(
          a.completion.map((c) =>
            resetProgress({
              userId: c.id,
              track: lesson.track,
              topic: lesson.topic,
              lessonSlug: a.lessonSlug,
              taskSlugs,
            }),
          ),
        );
        const failed = results.filter((r) => !r.ok).length;
        if (failed > 0) {
          toast.error(`Unassigned, but progress reset failed for ${failed} student(s)`);
        } else {
          toast.success("Lesson removed and student progress reset");
        }
      } else {
        toast.success("Lesson removed");
      }
    } finally {
      setUnassigning(false);
      setConfirmUnassign(null);
      void qc.invalidateQueries({ queryKey: ["class", classId] });
    }
  };

  // Unenrols one student - their account, progress, homework history and
  // attempts are all untouched, they just stop being in this class (see
  // remove_student_from_class's own comment for why this is separate from
  // the admin-only admin_set_student_class). Confirmed inline first, the
  // same as unassignLesson above, since it isn't reversible from here.
  const removeStudent = async (studentId: string, name: string) => {
    setRemovingStudent(true);
    try {
      const { error } = await sb.rpc("remove_student_from_class", {
        _student_id: studentId,
        _class_id: classId,
      });
      if (error) {
        toast.error(error.message);
        return;
      }
      toast.success(`${name} removed from the class`);
      setExpandedStudent(null);
      void qc.invalidateQueries({ queryKey: ["class", classId] });
    } finally {
      setRemovingStudent(false);
      setConfirmRemoveStudent(null);
    }
  };

  const renderRemoveStudentConfirm = (studentId: string, name: string) => (
    <div className="mb-4 space-y-2 rounded-md border border-destructive/30 bg-destructive/5 p-3">
      <p className="text-xs text-muted-foreground">
        Removes {name} from this class. Their account, XP, skill levels, homework history and past
        attempts are all kept — they just won't be on this roster or see this class's homework and
        lessons any more. They (or you, from Admin) can put them back in a class at any time.
      </p>
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="destructive"
          disabled={removingStudent}
          onClick={() => void removeStudent(studentId, name)}
        >
          {removingStudent ? "Removing…" : "Confirm remove from class"}
        </Button>
        <Button
          size="sm"
          variant="secondary"
          disabled={removingStudent}
          onClick={() => setConfirmRemoveStudent(null)}
        >
          Cancel
        </Button>
      </div>
    </div>
  );

  const renderUnassignConfirm = (a: LessonAssignment) => (
    <div className="mt-3 space-y-2 rounded-md border border-destructive/30 bg-destructive/5 p-3">
      <p className="text-xs text-muted-foreground">
        Removes this lesson from the class and resets every student's progress on it — their
        attempts on {a.tasks.length} task{a.tasks.length === 1 ? "" : "s"} and its quiz result.
        Their skill level and Practice progress aren't touched. Can't be undone.
      </p>
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="destructive"
          disabled={unassigning}
          onClick={() => void unassignLesson(a)}
        >
          {unassigning ? "Removing…" : "Confirm remove & reset"}
        </Button>
        <Button
          size="sm"
          variant="secondary"
          disabled={unassigning}
          onClick={() => setConfirmUnassign(null)}
        >
          Cancel
        </Button>
      </div>
    </div>
  );

  const jumpToHomeworkFor = (lessonTopic: string) => {
    setSelectedTopics([lessonTopic]);
    setActiveTab("homework");
    requestAnimationFrame(() => {
      document.getElementById("set-homework")?.scrollIntoView({ behavior: "smooth" });
    });
  };

  const resolveHelpRequest = async (id: string) => {
    await supabase.from("homework_help_requests").update({ resolved: true }).eq("id", id);
    void qc.invalidateQueries({ queryKey: ["class", classId] });
  };

  const joinLink =
    typeof window !== "undefined" && data?.cls?.join_code
      ? `${window.location.origin}/join/${data.cls.join_code}`
      : "";

  const copyJoinLink = async () => {
    if (!joinLink) return;
    await navigator.clipboard.writeText(joinLink);
    toast.success("Join link copied");
  };

  const startRenamingClass = () => {
    setClassNameDraft(data?.cls?.name ?? "");
    setRenamingClass(true);
  };

  const saveClassName = async () => {
    const name = classNameDraft.trim();
    if (!name) {
      toast.error("Give the class a name");
      return;
    }
    if (name === data?.cls?.name) {
      setRenamingClass(false);
      return;
    }
    setSavingClassName(true);
    const { error } = await supabase.from("classes").update({ name }).eq("id", classId);
    setSavingClassName(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Class renamed");
    setRenamingClass(false);
    void qc.invalidateQueries({ queryKey: ["class", classId] });
  };

  const addCoTeacher = async () => {
    if (!coTeacherEmail.trim()) return;
    setAddingCoTeacher(true);
    const { error } = await supabase.rpc("add_class_co_teacher", {
      _class_id: classId,
      _email: coTeacherEmail.trim(),
    });
    setAddingCoTeacher(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Co-teacher added — they now have full access to this class");
    setCoTeacherEmail("");
    void qc.invalidateQueries({ queryKey: ["class", classId] });
  };

  const removeCoTeacher = async (id: string) => {
    const { error } = await supabase.from("class_co_teachers").delete().eq("id", id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Co-teacher removed");
    void qc.invalidateQueries({ queryKey: ["class", classId] });
  };

  const deleteClass = async () => {
    if (!data?.cls || deleteConfirmText.trim() !== data.cls.name) return;
    setDeleting(true);
    const { error } = await supabase.rpc("delete_class", { _class_id: classId });
    setDeleting(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(
      `Class deleted — ${data.students.length} student account${data.students.length === 1 ? "" : "s"} removed`,
    );
    void navigate({ to: "/teacher" });
  };

  const exportRoster = () => {
    const students = data?.students ?? [];
    const topics = topicsFor(track, board);
    const rows = [
      [
        "Name",
        "Level",
        "XP",
        "Streak",
        "Accuracy %",
        ...topics.map((t) => `${t.label} %`),
        "Average skill %",
        "Last active",
      ],
      ...students.map((s) => [
        s.name,
        String(levelFromXp(s.xp).level),
        String(s.xp),
        String(s.streak),
        String(s.accuracy),
        ...topics.map((t) => {
          const lvl = Number(
            s.skills.find((k) => k.topic === t.key && k.track === track)?.level ?? 1,
          );
          return String(skillPercent(lvl));
        }),
        String(skillPercent(s.avg)),
        s.lastActive ? new Date(s.lastActive).toLocaleDateString("en-GB") : "Not started",
      ]),
    ];
    downloadCsv(`${data?.cls?.name ?? "class"}-roster.csv`, rows);
  };

  const exportHomework = (h: NonNullable<typeof data>["homework"][number]) => {
    const rows = [
      ["Name", "Done", "Total", "Completion %"],
      ...h.completion.map((c) => [
        c.name,
        String(c.done),
        String(c.total),
        c.total ? String(Math.round((c.done / c.total) * 100)) : "0",
      ]),
    ];
    downloadCsv(`${h.title}.csv`, rows);
  };

  const exportLesson = (
    a: NonNullable<typeof data>["lessonAssignments"][number],
    lessonTitle: string,
  ) => {
    const rows = [
      ["Name", "Complete"],
      ...a.completion.map((c) => [c.name, c.complete ? "Yes" : "No"]),
    ];
    downloadCsv(`${lessonTitle}.csv`, rows);
  };

  const assignedBySlug = new Map((data?.lessonAssignments ?? []).map((a) => [a.lessonSlug, a]));

  if (data && !hasAccess) {
    return (
      <div className="panel p-6">
        <p className="font-medium">🔒 You don't have access to this page.</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Only this class's own teacher (or an admin) can view it.
        </p>
        <Button asChild className="mt-4">
          <Link to="/dashboard">Back to dashboard</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        {renamingClass ? (
          <div className="flex flex-wrap items-center gap-2">
            <Input
              autoFocus
              className="max-w-xs text-2xl font-bold"
              value={classNameDraft}
              onChange={(e) => setClassNameDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") void saveClassName();
                if (e.key === "Escape") setRenamingClass(false);
              }}
            />
            <Button size="sm" onClick={saveClassName} disabled={savingClassName}>
              {savingClassName ? "Saving…" : "Save"}
            </Button>
            <Button size="sm" variant="secondary" onClick={() => setRenamingClass(false)}>
              Cancel
            </Button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-3xl font-bold">{data?.cls?.name ?? "Class"}</h1>
            {isPrimaryOwner ? (
              <Button size="sm" variant="secondary" onClick={startRenamingClass}>
                Rename
              </Button>
            ) : null}
          </div>
        )}
        <p className="mt-1 font-mono text-sm text-muted-foreground">
          {classTrack === "gcse" ? `GCSE · ${board.toUpperCase()}` : "A LEVEL"} · code{" "}
          <span className="text-primary">{data?.cls?.join_code}</span>
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">Content shown below:</span>
          <div
            className="flex overflow-hidden rounded-md border border-border"
            role="group"
            aria-label="Content track"
          >
            {(["gcse", "alevel"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTrackView(t)}
                aria-pressed={track === t}
                className={`px-3 py-1.5 text-sm font-medium ${
                  track === t
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {t === "gcse" ? "GCSE" : "A level"}
              </button>
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            Set homework and lessons from either. Students in this class can open both.
          </span>
        </div>
        {joinLink ? (
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-border bg-secondary/40 px-2 py-1 font-mono text-xs text-muted-foreground">
              {joinLink}
            </span>
            <Button size="sm" variant="secondary" onClick={copyJoinLink}>
              Copy join link
            </Button>
          </div>
        ) : null}
        <p className="mt-2 max-w-xl text-xs text-muted-foreground">
          Share this link with your students — it's the only way they can join this class and become
          a student here. Signing up separately at hcodeacademy.co.uk doesn't enroll them in
          anything.
        </p>
      </div>

      <div className="panel space-y-3 p-5">
        <h2 className="text-lg font-semibold">Teachers on this class</h2>
        {data?.cls?.school_id ? (
          <p className="text-sm text-muted-foreground">
            Every teacher at this class's school already has full access automatically — roster,
            homework, lessons, progress — no invite needed. Use "Add teacher" below only to bring in
            someone from outside the school. Only you can remove access or delete the class.
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Co-teachers get the same day-to-day access as you — roster, homework, lessons, progress
            — for cover or shared classes. Only you can add or remove them, or delete the class.
          </p>
        )}
        <ul className="space-y-1.5 text-sm">
          <li className="flex items-center justify-between gap-2 rounded-md border border-border px-3 py-2">
            <span>
              {data?.cls?.teacher_id === user?.id ? "You" : (data?.ownerName ?? "Owner")}
              <span className="ml-2 rounded-full bg-secondary px-2 py-0.5 font-mono text-xs text-muted-foreground">
                Owner
              </span>
            </span>
          </li>
          {(data?.coTeachers ?? []).map((t) => (
            <li
              key={t.id}
              className="flex items-center justify-between gap-2 rounded-md border border-border px-3 py-2"
            >
              <span>
                {t.teacherId === user?.id ? "You" : t.name}
                {t.email ? (
                  <span className="ml-2 font-mono text-xs text-muted-foreground">{t.email}</span>
                ) : null}
              </span>
              {isPrimaryOwner ? (
                <Button size="sm" variant="secondary" onClick={() => removeCoTeacher(t.id)}>
                  Remove
                </Button>
              ) : null}
            </li>
          ))}
        </ul>
        {isPrimaryOwner ? (
          <div className="flex flex-wrap gap-2">
            <Input
              className="max-w-xs"
              placeholder="colleague@school.example"
              value={coTeacherEmail}
              onChange={(e) => setCoTeacherEmail(e.target.value)}
            />
            <Button onClick={addCoTeacher} disabled={addingCoTeacher}>
              {addingCoTeacher ? "Adding…" : "Add teacher"}
            </Button>
          </div>
        ) : null}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Students & report</TabsTrigger>
          <TabsTrigger value="markbook">Markbook</TabsTrigger>
          <TabsTrigger value="lessons">Lessons</TabsTrigger>
          <TabsTrigger value="homework">Homework</TabsTrigger>
          <TabsTrigger value="assessments">Assessments</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Students</h2>
            {(data?.students.length ?? 0) > 0 ? (
              <Button size="sm" variant="secondary" onClick={exportRoster}>
                Export roster (CSV)
              </Button>
            ) : null}
          </div>
          <FlagsGuide />
          <div className="panel overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border text-left font-mono text-xs text-muted-foreground">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">Level</th>
                  <th className="p-3">Accuracy</th>
                  <th className="p-3">Avg skill</th>
                  <th className="p-3">Practice</th>
                  <th className="p-3">Projects</th>
                  <th className="p-3">Last active</th>
                  <th className="p-3"></th>
                </tr>
              </thead>
              <tbody>
                {(data?.students ?? []).map((s) => (
                  <Fragment key={s.id}>
                    <tr
                      className="cursor-pointer border-b border-border/60 hover:bg-secondary/30"
                      onClick={() => setExpandedStudent(expandedStudent === s.id ? null : s.id)}
                    >
                      <td className="p-3 font-medium">
                        {s.name}
                        {s.struggling ? (
                          <span
                            title={strugglingTooltip(s.strugglingTopics, topicLabel)}
                            className="ml-2 rounded-full bg-destructive/15 px-2 py-0.5 font-mono text-xs text-destructive"
                          >
                            🔴 Struggling
                          </span>
                        ) : null}
                        {s.readyForMore ? (
                          <span
                            title="Has passed every core practice task in every topic."
                            className="ml-2 rounded-full bg-warning/15 px-2 py-0.5 font-mono text-xs text-warning"
                          >
                            🟡 Ready for more
                          </span>
                        ) : null}
                      </td>
                      <td className="p-3 font-mono text-xs">
                        {levelFromXp(s.xp).level} · {s.xp} XP
                      </td>
                      <td className="p-3 font-mono text-xs">{s.accuracy}%</td>
                      <td className="p-3 font-mono text-xs">{skillPercent(s.avg)}%</td>
                      <td className="p-3 font-mono text-xs">
                        {s.practiceTotals.done}/{s.practiceTotals.total}
                      </td>
                      <td className="p-3 font-mono text-xs">
                        {s.projectTotals.total > 0
                          ? `${s.projectTotals.done}/${s.projectTotals.total}`
                          : "—"}
                      </td>
                      <td className="p-3 font-mono text-xs text-muted-foreground">
                        {s.lastActive ? new Date(s.lastActive).toLocaleDateString("en-GB") : "—"}
                      </td>
                      <td className="p-3 text-right font-mono text-xs text-muted-foreground">
                        {expandedStudent === s.id ? "▲" : "▼"}
                      </td>
                    </tr>
                    {expandedStudent === s.id ? (
                      <tr className="border-b border-border/60 bg-secondary/10">
                        <td colSpan={8} className="p-4">
                          {confirmRemoveStudent === s.id ? (
                            renderRemoveStudentConfirm(s.id, s.name)
                          ) : (
                            <div className="mb-3 flex justify-end">
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setConfirmRemoveStudent(s.id);
                                }}
                              >
                                Remove from class
                              </Button>
                            </div>
                          )}
                          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {topicsFor(track, board).map((t) => {
                              const lvl = Number(
                                s.skills.find((k) => k.topic === t.key && k.track === track)
                                  ?.level ?? 1,
                              );
                              const practice = s.practiceByTopic[t.key];
                              const projects = s.projectsByTopic[t.key];
                              return (
                                <div key={t.key} className="panel-tint p-3">
                                  <div className="flex justify-between text-sm font-medium">
                                    <span>{t.label}</span>
                                    <span className="font-mono text-muted-foreground">
                                      {skillPercent(lvl)}%
                                    </span>
                                  </div>
                                  <Progress value={skillPercent(lvl)} className="mt-1.5" />
                                  <div className="mt-2 flex items-center justify-between font-mono text-xs text-muted-foreground">
                                    <span>
                                      Practice:{" "}
                                      {practice ? `${practice.done}/${practice.total}` : "0/0"}
                                    </span>
                                    {projects && projects.total > 0 ? (
                                      <span>
                                        Projects: {projects.done}/{projects.total}
                                      </span>
                                    ) : null}
                                  </div>
                                  <ResetProgressControl
                                    userId={s.id}
                                    track={track}
                                    topic={t.key}
                                    topicLabel={t.label}
                                    targetLabel={`${s.name}'s`}
                                    lessons={lessonsForTopic(track, t.key).map((l) => ({
                                      slug: l.slug,
                                      title: l.title,
                                    }))}
                                    onDone={() =>
                                      void qc.invalidateQueries({ queryKey: ["class", classId] })
                                    }
                                  />
                                </div>
                              );
                            })}
                          </div>
                        </td>
                      </tr>
                    ) : null}
                  </Fragment>
                ))}
              </tbody>
            </table>
            {(data?.students ?? []).length === 0 ? (
              <p className="p-4 text-muted-foreground">
                No students yet — share the join link above with your class.
              </p>
            ) : null}
          </div>
          <RevisionSummaryPanel classId={classId} students={data?.students ?? []} />

          <ClassReport
            classId={classId}
            className={data?.cls?.name ?? "Class"}
            track={track}
            students={data?.students ?? []}
            homework={data?.homework ?? []}
            practiceByTopic={topicSummary}
          />
        </TabsContent>

        <TabsContent value="markbook" className="pt-4">
          <Markbook
            classId={classId}
            track={track}
            board={board}
            students={data?.students ?? []}
            homework={data?.homework ?? []}
          />
        </TabsContent>

        <TabsContent value="lessons" className="space-y-6 pt-4">
          <section className="panel space-y-4 p-5">
            <div>
              <h2 className="text-lg font-semibold">Lessons</h2>
              <p className="text-sm text-muted-foreground">
                Tick <strong>Allow</strong> to open a lesson for this class. Students only see a
                lesson in their Learn path once you've allowed it — practice mode stays open
                regardless.
              </p>
            </div>
            {topicsWithLessons(track, board).map((t) => {
              const lessons = lessonsForTopic(track, t);
              const allowedCount = lessons.filter((l) => assignedBySlug.has(l.slug)).length;
              return (
                <div key={t} className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-medium">{topicLabel(t)}</h3>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-muted-foreground">
                        {allowedCount}/{lessons.length} allowed
                      </span>
                      {allowedCount < lessons.length ? (
                        <Button
                          size="sm"
                          variant="secondary"
                          disabled={allowingSlug !== null}
                          onClick={() =>
                            void allowLessons(
                              lessons.filter((l) => !assignedBySlug.has(l.slug)).map((l) => l.slug),
                            )
                          }
                        >
                          Allow all
                        </Button>
                      ) : null}
                    </div>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {lessons.map((l) => {
                      const a = assignedBySlug.get(l.slug);
                      return (
                        <div
                          key={l.slug}
                          className={`rounded-md border p-3 text-sm ${
                            a ? "border-primary/60 bg-primary/10" : "border-border"
                          }`}
                        >
                          <label className="flex cursor-pointer items-start gap-3">
                            <input
                              type="checkbox"
                              className="mt-1 accent-primary"
                              checked={!!a}
                              disabled={allowingSlug !== null}
                              onChange={() => {
                                if (a) setConfirmUnassign(confirmUnassign === a.id ? null : a.id);
                                else void allowLessons([l.slug]);
                              }}
                            />
                            <span className="flex-1">
                              <span className="block font-mono text-xs text-muted-foreground">
                                Lesson {l.order}
                              </span>
                              <span className="block font-medium">{l.title}</span>
                            </span>
                            <span className="text-xs font-medium text-muted-foreground">
                              {a ? "Allowed" : "Allow"}
                            </span>
                          </label>
                          {a && confirmUnassign === a.id ? renderUnassignConfirm(a) : null}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">Lessons assigned</h2>
            <div className="space-y-3">
              {(data?.lessonAssignments ?? []).map((a) => {
                const lesson = getLesson(a.lessonSlug);
                const doneCount = a.completion.filter((c) => c.complete).length;
                const isExpanded = expandedLesson === a.id;
                return (
                  <div key={a.id} className="panel p-4 text-sm">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        className="flex-1 text-left font-medium"
                        onClick={() => setExpandedLesson(isExpanded ? null : a.id)}
                      >
                        {isExpanded ? "▼ " : "▶ "}
                        {lesson
                          ? `${topicLabel(lesson.topic)} · Lesson ${lesson.order} — ${lesson.title}`
                          : a.lessonSlug}
                      </button>
                      <span className="font-mono text-xs text-muted-foreground">
                        {doneCount}/{a.completion.length} complete
                      </span>
                      {lesson ? (
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => exportLesson(a, lesson.title)}
                        >
                          Export
                        </Button>
                      ) : null}
                      {lesson ? (
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => jumpToHomeworkFor(lesson.topic)}
                        >
                          Set homework for this
                        </Button>
                      ) : null}
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setConfirmUnassign(confirmUnassign === a.id ? null : a.id)}
                      >
                        Remove
                      </Button>
                    </div>
                    {confirmUnassign === a.id ? renderUnassignConfirm(a) : null}
                    {isExpanded && a.completion.length > 0 ? (
                      <div className="mt-3 overflow-x-auto border-t border-border pt-3">
                        <table className="text-sm">
                          <thead>
                            <tr>
                              <th className="p-2.5 text-left font-normal text-muted-foreground">
                                Student
                              </th>
                              {a.tasks.map((t, i) => (
                                <th
                                  key={t.slug}
                                  title={t.title}
                                  className="p-2.5 text-center font-mono font-normal text-muted-foreground"
                                >
                                  {t.stretch ? "★" : i + 1}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {a.completion.map((c) => (
                              <tr key={c.id} className="border-t border-border/60">
                                <td className="p-2.5 font-medium whitespace-nowrap">{c.name}</td>
                                {c.taskResults.map((passed, i) => (
                                  <td
                                    key={a.tasks[i]!.slug}
                                    className={`p-2.5 text-center text-base ${passed ? "text-success" : "text-muted-foreground"}`}
                                  >
                                    {passed ? "✓" : "○"}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <p className="mt-2 text-xs text-muted-foreground">
                          {a.tasks
                            .map((t, i) => `${t.stretch ? "★" : i + 1} = ${t.title}`)
                            .join(" · ")}
                        </p>
                      </div>
                    ) : null}
                  </div>
                );
              })}
              {(data?.lessonAssignments ?? []).length === 0 ? (
                <p className="text-muted-foreground">No lessons assigned yet.</p>
              ) : null}
            </div>
          </section>
        </TabsContent>

        <TabsContent value="homework" className="space-y-6 pt-4">
          <section id="set-homework" className="panel space-y-3 p-5">
            <h2 className="text-lg font-semibold">Set homework</h2>
            <p className="text-sm text-muted-foreground">
              Each student gets their own set of challenges, picked at their own skill level for the
              selected topics — not the same list for the whole class.
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
              <Input
                type="datetime-local"
                className="min-w-0"
                value={dueAt}
                onChange={(e) => setDueAt(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>
                Topics{" "}
                <span className="font-normal text-muted-foreground">
                  (choose All topics, or tick the ones you want)
                </span>
              </Label>
              <div className="flex flex-wrap gap-2">
                <label
                  className={`flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-sm font-medium transition-colors ${
                    selectedTopics.length === 0
                      ? "border-primary/60 bg-primary/10 text-foreground"
                      : "border-border text-muted-foreground hover:bg-secondary/30"
                  }`}
                >
                  <input
                    type="checkbox"
                    className="accent-primary"
                    checked={selectedTopics.length === 0}
                    onChange={() => {
                      setSelectedTopics([]);
                      setHomeworkMaxLesson("");
                    }}
                  />
                  All topics
                </label>
                {topicsFor(track, board).map((t) => {
                  const checked = selectedTopics.includes(t.key);
                  return (
                    <label
                      key={t.key}
                      className={`flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-sm transition-colors ${
                        checked
                          ? "border-primary/60 bg-primary/10 text-foreground"
                          : "border-border text-muted-foreground hover:bg-secondary/30"
                      }`}
                    >
                      <input
                        type="checkbox"
                        className="accent-primary"
                        checked={checked}
                        onChange={() => {
                          setSelectedTopics((prev) =>
                            checked ? prev.filter((k) => k !== t.key) : [...prev, t.key],
                          );
                          // A lesson cap only means anything against a single
                          // topic's own lesson numbers - drop it the moment
                          // the selection stops being exactly one topic,
                          // rather than silently carrying a stale cap into a
                          // different (or mixed) topic next time.
                          setHomeworkMaxLesson("");
                        }}
                      />
                      {t.label}
                    </label>
                  );
                })}
              </div>
              {selectedTopics.length === 1 ? (
                <select
                  className="w-full rounded-md border border-border bg-card px-3 py-2 text-sm"
                  value={homeworkMaxLesson}
                  onChange={(e) =>
                    setHomeworkMaxLesson(e.target.value === "" ? "" : Number(e.target.value))
                  }
                >
                  <option value="">Up to lesson… (all lessons)</option>
                  {lessonsForTopic(track, selectedTopics[0]!).map((l) => (
                    <option key={l.slug} value={l.order}>
                      Up to Lesson {l.order}: {l.title}
                    </option>
                  ))}
                </select>
              ) : null}
            </div>
            <select
              className="rounded-md border border-border bg-card px-3 py-2 text-sm"
              value={effort}
              onChange={(e) => setEffort(e.target.value)}
            >
              <option value="low">Low effort — {EFFORT_COUNT["low"]} challenges each</option>
              <option value="medium">
                Medium effort — {EFFORT_COUNT["medium"]} challenges each
              </option>
              <option value="high">High effort — {EFFORT_COUNT["high"]} challenges each</option>
            </select>
            <Input
              placeholder="Instructions (optional)"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
            />
            <Button onClick={setHomework}>Set homework</Button>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">Homework set</h2>
            <div className="space-y-3">
              {(() => {
                type HW = NonNullable<typeof data>["homework"][number];
                const renderHomework = (h: HW) => {
                  // Alphabetical, like the roster - not by how far they've got - so
                  // a student is in the same place every time you open it.
                  const sorted = [...h.completion].sort((a, b) =>
                    a.name.localeCompare(b.name, "en-GB", { sensitivity: "base", numeric: true }),
                  );
                  const perStudentCount = Math.max(0, ...sorted.map((c) => c.total));
                  const doneCount = sorted.filter((c) => c.total > 0 && c.done === c.total).length;
                  const isExpanded = expandedHomework === h.id;
                  const openHelp = h.helpRequests.filter((r) => !r.resolved);
                  return (
                    <div key={h.id} className="panel p-4 text-sm">
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          className="flex-1 text-left font-medium"
                          onClick={() => setExpandedHomework(isExpanded ? null : h.id)}
                        >
                          {isExpanded ? "▼ " : "▶ "}
                          {h.title}
                          {openHelp.length > 0 ? (
                            <span className="ml-2 rounded-full bg-warning/15 px-2 py-0.5 font-mono text-xs text-warning">
                              ✋ {openHelp.length} asked for help
                            </span>
                          ) : null}
                        </button>
                        <span className="font-mono text-xs text-muted-foreground">
                          {doneCount}/{sorted.length} students done · {perStudentCount} challenges
                          each
                          {h.due_at
                            ? ` · due ${new Date(h.due_at).toLocaleDateString("en-GB")}`
                            : ""}
                        </span>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => setExpandedHomework(h.id)}
                        >
                          Message
                        </Button>
                        <Button size="sm" variant="secondary" onClick={() => exportHomework(h)}>
                          Export
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={async () => {
                            await supabase.from("homework").delete().eq("id", h.id);
                            void qc.invalidateQueries({ queryKey: ["class", classId] });
                          }}
                        >
                          Delete
                        </Button>
                      </div>
                      {openHelp.length > 0 ? (
                        <div className="mt-3 space-y-2 border-t border-border pt-3">
                          {openHelp.map((r) => (
                            <div
                              key={r.id}
                              className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-warning/40 bg-warning/5 p-2 text-xs"
                            >
                              <div>
                                <span className="font-medium">{r.studentName}</span>{" "}
                                <span className="text-muted-foreground">
                                  ({r.tasksDone}/{r.tasksTotal} done when they asked)
                                </span>
                                {r.message ? (
                                  <p className="mt-1 text-muted-foreground">"{r.message}"</p>
                                ) : null}
                              </div>
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={() => resolveHelpRequest(r.id)}
                              >
                                Mark resolved
                              </Button>
                            </div>
                          ))}
                        </div>
                      ) : null}
                      {isExpanded ? (
                        <div className="mt-3">
                          <HomeworkMessageBox
                            homeworkId={h.id}
                            everyone={sorted.length}
                            unfinished={
                              sorted.filter((c) => !(c.total > 0 && c.done === c.total)).length
                            }
                          />
                        </div>
                      ) : null}
                      {isExpanded && sorted.length > 0 ? (
                        <div className="mt-3 overflow-x-auto border-t border-border pt-3">
                          <table className="text-sm">
                            <thead>
                              <tr>
                                <th className="p-2.5 text-left font-normal text-muted-foreground">
                                  Student
                                </th>
                                {Array.from({ length: perStudentCount }, (_, i) => (
                                  <th
                                    key={i}
                                    className="p-2.5 text-center font-mono font-normal text-muted-foreground"
                                  >
                                    {i + 1}
                                  </th>
                                ))}
                                <th className="p-2.5 text-center font-mono font-normal text-muted-foreground">
                                  Done
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {sorted.map((c) => (
                                <tr
                                  key={c.id}
                                  className="border-t border-border/60 hover:bg-secondary/20"
                                >
                                  <td className="p-2.5 font-medium whitespace-nowrap">{c.name}</td>
                                  {Array.from({ length: perStudentCount }, (_, i) => {
                                    const t = c.tasks[i];
                                    return (
                                      <td
                                        key={i}
                                        title={t?.title}
                                        className={`p-2.5 text-center text-base ${
                                          t?.passed ? "text-success" : "text-muted-foreground"
                                        }`}
                                      >
                                        {t ? (t.passed ? "✓" : "○") : ""}
                                      </td>
                                    );
                                  })}
                                  <td className="p-2.5 text-center font-mono whitespace-nowrap text-muted-foreground">
                                    {c.done}/{c.total}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                          <p className="mt-2 text-xs text-muted-foreground">
                            Each student's homework is personalised, so column N isn't the same task
                            for everyone — hover a cell to see which task it is.
                          </p>
                        </div>
                      ) : null}
                    </div>
                  );
                };
                // Active until every student has finished it or its deadline
                // passes; then it moves to Archived (still fully openable).
                const now = new Date();
                const isArchived = (h: HW) =>
                  !!teacherHomeworkArchiveReason(
                    {
                      dueAt: h.due_at,
                      doneCount: h.completion.filter((c) => c.total > 0 && c.done === c.total)
                        .length,
                      studentCount: h.completion.length,
                    },
                    now,
                  );
                const all = data?.homework ?? [];
                const active = all.filter((h) => !isArchived(h));
                const archived = all.filter(isArchived);
                return (
                  <>
                    {active.map(renderHomework)}
                    {archived.length > 0 ? (
                      <details className="pt-2">
                        <summary className="cursor-pointer text-lg font-semibold select-none">
                          Archived{" "}
                          <span className="font-mono text-sm text-muted-foreground">
                            ({archived.length})
                          </span>
                        </summary>
                        <p className="mt-1 mb-3 text-sm text-muted-foreground">
                          Homework whose deadline has passed or that every student has finished.
                        </p>
                        <div className="space-y-3">{archived.map(renderHomework)}</div>
                      </details>
                    ) : null}
                  </>
                );
              })()}
              {(data?.homework ?? []).length === 0 ? (
                <p className="text-muted-foreground">No homework set yet.</p>
              ) : null}
            </div>
          </section>
        </TabsContent>
        <TabsContent value="assessments" className="pt-4">
          <AssessmentsPanel
            classId={classId}
            classBoard={board}
            studentCount={(data?.students ?? []).length}
          />
        </TabsContent>
      </Tabs>

      {isPrimaryOwner ? (
        <section className="panel space-y-3 border-destructive/40 p-5">
          <h2 className="text-lg font-semibold text-destructive">Danger zone</h2>
          {!showDeleteConfirm ? (
            <>
              <p className="text-sm text-muted-foreground">
                Permanently delete this class and every student account in it — not just their
                membership, the accounts themselves. This can't be undone.
              </p>
              <Button variant="destructive" onClick={() => setShowDeleteConfirm(true)}>
                Delete class
              </Button>
            </>
          ) : (
            <div className="space-y-3 rounded-lg border border-destructive/40 bg-destructive/5 p-4">
              <p className="text-sm">
                This will permanently delete <strong>{data?.cls?.name}</strong> and{" "}
                <strong>
                  {data?.students.length ?? 0} student account
                  {(data?.students.length ?? 0) === 1 ? "" : "s"}
                </strong>{" "}
                — their profiles, progress, and logins are gone for good, not just unenrolled.
              </p>
              <div className="space-y-2">
                <Label htmlFor="confirm-class-name">
                  Type <strong>{data?.cls?.name}</strong> to confirm
                </Label>
                <Input
                  id="confirm-class-name"
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant="destructive"
                  disabled={deleting || deleteConfirmText.trim() !== data?.cls?.name}
                  onClick={deleteClass}
                >
                  {deleting ? "Deleting…" : "Permanently delete"}
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setShowDeleteConfirm(false);
                    setDeleteConfirmText("");
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </section>
      ) : null}
    </div>
  );
}
