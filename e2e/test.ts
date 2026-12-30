import { test as base, type BrowserContext } from "@playwright/test";

/**
 * `test` for every spec: like Playwright's own, but silent. Playwright mutes sound files, not the computer's own voice
 * (`speechSynthesis`), so lessons and the club read their phrases out loud on the developer's speakers during a run.
 * A spec that launches a browser of its own calls `silent(context)`. Here a phrase «is said» in a moment, without sound.
 */
export const silent = (context: BrowserContext) =>
  context.addInitScript(() => {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.speak = (u) => {
      setTimeout(() => u.dispatchEvent(new Event("start")), 0);
      setTimeout(() => u.dispatchEvent(new Event("end")), 50);
    };
  });

export const test = base.extend<object, { quietBrowser: void }>({
  // Every context, also the ones a spec opens itself with `browser.newContext()`.
  quietBrowser: [
    async ({ browser }, use) => {
      const open = browser.newContext.bind(browser);
      browser.newContext = async (options) => {
        const context = await open(options);
        await silent(context);
        return context;
      };
      await use();
    },
    { scope: "worker", auto: true },
  ],
  context: async ({ context }, run) => {
    await silent(context);
    await run(context);
  },
});
