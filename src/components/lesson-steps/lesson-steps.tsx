"use client";

import "@/components/lesson-board/lesson-board.css";
import "./board.css";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon, CheckIcon, LanguagesIcon, LightbulbIcon, MinusIcon, PlusIcon, ScanIcon, Volume2Icon, VolumeXIcon, XIcon } from "lucide-react";
import type { Lesson } from "@/lib/lessons";
import type { BuildTask, ChoiceTask, FixTask, L1, LessonPracticeContent, Msg, TalkTask, Task } from "@/content/practice/types";
import { api } from "@/lib/api/client";
import { asselSays, useTeacherVoice } from "@/lib/voice";
import { useQuiet } from "@/lib/quiet-mode";
import { tx, type LessonLang } from "@/lib/lesson-lang";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { markLessonDone } from "@/components/lesson-board/progress";
import type { Teacher } from "@/components/lesson-board/lesson-board";
import { useBoard } from "./use-board";
import { checkBuild, checkFix, checkTalk, type Verdict } from "./check";

const T = {
  ru: {
    back: "К курсу",
    step: "Шаг {i} из 5",
    steps: ["Поймите историю", "Выберите по смыслу", "Соберите фразу", "Исправьте ошибку", "Расскажите о себе"],
    start: "Начать",
    minutes: "около 10 минут",
    storyAsk: "Прочитайте разговор. Потом я задам три вопроса.",
    translate: "Перевод",
    listen: "Послушать",
    sound: "Голос учителя",
    read: "Прочитал(а)",
    phrasesAsk: "Вот фразы из этой истории. Переписывать не нужно: дальше вы будете ими пользоваться.",
    phrasesGo: "Понятно, к заданиям",
    showStory: "Показать разговор",
    toTask: "К заданию",
    zoomIn: "Крупнее",
    zoomOut: "Мельче",
    all: "Вся доска",
    story: "История",
    phrases: "Фразы урока",
    finish: "Итог",
    check: "Проверить",
    next: "Дальше",
    clear: "Сбросить",
    tilesHint: "Нажимайте на слова по порядку",
    show: "Показать ответ",
    skip: "Пропустить",
    placeholder: "Напишите по-английски…",
    ok: ["Верно!", "Отлично!", "Именно так!", "Прекрасно!"],
    no: "Не совсем.",
    almost: "Почти!",
    fixIt: "Исправьте и отправьте ещё раз.",
    answer: "Правильный ответ:",
    model: "Можно сказать и так:",
    talkOk: "Хорошо! Известных мне ошибок не нашла.",
    done: "Урок пройден!",
    canSay: "Теперь вы умеете сказать",
    yours: "Что вы рассказали о себе",
    mistakes: "Над чем поработать",
    saved: "Сохранено на странице «Прогресс».",
    notSaved: "Сохранить ошибки в аккаунт не получилось.",
    clean: "Здесь пусто: ошибок в ваших фразах не нашлось.",
    nextLesson: "Дальше в курсе",
    again: "Пройти ещё раз",
    legal: "Задания написаны заранее и проверяются по правилам, без ИИ. {name} — персонаж, не человек.",
  },
  kk: {
    back: "Курсқа",
    step: "5 қадамның {i}-сі",
    steps: ["Оқиғаны түсініңіз", "Мағынасына қарай таңдаңыз", "Сөйлем құраңыз", "Қатені түзетіңіз", "Өзіңіз туралы айтыңыз"],
    start: "Бастау",
    minutes: "шамамен 10 минут",
    storyAsk: "Әңгімені оқыңыз. Содан кейін үш сұрақ қоямын.",
    translate: "Аударма",
    listen: "Тыңдау",
    sound: "Мұғалімнің дауысы",
    read: "Оқып шықтым",
    phrasesAsk: "Осы оқиғадағы фразалар. Көшіріп жазудың қажеті жоқ: әрі қарай оларды қолданасыз.",
    phrasesGo: "Түсінікті, тапсырмаларға",
    showStory: "Әңгімені көрсету",
    toTask: "Тапсырмаға",
    zoomIn: "Үлкейту",
    zoomOut: "Кішірейту",
    all: "Бүкіл тақта",
    story: "Оқиға",
    phrases: "Сабақ фразалары",
    finish: "Қорытынды",
    check: "Тексеру",
    next: "Әрі қарай",
    clear: "Тазалау",
    tilesHint: "Сөздерді ретімен басыңыз",
    show: "Жауабын көрсету",
    skip: "Өткізіп жіберу",
    placeholder: "Ағылшынша жазыңыз…",
    ok: ["Дұрыс!", "Тамаша!", "Дәл солай!", "Керемет!"],
    no: "Дәл емес.",
    almost: "Сәл қалды!",
    fixIt: "Түзетіп, қайта жіберіңіз.",
    answer: "Дұрыс жауабы:",
    model: "Былай да айтуға болады:",
    talkOk: "Жақсы! Маған белгілі қателерді таппадым.",
    done: "Сабақ өтті!",
    canSay: "Енді мынаны айта аласыз",
    yours: "Өзіңіз туралы не айттыңыз",
    mistakes: "Немен жұмыс істеу керек",
    saved: "«Прогресс» бетінде сақталды.",
    notSaved: "Қателерді аккаунтқа сақтау мүмкін болмады.",
    clean: "Мұнда бос: сөйлемдеріңізден қате табылмады.",
    nextLesson: "Курста әрі қарай",
    again: "Қайта өту",
    legal: "Тапсырмалар алдын ала жазылған және ЖИ-сіз, ереже бойынша тексеріледі. {name} — кейіпкер, адам емес.",
  },
  en: {
    back: "Back to the course",
    step: "Step {i} of 5",
    steps: ["Understand the story", "Choose by meaning", "Build the sentence", "Fix the mistake", "Talk about yourself"],
    start: "Start",
    minutes: "about 10 minutes",
    storyAsk: "Read the story. Then I'll ask you three questions.",
    translate: "",
    listen: "Listen",
    sound: "Teacher's voice",
    read: "I've read it",
    phrasesAsk: "Here are the phrases from the story. You don't need to copy them: you'll use them in the next tasks.",
    phrasesGo: "Got it, on to the tasks",
    showStory: "Show the story",
    toTask: "Back to the task",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    all: "Whole board",
    story: "Story",
    phrases: "Lesson phrases",
    finish: "Summary",
    check: "Check",
    next: "Next",
    clear: "Clear",
    tilesHint: "Tap the words in the right order",
    show: "Show the answer",
    skip: "Skip",
    placeholder: "Write in English…",
    ok: ["Correct!", "Great!", "That's right!", "Excellent!"],
    no: "Not quite.",
    almost: "Almost!",
    fixIt: "Correct it and send it again.",
    answer: "Correct answer:",
    model: "You can also say:",
    talkOk: "Good! I didn't find any mistakes that I know.",
    done: "Lesson complete!",
    canSay: "Now you can say",
    yours: "What you said about yourself",
    mistakes: "What to work on",
    saved: "Saved on your Progress page.",
    notSaved: "We couldn't save your mistakes to your account.",
    clean: "Nothing here: no mistakes were found in your sentences.",
    nextLesson: "Next in the course",
    again: "Do it again",
    legal: "The tasks were written in advance and are checked by rules, without AI. {name} is a character, not a real person.",
  },
};
type Text = (typeof T)["ru"];
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

type Mistake = { wrong: string; right: string; why: L1 | Msg; tag: string };
const STEP_KEYS = ["understand", "choose", "build", "fix", "talk"] as const;
type Screen = { kind: "intro" } | { kind: "story" } | { kind: "phrases" } | { kind: "task"; step: number; n: number; of: number; task: Task } | { kind: "end" };

type Props = { practice: LessonPracticeContent; lesson: Lesson; lang: LessonLang; teacher: Teacher; courseHref: string };

/**
 * A lesson in five steps with written tasks (src/content/practice), on the board: every task is a widget, a row per
 * step. The camera goes to the current one; finished widgets stay on the board. No AI.
 */
export function LessonSteps({ practice, lesson, lang, teacher, courseHref }: Props) {
  const t = T[lang];
  const rows = useMemo(() => {
    const [understand, choose, build, fix, talk] = STEP_KEYS.map((k, step) =>
      (practice.steps[k] as Task[]).map((task, i, all): Screen => ({ kind: "task", step, n: i + 1, of: all.length, task })),
    );
    let i = 0;
    return [[{ kind: "intro" }, { kind: "story" }], [...understand!, { kind: "phrases" }], choose!, build!, fix!, [...talk!, { kind: "end" }]].map((r) =>
      (r as Screen[]).map((screen) => ({ screen, i: i++ })),
    );
  }, [practice]);
  const screens = useMemo(() => rows.flat().map((x) => x.screen), [rows]);
  const [at, setAt] = useState(0);
  const [mistakes, setMistakes] = useState<Mistake[]>([]);
  const [saveFailed, setSaveFailed] = useState(false);
  const [said, setSaid] = useState<string[]>([]);
  const [round, setRound] = useState(0); // «Пройти ещё раз» starts with clean widgets
  const screen = screens[at]!;
  const tall = screen.kind === "story" || screen.kind === "phrases";
  const { vp, world, cursor, moved, zoom, look, home, overview } = useBoard(`${round}-${at}`, screen.kind === "task");

  // What Асель says on this widget; she reads it aloud when the widget opens.
  const spoken = (s: Screen) =>
    s.kind === "intro" ? tx(practice.goal, lang) : s.kind === "story" ? t.storyAsk : s.kind === "phrases" ? t.phrasesAsk : s.kind === "end" ? t.done : s.task.kind === "talk" ? `${s.task.question} ${tx(s.task.ask, lang)}` : tx(s.task.ask, lang);
  const voice = useTeacherVoice(spoken(screen), lang, true);

  const next = () => {
    if (screens[at + 1]?.kind === "end") markLessonDone(lesson.lso_lesson);
    setAt((n) => Math.min(n + 1, screens.length - 1));
  };
  const onMistake = (m: Mistake) => {
    setMistakes((cur) => [...cur, m]);
    api("/me/mistakes", {
      body: { tag: m.tag, wrong: m.wrong.slice(0, 300), right: m.right.slice(0, 300), explain: lang === "en" ? { ru: tx(m.why, lang), kk: tx(m.why, lang) } : { ru: tx(m.why, "ru"), kk: tx(m.why, "kk") } },
    }).catch(() => setSaveFailed(true));
  };
  const restart = () => {
    setRound((r) => r + 1);
    setAt(0);
    setMistakes([]);
    setSaid([]);
    setSaveFailed(false);
  };

  const preview = lang === "kk" ? lesson.preview_next_kk || lesson.preview_next_ru : lesson.preview_next_ru;

  const label = (s: Screen) =>
    s.kind === "task" ? `${fill(t.step, { i: s.step + 1 })} · ${t.steps[s.step]} · ${s.n}/${s.of}` : s.kind === "intro" ? lesson.title_en : s.kind === "story" ? t.story : s.kind === "phrases" ? t.phrases : t.finish;

  const content = (screen: Screen, i: number) => (
    <>
        {screen.kind === "intro" && (
          <>
            <Says teacher={teacher} listen={<Listen text={spoken(screen)} label={t.listen} lang={lang} />}>{tx(practice.goal, lang)}</Says>
            <section className="grid gap-4 rounded-3xl bg-background p-5 shadow-soft">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight">{lesson.title_en}</h1>
                <p className="text-sm text-muted-foreground">
                  {lesson.level} · {t.minutes}
                </p>
              </div>
              <ol className="grid gap-2">
                {t.steps.map((s, i) => (
                  <li key={s} className="flex items-center gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-soft text-sm font-semibold text-brand-dark">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
              <Button size="xl" className="lw-go" onClick={next}>
                {t.start}
              </Button>
            </section>
          </>
        )}

        {screen.kind === "story" && (
          <>
            <Says teacher={teacher} listen={<Listen text={spoken(screen)} label={t.listen} lang={lang} />}>{t.storyAsk}</Says>
            <Story lesson={lesson} practice={practice} lang={lang} t={t} />
          </>
        )}

        {screen.kind === "phrases" && (
          <>
            <Says teacher={teacher} listen={<Listen text={spoken(screen)} label={t.listen} lang={lang} />}>{t.phrasesAsk}</Says>
            <ul className="grid gap-2">
              {practice.phrases.map((p) => (
                <li key={p.en} className="flex items-center gap-3 rounded-2xl bg-background p-4 shadow-soft">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{p.en}</p>
                    <p className="text-sm text-muted-foreground">{tx(p.l1, lang)}</p>
                  </div>
                  <Listen text={p.en} label={t.listen} />
                </li>
              ))}
            </ul>
          </>
        )}

        {screen.kind === "task" && (
          <TaskView
            index={i}
            task={screen.task}
            lang={lang}
            t={t}
            teacher={teacher}
            spoken={spoken(screen)}
            onNext={next}
            onMistake={onMistake}
            onSaid={(s) => setSaid((cur) => [...cur, s])}
          >
            {screen.step === 0 && (
              <button type="button" className="lw-go justify-self-start text-sm font-medium text-brand-dark underline" onClick={() => look(`${round}-1`)}>
                {t.showStory}
              </button>
            )}
          </TaskView>
        )}

        {screen.kind === "end" && (
          <>
            <Says teacher={teacher} listen={<Listen text={spoken(screen)} label={t.listen} lang={lang} />}>{t.done}</Says>
            <Card title={t.canSay}>
              {practice.phrases.map((p) => (
                <p key={p.en} className="flex gap-2">
                  <CheckIcon className="mt-0.5 size-5 shrink-0 text-mint" />
                  {p.en}
                </p>
              ))}
            </Card>
            {said.length > 0 && (
              <Card title={t.yours}>
                {said.map((s, i) => (
                  <p key={i} className="break-words rounded-2xl bg-brand-soft px-4 py-2.5">
                    {s}
                  </p>
                ))}
              </Card>
            )}
            <Card title={t.mistakes}>
              {mistakes.length === 0 ? (
                <p>{t.clean}</p>
              ) : (
                <>
                  {mistakes.map((m, i) => (
                    <div key={i} className="break-words">
                      <p>
                        <s className="text-destructive">{m.wrong}</s> → <b>{m.right}</b>
                      </p>
                      <p className="text-sm text-muted-foreground">{tx(m.why, lang)}</p>
                    </div>
                  ))}
                  <p className="text-sm text-muted-foreground">{saveFailed ? t.notSaved : t.saved}</p>
                </>
              )}
            </Card>
            {preview && <Card title={t.nextLesson}><p>{preview}</p></Card>}
            <div className="grid gap-2 sm:grid-cols-2">
              <Link href={courseHref} className={buttonVariants({ size: "xl" })}>
                {t.back}
              </Link>
              <Button size="xl" variant="outline" onClick={restart}>
                {t.again}
              </Button>
            </div>
          </>
        )}

        {(screen.kind === "intro" || screen.kind === "end") && <p className="text-center text-xs text-muted-foreground">{fill(t.legal, { name: teacher.name })}</p>}
    </>
  );

  return (
    <div className="lb lw-board" lang={lang}>
      <header className="lw-head">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <Link href={courseHref} aria-label={t.back} className="rounded-full p-1 hover:bg-muted">
            <ArrowLeftIcon className="size-5" />
          </Link>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{lesson.title_en}</p>
            <div className="mt-1.5 flex gap-1" role="progressbar" aria-label={lesson.title_en} aria-valuemin={0} aria-valuemax={screens.length - 1} aria-valuenow={at}>
              {STEP_KEYS.map((k, i) => {
                const mine = screens.map((s, n) => ({ s, n })).filter(({ s }) => s.kind === "task" && s.step === i);
                const done = mine.filter(({ n }) => n < at).length;
                return (
                  <span key={k} className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <span className="block h-full rounded-full bg-brand transition-[width] duration-300" style={{ width: `${(100 * done) / mine.length}%` }} />
                  </span>
                );
              })}
            </div>
          </div>
          <div className="lw-tools">
          <button type="button" className="lb-icon grid place-items-center" aria-label={t.sound} title={t.sound} aria-pressed={voice.sound} onClick={voice.toggle}>{voice.sound ? <Volume2Icon className="size-4" /> : <VolumeXIcon className="size-4" />}</button>
          <button type="button" className="lb-icon lw-zoom grid place-items-center" aria-label={t.zoomOut} title={t.zoomOut} onClick={() => zoom(1 / 1.2)}><MinusIcon className="size-4" /></button>
          <button type="button" className="lb-icon lw-zoom grid place-items-center" aria-label={t.zoomIn} title={t.zoomIn} onClick={() => zoom(1.2)}><PlusIcon className="size-4" /></button>
          <button type="button" className="lb-icon grid place-items-center" aria-label={t.all} title={t.all} onClick={overview}><ScanIcon className="size-4" /></button>
        </div>
        </div>
      </header>

      <div ref={vp} className="lb-vp">
        <div ref={world} className="lb-world lw-world">
          {rows.map((row, r) => (
            <div key={r} className="lw-row">
              {row.map(({ screen, i }) => {
                const id = `${round}-${i}`;
                if (i > at)
                  return (
                    <div key={id} className="lw todo" aria-hidden>
                      <span className="lw-label"># {label(screen)}</span>
                      <span>{i + 1}</span>
                    </div>
                  );
                const now = i === at;
                // The story and the phrases can still be listened to and translated later.
                const open = now || screen.kind === "story" || screen.kind === "phrases";
                return (
                  <section key={id} data-w={id} className={cn("lw", now ? "now" : "done")} aria-label={label(screen)} inert={!open}>
                    <span className="lw-label"># {label(screen)}</span>
                    <div className="lw-body">{content(screen, i)}</div>
                    {now && (
                      <div className="sel">
                        <i /><i /><i /><i />
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          ))}
          <div ref={cursor} className="lb-cursor" aria-hidden>
            <svg viewBox="0 0 24 24"><path d="M3 2l17 9-7.5 1.8L9 20z" fill="#9B59D9" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
            <span><i className="lb-mini" style={{ backgroundImage: `url(${teacher.face})` }} />{teacher.name}</span>
          </div>
        </div>
      </div>

      <div className="lb-figbg in" />
      <div className="lb-figure in" aria-hidden>
        <div className="lb-fbody">
          <div className="lb-fimg" style={{ backgroundImage: `url(${teacher.figure})` }} />
        </div>
      </div>

      {/* Tall widgets (the story, the phrases) are read by dragging, so their button stays on the screen. */}
      {(tall || moved) && (
        <div className="lw-dock">
          <Button size="xl" onClick={tall ? next : home}>
            {!tall ? t.toTask : screen.kind === "story" ? t.read : t.phrasesGo}
          </Button>
        </div>
      )}
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 rounded-3xl bg-background p-5 shadow-soft">
      <h2 className="font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Says({ teacher, listen, children }: { teacher: Teacher; listen?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-end gap-3">
      <img src={teacher.face} alt={teacher.name} className="lw-face size-12 shrink-0 rounded-full object-cover" />
      <div className="rounded-3xl rounded-bl-md bg-background px-4 py-3 shadow-soft">{children}</div>
      {listen}
    </div>
  );
}

function Listen({ text, label, lang = "en" }: { text: string; label: string; lang?: LessonLang }) {
  const quiet = useQuiet();
  if (quiet.listen) return null;
  return (
    <button type="button" aria-label={`${label}: ${text}`} onClick={() => asselSays(text, lang, true)} className="grid size-10 shrink-0 place-items-center rounded-full text-brand hover:bg-brand-soft">
      <Volume2Icon className="size-5" />
    </button>
  );
}

function Story({ lesson, practice, lang, t }: { lesson: Lesson; practice: LessonPracticeContent; lang: LessonLang; t: Text }) {
  const [tr, setTr] = useState(false);
  const lines = (lesson.lso_story?.episode_en ?? []).map((l) => {
    // Letters, posts and essays have lines without a speaker.
    const i = /^[^.:!?«]{1,60}: /.exec(l)?.[0].length ?? 0;
    return { who: l.slice(0, Math.max(0, i - 2)), text: l.slice(i) };
  });
  const first = lines[0]?.who;
  return (
    <section className="grid gap-3 rounded-3xl bg-background p-5 shadow-soft">
      {practice.story && (
        <Button variant="outline" size="sm" className="justify-self-end" aria-pressed={tr} onClick={() => setTr(!tr)}>
          <LanguagesIcon /> {t.translate}
        </Button>
      )}
      {lines.map((l, i) => (
        <div key={i} className={cn("flex items-start gap-2", l.who && l.who !== first && "flex-row-reverse")}>
          <div className={cn("max-w-[85%] rounded-3xl px-4 py-2.5", !l.who || l.who === first ? "rounded-tl-md bg-muted" : "rounded-tr-md bg-brand-soft")}>
            {l.who && <p className="text-xs font-semibold text-muted-foreground">{l.who}</p>}
            <p>{l.text}</p>
            {tr && practice.story?.[i] && <p className="mt-1 text-sm text-muted-foreground">{tx(practice.story[i], lang)}</p>}
          </div>
          <Listen text={l.text} label={t.listen} />
        </div>
      ))}
    </section>
  );
}

type TaskProps<K> = { task: K; index: number; lang: LessonLang; t: Text; onNext: () => void; onMistake: (m: Mistake) => void; onSaid: (s: string) => void };

function TaskView({ task, teacher, spoken, children, ...p }: TaskProps<Task> & { teacher: Teacher; spoken: string; children?: React.ReactNode }) {
  return (
    <>
      <Says teacher={teacher} listen={<Listen text={spoken} label={p.t.listen} lang={p.lang} />}>
        {task.kind === "talk" && <p className="text-lg font-semibold">{task.question}</p>}
        <p className={cn(task.kind === "talk" && "text-sm text-muted-foreground")}>{tx(task.ask, p.lang)}</p>
      </Says>
      {task.kind === "choice" && <Choice task={task} {...p} />}
      {task.kind === "build" && <Build task={task} {...p} />}
      {task.kind === "fix" && <Fix task={task} {...p} />}
      {task.kind === "talk" && <Talk task={task} {...p} />}
      {children}
    </>
  );
}

function Feedback({ tone, title, children }: { tone: "ok" | "no" | "hint"; title?: string; children?: React.ReactNode }) {
  const Icon = tone === "ok" ? CheckIcon : tone === "no" ? XIcon : LightbulbIcon;
  return (
    <div role="status" className={cn("flex gap-3 rounded-2xl p-4", tone === "ok" ? "bg-mint-soft" : tone === "no" ? "bg-destructive/10" : "bg-sun-soft")}>
      <Icon className={cn("mt-0.5 size-5 shrink-0", tone === "ok" ? "text-mint" : tone === "no" && "text-destructive")} />
      <div className="grid min-w-0 gap-1 break-words">
        {title && <p className="font-semibold">{title}</p>}
        {children}
      </div>
    </div>
  );
}

function NextButton({ t, onNext }: { t: Text; onNext: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  // Enter goes on. The camera brings the button into view, so the browser must not scroll by itself.
  useEffect(() => ref.current?.focus({ preventScroll: true }), []);
  return (
    <Button ref={ref} size="xl" className="lw-go" onClick={onNext}>
      {t.next}
    </Button>
  );
}

function Choice({ task, index, lang, t, onNext }: TaskProps<ChoiceTask>) {
  const [tried, setTried] = useState<number[]>([]);
  const last = tried.at(-1);
  const picked = last === undefined ? null : task.options[last]!;
  const done = !!picked?.ok;
  const text = (o: ChoiceTask["options"][number]) => tx(o.text, lang);
  const [before, after] = (task.gap ?? "").split("___");
  return (
    <>
      {task.gap && (
        <p className="rounded-3xl bg-background p-5 text-xl font-semibold shadow-soft">
          {before}
          <span className={cn("inline-block min-w-24 border-b-2 text-center", done ? "border-mint text-mint" : "border-muted-foreground/40")}>{done ? text(picked!) : "\u00a0"}</span>
          {after}
        </p>
      )}
      <div className="grid gap-2">
        {task.options.map((o, i) => {
          const wrong = tried.includes(i) && !o.ok;
          return (
            <button
              key={i}
              type="button"
              disabled={done || wrong}
              onClick={() => setTried([...tried, i])}
              className={cn(
                "flex min-h-13 items-center justify-between gap-3 rounded-2xl border-2 bg-background px-4 py-3 text-left font-medium",
                !done && !wrong && "border-transparent shadow-soft hover:border-brand",
                wrong && "border-destructive/40 text-muted-foreground",
                done && o.ok && "border-mint bg-mint-soft",
                done && !o.ok && !wrong && "border-transparent opacity-60",
              )}
            >
              {text(o)}
              {wrong && <XIcon className="size-5 shrink-0 text-destructive" />}
              {done && o.ok && <CheckIcon className="size-5 shrink-0 text-mint" />}
            </button>
          );
        })}
      </div>
      {picked && (
        <Feedback tone={done ? "ok" : "no"} title={done ? t.ok[index % t.ok.length] : t.no}>
          <p>{tx(picked.why, lang)}</p>
        </Feedback>
      )}
      {done && <NextButton t={t} onNext={onNext} />}
    </>
  );
}

function Build({ task, index, lang, t, onNext, onMistake }: TaskProps<BuildTask>) {
  const [order, setOrder] = useState<number[]>([]);
  const [v, setV] = useState<Verdict | null>(null);
  const [tries, setTries] = useState(0);
  const [shown, setShown] = useState(false);
  const done = v?.kind === "ok" || shown;
  const built = order.map((i) => task.tiles[i]).join(" ");
  const tile = "min-h-11 rounded-xl border-2 bg-background px-3.5 py-2 font-medium shadow-soft hover:border-brand";
  const change = (o: number[]) => {
    setOrder(o);
    setV(null);
  };
  const submit = () => {
    const r = checkBuild(task, built);
    setV(r);
    if (r.kind === "mistake") {
      if (tries === 0) onMistake({ wrong: built, right: task.answer, why: task.hint, tag: task.tag });
      setTries(tries + 1);
    }
  };
  return (
    <>
      <div className="flex min-h-20 flex-wrap content-start gap-2 rounded-3xl border-2 border-dashed p-4" aria-live="polite">
        {done ? (
          <p className="text-xl font-semibold">{task.answer}</p>
        ) : order.length === 0 ? (
          <p className="text-muted-foreground">{t.tilesHint}</p>
        ) : (
          order.map((i) => (
            <button key={i} type="button" className={tile} onClick={() => change(order.filter((x) => x !== i))}>
              {task.tiles[i]}
            </button>
          ))
        )}
      </div>
      {!done && (
        <div className="flex flex-wrap gap-2">
          {task.tiles.map((w, i) => (
            <button key={i} type="button" disabled={order.includes(i)} className={cn(tile, "disabled:opacity-25")} onClick={() => change([...order, i])}>
              {w}
            </button>
          ))}
        </div>
      )}
      {v?.kind === "ok" && <Feedback tone="ok" title={t.ok[index % t.ok.length]} />}
      {v?.kind === "mistake" && !shown && (
        <Feedback tone="no" title={t.no}>
          <p>{tx(task.hint, lang)}</p>
        </Feedback>
      )}
      {done ? (
        <NextButton t={t} onNext={onNext} />
      ) : (
        <div className="flex gap-2">
          <Button size="xl" className="flex-1" disabled={order.length < 2 || v !== null} onClick={submit}>
            {t.check}
          </Button>
          {tries >= 2 ? (
            <Button size="xl" variant="outline" onClick={() => setShown(true)}>
              {t.show}
            </Button>
          ) : (
            order.length > 0 && (
              <Button size="xl" variant="outline" onClick={() => change([])}>
                {t.clear}
              </Button>
            )
          )}
        </div>
      )}
    </>
  );
}

const field = "w-full rounded-2xl border-2 bg-background px-4 py-3 text-base outline-none focus:border-brand";
const plain = { autoComplete: "off", autoCorrect: "off", spellCheck: false } as const;

function Fix({ task, index, lang, t, onNext, onMistake }: TaskProps<FixTask>) {
  const [text, setText] = useState("");
  const [v, setV] = useState<Verdict | null>(null);
  const [tries, setTries] = useState(0);
  const [shown, setShown] = useState(false);
  const done = v?.kind === "ok" || v?.kind === "compare" || shown;
  const submit = () => {
    if (!text.trim() || done) return;
    const r = checkFix(task, text);
    setV(r);
    if (r.kind === "ok" || r.kind === "compare") return;
    if (tries === 0 && r.kind === "mistake") onMistake({ wrong: text.trim(), right: task.accept[0]!, why: task.why, tag: task.tag });
    setTries(tries + 1);
  };
  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <p className="flex items-center gap-3 rounded-3xl bg-background p-5 text-xl font-semibold shadow-soft">
        <XIcon className="size-6 shrink-0 text-destructive" /> {task.wrong}
      </p>
      <input value={text} maxLength={200} readOnly={done} placeholder={t.placeholder} aria-label={t.placeholder} onChange={(e) => (setText(e.target.value), setV(null))} className={field} {...plain} />
      {v?.kind === "ok" && (
        <Feedback tone="ok" title={t.ok[index % t.ok.length]}>
          <p>{tx(task.why, lang)}</p>
          {task.accept.length > 1 && <p className="text-sm text-muted-foreground">{t.model} {task.accept.find((a) => a.toLowerCase() !== text.trim().toLowerCase() && a.replace(/\.$/, "").toLowerCase() !== text.trim().toLowerCase())}</p>}
        </Feedback>
      )}
      {v?.kind === "compare" && (
        <Feedback tone="hint">
          <p>{tx(v.why, lang)}</p>
          <p className="font-semibold">{task.accept[0]}</p>
        </Feedback>
      )}
      {shown && (
        <Feedback tone="hint" title={t.answer}>
          <p className="font-semibold">{task.accept[0]}</p>
          <p>{tx(task.why, lang)}</p>
        </Feedback>
      )}
      {(v?.kind === "mistake" || v?.kind === "retry") && !shown && (
        <Feedback tone="no" title={t.no}>
          <p>{tx(task.hint, lang)}</p>
        </Feedback>
      )}
      {done ? (
        <NextButton t={t} onNext={onNext} />
      ) : (
        <div className="flex gap-2">
          <Button type="submit" size="xl" className="flex-1" disabled={!text.trim() || v !== null}>
            {t.check}
          </Button>
          {tries >= 2 && (
            <Button type="button" size="xl" variant="outline" onClick={() => setShown(true)}>
              {t.show}
            </Button>
          )}
        </div>
      )}
    </form>
  );
}

/** «swim» → «swimming»: the words that changed in the corrected sentence are highlighted. */
function Corrected({ from, to }: { from: string; to: string }) {
  const old = new Set(from.toLowerCase().split(/\s+/));
  return (
    <p className="font-medium">
      {to.split(" ").map((w, i) => (
        <span key={i}>
          {old.has(w.toLowerCase()) ? w : <mark className="rounded-md bg-amber-200 px-1 text-inherit">{w}</mark>}{" "}
        </span>
      ))}
    </p>
  );
}

function Talk({ task, lang, t, onNext, onMistake, onSaid }: TaskProps<TalkTask>) {
  const [text, setText] = useState("");
  const [v, setV] = useState<Verdict | null>(null);
  const [tries, setTries] = useState(0);
  const [checked, setChecked] = useState("");
  const done = v?.kind === "ok" || v?.kind === "compare";
  const submit = () => {
    const s = text.trim();
    if (!s || done) return;
    const r = checkTalk(task, s, tries > 0);
    setV(r);
    setChecked(s);
    if (r.kind === "ok" || r.kind === "compare") return onSaid(s);
    if (r.kind === "mistake") onMistake({ wrong: s, right: r.right!, why: r.why, tag: r.tag });
    setTries(tries + 1);
  };
  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <textarea
        value={text}
        rows={3}
        maxLength={280}
        readOnly={done}
        placeholder={t.placeholder}
        aria-label={t.placeholder}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            submit();
          }
        }}
        className={cn(field, "resize-none")}
        {...plain}
      />
      {v?.kind === "mistake" && (
        <Feedback tone="hint" title={`${t.almost} ${tx(v.why, lang)}`}>
          <Corrected from={checked} to={v.right!} />
          <p className="text-sm">{t.fixIt}</p>
        </Feedback>
      )}
      {v?.kind === "retry" && (
        <Feedback tone="hint">
          <p>{tx(v.why, lang)}</p>
        </Feedback>
      )}
      {done && (
        <Feedback tone={v.kind === "ok" ? "ok" : "hint"} title={v.kind === "ok" ? t.talkOk : undefined}>
          {v.kind === "compare" && <p>{tx(v.why, lang)}</p>}
          <p className="text-sm text-muted-foreground">{t.model}</p>
          <p>{task.model}</p>
        </Feedback>
      )}
      {done ? (
        <NextButton t={t} onNext={onNext} />
      ) : (
        <div className="flex gap-2">
          <Button type="submit" size="xl" className="flex-1" disabled={!text.trim() || (v !== null && text.trim() === checked)}>
            {t.check}
          </Button>
          {tries >= 2 && (
            <Button type="button" size="xl" variant="outline" onClick={onNext}>
              {t.skip}
            </Button>
          )}
        </div>
      )}
    </form>
  );
}
