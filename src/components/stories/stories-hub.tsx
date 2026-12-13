"use client";

import { useEffect, useState } from "react";
import { useUrlTopic } from "@/lib/url-topic";
import { BookMarkedIcon, SparklesIcon, WandSparklesIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { FORMAT_INFO, pickFormat } from "@/lib/stories/formats";
import { FORMATS, type Answers, type StoryFormat, type StoryResponse } from "@/lib/stories/types";
import { Button } from "@/components/ui/button";
import { fmt } from "@/components/games/kit";
import { Questionnaire, type ST } from "./questionnaire";
import { StoryReader } from "./reader";
import { readAnswers, saveAnswers, saveChapter, useBooks, type Book } from "./store";

type Teacher = { name: string; face: string };
type View = { v: "home" } | { v: "quiz" } | { v: "loading"; format: StoryFormat } | { v: "read"; data: StoryResponse; book: string; answers: Answers };

const FORMAT_EMOJI: Record<StoryFormat, string> = { classic: "📖", fairytale: "🧚", metaphor: "⏳", branching: "🔀", messenger: "💬", mystery: "🕵️" };

/** /app/stories — 5 questions → the best of 6 formats → a story; every story can grow into a book. */
export function StoriesHub({ t, lang, teacher }: { t: ST; lang: Locale; teacher: Teacher }) {
  const [view, setView] = useState<View>({ v: "home" });
  const urlTopic = useUrlTopic();
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- «История по ошибке» opens the questionnaire with that topic
    if (urlTopic) setView({ v: "quiz" });
  }, [urlTopic]);
  const [error, setError] = useState<string | null>(null);
  const [continuing, setContinuing] = useState(false);
  const [continueError, setContinueError] = useState<string | null>(null);
  const books = useBooks();

  const top = () => window.scrollTo({ top: 0, behavior: "smooth" });

  async function create(answers: Answers) {
    saveAnswers(answers);
    setError(null);
    setView({ v: "loading", format: pickFormat(answers) });
    top();
    try {
      const res = await fetch("/api/stories", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers }) });
      const json = await res.json();
      if (res.status === 422) throw new Error(t.offTopic);
      if (!res.ok || !json.story) throw new Error(t.error);
      const data = json as StoryResponse;
      const book = `b${Date.now().toString(36)}`;
      saveChapter(book, answers, data.story);
      setView({ v: "read", data, book, answers });
    } catch (e) {
      setError(e instanceof Error ? e.message : t.error);
      setView({ v: "quiz" });
    }
  }

  async function nextChapter(cur: Extract<View, { v: "read" }>, topic: string) {
    setContinuing(true);
    setContinueError(null);
    const answers = { ...cur.answers, topic };
    try {
      const res = await fetch("/api/stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, continueFrom: cur.data.story }),
      });
      const json = await res.json();
      if (res.status === 503) throw new Error(t.continueNeedsAi);
      if (res.status === 422) throw new Error(t.offTopic);
      if (!res.ok || !json.story) throw new Error(t.error);
      const data = json as StoryResponse;
      saveChapter(cur.book, answers, data.story);
      setView({ v: "read", data, book: cur.book, answers });
      top();
    } catch (e) {
      setContinueError(e instanceof Error ? e.message : t.error);
    } finally {
      setContinuing(false);
    }
  }

  const openBook = (b: Book, chapter = b.chapters.length - 1) => {
    setContinueError(null);
    setView({ v: "read", data: { story: b.chapters[chapter], source: "cache" }, book: b.id, answers: b.answers });
    top();
  };

  if (view.v === "quiz") {
    return (
      <>
        {error && <p className="mx-auto mb-4 max-w-xl rounded-2xl bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
        <Questionnaire t={t} lang={lang} initial={urlTopic ? { ...readAnswers(), topic: urlTopic } : readAnswers()} onDone={(a) => void create(a)} onCancel={() => setView({ v: "home" })} />
      </>
    );
  }

  if (view.v === "loading") {
    const info = FORMAT_INFO[view.format];
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={teacher.face} alt="" className="size-24 rounded-full object-cover ring-4 ring-ai-soft" />
          <span className="absolute -right-1 -bottom-1 grid size-9 animate-pulse place-items-center rounded-full bg-ai text-white">
            <WandSparklesIcon className="size-4" />
          </span>
        </div>
        <div className="rounded-3xl bg-ai-soft p-4">
          <p className="text-lg font-semibold">
            {FORMAT_EMOJI[view.format]} {fmt(t.picked, { format: info.name[lang] })}
          </p>
          <p className="mt-1 text-sm text-foreground/80">{fmt(t.because, { why: info.because[lang] })}</p>
        </div>
        <p className="text-xl font-semibold">{fmt(t.writing, { name: teacher.name })}</p>
        <p className="text-muted-foreground">{t.writingHint}</p>
        <div className="mt-2 grid w-full gap-2" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-4 animate-pulse rounded-full bg-muted" style={{ animationDelay: `${i * 150}ms`, width: `${100 - i * 12}%` }} />
          ))}
        </div>
      </div>
    );
  }

  if (view.v === "read") {
    return (
      <StoryReader
        key={`${view.book}-${view.data.story.chapter}`}
        data={view.data}
        lang={lang}
        t={t}
        teacher={teacher}
        continuing={continuing}
        continueError={continueError}
        onNextChapter={(topic) => void nextChapter(view, topic)}
        onNew={() => setView({ v: "quiz" })}
        onLibrary={() => {
          setView({ v: "home" });
          top();
        }}
      />
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <section className="rounded-3xl bg-ai-soft p-5 sm:p-7">
        <div className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={teacher.face} alt="" className="size-16 shrink-0 rounded-full object-cover ring-4 ring-white sm:size-20" />
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold sm:text-3xl">{t.title}</h1>
            <p className="mt-1 max-w-2xl text-foreground/75">{fmt(t.subtitle, { name: teacher.name })}</p>
          </div>
        </div>
        <Button variant="ai" size="xl" className="mt-5 w-full sm:w-auto" onClick={() => setView({ v: "quiz" })}>
          <SparklesIcon />
          {t.start}
        </Button>
        <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-ai">
          <SparklesIcon className="size-3.5" />
          {t.aiNotice}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">{t.library}</h2>
        {books.length === 0 ? (
          <p className="mt-3 rounded-3xl border-2 border-dashed border-border p-5 text-muted-foreground">{t.libraryEmpty}</p>
        ) : (
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {books.map((b) => {
              const first = b.chapters[0];
              return (
                <article key={b.id} className="flex flex-col gap-3 rounded-3xl bg-background p-5 shadow-soft">
                  <div className="flex items-start gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-ai-soft text-xl" aria-hidden>
                      {FORMAT_EMOJI[first.format]}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-semibold">{first.title}</h3>
                      <p className="text-xs text-muted-foreground">
                        {FORMAT_INFO[first.format].name[lang]} · {first.level} · {fmt(t.chapters, { n: b.chapters.length })}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {b.chapters.map((c) => (
                      <span key={c.chapter} className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium">
                        {c.topic}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex gap-2">
                    <Button variant="secondary" size="lg" className="flex-1" onClick={() => openBook(b)}>
                      <BookMarkedIcon />
                      {t.open}
                    </Button>
                    {b.chapters.length > 1 &&
                      b.chapters.slice(0, -1).map((c, i) => (
                        <Button key={c.chapter} variant="ghost" size="lg" aria-label={fmt(t.reader.chapter, { n: c.chapter })} onClick={() => openBook(b, i)}>
                          {c.chapter}
                        </Button>
                      ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">{t.formatsTitle}</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FORMATS.map((f) => (
            <div key={f} className="flex gap-3 rounded-3xl bg-background p-4 shadow-soft">
              <span className="text-2xl" aria-hidden>
                {FORMAT_EMOJI[f]}
              </span>
              <div>
                <p className="font-semibold">{FORMAT_INFO[f].name[lang]}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{FORMAT_INFO[f].because[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
