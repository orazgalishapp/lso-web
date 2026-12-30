"use client";

import { useEffect, useState } from "react";
import { useUrlTopic } from "@/lib/url-topic";
import { BookMarkedIcon, ChevronDownIcon, SparklesIcon, WandSparklesIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { FORMAT_INFO } from "@/lib/stories/formats";
import { FORMATS, type Answers, type StoryFormat, type StoryResponse } from "@/lib/stories/types";
import { READY_TOPICS, readyStory } from "@/lib/stories/ready";
import { api, ApiError } from "@/lib/api/client";
import { AiConsentDeclined, useAiConsent } from "@/components/app/ai-consent";
import { Button } from "@/components/ui/button";
import { fmt } from "@/components/games/kit";
import { Questionnaire, type ST } from "./questionnaire";
import { StoryReader } from "./reader";
import { clearLocalBooks, localBooks, readAnswers, saveAnswers, saveChapter, useBooks, type Book } from "./store";

type Teacher = { name: string; face: string };
type ApiBook = NonNullable<StoryResponse["book"]>;
const toBook = (b: ApiBook): Book => ({ id: b.id, answers: b.answers, chapters: b.chapters, at: Date.parse(b.updatedAt) });
const offline = (e: unknown) => e instanceof ApiError && (e.status === 0 || e.code === "service_unavailable");

type View = { v: "home" } | { v: "quiz" } | { v: "loading" } | { v: "none"; answers: Answers; allowAi: boolean } | { v: "read"; data: StoryResponse; book: string; answers: Answers };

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
  const local = useBooks();
  /** «Мои книги» from lso-api; null = not loaded or the API is unreachable (then the books in this browser show). */
  const [server, setServer] = useState<Book[] | null>(null);
  const books = server ?? local;
  const { run } = useAiConsent();

  useEffect(() => {
    let alive = true;
    (async () => {
      let list = await api<{ items: ApiBook[] }>("/me/books");
      // Books read before signing in move to the account once; the browser copy is cleared only after that worked.
      const old = localBooks();
      if (old.length) {
        list = await api<{ items: ApiBook[] }>("/me/books/import", { body: { books: old.slice(0, 20).map((b) => ({ answers: b.answers, chapters: b.chapters.slice(0, 20) })) } });
        clearLocalBooks();
      }
      if (alive) setServer(list.items.map(toBook));
    })().catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  /** Show a story the API saved in a book in «Мои книги» right away; without the API, keep it in this browser. */
  const keep = (data: StoryResponse, answers: Answers, fallbackId: string) => {
    const b = data.book;
    if (b && server) {
      setServer([toBook(b), ...server.filter((x) => x.id !== b.id)]);
      return b.id;
    }
    saveChapter(b?.id ?? fallbackId, answers, data.story);
    return b?.id ?? fallbackId;
  };

  const errorText = (e: unknown, declined: string) =>
    e instanceof AiConsentDeclined
      ? declined
      : e instanceof ApiError && e.code === "off_topic"
        ? t.offTopic
        : e instanceof ApiError && e.code === "limit_reached"
          ? fmt(t.limitReached, { max: Number(e.params.max ?? 0) })
          : e instanceof ApiError && e.code === "continue_needs_ai"
            ? t.continueNeedsAi
            : t.error;

  const top = () => window.scrollTo({ top: 0, behavior: "smooth" });

  /** POST /v1/stories (saved library → AI → a ready story on the same grammar). `askConsent`: the student pressed «Разрешить ИИ». */
  async function create(answers: Answers, askConsent = false) {
    saveAnswers(answers);
    setError(null);
    setView({ v: "loading" });
    top();
    const call = () => api<StoryResponse>("/stories", { body: { answers, ...(askConsent ? { askConsent: true } : {}) } });
    try {
      const data = askConsent ? await run(call) : await call();
      const book = keep(data, answers, `b${Date.now().toString(36)}`);
      setView({ v: "read", data, book, answers });
    } catch (e) {
      if (offline(e)) {
        const story = readyStory(answers);
        if (!story) return setView({ v: "none", answers, allowAi: false });
        const data: StoryResponse = { story, source: "sample", note: "offline" };
        const book = `b${Date.now().toString(36)}`;
        saveChapter(book, answers, data.story);
        setView({ v: "read", data, book, answers });
        return;
      }
      // No ready story on this grammar: say so and offer the topics that have one, never a story on another rule.
      if (e instanceof ApiError && e.code === "no_ready_story") return setView({ v: "none", answers, allowAi: e.params.reason === "consent_required" });
      setError(errorText(e, t.consentDeclined));
      setView({ v: "quiz" });
    }
  }

  /** The next chapter of a book saved in the account (the AI writes it; the consent window opens if needed). */
  async function nextChapter(cur: Extract<View, { v: "read" }>, topic: string) {
    setContinuing(true);
    setContinueError(null);
    const answers = { ...cur.answers, topic };
    try {
      // A book kept only in this browser (the API was unreachable) cannot be continued yet.
      if (!/^[0-9a-f-]{36}$/.test(cur.book)) throw new ApiError(503, "continue_needs_ai");
      const data = await run(() => api<StoryResponse>("/stories", { body: { answers, bookId: cur.book } }));
      keep(data, answers, cur.book);
      setView({ v: "read", data, book: cur.book, answers });
      top();
    } catch (e) {
      setContinueError(errorText(e, t.continueNeedsConsent));
    } finally {
      setContinuing(false);
    }
  }

  const openBook = (b: Book, chapter = b.chapters.length - 1) => {
    setContinueError(null);
    setView({ v: "read", data: { story: b.chapters[chapter], source: "library" }, book: b.id, answers: b.answers });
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
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={teacher.face} alt="" className="size-24 rounded-full object-cover ring-4 ring-ai-soft" />
          <span className="absolute -right-1 -bottom-1 grid size-9 animate-pulse place-items-center rounded-full bg-ai text-white">
            <WandSparklesIcon className="size-4" />
          </span>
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

  if (view.v === "none") {
    const { answers } = view;
    return (
      <div className="mx-auto max-w-xl">
        <h1 className="text-2xl font-semibold text-balance">{fmt(t.none, { topic: answers.topic })}</h1>
        {view.allowAi ? (
          <Button variant="ai" size="xl" className="mt-5 w-full" onClick={() => void create(answers, true)}>
            <SparklesIcon />
            {t.allowAi}
          </Button>
        ) : (
          <p className="mt-1 text-muted-foreground">{t.noneHint}</p>
        )}
        <p className="mt-6 font-semibold">{t.nonePick}</p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {READY_TOPICS.map((x) => (
            <button
              key={x.ru}
              type="button"
              onClick={() => void create({ ...answers, topic: x[lang] })}
              className="min-h-16 rounded-2xl bg-background px-4 py-3 text-left font-semibold leading-snug shadow-soft transition hover:-translate-y-0.5 hover:ring-2 hover:ring-ai/30"
            >
              {x[lang]}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (view.v === "read") {
    const answers = view.answers;
    return (
      <>
        {view.data.note === "consent_required" && (
          <div className="mx-auto mb-4 flex max-w-2xl flex-wrap items-center justify-between gap-3 rounded-3xl bg-ai-soft p-4">
            <p className="flex-1 text-sm">{t.notes.consent_required}</p>
            <Button variant="ai" size="lg" onClick={() => void create(answers, true)}>
              <SparklesIcon />
              {t.allowAi}
            </Button>
          </div>
        )}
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
      </>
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

      <details className="group mt-6 rounded-3xl bg-background px-5 py-4 shadow-soft">
        <summary className="flex min-h-9 cursor-pointer list-none items-center gap-3 font-semibold [&::-webkit-details-marker]:hidden">
          {t.formatsTitle}
          <ChevronDownIcon className="ml-auto size-5 text-muted-foreground transition group-open:rotate-180" />
        </summary>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FORMATS.map((f) => (
            <div key={f} className="flex gap-3 rounded-2xl bg-page p-4">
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
      </details>
    </div>
  );
}
