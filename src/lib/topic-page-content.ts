import samples from "@/content/topic-page-samples.json";
import {
  lessonsForTopic,
  practiceTasksForTopic,
  projectGroupsForTopic,
  projectsForTopic,
  quizForLesson,
  tasksForLesson,
} from "@/lib/content";
import { GCSE_TOPICS } from "@/lib/game";

// What the public GCSE topic pages show, picked from the real content. Only
// a taster is public: the lesson list, lesson 1's notes and worked example,
// one task, one quiz question and one exam question with its mark scheme.

type ExamSample = {
  id: string;
  board: "ocr" | "aqa";
  question: string;
  marks: number;
  markScheme: { text: string; marks: number }[];
};
const SAMPLES = samples as Record<string, { examQuestions: number; sample: ExamSample | null }>;

export function topicCounts(topic: string) {
  const lessons = lessonsForTopic("gcse", topic);
  const lessonTasks = lessons.reduce((n, l) => n + tasksForLesson(l.slug).length, 0);
  const t = GCSE_TOPICS.find((x) => x.key === topic);
  return {
    lessons: lessons.length,
    tasks: lessonTasks + practiceTasksForTopic("gcse", topic).length,
    projects: projectsForTopic("gcse", topic).length,
    examQuestions: SAMPLES[topic]?.examQuestions ?? 0,
    aqaOnly: !!t && "boards" in t && (t.boards as readonly string[]).join() === "aqa",
  };
}

export function topicTaster(topic: string) {
  const lessons = lessonsForTopic("gcse", topic);
  const first = lessons[0] ?? null;
  const task = first ? (tasksForLesson(first.slug).find((t) => !t.stretch) ?? null) : null;
  const test = task?.tests[0] ?? null;
  return {
    lessons,
    first,
    task,
    test,
    quiz: first ? (quizForLesson(first.slug)[0] ?? null) : null,
    exam: SAMPLES[topic]?.sample ?? null,
    projects: projectGroupsForTopic("gcse", topic),
  };
}
