"use client";

import "./lesson-board.css";
import { Suspense, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import type { Lesson } from "@/lib/lessons";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { LangSwitch } from "@/components/site/lang-switch";
import { cap, check, esc, fillSample, makeWrong, pickPractice, sayChunk, slotHtml, trapHint } from "./check";
import { BOARD_EN } from "./en";
import { markLessonDone } from "./progress";
import { lessonLang } from "@/lib/lesson-lang";
import { useQuiet } from "@/lib/quiet-mode";

type BoardText = Dictionary["app"]["board"];
export type Teacher = { name: string; figure: string; face: string };

type Props = {
  lesson: Lesson;
  lang: Locale;
  t: BoardText;
  langLabel: string;
  teacher: Teacher;
  courseHref: string;
};

const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
const firstSentence = (s: string | null | undefined) => (s ?? "").split(/(?<=[.!?])\s/)[0];

/**
 * The AI-teacher lesson: a Figma-like board that fills up as the teacher explains,
 * the teacher standing at the side, and a typing bar at the bottom.
 * The board is built from the lesson file; the teacher's lines are rule-based until the AI is connected.
 */
export function LessonBoard({ lesson, lang, t: siteText, langLabel, teacher, courseHref }: Props) {
  const en = lessonLang(lesson.lso_course, lang) === "en";
  const t = en ? BOARD_EN : siteText;
  const rootRef = useRef<HTMLDivElement>(null);
  const startRef = useRef<() => void>(() => {});
  const skipRef = useRef<() => void>(() => {});
  const zoomRef = useRef<(dir: "in" | "out" | "fit") => void>(() => {});
  const quiet = useQuiet();

  useEffect(() => {
    const root = rootRef.current!;
    const ac = new AbortController();
    const { signal } = ac;
    const q = <T extends Element = HTMLElement>(s: string) => root.querySelector(s) as T;
    const vp = q(".lb-vp"), world = q(".lb-world"), layer = q(".lb-layer"), links = q<SVGSVGElement>(".lb-links");
    const cursor = q(".lb-cursor"), fig = q(".lb-figure"), figBg = q(".lb-figbg"), head = q(".lb-fbody");
    const dock = q(".lb-dock"), sayEl = q(".lb-say"), hints = q(".lb-hints");
    const input = q<HTMLInputElement>(".lb-typer input"), form = q<HTMLFormElement>(".lb-typer");
    const zoomLbl = q(".lb-zoom"), prog = q(".lb-prog i"), timer = q(".lb-pill.time");

    const intervals: number[] = [];
    const every = (fn: () => void, ms: number) => { const id = window.setInterval(fn, ms); intervals.push(id); return id; };
    const aborted = () => new DOMException("aborted", "AbortError");
    const wait = (ms: number) =>
      new Promise<void>((res, rej) => {
        const id = setTimeout(res, ms);
        signal.addEventListener("abort", () => { clearTimeout(id); rej(aborted()); }, { once: true });
      });
    const setProg = (p: number) => { prog.style.width = `${p}%`; };

    /* ---------- camera ---------- */
    const cam = { x: 0, y: 0, s: 1 };
    const apply = (anim = true) => {
      vp.classList.toggle("dragging", !anim);
      world.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.s})`;
      vp.style.backgroundSize = `${24 * cam.s}px ${24 * cam.s}px`;
      vp.style.backgroundPosition = `${cam.x}px ${cam.y}px`;
      zoomLbl.textContent = `${Math.round(cam.s * 100)}%`;
    };
    type Rect = { x: number; y: number; w: number; h: number };
    const rectOf = (els: HTMLElement[]): Rect => {
      let x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9;
      for (const e of els) {
        const x = +e.dataset.x!, y = +e.dataset.y!;
        x1 = Math.min(x1, x); y1 = Math.min(y1, y - 24);
        x2 = Math.max(x2, x + e.offsetWidth); y2 = Math.max(y2, y + e.offsetHeight);
      }
      return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
    };
    const fit = (r: Rect, maxS = 1) => {
      const W0 = root.clientWidth, H0 = root.clientHeight;
      // The current card is framed to the right of the teacher's figure (its whole width + a gap), never under it.
      const left = fig.classList.contains("in") && W0 > 760 ? fig.offsetLeft + fig.offsetWidth + 16 : 0;
      const top = 70, bottom = dock.classList.contains("speaking") ? 190 : 150;
      const W = W0 - left, H = H0 - top - bottom, pad = 40;
      cam.s = Math.max(0.25, Math.min(maxS, (W - 2 * pad) / r.w, (H - 2 * pad) / r.h));
      cam.x = left + W / 2 - (r.x + r.w / 2) * cam.s;
      cam.y = top + H / 2 - (r.y + r.h / 2) * cam.s;
      apply();
    };
    const allItems = () => [...layer.querySelectorAll<HTMLElement>(".frame,.sticky")];
    const zoomAt = (px: number, py: number, f: number) => {
      const s = Math.max(0.25, Math.min(2, cam.s * f));
      cam.x = px - (px - cam.x) * (s / cam.s); cam.y = py - (py - cam.y) * (s / cam.s); cam.s = s; apply(false);
      vp.classList.remove("dragging");
    };
    zoomRef.current = (dir) => {
      if (dir === "fit") return fit(rectOf(allItems()));
      zoomAt(root.clientWidth / 2, root.clientHeight / 2, dir === "in" ? 1.2 : 1 / 1.2);
    };

    let drag: { x: number; y: number; cx: number; cy: number } | null = null;
    vp.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y }; vp.setPointerCapture(e.pointerId); }, { signal });
    vp.addEventListener("pointermove", (e) => { if (!drag) return; cam.x = drag.cx + e.clientX - drag.x; cam.y = drag.cy + e.clientY - drag.y; apply(false); }, { signal });
    vp.addEventListener("pointerup", () => { drag = null; vp.classList.remove("dragging"); }, { signal });
    vp.addEventListener("wheel", (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.01));
      else { cam.x -= e.deltaX; cam.y -= e.deltaY; apply(false); }
    }, { passive: false, signal });
    window.addEventListener("resize", () => { if (allItems().length) fit(rectOf(allItems())); }, { signal });

    /* ---------- board objects ---------- */
    const select = (el: HTMLElement) => {
      layer.querySelectorAll(".sel").forEach((s) => s.remove());
      const s = document.createElement("div"); s.className = "sel"; s.innerHTML = "<i></i><i></i><i></i><i></i>"; el.appendChild(s);
    };
    const moveCursor = async (x: number, y: number) => { cursor.style.left = `${x}px`; cursor.style.top = `${y}px`; await wait(650); };
    const frame = (x: number, y: number, w: number, label: string) => {
      const f = document.createElement("div");
      f.className = "frame pop"; f.style.cssText = `left:${x}px;top:${y}px;width:${w}px`;
      f.dataset.x = String(x); f.dataset.y = String(y);
      f.innerHTML = `<div class="frame-label"># ${esc(label)}</div><div class="frame-body"></div>`;
      layer.appendChild(f);
      return f;
    };
    const row = async (f: HTMLElement, html: string, focusOn?: HTMLElement[]) => {
      const r = document.createElement("div");
      r.className = "row pending"; r.innerHTML = html;
      f.querySelector(".frame-body")!.appendChild(r);
      if (focusOn) fit(rectOf(focusOn));
      await moveCursor(+f.dataset.x! + r.offsetLeft + Math.min(r.offsetWidth, f.offsetWidth - 60) - 8, +f.dataset.y! + r.offsetTop + r.offsetHeight - 6);
      r.classList.remove("pending"); select(r);
      await wait(250);
    };
    const sticky = async (x: number, y: number, color: string, html: string, author: string, focusOn: HTMLElement[], byStudent = false) => {
      const s = document.createElement("div");
      s.className = `sticky pending st-${color}`; s.style.cssText = `left:${x}px;top:${y}px`;
      s.dataset.x = String(x); s.dataset.y = String(y);
      s.innerHTML = `${html}<div class="author">${esc(author)}</div>`;
      layer.appendChild(s);
      fit(rectOf([...focusOn, s]));
      if (!byStudent) await moveCursor(x + 190, y + 120);
      s.classList.remove("pending"); select(s);
      await wait(250);
      return s;
    };
    const connect = (a: HTMLElement, b: HTMLElement) => {
      const x1 = +a.dataset.x! + a.offsetWidth, y1 = +a.dataset.y! + a.offsetHeight / 2;
      const x2 = +b.dataset.x! - 4, y2 = +b.dataset.y! + b.offsetHeight / 2, mx = (x1 + x2) / 2;
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", `M${x1} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`);
      p.setAttribute("marker-end", "url(#lb-arr)");
      links.appendChild(p);
    };

    /* ---------- the teacher speaks (subtitles in the bar, figure animates) ---------- */
    let skip: (() => void) | null = null;
    skipRef.current = () => skip?.();
    const say = (text: string) => {
      dock.classList.remove("idle"); dock.classList.add("speaking", "talking"); fig.classList.add("talking");
      hints.classList.add("hide");
      sayEl.innerHTML = text.split(" ").map((w) => `<span class="w">${esc(w)}</span>`).join(" ");
      const ws = [...sayEl.querySelectorAll(".w")];
      // jaw: random openness while talking — replaced by real lip-sync once the voice is connected
      const mouth = every(() => head.style.setProperty("--o", Math.random() < 0.25 ? "0" : (0.35 + Math.random() * 0.65).toFixed(2)), 95);
      return new Promise<void>((res, rej) => {
        let i = 0;
        const words = every(() => { if (i < ws.length) ws[i++].classList.add("on"); else end(); }, 200);
        let done = false;
        function end() {
          if (done) return; done = true;
          clearInterval(words); clearInterval(mouth); head.style.setProperty("--o", "0");
          ws.forEach((w) => w.classList.add("on"));
          dock.classList.remove("talking"); fig.classList.remove("talking"); skip = null;
          wait(700).then(res, rej);
        }
        skip = end;
        signal.addEventListener("abort", () => rej(aborted()), { once: true });
      });
    };
    let pending: ((v: string) => void) | null = null;
    const ask = (list: string[]) => {
      dock.classList.remove("speaking", "talking");
      input.value = ""; setTimeout(() => input.focus({ preventScroll: true }), 400);
      hints.innerHTML = list.map((h) => `<button type="button" class="lb-hint">${esc(h)}</button>`).join("");
      hints.classList.remove("hide");
      hints.querySelectorAll<HTMLButtonElement>(".lb-hint").forEach((b) => (b.onclick = () => { input.value = b.textContent ?? ""; input.focus({ preventScroll: true }); }));
      return new Promise<string>((res, rej) => {
        pending = res;
        signal.addEventListener("abort", () => rej(aborted()), { once: true });
      });
    };
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = input.value.trim();
      if (!v || !pending) return;
      const r = pending; pending = null; r(v);
    }, { signal });

    /* ---------- lesson ---------- */
    let name = "Asel";
    const topic = frame(0, 0, 440, `01 · ${t.frameTopic}`);
    const tags = [lesson.level, lesson.lso_module, lesson.metadata?.duration_min ? `~${lesson.metadata.duration_min} ${en ? "min" : "мин"}` : null].filter(Boolean) as string[];
    topic.querySelector(".frame-body")!.innerHTML = `
      <div class="eyebrow">${esc(fill(t.lessonOf, { n: lesson.lesson_number }))}</div>
      <div class="h1">${esc(lesson.title_en)}</div>
      <div class="ru">${esc(firstSentence(lang === "kk" ? lesson.objective_kk || lesson.objective_ru : lesson.objective_ru))}</div>
      <div class="tags">${tags.map((x) => `<span class="tag">${esc(x)}</span>`).join("")}<span class="tag ai">AI</span></div>`;
    const intro = document.createElement("div");
    intro.className = "sticky st-v pop"; intro.style.cssText = "left:500px;top:20px";
    intro.dataset.x = "500"; intro.dataset.y = "20";
    intro.innerHTML = `${esc(t.intro)}<span class="small">${esc(t.introSub)}</span><div class="author">${esc(teacher.name)}</div>`;
    layer.appendChild(intro);
    cursor.style.left = "710px"; cursor.style.top = "160px";
    fig.classList.add("in"); figBg.classList.add("in");
    requestAnimationFrame(() => fit(rectOf([topic, intro])));

    const answerLoop = async (fr: HTMLElement, x0: number, item: Lesson["checklist"][number], hintList: string[]) => {
      let y = +fr.dataset.y! + fr.offsetHeight + 70;
      for (;;) {
        const a = await ask(hintList);
        const st = await sticky(x0, y, "b", esc(a), t.you, [fr], true);
        const res = check(a, item, en);
        if (res.ok) {
          if (res.name) name = res.name;
          const ok = await sticky(x0 + 290, y, "g", `✓ ${esc(res.say)}`, teacher.name, [fr, st]);
          connect(st, ok);
          await say(res.say);
          return;
        }
        const fix = await sticky(x0 + 290, y, "p", res.html, teacher.name, [fr, st]);
        connect(st, fix);
        await say(res.say);
        y += Math.max(st.offsetHeight, fix.offsetHeight) + 40;
      }
    };

    const run = async () => {
      intro.remove(); setProg(5);
      let x = +topic.dataset.x! + topic.offsetWidth + 80;

      const fP = frame(x, 0, 440, `02 · ${t.framePhrases}`);
      await say(en ? `Hello! I'm ${teacher.name}, an AI teacher, not a human. Today's lesson: ${lesson.title_en}.` : `Привет! Я ${teacher.name} — ИИ-учитель, не человек. Тема урока: ${lesson.title_en}.`);
      await Promise.all([
        say(firstSentence(lesson.objective_ru) || (en ? "Here are the phrases of the lesson." : "Вот фразы урока.")),
        (async () => {
          await row(fP, `<div class="eyebrow">${esc(t.framePhrases)}</div>`, [topic, fP]);
          for (const c of lesson.checklist) await row(fP, `<div class="phrase">${slotHtml(c.chunk_en)}</div>`, [topic, fP]);
          if (lesson.lso_examples_kz?.length)
            await row(fP, `<div class="tags">${lesson.lso_examples_kz.map((e) => `<span class="tag">🇰🇿 ${esc(e)}</span>`).join("")}</div>`, [topic, fP]);
        })(),
      ]);
      setProg(25);
      x += fP.offsetWidth + 100;

      const items = pickPractice(lesson);
      for (let i = 0; i < items.length; i++) {
        const c = items[i].chunk_en;
        const f = frame(x, 0, 420, `${String(i + 3).padStart(2, "0")} · ${fill(t.framePractice, { i: i + 1, n: items.length })}`);
        await Promise.all([
          say(en ? `Write this phrase: ${sayChunk(c)}${/\[/.test(c) ? " — use your own details." : ""}` : `Напишите по-английски: ${sayChunk(c)}${/\[/.test(c) ? " — подставьте свои данные." : ""}`),
          (async () => {
            await row(f, `<div class="eyebrow">${esc(t.writePhrase)}</div>`, [f]);
            await row(f, `<div class="h2">${slotHtml(c)}</div>`, [f]);
            if (items[i].l1_interference) await row(f, `<div class="warn">⚠ ${trapHint(c, en)}</div>`, [f]);
          })(),
        ]);
        const sample = fillSample(c);
        await answerLoop(f, x, items[i], [sample, makeWrong(sample)].filter((h): h is string => !!h));
        setProg(25 + (60 * (i + 1)) / items.length);
        x += 610;
      }

      const fS = frame(x, 0, 400, `${String(items.length + 3).padStart(2, "0")} · ${t.frameSummary}`);
      const preview = lang === "kk" ? lesson.preview_next_kk || lesson.preview_next_ru : lesson.preview_next_ru;
      await Promise.all([
        say(en ? `Lesson complete! ${lesson.preview_next_ru ?? ""} Goodbye!` : `Урок пройден, ${cap(name)}! Ошибки я сохранила в «Мои ошибки». ${lesson.preview_next_ru ?? ""} Goodbye!`),
        (async () => {
          await row(fS, '<div class="eyebrow">Today we learned</div>', [fS]);
          for (const it of items) await row(fS, `<div class="check"><b>✓</b><span>${slotHtml(it.chunk_en)}</span></div>`, [fS]);
          if (preview) await sticky(x + 440, 20, "y", `${esc(t.nextLesson)}<span class="small">${esc(preview)}</span>`, teacher.name, [fS]);
        })(),
      ]);
      setProg(100);
      markLessonDone(lesson.lso_lesson);
      layer.querySelectorAll(".sel").forEach((s) => s.remove());
      cursor.style.opacity = "0";
      dock.classList.add("speaking", "finished");
      fit(rectOf(allItems()));
    };

    let started = false;
    startRef.current = () => {
      if (started) return;
      started = true;
      const t0 = Date.now();
      every(() => {
        const s = ((Date.now() - t0) / 1000) | 0;
        timer.textContent = `${String((s / 60) | 0).padStart(2, "0")}:${String(s % 60).padStart(2, "0")} / 20:00`;
      }, 1000);
      run().catch((e) => { if (e?.name !== "AbortError") console.error(e); });
    };

    return () => {
      ac.abort();
      intervals.forEach(clearInterval);
      layer.innerHTML = "";
      links.querySelectorAll("path").forEach((p) => p.remove());
      dock.className = "lb-dock idle";
      fig.classList.remove("in", "talking"); figBg.classList.remove("in");
      cursor.style.opacity = "";
      prog.style.width = "0";
    };
  }, [lesson, lang, en, t, teacher]);

  const face = { backgroundImage: `url(${teacher.face})` };

  return (
    <div className="lb" ref={rootRef} lang={en ? "en" : undefined}>
      <div className="lb-prog"><i /></div>

      <div className="lb-vp">
        <div className="lb-world">
          <svg className="lb-links">
            <defs>
              <marker id="lb-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0L10 5L0 10z" fill="#8F8F8F" />
              </marker>
            </defs>
          </svg>
          <div className="lb-layer" />
          <div className="lb-cursor">
            <svg viewBox="0 0 24 24"><path d="M3 2l17 9-7.5 1.8L9 20z" fill="#9B59D9" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
            <span><i className="lb-mini" style={face} />{teacher.name} · {t.ai}</span>
          </div>
        </div>
      </div>

      {/* the teacher, standing at the board */}
      <div className="lb-figbg" />
      <div className="lb-figure" aria-hidden>
        <div className="lb-fbody">
          <div className="lb-fimg" style={{ backgroundImage: `url(${teacher.figure})` }} />
          <div className="lb-fgap" />
          <div className="lb-fimg lb-fjaw" style={{ backgroundImage: `url(${teacher.figure})` }} />
        </div>
        <div className="lb-ftag">{teacher.name} <em>{t.ai}</em><span className="lb-wave"><i /><i /><i /><i /></span></div>
      </div>

      <div className="lb-panel lb-tl">
        <Link href={courseHref} className="lb-back" aria-label={t.toCourse}><ArrowLeftIcon className="size-4" /></Link>
        <div className="lb-meta">
          <small>{lesson.lso_module} · {fill(t.lessonOf, { n: lesson.lesson_number })}</small>
          <b>{lesson.title_en}</b>
        </div>
      </div>

      <div className="lb-panel lb-tr">
        <span className="lb-presence"><i className="lb-mini" style={face} />{teacher.name} {t.onBoard}</span>
        <span className="lb-pill ai">● {t.aiLabel}</span>
        <span className="lb-pill time">00:00 / 20:00</span>
        {!en && <Suspense fallback={null}><LangSwitch lang={lang} label={langLabel} /></Suspense>}
        <Link href={courseHref} className="lb-btn dark">{t.finish}</Link>
      </div>

      <div className="lb-panel lb-br">
        <button type="button" className="lb-icon" title={t.zoomOut} onClick={() => zoomRef.current("out")}>−</button>
        <span className="lb-zoom">100%</span>
        <button type="button" className="lb-icon" title={t.zoomIn} onClick={() => zoomRef.current("in")}>+</button>
        <button type="button" className="lb-icon" title={t.fit} onClick={() => zoomRef.current("fit")}>⤢</button>
      </div>

      <div className="lb-dockwrap">
        <div className="lb-hints hide" />
        <div className="lb-dock idle">
          <div className="lb-avatar">
            <div className="lb-face" style={face} />
            <span className="lb-online" />
          </div>
          <div className="lb-body">
            <div className="lb-starter">
              <div>
                <b>{teacher.name} — {t.teacherTitle}</b>
                <small>{lesson.lso_lesson} · {fill(t.startSub, { min: lesson.metadata?.duration_min ?? 10 })}</small>
              </div>
              <button type="button" className="lb-btn primary" onClick={() => startRef.current()}>{t.start}</button>
            </div>
            <div className="lb-speech">
              <div className="lb-who">{teacher.name} <em>{t.ai}</em><span className="lb-wave"><i /><i /><i /><i /></span></div>
              <div className="lb-say" />
              <div className="lb-chips">
                <button type="button" className="lb-chip">{t.repeat}</button>
                <button type="button" className="lb-chip">{t.slower}</button>
                {!en && <button type="button" className="lb-chip">{t.translate}</button>}
                <button type="button" className="lb-chip" onClick={() => skipRef.current()}>{t.next}</button>
              </div>
              <div className="lb-finish">
                <Link href={courseHref} className="lb-btn primary">{t.toCourse}</Link>
                <button type="button" className="lb-btn ghost" onClick={() => location.reload()}>{t.again}</button>
              </div>
            </div>
            <form className="lb-typer" autoComplete="off">
              <input placeholder={t.placeholder} aria-label={t.placeholder} />
              {!quiet.speak && <button type="button" className="lb-round lb-mic" title="🎤">🎤</button>}
              <button type="submit" className="lb-round lb-send" aria-label="↑">↑</button>
            </form>
          </div>
        </div>
        {/* No voice or audio tasks for 15 minutes (on the bus, in a meeting). The lesson goes on in text. */}
        <div className="lb-quiet">
          {(["speak", "listen"] as const).map((k) => (
            <button key={k} type="button" aria-pressed={quiet[k]} className={quiet[k] ? "on" : ""} onClick={() => quiet.toggle(k)}>
              {k === "speak" ? "🎙" : "🎧"} {k === "speak" ? t.cantSpeak : t.cantListen}
              {quiet[k] && <small> · {t.quietOn}</small>}
            </button>
          ))}
        </div>
        <div className="lb-legal">{fill(t.legal, { name: teacher.name })}</div>
      </div>
    </div>
  );
}
