import { expect } from "@playwright/test";
import { test } from "./test";
test("quiet", async ({ page, browser }) => {
  for (const p of [page, await (await browser.newContext()).newPage()]) {
    await p.goto("/ru");
    expect(await p.evaluate(() => speechSynthesis.speak.toString().includes("native code"))).toBe(false);
    expect(await p.evaluate(() => new Promise((r) => { const u = new SpeechSynthesisUtterance("x"); u.onend = () => r(speechSynthesis.speaking || speechSynthesis.pending); speechSynthesis.speak(u); }))).toBe(false);
  }
});
