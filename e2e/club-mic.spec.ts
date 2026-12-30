import { expect, type Page } from "@playwright/test";
import { test } from "./test";
import { as, hideDevBadge } from "./helpers";

test.use({ storageState: as("student") });

const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15";
const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1";
const CHROME = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36";

/** The microphone is allowed; speech recognition fails with `error` until `w.speechOk` is set. */
async function open(page: Page, lang: string, ua: string, error: string, mic = "granted") {
  await hideDevBadge(page);
  await page.route("**/api/v1/club/tts", (r) => r.fulfill({ status: 503 }));
  await page.addInitScript(
    ({ ua, error, mic }) => {
      const w = window as unknown as Record<string, unknown>;
      Object.defineProperty(navigator, "userAgent", { get: () => ua });
      Object.defineProperty(navigator, "maxTouchPoints", { get: () => 0 });
      Object.defineProperty(navigator, "mediaDevices", { value: { getUserMedia: async () => new MediaStream() } });
      Object.defineProperty(navigator, "permissions", { value: { query: async () => ({ state: mic }) } });
      // The partner's voice ends at once.
      speechSynthesis.speak = (u) => void setTimeout(() => u.onend?.(new Event("end") as SpeechSynthesisEvent), 50);
      class Fake {
        onerror?: (e: unknown) => void;
        onend?: () => void;
        start() {
          w.starts = Number(w.starts ?? 0) + 1;
          if (!w.speechOk) setTimeout(() => (this.onerror?.({ error }), this.onend?.()), 30);
        }
        stop() {
          this.onend?.();
        }
        abort() {}
      }
      w.SpeechRecognition = w.webkitSpeechRecognition = Fake;
    },
    { ua, error, mic },
  );
  await page.goto(`/${lang}/app/speak/remote-office`);
  await page.getByRole("button", { name: lang === "ru" ? "Включить микрофон и начать" : "Микрофонды қосып, бастау" }).click();
}

for (const [lang, ua, step, again, chat, listening] of [
  ["ru", MAC, "Speech Recognition — включите Safari", "Попробовать снова", "Перейти в чат-клуб", "Слушаю…"],
  ["kk", MAC, "Speech Recognition ішінде Safari-ді қосыңыз", "Қайталап көру", "Чат-клубқа өту", "Тыңдап тұрмын…"],
  ["ru", IPHONE, "включите Enable Dictation", "Попробовать снова", "Перейти в чат-клуб", "Слушаю…"],
] as const)
  test(`${lang}, ${ua === MAC ? "Safari on a Mac" : "iPhone"}: speech recognition is off → steps, chat link, try again without reloading`, async ({ page }, info) => {
    await open(page, lang, ua, "service-not-allowed");
    const talk = page.getByRole("button", { name: lang === "ru" ? "Удерживайте и говорите" : "Басып тұрып сөйлеңіз" });
    await expect(talk).toBeEnabled();
    await talk.dispatchEvent("pointerdown", { pointerId: 1 });
    const alert = page.getByRole("alert").filter({ hasText: again });
    await expect(alert).toContainText(step);
    await expect(alert.getByRole("link", { name: chat })).toHaveAttribute("href", `/${lang}/app/talk/remote-office`);
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${info.project.name}-${lang}-${ua === MAC ? "mac" : "ios"}.png` });
    await page.evaluate(() => ((window as unknown as { speechOk: boolean }).speechOk = true));
    await alert.getByRole("button", { name: again }).click();
    await expect(alert).toHaveCount(0);
    await talk.dispatchEvent("pointerdown", { pointerId: 1 });
    await expect(page.getByText(listening)).toBeVisible();
  });

test("the microphone itself is blocked, or it is Chrome: the microphone message, no Apple steps", async ({ page }) => {
  await open(page, "ru", MAC, "not-allowed", "denied");
  await page.getByRole("button", { name: "Удерживайте и говорите" }).dispatchEvent("pointerdown", { pointerId: 1 });
  await expect(page.getByText("Доступ к микрофону запрещён")).toBeVisible();
  await expect(page.getByText("Speech Recognition")).toHaveCount(0);
});

test("Chrome: no Apple steps", async ({ page }) => {
  await open(page, "ru", CHROME, "not-allowed");
  await page.getByRole("button", { name: "Удерживайте и говорите" }).dispatchEvent("pointerdown", { pointerId: 1 });
  await expect(page.getByText("Доступ к микрофону запрещён")).toBeVisible();
  await expect(page.getByText("Speech Recognition")).toHaveCount(0);
});
