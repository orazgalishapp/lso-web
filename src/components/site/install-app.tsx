"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  BookOpenIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  DownloadIcon,
  EllipsisIcon,
  ExternalLinkIcon,
  ShareIcon,
  SquarePlusIcon,
  XIcon,
} from "lucide-react";
import type { Dictionary } from "@/i18n/ru";
import { Button, buttonVariants } from "@/components/ui/button";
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
 * so a tiny script in the page keeps that event for the button (and tells open buttons it came).
 */
const KEEP_EVENT = `addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.uiInstall=e;dispatchEvent(new Event("ui-install-ready"))});addEventListener("appinstalled",function(){window.uiInstall=null})`;
export function InstallListener() {
  return <script dangerouslySetInnerHTML={{ __html: KEEP_EVENT }} />;
}

/** Not shown inside the installed app itself. */
const HIDE_IN_APP = "[@media(display-mode:standalone)]:hidden";

/** Added to the link when we send someone from Telegram/Instagram to the real browser: the steps open by themselves there. */
const OPEN_PARAM = "install";

type Platform = "ios" | "android" | "desktop";
type Where = { steps: keyof Text["steps"]; platform: Platform };

/** Which steps to show when the browser has no install window of its own. */
function device(): Where {
  const ua = navigator.userAgent;
  // iPads call themselves a Mac; a real Mac has no touch screen.
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua);
  const platform: Platform = ios ? "ios" : android ? "android" : "desktop";
  // Pages opened inside Instagram, Telegram, TikTok… cannot be installed from there.
  // Chrome, Edge, Firefox and Yandex on iPhone can add to the home screen too (iOS 16.4+), only Safari-less web views cannot.
  const iosOtherBrowser = /CriOS|EdgiOS|FxiOS|YaBrowser/.test(ua);
  if (/Instagram|FBAN|FBAV|TikTok|musical_ly|Telegram/i.test(ua) || (ios && !/Safari\//.test(ua) && !iosOtherBrowser) || (android && /; wv\)/.test(ua)))
    return { steps: "inApp", platform };
  if (ios) return { steps: "ios", platform };
  if (android) return { steps: "android", platform };
  if (/Chrome\//.test(ua) && !/YaBrowser|OPR\//.test(ua)) return { steps: "chrome", platform };
  if (/Macintosh/.test(ua) && /Safari\//.test(ua) && !/Chrome\//.test(ua)) return { steps: "mac", platform };
  return { steps: "other", platform };
}

/** This page in the phone's real browser, with the install steps opening by themselves. */
function browserLink(platform: Platform) {
  const url = new URL(location.href);
  url.searchParams.set(OPEN_PARAM, "1");
  const plain = url.toString();
  if (platform === "android") {
    const rest = plain.replace(/^https?:\/\//, "");
    return `intent://${rest}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(plain)};end`;
  }
  return plain.replace(/^(https?):\/\//, "x-safari-$1://");
}

/** Only one button on the page answers `?install=1`. */
let autoClaimed = false;

type Look = "header" | "hero" | "menu" | "sidebar" | "row";
const looks: Record<Look, string> = {
  header: "inline-flex h-9 items-center gap-1.5 rounded-full bg-sun px-3.5 text-sm font-medium whitespace-nowrap hover:bg-sun/85",
  hero: "inline-flex min-h-14 items-center gap-3 rounded-2xl bg-background py-2 pr-5 pl-2.5 text-left shadow-soft transition-shadow hover:shadow-lg",
  menu: "flex w-full min-h-12 items-center justify-center gap-2 rounded-full bg-sun px-6 text-base font-medium hover:bg-sun/85",
  sidebar: "flex w-full items-center gap-3 rounded-xl bg-sun-soft px-3 py-2.5 text-sm font-medium hover:bg-sun/40",
  row: "flex w-full min-h-11 items-center gap-3 rounded-3xl bg-background p-5 text-left font-medium shadow-soft sm:p-6",
};

/** «Установить UiLearn»: the browser's own install window when there is one, otherwise short steps (with pictures on iPhone). */
export function InstallButton({ t, look, className }: { t: Text; look: Look; className?: string }) {
  const [where, setWhere] = useState<Where | null>(null);
  const [open, setOpen] = useState(false);
  const [canPrompt, setCanPrompt] = useState(false);
  const [copied, setCopied] = useState(false);

  // Came here from Telegram/Instagram with «Открыть в Safari/Chrome»: open the steps at once.
  useEffect(() => {
    if (new URL(location.href).searchParams.get(OPEN_PARAM) !== "1") return;
    const show = () => {
      // Claimed here, not above: React may run this effect twice, cancelling the first timer.
      if (autoClaimed) return;
      autoClaimed = true;
      const url = new URL(location.href);
      url.searchParams.delete(OPEN_PARAM);
      history.replaceState(history.state, "", url.toString());
      if (matchMedia("(display-mode: standalone)").matches) return;
      setWhere(device());
      setCanPrompt(!!window.uiInstall);
      setOpen(true);
    };
    const timer = setTimeout(show, 0);
    const ready = () => setCanPrompt(true);
    addEventListener("ui-install-ready", ready);
    return () => {
      clearTimeout(timer);
      removeEventListener("ui-install-ready", ready);
    };
  }, []);

  async function prompt() {
    const event = window.uiInstall;
    if (!event) return false;
    window.uiInstall = null; // the browser allows one use; after «Отмена» the steps still work
    setCanPrompt(false);
    try {
      await event.prompt();
      return true;
    } catch {
      return false; // Not usable any more: show the steps.
    }
  }

  async function install() {
    if (await prompt()) return;
    setWhere(device());
    setCopied(false);
    setOpen(true);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(location.href);
      setCopied(true);
    } catch {
      // Copying is blocked here: the steps still say how to open the browser.
    }
  }

  const pictures = where?.steps === "ios";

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
        <DialogContent className="max-h-[92dvh] overflow-y-auto rounded-3xl p-6 sm:max-w-md">
          <DialogHeader className="items-center text-center">
            <AppIcon size={pictures ? 56 : 72} />
            <DialogTitle className="text-xl font-semibold">{t.title}</DialogTitle>
            <DialogDescription>{t.text}</DialogDescription>
          </DialogHeader>
          {canPrompt ? (
            <Button
              size="xl"
              onClick={async () => {
                if (await prompt()) setOpen(false);
              }}
            >
              <DownloadIcon aria-hidden />
              {t.installNow}
            </Button>
          ) : (
            where && (
              <>
                {where.steps === "inApp" && where.platform !== "desktop" && (
                  <div className="grid gap-2">
                    <a href={browserLink(where.platform)} className={buttonVariants({ size: "xl" })}>
                      <ExternalLinkIcon aria-hidden />
                      {where.platform === "ios" ? t.openSafari : t.openChrome}
                    </a>
                    <Button size="lg" variant="outline" onClick={copy}>
                      {copied ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />}
                      {t.copy}
                    </Button>
                    {copied && (
                      <p role="status" className="text-center text-sm text-muted-foreground">
                        {t.copied}
                      </p>
                    )}
                  </div>
                )}
                <ol className="grid gap-3">
                  {t.steps[where.steps].map((s, i) => (
                    <li key={s} className="grid gap-2 rounded-2xl bg-page p-3 text-base">
                      <div className="flex gap-3">
                        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand text-sm font-semibold text-white">{i + 1}</span>
                        <span>{s}</span>
                      </div>
                      {pictures && <IosPicture step={i} t={t} />}
                    </li>
                  ))}
                </ol>
              </>
            )
          )}
          <Button size="xl" variant={canPrompt || where?.steps === "inApp" ? "ghost" : "default"} onClick={() => setOpen(false)}>
            {t.ok}
          </Button>
        </DialogContent>
      </Dialog>
    </span>
  );
}

/** Small drawings of what the person sees in Safari, with the thing to press circled. */
function IosPicture({ step, t }: { step: number; t: Text }) {
  const ring = "rounded-full ring-2 ring-brand ring-offset-2 ring-offset-white animate-pulse";
  if (step === 0)
    return (
      <div aria-hidden className="ml-10 flex items-center justify-between rounded-2xl border bg-white px-3 py-2 text-[#007aff]">
        <ChevronLeftIcon className="size-5" />
        <ChevronRightIcon className="size-5 opacity-40" />
        <span className="flex flex-col items-center gap-0.5">
          <span className={cn("grid size-9 place-items-center", ring)}>
            <ShareIcon className="size-5" />
          </span>
          <span className="text-[11px] font-medium text-brand">{t.picShare}</span>
        </span>
        <BookOpenIcon className="size-5" />
        <span className="grid size-7 place-items-center rounded-full bg-[#007aff]/10">
          <EllipsisIcon className="size-5" />
        </span>
      </div>
    );
  if (step === 1)
    return (
      <div aria-hidden className="ml-10 grid overflow-hidden rounded-2xl border bg-white text-sm text-black">
        <span className="flex items-center justify-between px-3 py-2 opacity-50">
          {t.picCopy} <CopyIcon className="size-4" />
        </span>
        <span className="flex items-center justify-between border-y bg-brand/10 px-3 py-2.5 font-semibold">
          {t.picHome}
          <span className={cn("grid size-6 place-items-center rounded-md", ring)}>
            <SquarePlusIcon className="size-5" />
          </span>
        </span>
        <span className="flex items-center justify-between px-3 py-2 opacity-50">
          {t.picBookmark} <BookOpenIcon className="size-4" />
        </span>
      </div>
    );
  return (
    <div aria-hidden className="ml-10 grid gap-2 rounded-2xl border bg-white p-3 text-sm text-black">
      <span className="flex items-center justify-between gap-1 text-xs whitespace-nowrap">
        <span className="text-[#007aff]">{t.picCancel}</span>
        <span className="font-semibold">{t.picHome}</span>
        <span className={cn("px-2 py-0.5 font-semibold text-[#007aff]", ring)}>{t.picAdd}</span>
      </span>
      <span className="flex items-center gap-2 rounded-xl bg-page p-2">
        <AppIcon size={36} />
        <span className="font-medium">UiLearn</span>
      </span>
    </div>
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
