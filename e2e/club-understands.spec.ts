import { expect } from "@playwright/test";
import { test } from "./test";
import { as } from "./helpers";

test.use({ storageState: as("student") });

/** The built-in replies (AI off): the partner helps, keeps the topic, and only then goes on. */
test("«I don't understand» → help with the same question; another topic → back to ours; an answer → the next question", async ({ page }, info) => {
  await page.route("**/api/v1/club/tts", (r) => r.fulfill({ status: 503 }));
  await page.route("**/api/v1/club/reply", (r) => r.fulfill({ json: { source: "demo", note: "demo" } }));
  await page.addInitScript(() => {
    const w = window as unknown as Record<string, unknown>;
    Object.defineProperty(navigator, "mediaDevices", { value: { getUserMedia: async () => new MediaStream() } });
    speechSynthesis.speak = (u) => void setTimeout(() => u.onend?.(new Event("end") as SpeechSynthesisEvent), 50);
    class Fake {
      onresult?: (e: unknown) => void;
      onend?: () => void;
      start() {
        setTimeout(() => this.onresult?.({ resultIndex: 0, results: [Object.assign([{ transcript: w.say }], { isFinal: true })] }), 20);
      }
      stop() {
        setTimeout(() => this.onend?.(), 20);
      }
      abort() {}
    }
    w.SpeechRecognition = w.webkitSpeechRecognition = Fake;
  });
  await page.goto("/ru/app/speak/remote-office");
  await page.getByRole("button", { name: "Включить микрофон и начать" }).click();
  const talk = page.getByRole("button", { name: "Удерживайте и говорите" });
  const say = async (text: string) => {
    await expect(page.getByText("Ваша очередь")).toBeVisible();
    await page.evaluate((t) => ((window as unknown as { say: string }).say = t), text);
    await talk.dispatchEvent("pointerdown", { pointerId: 1 });
    await page.waitForTimeout(150);
    await talk.dispatchEvent("pointerup", { pointerId: 1 });
  };

  await say("I don't understand");
  await expect(page.getByText(/Let me help you.*Do you work from home or in an office\?/)).toBeVisible();
  await expect(page.getByText(/Вы работаете/)).toBeVisible(); // the translation is open
  await page.waitForTimeout(300);
  await expect(page.getByText(/Можно начать так/)).toBeInViewport({ ratio: 1 }); // and fits on the screen
  // The chat tab does not cover the words.
  const tab = (await page.getByRole("button", { name: "Чат", exact: true }).boundingBox())!;
  const words = (await page.getByText(/Let me help you/).boundingBox())!;
  expect(tab.y + tab.height < words.y || tab.x > words.x + words.width).toBe(true);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${info.project.name}-help.png` });

  // The chat is out of the way: closed at first, the talk stays on the main screen.
  const chat = page.getByRole("complementary", { name: "Чат" });
  await expect(chat).toHaveCount(0);
  await say("I want to talk about football");
  await expect(page.getByText("Ваша очередь")).toBeVisible();
  await expect(page.getByText(/interested in football/)).toHaveCount(0);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${info.project.name}-stage.png` });
  await page.getByRole("button", { name: "Чат", exact: true }).click();
  await page.waitForTimeout(400); // the panel has slid in
  // The talk button and the whole panel stay on the screen however long the chat is.
  const box = (await chat.boundingBox())!;
  const size = page.viewportSize()!;
  expect(box.x + box.width).toBeLessThanOrEqual(size.width + 1);
  expect(box.y + box.height).toBeLessThanOrEqual(size.height + 1);
  await expect(chat.getByText("I want to talk about football")).toBeVisible();
  await expect(page.getByText(/interested in football!.*changing the topic.*Do you work from home or in an office\?/)).toBeVisible();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${info.project.name}-chat.png` });
  await chat.getByRole("button", { name: "Перевод" }).last().click();
  await expect(chat.getByText(/советую сменить тему/)).toBeVisible();
  await chat.getByRole("button", { name: "Закрыть" }).click();
  await expect(chat).toHaveCount(0);

  await say("I work in an office because I like my team");
  await expect(page.getByText("Ваша очередь")).toBeVisible();
  await page.getByRole("button", { name: "Субтитры" }).click();
  await expect(page.getByText(/What is the hardest thing about working from home\?/)).toBeVisible();

  // A mistake is waiting in the chat: the tab shows it.
  await say("My brother work in a big company and he like it");
  await expect(page.getByText("Ваша очередь")).toBeVisible();
  await page.getByRole("button", { name: "Чат: есть исправления" }).click();
  await expect(chat.getByText("he likes").first()).toBeVisible();
  await page.waitForTimeout(400);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${info.project.name}-fix.png` });
});
