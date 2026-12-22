"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, ApiError, type Booking, type LessonPlan, type Me } from "@/lib/api/client";
import type { LessonPlanContent } from "@/lib/api/client";
import { bookingLessonView, SAMPLE_PLAN_LESSON, tutorView, withPlan, type LessonView, type TutorLessonView } from "@/lib/live-lessons";
import { DeviceCheck } from "./device-check";
import { LiveRoom, RoomClosed } from "./live-room";
import { TutorRoom } from "./tutor-room";

/**
 * Real lessons (UUID in the URL): the lesson and its plan come from the API in the browser (the session cookie is
 * httpOnly and first-party through the /api/v1 rewrite). The student gets only the shared-screen part of the plan.
 */
function useBooking(id: string, lang: Locale) {
  const [state, setState] = useState<{ booking: Booking; me: Me; plan: LessonPlan | null } | { error: string } | null>(null);
  useEffect(() => {
    let off = false;
    Promise.all([api<Booking>(`/bookings/${id}`), api<Me>("/me"), api<{ plan: LessonPlan | null }>(`/bookings/${id}/plan`)])
      .then(([booking, me, { plan }]) => !off && setState({ booking, me, plan }))
      .catch((err) => !off && setState({ error: err instanceof ApiError ? err.code : "network" }));
    return () => {
      off = true;
    };
  }, [id, lang]);
  return state;
}

const Dark = () => <div className="fixed inset-0 bg-[#121118]" />;

export function RealStudentRoom(props: { id: string; lang: Locale; t: Dictionary["app"]["room"]; langLabel: string; complaint: Dictionary["app"]["lessons"]["complaint"] }) {
  const { id, lang } = props;
  const router = useRouter();
  const s = useBooking(id, lang);
  const wrongSide = s && "booking" in s && s.booking.myRole === "tutor";
  useEffect(() => {
    if (wrongSide) router.replace(href(lang, `/tutor/room/${id}`));
  }, [wrongSide, router, lang, id]);
  if (!s || wrongSide) return <Dark />;
  if ("error" in s) return <RoomClosed error={s.error} params={{}} lang={lang} backHref={href(lang, "/app/lessons")} />;
  const lesson: LessonView = withPlan(bookingLessonView(s.booking, lang), s.plan);
  return (
    <LiveRoom
      lesson={lesson}
      t={props.t}
      lang={lang}
      langLabel={props.langLabel}
      leaveHref={href(lang, "/app/lessons")}
      checkHref={href(lang, `/app/room/${id}/check`)}
      live={{ bookingId: id, recording: s.booking.recording }}
      complaint={props.complaint}
      endHref={href(lang, `/app/lessons/${id}/rate`)}
      selfName={s.me.displayName}
    />
  );
}

export function RealTutorRoom(props: {
  id: string;
  lang: Locale;
  t: Dictionary["app"]["tutorRoom"];
  controls: Dictionary["app"]["room"]["controls"];
  demoAction: string;
  langLabel: string;
}) {
  const { id, lang } = props;
  const router = useRouter();
  const s = useBooking(id, lang);
  // The lesson picked inside the call replaces the one loaded with the page.
  const [picked, setPicked] = useState<{ booking: Booking; plan: LessonPlan } | null>(null);
  const wrongSide = s && "booking" in s && s.booking.myRole === "student";
  useEffect(() => {
    if (wrongSide) router.replace(href(lang, `/app/room/${id}/check`));
  }, [wrongSide, router, lang, id]);
  if (!s || wrongSide) return <Dark />;
  if ("error" in s) return <RoomClosed error={s.error} params={{}} lang={lang} backHref={href(lang, "/app/lessons")} />;
  const { booking, plan } = picked ?? s;
  const c = plan?.content;
  const lesson: TutorLessonView = {
    ...withPlan(bookingLessonView(booking, lang), plan),
    // No plan picked → the room shows "no plan" in the stage panel.
    stages: c?.stages ?? [],
    checklist: c?.checklist ?? [],
    homework: c?.homework ?? [],
    // The quick games are the same for every lesson for now (they use the lesson's words).
    games: tutorView(SAMPLE_PLAN_LESSON, lang).games,
    grammar: (c as LessonPlanContent | undefined)?.grammar ?? null,
    exercises: (c as LessonPlanContent | undefined)?.exercises ?? [],
    tutor: { id: s.me.id, name: s.me.displayName },
    // Student profiles (level, goal, typical mistakes) are not in the API yet: only the name is known.
    student: { name: s.booking.counterpart.displayName, level: "", goal: "", mistakes: [], typical: [] },
  };
  return (
    <TutorRoom
      lesson={lesson}
      t={props.t}
      controls={props.controls}
      demoAction={props.demoAction}
      lang={lang}
      langLabel={props.langLabel}
      afterHref={href(lang, `/tutor/lessons/${id}/after`)}
      onLesson={(booking, plan) => setPicked({ booking, plan })}
      live={{ bookingId: id, recording: s.booking.recording }}
    />
  );
}

export function RealDeviceCheck(props: { id: string; lang: Locale; t: Dictionary["app"]["check"] }) {
  const { id, lang } = props;
  const s = useBooking(id, lang);
  if (!s) return <div className="min-h-dvh bg-page" />;
  if ("error" in s) return <RoomClosed error={s.error} params={{}} lang={lang} backHref={href(lang, "/app/lessons")} />;
  return (
    <DeviceCheck
      lesson={withPlan(bookingLessonView(s.booking, lang), s.plan)}
      t={props.t}
      roomHref={href(lang, `/app/room/${id}`)}
      backHref={href(lang, "/app/lessons")}
      live={{ bookingId: id, recording: s.booking.recording, lang }}
    />
  );
}
