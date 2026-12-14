"use client";

import { useMemo, useState } from "react";
import { BookOpenIcon, CheckIcon, FlagIcon, HighlighterIcon, LibraryIcon, PlusIcon, SearchIcon, SparklesIcon, XIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { FORMAT_INFO } from "@/lib/stories/formats";
import type { Story, StoryBlock, StoryResponse } from "@/lib/stories/types";
import { Button } from "@/components/ui/button";
import { fmt, Gap, Tile } from "@/components/games/kit";
import { cn } from "@/lib/utils";
import { SlowRead } from "./slow-read";
import { AddWordButton } from "@/components/learning/add-word";
import type { ST } from "./questionnaire";
import { Rich, targetIds, unmark, type Find } from "./rich-text";
import { reportStory } from "./store";

type Teacher = { name: string; face: string };
type Choice = Extract<StoryBlock, { type: "choice" }>;

function Note({ text, teacher, t }: { text: string; teacher: Teacher; t: ST }) {
  return (
    <aside className="flex gap-3 rounded-2xl bg-ai-soft p-3.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={teacher.face} alt="" className="size-9 shrink-0 rounded-full object-cover" />
      <div className="min-w-0 text-sm">
        <p className="font-semibold text-ai">{fmt(t.reader.note, { name: teacher.name })}</p>
        <p className="mt-0.5 text-foreground/85">{text}</p>
      </div>
    </aside>
  );
}

/** A fork: wrong forms show what they would mean; the story goes on only after the right one. */
function Fork({ block, lang, t, solved, onSolved }: { block: Choice; lang: Locale; t: ST; solved: boolean; onSolved: () => void }) {
  const [picked, setPicked] = useState<number | null>(solved ? block.options.findIndex((o) => o.correct) : null);
  const right = block.options.findIndex((o) => o.correct);
  const opt = picked === null ? null : block.options[picked];
  return (
    <div className="rounded-3xl border-2 border-dashed border-ai/40 bg-background p-4 sm:p-5">
      <p className="flex items-center gap-1.5 text-sm font-semibold text-ai">
        <SparklesIcon className="size-4" />
        {t.reader.choose}
      </p>
      <p className="mt-2 text-lg leading-relaxed">
        <Gap sentence={unmark(block.prompt)} fill={solved ? block.options[right].text : undefined} />
      </p>
      {!solved && (
        <div className="mt-3 flex flex-wrap gap-2">
          {block.options.map((o, i) => (
            <Tile
              key={o.text}
              state={picked === i ? (o.correct ? "right" : "wrong") : "idle"}
              onClick={() => {
                setPicked(i);
                if (o.correct) onSolved();
              }}
            >
              {o.text}
            </Tile>
          ))}
        </div>
      )}
      {opt && (
        <div className={cn("mt-3 rounded-2xl p-3.5", opt.correct ? "bg-success/10" : "bg-destructive/10")}>
          <p className="flex items-start gap-2 font-medium">
            {opt.correct ? <CheckIcon className="mt-0.5 size-4 shrink-0 text-success" /> : <XIcon className="mt-0.5 size-4 shrink-0 text-destructive" />}
            <span className="italic">{unmark(opt.outcome)}</span>
          </p>
          <p className="mt-1.5 text-sm text-foreground/80">{opt.why[lang]}</p>
          {!opt.correct && (
            <Button variant="ghost" size="sm" className="mt-1 -ml-2" onClick={() => setPicked(null)}>
              {t.reader.tryAgain}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

function Questions({ story, lang, t, onDone }: { story: Story; lang: Locale; t: ST; onDone: (correct: number) => void }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [missed, setMissed] = useState(false);
  const [correct, setCorrect] = useState(0);
  const q = story.questions[i];
  const solved = picked === q.answer;
  return (
    <section className="rounded-3xl bg-background p-5 shadow-soft sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">{t.reader.questions}</h2>
        <span className="text-sm text-muted-foreground">{fmt(t.reader.question, { i: i + 1, n: story.questions.length })}</span>
      </div>
      <p className="mt-3 text-lg font-medium">{q.q}</p>
      <div className="mt-3 grid gap-2">
        {q.options.map((o, k) => (
          <Tile
            key={o}
            className="text-left"
            disabled={solved}
            state={picked === k ? (k === q.answer ? "right" : "wrong") : solved && k === q.answer ? "right" : "idle"}
            onClick={() => {
              setPicked(k);
              if (k === q.answer && !missed) setCorrect((c) => c + 1);
              if (k !== q.answer) setMissed(true);
            }}
          >
            {o}
          </Tile>
        ))}
      </div>
      {picked !== null && <p className={cn("mt-3 rounded-2xl p-3 text-sm", solved ? "bg-success/10" : "bg-destructive/10")}>{q.why[lang]}</p>}
      {solved && (
        <Button
          variant="ai"
          size="xl"
          className="mt-4 w-full"
          onClick={() => {
            if (i + 1 < story.questions.length) {
              setI(i + 1);
              setPicked(null);
              setMissed(false);
            } else onDone(correct);
          }}
        >
          {t.reader.next}
        </Button>
      )}
    </section>
  );
}

export type ReaderProps = {
  data: StoryResponse;
  lang: Locale;
  t: ST;
  teacher: Teacher;
  /** Story `continuing` = the next chapter is being written; `continueError` = why it could not be. */
  continuing: boolean;
  continueError: string | null;
  onNextChapter: (topic: string) => void;
  onNew: () => void;
  onLibrary: () => void;
};

export function StoryReader({ data, lang, t, teacher, continuing, continueError, onNextChapter, onNew, onLibrary }: ReaderProps) {
  const { story } = data;
  const info = FORMAT_INFO[story.format];
  const [highlight, setHighlight] = useState(true);
  const [findOn, setFindOn] = useState(false);
  const [found, setFound] = useState<Set<string>>(new Set());
  const [solvedForks, setSolvedForks] = useState<Set<number>>(new Set());
  const [phase, setPhase] = useState<"read" | "quiz" | "done">("read");
  const [score, setScore] = useState(0);
  const [nextTopic, setNextTopic] = useState(story.topic);
  const [reported, setReported] = useState(false);
  const [reading, setReading] = useState<number | null>(null);

  // The story is shown up to (and including) the first fork that is not solved yet.
  const firstOpen = story.blocks.findIndex((b, i) => b.type === "choice" && !solvedForks.has(i));
  const visible = firstOpen === -1 ? story.blocks : story.blocks.slice(0, firstOpen + 1);
  const allIds = useMemo(
    () => targetIds(visible.flatMap((b, i) => (b.type === "p" || b.type === "msg" ? [{ id: `b${i}`, text: b.text }] : []))),
    [visible],
  );
  const find: Find = {
    on: findOn,
    found,
    onFind: (id) => setFound((s) => new Set(s).add(id)),
  };
  const nFound = allIds.filter((id) => found.has(id)).length;

  const rich = (id: string, text: string) => <Rich id={id} text={text} highlight={highlight} gloss={story.glossary} lang={lang} find={find} />;

  return (
    <article className="mx-auto max-w-2xl">
      {/* Header */}
      <header>
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full bg-ai-soft px-2.5 py-1 text-ai">{info.name[lang]}</span>
          <span className="rounded-full bg-muted px-2.5 py-1">{story.topic}</span>
          <span className="rounded-full bg-muted px-2.5 py-1">{story.level}</span>
          <span className="rounded-full bg-muted px-2.5 py-1">{fmt(t.reader.chapter, { n: story.chapter })}</span>
          <span className="ml-auto text-muted-foreground">{t.reader.source[data.source]}</span>
        </div>
        <h1 className="mt-3 text-3xl font-semibold text-balance">{story.title}</h1>
        {data.note && <p className="mt-3 rounded-2xl bg-sun-soft p-3 text-sm">{t.notes[data.note as keyof ST["notes"]] ?? data.note}</p>}
        <div className="mt-4 flex gap-3 rounded-2xl bg-brand-soft p-3.5">
          <BookOpenIcon className="mt-0.5 size-5 shrink-0 text-brand-dark" />
          <p className="text-sm">
            <span className="font-semibold">{t.reader.rule}: </span>
            {story.rule[lang]}
          </p>
        </div>
      </header>

      {/* Tools */}
      <div className="sticky top-0 z-10 -mx-2 mt-4 flex flex-wrap items-center gap-2 bg-page/90 px-2 py-2 backdrop-blur">
        <Button variant={highlight && !findOn ? "secondary" : "ghost"} size="sm" aria-pressed={highlight} onClick={() => setHighlight((h) => !h)} disabled={findOn}>
          <HighlighterIcon />
          {t.reader.highlight}
        </Button>
        <Button variant={findOn ? "ai" : "ghost"} size="sm" aria-pressed={findOn} onClick={() => setFindOn((f) => !f)}>
          <SearchIcon />
          {t.reader.find}
        </Button>
        <SlowRead
          texts={visible.flatMap((b, i) => (b.type === "p" || b.type === "msg" ? [{ i, text: unmark(b.text) }] : []))}
          label={t.reader.slow}
          stopLabel={t.reader.slowStop}
          quietLabel={t.reader.slowQuiet}
          onBlock={setReading}
        />
        {findOn && (
          <span className={cn("text-sm", nFound === allIds.length ? "font-semibold text-success" : "text-muted-foreground")}>
            {nFound === allIds.length ? t.reader.findDone : fmt(t.reader.findHint, { topic: story.topic, f: nFound, n: allIds.length })}
          </span>
        )}
      </div>
      {story.glossary.length > 0 && <p className="mt-1 text-xs text-muted-foreground">{t.reader.tapWord}</p>}

      {/* Story */}
      <div className="mt-4 flex flex-col gap-4 text-lg leading-relaxed">
        {visible.map((b, i) => {
          switch (b.type) {
            case "p":
              return (
                <p key={i} className={cn(reading === i && "-mx-2 rounded-xl bg-sun-soft px-2")}>
                  {rich(`b${i}`, b.text)}
                </p>
              );
            case "msg":
              return (
                <div key={i} className={cn("flex", b.me ? "justify-end" : "justify-start", reading === i && "rounded-3xl ring-2 ring-sun")}>
                  <div className={cn("max-w-[85%] rounded-3xl px-4 py-2.5 text-base", b.me ? "rounded-br-md bg-brand text-white" : "rounded-bl-md bg-background shadow-soft")}>
                    {!b.me && <p className="text-xs font-semibold text-ai">{b.from}</p>}
                    {rich(`b${i}`, b.text)}
                  </div>
                </div>
              );
            case "note":
              return <Note key={i} text={b.text[lang]} teacher={teacher} t={t} />;
            case "choice":
              return <Fork key={i} block={b} lang={lang} t={t} solved={solvedForks.has(i)} onSolved={() => setSolvedForks((s) => new Set(s).add(i))} />;
          }
        })}
      </div>

      {/* After the text */}
      {firstOpen === -1 && phase === "read" && (
        <Button variant="ai" size="xl" className="mt-8 w-full" onClick={() => setPhase("quiz")}>
          {t.reader.toQuestions}
        </Button>
      )}
      {phase === "quiz" && (
        <div className="mt-8">
          <Questions
            story={story}
            lang={lang}
            t={t}
            onDone={(c) => {
              setScore(c);
              setPhase("done");
            }}
          />
        </div>
      )}
      {phase === "done" && story.glossary.length > 0 && (
        <section className="mt-8 rounded-3xl bg-background p-5 shadow-soft">
          <h2 className="font-semibold">{t.reader.wordsTitle}</h2>
          <ul className="mt-3 grid gap-2">
            {story.glossary.map((g) => (
              <li key={g.word} className="flex items-center justify-between gap-3 rounded-2xl bg-page px-3 py-2">
                <span>
                  <b lang="en">{g.word}</b> — {g[lang]}
                </span>
                <AddWordButton en={g.word} tr={g[lang]} source="story" lang={lang} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {phase === "done" && (
        <section className="mt-8 rounded-3xl bg-ai-soft p-5 text-center sm:p-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={teacher.face} alt="" className="mx-auto size-16 rounded-full object-cover ring-4 ring-white" />
          <h2 className="mt-3 text-2xl font-semibold">{t.reader.resultTitle}</h2>
          <p className="mt-1 text-foreground/80">{fmt(t.reader.resultLine, { c: score, n: story.questions.length })}</p>

          <div className="mt-5 rounded-2xl bg-background p-4 text-left">
            <label htmlFor="next-topic" className="text-sm font-semibold">
              {t.reader.nextTopic}
            </label>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <input
                id="next-topic"
                value={nextTopic}
                maxLength={200}
                onChange={(e) => setNextTopic(e.target.value)}
                className="h-11 flex-1 rounded-full border border-input bg-page px-4 outline-none focus:border-ai focus:ring-3 focus:ring-ai/20"
              />
              <Button variant="ai" size="xl" disabled={continuing || !nextTopic.trim()} onClick={() => onNextChapter(nextTopic.trim())}>
                <SparklesIcon className={cn(continuing && "animate-spin")} />
                {t.reader.nextChapter}
              </Button>
            </div>
            {continueError && <p className="mt-2 text-sm text-destructive">{continueError}</p>}
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Button variant="secondary" size="lg" onClick={onNew}>
              <PlusIcon />
              {t.reader.newStory}
            </Button>
            <Button variant="ghost" size="lg" onClick={onLibrary}>
              <LibraryIcon />
              {t.reader.toLibrary}
            </Button>
          </div>
        </section>
      )}

      <div className="mt-8 flex justify-center">
        <Button
          variant="ghost"
          size="sm"
          disabled={reported}
          onClick={() => {
            void reportStory(story, data.contentId);
            setReported(true);
          }}
          className="text-muted-foreground"
        >
          <FlagIcon />
          {reported ? t.reader.reported : t.reader.report}
        </Button>
      </div>
    </article>
  );
}
