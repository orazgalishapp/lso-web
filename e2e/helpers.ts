import type { Page } from "@playwright/test";
import { createAccount, statePath, type Account, type Role } from "./accounts";

export { statePath };
export type { Account };

/** Use a saved account (see global-setup): `test.use({ storageState: as("tutor") })`. */
export const as = (role: Role) => statePath(role);

/**
 * A brand-new account for flows that change it for good (onboarding, level test, deletion).
 * Costs one of the 20 sign-ups per hour, so use only where a fresh person is required.
 */
export const freshAccount = (page: Page, role: Role = "student", opts: { onboarded?: boolean; name?: string } = {}) =>
  createAccount(page.request, role, opts);

const H = { "X-LSO-Client": "web" };
export async function api(page: Page, method: "get" | "post" | "put" | "delete", path: string, data?: unknown) {
  return page.request[method](`/api/v1${path}`, { headers: H, ...(data === undefined ? {} : { data }) });
}

/** New accounts see the welcome tour, which covers the page. Call before the first `goto`. */
export const skipTour = (page: Page) =>
  page.addInitScript(() => {
    const get = Storage.prototype.getItem;
    Storage.prototype.getItem = function (key: string) {
      return key.startsWith("uilearn_guide_") ? "seen" : get.call(this, key);
    };
  });

/** The dev server's own badge covers the bottom buttons on a phone. Call before the first `goto`. */
export const hideDevBadge = (page: Page) =>
  page.addInitScript(() =>
    addEventListener("DOMContentLoaded", () => {
      const css = document.createElement("style");
      css.textContent = "nextjs-portal{display:none}";
      document.head.append(css);
    }),
  );
