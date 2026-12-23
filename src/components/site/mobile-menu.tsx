"use client";

import { useState } from "react";
import Link from "next/link";
import { MenuIcon } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { Dictionary } from "@/i18n/ru";
import { InstallButton } from "./install-app";
import { cn } from "@/lib/utils";

type NavLink = { href: string; label: string };

export function MobileMenu({
  links,
  title,
  install,
  login,
  start,
}: {
  links: NavLink[];
  title: string;
  install: Dictionary["install"];
  /** Absent when already signed in. */
  login?: NavLink;
  start: NavLink;
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon-lg" className="relative after:absolute after:-inset-1 after:content-[''] xl:hidden" aria-label={title} />}
      >
        <MenuIcon className="size-5" />
      </SheetTrigger>
      <SheetContent side="right" className="w-80">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col px-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={close}
              className="rounded-lg px-3 py-3 text-base hover:bg-muted"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-2 p-4">
          <InstallButton t={install} look="menu" />
          {login && (
            <Link href={login.href} onClick={close} className={cn(buttonVariants({ variant: "outline", size: "xl" }))}>
              {login.label}
            </Link>
          )}
          <Link href={start.href} onClick={close} className={cn(buttonVariants({ size: "xl" }))}>
            {start.label}
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
