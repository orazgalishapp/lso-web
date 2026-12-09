"use client";

import { useEffect, useRef, useState } from "react";
import { TimerIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { GAMES, isCorrect, rightText, type Answer, type Round } from "@/lib/lesson-games";
import { cn } from "@/lib/utils";

const T = {
  ru: {
    game: "Мини-игра",
    pickTr: "Выберите перевод",
    pickEn: "Выберите английское слово",
    spell: "Соберите слово",
    sentence: "Соберите фразу",
    pairs: "Соедините слово и перевод",
    pairsHow: "Нажмите слово слева, потом его перевод справа",
    tapHow: "Нажимайте по порядку. Нажмите на собранное, чтобы вернуть",
    check: "Проверить",
    reset: "Заново",
    waiting: "Ждём ответ ученика…",
    right: "Верно! 🎉",
    wrong: "Неверно. Правильно:",
    timeout: "Время вышло. Правильно:",
    sec: "с",
    score: "Счёт",
  },
  kk: {
    game: "Мини-ойын",
    pickTr: "Аудармасын таңдаңыз",
    pickEn: "Ағылшын сөзін таңдаңыз",
    spell: "Сөзді құрастырыңыз",
    sentence: "Сөйлемді құрастырыңыз",
    pairs: "Сөз бен аударманы сәйкестендіріңіз",
    pairsHow: "Алдымен сол жақтағы сөзді, сосын оң жақтағы аударманы басыңыз",
    tapHow: "Ретімен басыңыз. Қайтару үшін құрастырылғанды басыңыз",
    check: "Тексеру",
    reset: "Қайта",
    waiting: "Оқушының жауабын күтеміз…",
    right: "Дұрыс! 🎉",
    wrong: "Қате. Дұрысы:",
    timeout: "Уақыт бітті. Дұрысы:",
    sec: "с",
    score: "Есеп",
  },
};

const PAIR_COLORS = ["bg-sky-100 ring-sky-400", "bg-amber-100 ring-amber-400", "bg-emerald-100 ring-emerald-400", "bg-fuchsia-100 ring-fuchsia-400"];

/**
 * One round on both screens. Student: plays and calls `onAnswer` once. Tutor (`readOnly`): sees the same round,
 * a "waiting" line, then the result. `footer` = the tutor's buttons (next round, close).
 */
export function LessonGame({
  round,
  answer,
  lang,
  onAnswer,
  readOnly,
  score,
  footer,
}: {
  round: Round;
  answer: Answer | null;
  lang: Locale;
  onAnswer?: (a: Answer) => void;
  readOnly?: boolean;
  score?: { right: number; total: number };
  footer?: React.ReactNode;
}) {
  const t = T[lang];
  const name = GAMES.find((g) => g.kind === round.kind)?.name[lang] ?? t.game;
  const done = answer !== null;
  const ok = done && isCorrect(round, answer);
  const timedOut = done && answer === -1;

  return (
    <div className="absolute inset-0 z-10 grid place-items-center overflow-y-auto bg-black/50 p-3 backdrop-blur-sm sm:p-4">
      <div className="w-full max-w-lg rounded-3xl bg-white p-5 text-[#1d1b2e] shadow-2xl sm:p-7">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-brand uppercase">
          <span>
            {t.game} · {name}
          </span>
          {score && score.total > 0 && (
            <span className="ml-auto rounded-full bg-[#f1eefc] px-2 py-0.5 normal-case tabular-nums">
              {t.score}: {score.right}/{score.total}
            </span>
          )}
        </div>

        {(round.kind === "translate" || round.kind === "reverse" || round.kind === "timed") && (
          <Choice key={round.prompt} round={round} answer={answer as number | null} lang={lang} readOnly={readOnly} onAnswer={onAnswer} />
        )}
        {(round.kind === "spell" || round.kind === "sentence") && (
          <Order key={round.answer.join(" ")} round={round} lang={lang} readOnly={readOnly || done} onAnswer={onAnswer} answer={answer as string[] | null} />
        )}
        {round.kind === "pairs" && (
          <Pairs key={round.left.join("|")} round={round} lang={lang} readOnly={readOnly || done} onAnswer={onAnswer} answer={answer as number[] | null} />
        )}

        <p className={cn("mt-4 text-sm font-semibold", !done ? "text-[#7a7790]" : ok ? "text-emerald-700" : "text-red-600")} role="status">
          {!done ? (readOnly ? t.waiting : "") : ok ? t.right : `${timedOut ? t.timeout : t.wrong} ${rightText(round)}`}
        </p>
        {footer && <div className="mt-4 flex flex-wrap gap-2">{footer}</div>}
      </div>
    </div>
  );
}

function Choice({
  round,
  answer,
  lang,
  readOnly,
  onAnswer,
}: {
  round: Extract<Round, { options: string[] }>;
  answer: number | null;
  lang: Locale;
  readOnly?: boolean;
  onAnswer?: (a: Answer) => void;
}) {
  const t = T[lang];
  const [left, setLeft] = useState(round.timeSec ?? 0);
  // The room re-renders many times a second (clock, voice levels), so the callback lives in a ref
  // and the countdown runs from a fixed deadline, not from "one more second after each render".
  const answerRef = useRef(onAnswer);
  useEffect(() => {
    answerRef.current = onAnswer;
  });
  // The countdown runs on both screens; only the student's screen sends "time is up".
  useEffect(() => {
    if (!round.timeSec || answer !== null) return;
    const end = Date.now() + round.timeSec * 1000;
    const id = setInterval(() => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) {
        clearInterval(id);
        if (!readOnly) answerRef.current?.(-1);
      }
    }, 250);
    return () => clearInterval(id);
  }, [round, answer, readOnly]);

  return (
    <>
      <p className="mt-3 text-sm text-[#7a7790]">{round.kind === "reverse" ? t.pickEn : t.pickTr}</p>
      <div className="mt-1 flex items-center gap-3">
        <h2 className="min-w-0 flex-1 text-3xl font-bold break-words sm:text-4xl">{round.prompt}</h2>
        {round.timeSec && (
          <span className={cn("flex items-center gap-1 rounded-full px-3 py-1 text-lg font-bold tabular-nums", left <= 3 && answer === null ? "bg-red-100 text-red-700" : "bg-[#f1eefc] text-brand")}>
            <TimerIcon className="size-4" />
            {answer === null ? left : "–"}
            {t.sec}
          </span>
        )}
      </div>
      {round.timeSec && answer === null && (
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#f1eefc]">
          <div className="h-full bg-brand transition-[width] duration-1000 ease-linear" style={{ width: `${(left / round.timeSec) * 100}%` }} />
        </div>
      )}
      <div className="mt-4 grid grid-cols-2 gap-2">
        {round.options.map((o, i) => (
          <button
            key={o}
            disabled={readOnly || answer !== null}
            onClick={() => onAnswer?.(i)}
            className={cn(
              "rounded-xl px-3 py-3 text-base font-medium transition",
              answer === null
                ? "bg-[#f1eefc] enabled:hover:bg-[#e6e0fb]"
                : i === round.right
                  ? "bg-emerald-100 text-emerald-900"
                  : i === answer
                    ? "bg-red-100 text-red-900"
                    : "bg-[#f4f3f7] text-[#9a97a8]",
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </>
  );
}

function Order({
  round,
  answer,
  lang,
  readOnly,
  onAnswer,
}: {
  round: Extract<Round, { pieces: string[] }>;
  answer: string[] | null;
  lang: Locale;
  readOnly?: boolean;
  onAnswer?: (a: Answer) => void;
}) {
  const t = T[lang];
  // Indexes into `pieces` (letters can repeat, so keep positions, not values).
  const [placed, setPlaced] = useState<number[]>([]);
  const spell = round.kind === "spell";
  const shown = answer ?? placed.map((i) => round.pieces[i]!);
  const full = placed.length === round.pieces.length;

  return (
    <>
      <p className="mt-3 text-sm text-[#7a7790]">{spell ? t.spell : t.sentence}</p>
      {round.hint && <h2 className="mt-1 text-2xl font-bold sm:text-3xl">{round.hint}</h2>}
      <div className={cn("mt-3 flex min-h-14 flex-wrap items-center gap-1.5 rounded-2xl border-2 border-dashed border-[#e2ddf5] p-2", spell && "justify-center")}>
        {shown.map((p, k) => (
          <button
            key={k}
            disabled={readOnly}
            onClick={() => setPlaced((xs) => xs.filter((_, j) => j !== k))}
            className={cn(
              "rounded-lg bg-brand px-2.5 py-1.5 font-semibold text-white enabled:hover:bg-brand-dark",
              spell ? "min-w-9 text-lg uppercase" : "text-base",
            )}
          >
            {p}
          </button>
        ))}
      </div>
      {!answer && (
        <div className={cn("mt-3 flex flex-wrap gap-1.5", spell && "justify-center")}>
          {round.pieces.map((p, i) => (
            <button
              key={i}
              disabled={readOnly || placed.includes(i)}
              onClick={() => setPlaced((xs) => [...xs, i])}
              className={cn(
                "rounded-lg bg-[#f1eefc] px-2.5 py-1.5 font-semibold transition enabled:hover:bg-[#e6e0fb] disabled:opacity-30",
                spell ? "min-w-9 text-lg uppercase" : "text-base",
              )}
            >
              {p}
            </button>
          ))}
        </div>
      )}
      {!readOnly && !answer && (
        <div className="mt-3 flex gap-2">
          <button disabled={!full} onClick={() => onAnswer?.(placed.map((i) => round.pieces[i]!))} className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white disabled:opacity-40">
            {t.check}
          </button>
          <span className="self-center text-xs text-[#7a7790]">{t.tapHow}</span>
        </div>
      )}
    </>
  );
}

function Pairs({
  round,
  answer,
  lang,
  readOnly,
  onAnswer,
}: {
  round: Extract<Round, { kind: "pairs" }>;
  answer: number[] | null;
  lang: Locale;
  readOnly?: boolean;
  onAnswer?: (a: Answer) => void;
}) {
  const t = T[lang];
  const [links, setLinks] = useState<(number | null)[]>(() => round.left.map(() => null));
  const [sel, setSel] = useState<number | null>(null);
  const shown = answer ?? links;
  const full = links.every((x) => x !== null);
  const colorOfRight = (j: number) => {
    const i = shown.indexOf(j);
    return i >= 0 ? PAIR_COLORS[i % PAIR_COLORS.length] : null;
  };

  function pickRight(j: number) {
    if (sel === null) return;
    setLinks((ls) => ls.map((x, i) => (i === sel ? j : x === j ? null : x)));
    setSel(null);
  }

  return (
    <>
      <p className="mt-3 text-sm text-[#7a7790]">{t.pairs}</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="grid gap-2">
          {round.left.map((w, i) => {
            const linked = shown[i] !== null && shown[i] !== undefined;
            const wrong = answer && answer[i] !== round.solution[i];
            return (
              <button
                key={w}
                disabled={readOnly}
                onClick={() => setSel(i)}
                className={cn(
                  "rounded-xl px-3 py-2.5 text-left font-medium ring-2 ring-transparent transition",
                  linked ? PAIR_COLORS[i % PAIR_COLORS.length] : "bg-[#f1eefc]",
                  sel === i && "ring-brand",
                  wrong && "line-through decoration-red-500",
                )}
              >
                {w}
              </button>
            );
          })}
        </div>
        <div className="grid gap-2">
          {round.right.map((w, j) => (
            <button
              key={w}
              disabled={readOnly || sel === null}
              onClick={() => pickRight(j)}
              className={cn("rounded-xl px-3 py-2.5 text-left font-medium ring-2 ring-transparent transition", colorOfRight(j) ?? "bg-[#f4f3f7]")}
            >
              {w}
            </button>
          ))}
        </div>
      </div>
      {!readOnly && !answer && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button disabled={!full} onClick={() => onAnswer?.(links as number[])} className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white disabled:opacity-40">
            {t.check}
          </button>
          <button onClick={() => (setLinks(round.left.map(() => null)), setSel(null))} className="rounded-xl px-3 py-2 text-sm font-medium text-[#7a7790] hover:bg-[#f4f3f7]">
            {t.reset}
          </button>
          <span className="text-xs text-[#7a7790]">{t.pairsHow}</span>
        </div>
      )}
    </>
  );
}
