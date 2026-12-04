"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { FormError, FormSuccess } from "./fields";
import { PHONE_KEY } from "./signup-form";

const LENGTH = 6;
const RESEND_SECONDS = 45;

export function CodeForm({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const a = dict.auth;
  const router = useRouter();
  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(""));
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from this tab's storage
    setPhone(sessionStorage.getItem(PHONE_KEY) ?? "");
    inputs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  function setDigit(i: number, raw: string) {
    const value = raw.replace(/\D/g, "");
    if (value.length > 1) {
      // Pasted the whole code.
      const next = value.slice(0, LENGTH).split("");
      setDigits([...next, ...Array(LENGTH - next.length).fill("")]);
      inputs.current[Math.min(next.length, LENGTH - 1)]?.focus();
      return;
    }
    setDigits((d) => d.map((x, j) => (j === i ? value : x)));
    if (value && i < LENGTH - 1) inputs.current[i + 1]?.focus();
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (digits.some((d) => !d)) {
      setError(a.codeInvalid);
      return;
    }
    setError(null);
    setDone(a.codeDone);
    // Demo: no real accounts yet — go straight to the student cabinet.
    setTimeout(() => router.push(href(lang, "/app")), 900);
  }

  const mmss = `0:${String(seconds).padStart(2, "0")}`;

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {phone && <p className="-mt-3 font-medium">{phone}</p>}
      <div className="grid grid-cols-6 gap-2">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              inputs.current[i] = el;
            }}
            value={d}
            onChange={(e) => setDigit(i, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !d && i > 0) inputs.current[i - 1]?.focus();
            }}
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            maxLength={LENGTH}
            aria-label={`${i + 1}`}
            className="aspect-square w-full min-w-0 rounded-xl border-2 bg-background text-center text-xl font-semibold outline-none focus:border-brand"
          />
        ))}
      </div>

      <FormError message={error} />
      <FormSuccess message={done} />

      <Button type="submit" size="xl" className="w-full">
        {a.codeConfirm}
      </Button>

      <div className="flex items-center justify-between text-sm">
        {seconds > 0 ? (
          <span className="text-muted-foreground">
            {a.codeResendIn} {mmss}
          </span>
        ) : (
          <button type="button" onClick={() => setSeconds(RESEND_SECONDS)} className="font-medium text-brand hover:underline">
            {a.codeResend}
          </button>
        )}
        <Link href={href(lang, "/signup")} className="font-medium text-brand hover:underline">
          {a.codeChangeNumber}
        </Link>
      </div>
    </form>
  );
}
