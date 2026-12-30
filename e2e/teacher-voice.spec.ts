import { expect } from "@playwright/test";
import { test } from "./test";
import { as } from "./helpers";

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

test("Асель reads each lesson step aloud; the sound button stops her", async ({ page }) => {
  const asked: { partner: string; text: string; lang?: string }[] = [];
  await page.route("**/api/v1/club/tts", (route) => {
    asked.push(route.request().postDataJSON());
    return route.fulfill({ status: 200, contentType: "audio/wav", body: WAV });
  });
  await page.addInitScript(() => {
    const w = window as unknown as { played: number };
    w.played = 0;
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      if (this.src.startsWith("blob:")) this.addEventListener("ended", () => w.played++, { once: true });
      return play.call(this);
    };
  });
  const played = () => page.evaluate(() => (window as unknown as { played: number }).played);

  await page.goto("/ru/app/lesson/EL-01-01");
  const now = page.locator(".lw.now");
  const board = page.getByRole("button", { name: /Урок по шагам/ });
  await expect(now.or(board).first()).toBeVisible();
  if (await board.isVisible()) await board.click();
  await now.getByRole("button", { name: "Начать", exact: true }).click();

  await expect.poll(() => asked.at(-1)).toMatchObject({ partner: "assel", lang: "ru", lesson: true, text: "Прочитайте разговор. Потом я задам три вопроса." });
  // Really played to the end (slow to start on a busy machine).
  await expect.poll(played, { timeout: 30_000 }).toBeGreaterThan(0);

  // An English line on request goes out as English.
  await now.getByRole("button", { name: /^Послушать: [A-Z]/ }).first().click();
  await expect.poll(() => asked.at(-1)?.text).toMatch(/^[A-Z]/);
  expect(asked.at(-1)?.lang).toBeUndefined();

  // Sound off: the next step is silent.
  await page.getByRole("button", { name: "Голос учителя" }).click();
  const before = asked.length;
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/voice-${test.info().project.name}.png` });
  // By keyboard: on a phone the Next.js dev badge covers the button.
  await page.locator(".lw-dock button").press("Enter");
  await expect(now.getByText("Поймите историю")).toBeVisible();
  await page.waitForTimeout(800);
  expect(asked).toHaveLength(before);
});
