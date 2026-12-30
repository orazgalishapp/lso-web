import { expect, type Page } from "@playwright/test";
import { test } from "./test";
import { as, hideDevBadge, skipTour } from "./helpers";

test.use({ storageState: as("student"), actionTimeout: 20_000 });

/** One second of silence: a real file the browser can play. */
const WAV = (() => {
  const n = 8000;
  const b = Buffer.alloc(44 + n, 0x80);
  b.write("RIFF", 0);
  b.writeUInt32LE(36 + n, 4);
  b.write("WAVEfmt ", 8);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(8000, 24);
  b.writeUInt32LE(8000, 28);
  b.writeUInt16LE(1, 32);
  b.writeUInt16LE(8, 34);
  b.write("data", 36);
  b.writeUInt32LE(n, 40);
  return b;
})();

const NAMES = ["Эмма", "Ава", "Дженни", "Серена", "Эндрю", "Брайан", "Адам"];
const IDS = ["emma-hd", "ava", "jenny", "serena", "andrew", "brian", "adam"];
type Asked = { partner: string; text: string; slow: boolean };

async function prepare(page: Page) {
  await skipTour(page);
  const asked: Asked[] = [];
  await page.route("**/api/v1/club/tts", (route) => {
    asked.push(route.request().postDataJSON());
    return route.fulfill({ status: 200, contentType: "audio/wav", body: WAV });
  });
  await hideDevBadge(page);
  await page.addInitScript(() => {
    const w = window as unknown as { rates: number[]; SpeechRecognition: unknown };
    w.rates = [];
    Object.defineProperty(navigator, "mediaDevices", { value: { getUserMedia: async () => new MediaStream() } });
    w.SpeechRecognition = class {
      start() {}
      stop() {}
      abort() {}
    };
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      if (this.src.startsWith("blob:")) w.rates.push(this.playbackRate);
      return play.call(this);
    };
  });
  return { asked, rates: () => page.evaluate(() => (window as unknown as { rates: number[] }).rates) };
}

/** Club start: who → topic → what exactly. */
async function setup(page: Page, who: string) {
  await page.goto("/ru/app/club");
  await expect(page.getByRole("heading", { name: "С кем поговорим?" })).toBeVisible();
  for (const n of NAMES) await expect(page.getByRole("main").getByRole("button", { name: n })).toHaveCount(1);
  for (const n of ["Дмитрий", "Сакура", "Асель"]) await expect(page.getByRole("main").getByRole("button", { name: n })).toHaveCount(0);
  await page.getByRole("main").getByRole("button", { name: who }).click();
  await expect(page.getByRole("heading", { name: "О чём?" })).toBeVisible();
}

test("seven partners; the first sentence is asked for separately; «Медленнее» slows the playback; switching", async ({ page }, info) => {
  const { asked, rates } = await prepare(page);
  await setup(page, "Серена");
  await page.getByRole("button", { name: "Удалёнка или офис?" }).click();
  await expect(page.getByRole("heading", { name: "Что именно?" })).toBeVisible();
  // «Back» on the phone goes one step back, not out of the club.
  await page.goBack();
  await expect(page.getByRole("heading", { name: "О чём?" })).toBeVisible();
  await page.getByRole("button", { name: "Удалёнка или офис?" }).click();
  // Nothing runs off the edge of the window.
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/club-setup-${info.project.name}.png` });
  await page.getByRole("button", { name: "Начать говорить" }).click();
  await page.getByRole("button", { name: "Включить микрофон и начать" }).click();

  await expect.poll(() => asked.length).toBe(2);
  expect(asked.every((a) => a.partner === "serena" && !a.slow)).toBe(true);
  expect(asked[0].text).toMatch(/^Hi! I'm Serena from New York/);
  await expect(page.getByText("Ваша очередь").first()).toBeVisible();
  expect(await rates()).toEqual([1, 1]);

  await page.getByRole("button", { name: "Медленнее" }).click();
  await expect.poll(rates).toEqual([1, 1, 0.78, 0.78]);
  expect(asked.at(-1)!.slow).toBe(false);
  await expect(page.getByRole("button", { name: "Без акцента" })).toHaveCount(0);
  await expect(page.getByText("Ваша очередь").first()).toBeVisible();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/club-room-${info.project.name}.png` });

  // «Удиви меня» in the talk: somebody else.
  const before = asked.length;
  await page.getByRole("button", { name: "Собеседник", exact: true }).or(page.getByRole("button", { name: "Сменить собеседника" })).first().click();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/club-switch-${info.project.name}.png` });
  await page.getByRole("dialog").getByRole("button", { name: "Удиви меня" }).click();
  await expect.poll(() => asked.length).toBeGreaterThan(before);
  expect(IDS.filter((x) => x !== "serena")).toContain(asked.at(-1)!.partner);
});

test("«Удиви меня» before the talk; a hidden partner saved earlier becomes a club partner", async ({ page }) => {
  const { asked } = await prepare(page);
  await setup(page, "Удиви меня");
  // The free topic: the talk opens with what was picked.
  await page.getByRole("button", { name: "Свободная тема" }).click();
  await page.getByRole("radio", { name: "Музыка" }).click();
  await page.getByRole("button", { name: "Начать говорить" }).click();
  await page.getByRole("button", { name: "Включить микрофон и начать" }).click();
  await expect.poll(() => asked.length).toBeGreaterThan(0);
  expect(IDS).toContain(asked[0].partner);
  await expect.poll(() => asked.map((a) => a.text).join(" ")).toContain("Let's talk about music");

  await page.evaluate(() => {
    const p = JSON.parse(sessionStorage.getItem("lso_club_prefs")!);
    sessionStorage.setItem("lso_club_prefs", JSON.stringify({ ...p, partner: "dmitry" }));
  });
  asked.length = 0;
  await page.reload();
  await page.getByRole("button", { name: "Включить микрофон и начать" }).click();
  await expect.poll(() => asked.length).toBeGreaterThan(0);
  expect(asked[0].partner).toBe("emma-hd");
});
