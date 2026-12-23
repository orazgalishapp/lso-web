"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { ChevronRightIcon, DownloadIcon, XIcon } from "lucide-react";
import type { Dictionary } from "@/i18n/ru";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type Text = Dictionary["install"];
type InstallEvent = Event & { prompt: () => Promise<unknown> };
declare global {
  interface Window {
    uiInstall?: InstallEvent | null;
  }
}

/**
 * Chrome and Edge announce "this site can be installed" once, often before React has started,
 * so a tiny script in the page keeps that event for the button.
 */
const KEEP_EVENT = `addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.uiInstall=e});addEventListener("appinstalled",function(){window.uiInstall=null})`;
export function InstallListener() {
  return <script dangerouslySetInnerHTML={{ __html: KEEP_EVENT }} />;
}

/** Not shown inside the installed app itself. */
const HIDE_IN_APP = "[@media(display-mode:standalone)]:hidden";

/** Which steps to show when the browser has no install window of its own. */
function device(): keyof Text["steps"] {
  const ua = navigator.userAgent;
  // iPads call themselves a Mac; a real Mac has no touch screen.
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua);
  // Pages opened inside Instagram, Telegram, TikTok… cannot be installed from there.
  if (/Instagram|FBAN|FBAV|TikTok|musical_ly|Telegram/i.test(ua) || (ios && !/Safari\//.test(ua)) || (android && /; wv\)/.test(ua))) return "inApp";
  if (ios) return "ios";
  if (android) return "android";
  if (/Chrome\//.test(ua) && !/YaBrowser|OPR\//.test(ua)) return "chrome";
  if (/Macintosh/.test(ua) && /Safari\//.test(ua) && !/Chrome\//.test(ua)) return "mac";
  return "other";
}

type Look = "header" | "hero" | "menu" | "sidebar" | "row";
const looks: Record<Look, string> = {
  header: "inline-flex h-9 items-center gap-1.5 rounded-full bg-sun px-3.5 text-sm font-medium whitespace-nowrap hover:bg-sun/85",
  hero: "inline-flex min-h-14 items-center gap-3 rounded-2xl bg-background py-2 pr-5 pl-2.5 text-left shadow-soft transition-shadow hover:shadow-lg",
  menu: "flex w-full min-h-12 items-center justify-center gap-2 rounded-full bg-sun px-6 text-base font-medium hover:bg-sun/85",
  sidebar: "flex w-full items-center gap-3 rounded-xl bg-sun-soft px-3 py-2.5 text-sm font-medium hover:bg-sun/40",
  row: "flex w-full min-h-11 items-center gap-3 rounded-3xl bg-background p-5 text-left font-medium shadow-soft sm:p-6",
};

/** «Установить UiLearn»: the browser's own install window when there is one, otherwise short steps for this device. */
export function InstallButton({ t, look, className }: { t: Text; look: Look; className?: string }) {
  const [steps, setSteps] = useState<keyof Text["steps"] | null>(null);
  const [open, setOpen] = useState(false);

  async function install() {
    const event = window.uiInstall;
    if (event) {
      window.uiInstall = null; // the browser allows one use; after «Отмена» the steps still work
      try {
        await event.prompt();
        return;
      } catch {
        // Not usable any more: show the steps.
      }
    }
    setSteps(device());
    setOpen(true);
  }

  return (
    <span className={cn(HIDE_IN_APP, className)}>
      <button type="button" onClick={install} aria-label={look === "header" ? t.full : undefined} className={looks[look]}>
        {look === "hero" ? (
          <>
            <AppIcon size={40} />
            <span>
              <span className="block font-semibold">{t.full}</span>
              <span className="block text-sm text-muted-foreground">{t.where}</span>
            </span>
            <DownloadIcon className="ml-1 size-5 text-brand" aria-hidden />
          </>
        ) : (
          <>
            <DownloadIcon className={cn("size-[18px]", look === "row" && "size-5 text-brand")} aria-hidden />
            {look === "header" ? t.short : t.full}
            {look === "row" && <ChevronRightIcon className="ml-auto size-5 text-muted-foreground" aria-hidden />}
          </>
        )}
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="rounded-3xl p-6 sm:max-w-md">
          <DialogHeader className="items-center text-center">
            <AppIcon size={72} />
            <DialogTitle className="text-xl font-semibold">{t.title}</DialogTitle>
            <DialogDescription>{t.text}</DialogDescription>
          </DialogHeader>
          {steps && (
            <ol className="grid gap-3">
              {t.steps[steps].map((s, i) => (
                <li key={s} className="flex gap-3 rounded-2xl bg-page p-3 text-base">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand text-sm font-semibold text-white">{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          )}
          <Button size="xl" onClick={() => setOpen(false)}>
            {t.ok}
          </Button>
        </DialogContent>
      </Dialog>
    </span>
  );
}

function AppIcon({ size }: { size: number }) {
  return <Image src="/icons/icon-192.png" alt="" width={size} height={size} className="shrink-0" />;
}

const CLOSED_KEY = "ui_install_closed";
const EVENT = "ui-install-closed";
const subscribe = (cb: () => void) => {
  addEventListener(EVENT, cb);
  return () => removeEventListener(EVENT, cb);
};
const isClosed = () => {
  try {
    return localStorage.getItem(CLOSED_KEY) === "1";
  } catch {
    return false;
  }
};

/** Phones have no side menu, so signed-in people see this card on their first page until they close it. */
export function InstallCard({ t }: { t: Text }) {
  const pathname = usePathname();
  const closed = useSyncExternalStore(subscribe, isClosed, () => true);
  if (closed || !/^\/(ru|kk)\/app(\/lessons)?$/.test(pathname)) return null;
  return (
    <div className={cn("mb-4 flex items-center gap-1 lg:hidden", HIDE_IN_APP)}>
      <InstallButton t={t} look="hero" className="min-w-0 flex-1 [&>button]:w-full [&>button>svg]:ml-auto" />
      <Button
        variant="ghost"
        size="icon-lg"
        aria-label={t.close}
        className="relative after:absolute after:-inset-1 after:content-['']"
        onClick={() => {
          try {
            localStorage.setItem(CLOSED_KEY, "1");
          } catch {
            // Private window: the card just comes back next time.
          }
          dispatchEvent(new Event(EVENT));
        }}
      >
        <XIcon />
      </Button>
    </div>
  );
}
