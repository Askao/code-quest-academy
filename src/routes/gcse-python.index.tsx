import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicHeader } from "@/components/PublicHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { topicLabel } from "@/lib/game";
import { TOPIC_PAGES, TOPIC_PAGES_PATH } from "@/lib/topic-pages";
import { topicCounts } from "@/lib/topic-page-content";

const SITE = "https://www.hcodeacademy.co.uk";
const TITLE = "GCSE Python Practice: Lessons and Exercises (OCR & AQA)";
const DESCRIPTION =
  "Python lessons, worked examples and auto-marked exercises for every GCSE computer science programming topic, with exam-style questions for OCR J277 and AQA 8525.";

export const Route = createFileRoute("/gcse-python/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE}${TOPIC_PAGES_PATH}` }],
  }),
  component: TopicList,
});

function TopicList() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <PublicHeader />
      <main className="mx-auto max-w-6xl space-y-8 px-4 pt-12 pb-16">
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.08em] text-primary uppercase">
            GCSE computer science · OCR and AQA
          </p>
          <h1 className="mt-3 text-4xl leading-tight font-bold text-balance sm:text-5xl">
            GCSE Python practice: lessons and exercises
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Every programming topic on the OCR (J277) and AQA (8525) GCSE computer science
            specifications, each with lessons, worked examples, auto-marked tasks and exam-style
            questions.
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TOPIC_PAGES.map((p) => {
            const c = topicCounts(p.topic);
            return (
              <li key={p.slug}>
                <Link
                  to="/gcse-python/$slug"
                  params={{ slug: p.slug }}
                  className="panel block h-full p-5 transition-colors hover:border-primary"
                >
                  <h2 className="text-lg font-bold">{p.heading}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {topicLabel(p.topic)}
                    {c.aqaOnly ? " · AQA only" : ""}
                  </p>
                  <p className="mt-3 font-mono text-xs text-primary tabular-nums">
                    {c.lessons > 0
                      ? `${c.lessons} lessons · ${c.tasks} tasks`
                      : `${c.projects} project tasks`}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
      <SiteFooter />
    </div>
  );
}
