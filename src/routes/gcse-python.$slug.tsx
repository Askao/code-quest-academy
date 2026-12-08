import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { LessonNotes } from "@/components/LessonNotes";
import { PublicHeader } from "@/components/PublicHeader";
import { QuestionText } from "@/components/QuestionText";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { isSqlTopic, topicLabel } from "@/lib/game";
import { inline } from "@/lib/markdown";
import { topicCounts, topicTaster } from "@/lib/topic-page-content";
import { TOPIC_PAGES, TOPIC_PAGES_PATH, topicPageBySlug } from "@/lib/topic-pages";

const SITE = "https://www.hcodeacademy.co.uk";

export const Route = createFileRoute("/gcse-python/$slug")({
  loader: ({ params }) => {
    const page = topicPageBySlug(params.slug);
    if (!page) throw notFound();
    return page;
  },
  head: ({ params }) => {
    const page = topicPageBySlug(params.slug);
    if (!page) return { meta: [{ title: "Topic not found — H-Code Academy" }] };
    const url = `${SITE}${TOPIC_PAGES_PATH}/${page.slug}`;
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "LearningResource",
          name: page.heading,
          description: page.description,
          url,
          inLanguage: "en-GB",
          educationalLevel: "GCSE",
          learningResourceType: ["Lesson", "Exercise", "Quiz"],
          teaches: topicLabel(page.topic),
          provider: { "@type": "Organization", name: "H-Code Academy", url: SITE },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "GCSE Python",
              item: `${SITE}${TOPIC_PAGES_PATH}`,
            },
            { "@type": "ListItem", position: 2, name: page.heading, item: url },
          ],
        },
      ],
    });
    return {
      meta: [
        { title: page.title },
        { name: "description", content: page.description },
        { property: "og:title", content: page.title },
        { property: "og:description", content: page.description },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [{ type: "application/ld+json", children: jsonLd }],
    };
  },
  component: TopicPage,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-2xl font-bold text-balance">{title}</h2>
      {children}
    </section>
  );
}

function TopicPage() {
  const page = Route.useLoaderData();
  const counts = topicCounts(page.topic);
  const taster = topicTaster(page.topic);
  const sql = isSqlTopic(page.topic);
  const i = TOPIC_PAGES.findIndex((p) => p.slug === page.slug);
  const prev = i > 0 ? TOPIC_PAGES[i - 1]! : null;
  const next = i < TOPIC_PAGES.length - 1 ? TOPIC_PAGES[i + 1]! : null;

  return (
    <div className="min-h-screen overflow-x-clip">
      <PublicHeader />
      <main className="mx-auto max-w-3xl space-y-10 px-4 pt-10 pb-16">
        <div>
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <Link to="/gcse-python" className="text-primary hover:underline">
              GCSE Python
            </Link>{" "}
            › {topicLabel(page.topic)}
          </nav>
          <h1 className="mt-2 text-4xl leading-tight font-bold text-balance sm:text-5xl">
            {page.heading}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{page.intro}</p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-muted-foreground">
            {counts.lessons > 0 ? (
              <>
                <span>
                  <strong className="text-foreground tabular-nums">{counts.lessons}</strong> lessons
                </span>
                <span>
                  <strong className="text-foreground tabular-nums">{counts.tasks}</strong>{" "}
                  auto-marked tasks
                </span>
              </>
            ) : (
              <span>
                <strong className="text-foreground tabular-nums">{counts.projects}</strong> project
                tasks
              </span>
            )}
            {counts.examQuestions > 0 ? (
              <span>
                <strong className="text-foreground tabular-nums">{counts.examQuestions}</strong>{" "}
                exam-style questions
              </span>
            ) : null}
          </p>
          <p className="mt-3 flex flex-wrap gap-2">
            {(counts.aqaOnly ? ["AQA 8525", "GCSE"] : ["OCR J277", "AQA 8525", "GCSE"]).map(
              (chip) => (
                <span
                  key={chip}
                  className="rounded-full bg-primary/10 px-3 py-0.5 text-sm font-medium text-primary"
                >
                  {chip}
                </span>
              ),
            )}
          </p>
        </div>

        {taster.lessons.length > 0 ? (
          <Section title="What students learn">
            <ol className="panel space-y-3 p-5">
              {taster.lessons.map((l, n) => (
                <li key={l.slug} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {n + 1}
                  </span>
                  <span>
                    <span className="block font-bold">{l.title}</span>
                    <span className="text-muted-foreground">{l.summary}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Section>
        ) : null}

        {taster.projects.length > 0 && taster.lessons.length === 0 ? (
          <Section title="The projects">
            <ul className="panel list-disc space-y-1 p-5 pl-10">
              {taster.projects.map((p) => (
                <li key={p.title}>{p.title}</li>
              ))}
            </ul>
          </Section>
        ) : null}

        {taster.first ? (
          <Section title={`From lesson 1: ${taster.first.title}`}>
            <div className="panel space-y-4 p-5">
              <LessonNotes notes={taster.first.notes} />
              <div>
                <h3 className="text-lg font-bold">Worked example</h3>
                <pre className="mt-2 overflow-x-auto rounded-lg border border-border bg-secondary/40 p-4 font-mono text-sm">
                  <code>{taster.first.worked_example}</code>
                </pre>
                {taster.first.worked_example_note ? (
                  <p className="mt-2 text-muted-foreground">
                    {inline(taster.first.worked_example_note)}
                  </p>
                ) : null}
              </div>
            </div>
          </Section>
        ) : null}

        {taster.task && taster.test ? (
          <Section title="Try a task">
            <div className="panel space-y-3 p-5">
              <h3 className="text-lg font-bold">{taster.task.title}</h3>
              <QuestionText text={taster.task.brief} />
              <div className="grid gap-3 sm:grid-cols-2">
                {taster.test.stdin ? (
                  <div className="min-w-0">
                    <p className="text-sm text-muted-foreground">If the input is</p>
                    <pre className="mt-1 overflow-x-auto rounded-lg border border-border bg-secondary/40 p-3 font-mono text-sm">
                      <code>{taster.test.stdin}</code>
                    </pre>
                  </div>
                ) : null}
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">
                    {sql ? "your query should return" : "your program should print"}
                  </p>
                  <pre className="mt-1 overflow-x-auto rounded-lg border border-border bg-secondary/40 p-3 font-mono text-sm">
                    <code>{taster.test.expect}</code>
                  </pre>
                </div>
              </div>
              {sql ? (
                <p className="text-sm text-muted-foreground">
                  Sign up to write the query against the sample database and have it marked.
                </p>
              ) : (
                <p className="flex flex-wrap items-center gap-3">
                  <Button asChild>
                    <Link to="/ide">Write it in the Python editor</Link>
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    Opens the editor. Sign in to have it marked.
                  </span>
                </p>
              )}
            </div>
          </Section>
        ) : null}

        {taster.quiz || taster.exam ? (
          <Section title="Check your understanding">
            <div className="space-y-2">
              {taster.quiz ? (
                <details className="panel p-4">
                  <summary className="cursor-pointer font-bold">{taster.quiz.question}</summary>
                  <ol className="mt-2 list-[upper-alpha] space-y-1 pl-6">
                    {taster.quiz.options.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ol>
                  <p className="mt-2">
                    <strong className="text-success">Answer: {taster.quiz.answer}.</strong>{" "}
                    {taster.quiz.explanation}
                  </p>
                </details>
              ) : null}
              {taster.exam ? (
                <details className="panel p-4">
                  <summary className="cursor-pointer font-bold">
                    Exam-style question ({taster.exam.board.toUpperCase()})
                  </summary>
                  <div className="mt-3 space-y-3">
                    <QuestionText text={taster.exam.question} />
                    <div>
                      <p className="font-bold">Mark scheme</p>
                      <ul className="mt-1 list-disc space-y-1 pl-6">
                        {taster.exam.markScheme.map((m) => (
                          <li key={m.text}>
                            {m.text} [{m.marks}]
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </details>
              ) : null}
            </div>
          </Section>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-primary/10 p-6">
          <p className="text-xl font-bold text-balance">
            {counts.lessons > 0
              ? `All ${counts.lessons} lessons and ${counts.tasks} tasks${
                  counts.examQuestions > 0 ? `, plus ${counts.examQuestions} exam questions` : ""
                }`
              : `All ${taster.projects.length} projects, marked as you go`}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link to="/auth" search={{ mode: "signup", role: "teacher" }}>
                Set up your class
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <Link to="/auth" search={{ mode: "signup" }}>
                I'm a student
              </Link>
            </Button>
          </div>
        </div>

        <nav aria-label="More topics" className="flex flex-wrap justify-between gap-3">
          {prev ? (
            <Link
              to="/gcse-python/$slug"
              params={{ slug: prev.slug }}
              className="font-medium text-primary hover:underline"
            >
              ← {prev.heading}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to="/gcse-python/$slug"
              params={{ slug: next.slug }}
              className="font-medium text-primary hover:underline"
            >
              {next.heading} →
            </Link>
          ) : (
            <Link to="/gcse-python" className="font-medium text-primary hover:underline">
              All GCSE Python topics
            </Link>
          )}
        </nav>
      </main>
      <SiteFooter />
    </div>
  );
}
