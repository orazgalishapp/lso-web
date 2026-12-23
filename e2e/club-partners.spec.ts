import { expect, test, type Page } from "@playwright/test";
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

async function setup(page: Page) {
  await page.goto("/ru/app/club");
  for (const accent of ["Дмитрий", "Сакура", "Асель"]) await expect(page.locator("main li").filter({ hasText: accent })).toHaveCount(0);
  await page.getByRole("button", { name: /Remote work|remote/i }).first().click();
  return page.getByRole("dialog");
}

test("seven partners; the first sentence is asked for separately; «Медленнее» slows the playback; switching", async ({ page }, info) => {
  const { asked, rates } = await prepare(page);
  const dialog = await setup(page);
  for (const n of NAMES) await expect(dialog.getByRole("radio", { name: n })).toHaveCount(1);
  await expect(dialog.getByText("Асель")).toHaveCount(0);
  // Nothing runs off the edge of the window.
  expect(await dialog.evaluate((d) => d.scrollWidth <= d.clientWidth)).toBe(true);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/club-setup-${info.project.name}.png` });
  await dialog.getByRole("radio", { name: "Серена" }).click();
  await dialog.getByRole("button", { name: "Начать говорить" }).click();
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
  const dialog = await setup(page);
  await dialog.getByRole("radio", { name: "Удиви меня" }).click();
  await expect(dialog.getByText("Кто ответит")).toBeVisible();
  await dialog.getByRole("button", { name: "Начать говорить" }).click();
  await page.getByRole("button", { name: "Включить микрофон и начать" }).click();
  await expect.poll(() => asked.length).toBeGreaterThan(0);
  expect(IDS).toContain(asked[0].partner);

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
