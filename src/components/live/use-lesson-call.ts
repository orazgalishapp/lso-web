"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  DisconnectReason,
  Room,
  RoomEvent,
  Track,
  type LocalVideoTrack,
  type RemoteParticipant,
  type RemoteTrack,
  type RemoteVideoTrack,
} from "livekit-client";
import { api, ApiError, type LessonTicket } from "@/lib/api/client";
import type { Answer, Round } from "@/lib/lesson-games";
import type { BoardItem, BoardOp } from "./whiteboard";
import type { DeckCard, DeckSlot } from "./plan-board";


/** Everything that travels between the two screens besides video and sound (LiveKit data messages, topic "lesson"). */
export type CallMsg =
  /** The slide travels with its text, so the student's screen is right even if the tutor changed the plan. */
  | { type: "slide"; index: number | null; slide?: { title: string; lines: string[] }; total?: number }
  | { type: "stage"; index: number }
  /** The lesson on the board: where the cards sit, a card's text (sent when the tutor first reaches it), the current card. */
  | { type: "deck"; slots: DeckSlot[] }
  | { type: "deck:card"; card: DeckCard }
  | { type: "deck:at"; id: string | null }
  /** The tutor picked another lesson during the call: the new title for the student's top bar. */
  | { type: "topic"; topic: string }
  | { type: "chat"; text: string }
  | { type: "vocab"; words: { en: string; tr: string }[] }
  /** A game round, sent whole (with its answer), so the student's screen needs nothing else. */
  | { type: "game:start"; round: Round }
  | { type: "game:answer"; answer: Answer }
  | { type: "game:stop" }
  /** I changed my answer about recording: the other screen updates without asking the API. */
  | { type: "consent"; granted: boolean }
  /** The whiteboard: shown or hidden (`n` = which board of the lesson), a change, the line being drawn right now. */
  | { type: "board"; open: boolean; n: number }
  | { type: "board:op"; op: BoardOp }
  | { type: "board:live"; item: BoardItem | null }
  /** The tutor pressed «Завершить урок»: the student's screen goes to the end screen (the API also closes the room). */
  | { type: "end" };

/** "ended": the room was closed by the server (the tutor ended the lesson). */
export type CallStatus = "connecting" | "connected" | "reconnecting" | "closed" | "ended" | "error";

export type LessonCall = {
  status: CallStatus;
  /** API error code when status is "error" (e.g. room_not_open, unauthenticated). */
  error: string | null;
  /** Room open/close times when the room is not open yet. */
  errorParams: Record<string, unknown>;
  other: { identity: string; name: string; role: string } | null;
  otherVideo: RemoteVideoTrack | null;
  otherScreen: RemoteVideoTrack | null;
  otherSpeaking: boolean;
  otherMicOn: boolean;
  localVideo: LocalVideoTrack | null;
  localScreen: LocalVideoTrack | null;
  /** LiveKit says the room is being recorded (server-side, only with both consents). */
  recording: boolean;
  send: (msg: CallMsg) => void;
  setMic: (on: boolean) => Promise<void>;
  setCam: (on: boolean) => Promise<boolean>;
  setScreen: (on: boolean) => Promise<boolean>;
  leave: () => Promise<void>;
};

const enc = new TextEncoder();
const dec = new TextDecoder();

/**
 * Connects this page to the lesson's video room: asks the API for a pass (POST /bookings/{id}/join),
 * joins LiveKit, publishes camera and microphone, and reports the other person's video, voice and messages.
 * `bookingId = null` → does nothing (demo lessons).
 */
export function useLessonCall(
  bookingId: string | null,
  initial: { mic: boolean; cam: boolean },
  onMessage: (msg: CallMsg) => void,
): LessonCall {
  const roomRef = useRef<Room | null>(null);
  const onMessageRef = useRef(onMessage);
  const initialRef = useRef(initial);
  useEffect(() => {
    onMessageRef.current = onMessage;
  });

  const [status, setStatus] = useState<CallStatus>("connecting");
  const [error, setError] = useState<string | null>(null);
  const [errorParams, setErrorParams] = useState<Record<string, unknown>>({});
  const [other, setOther] = useState<LessonCall["other"]>(null);
  const [otherVideo, setOtherVideo] = useState<RemoteVideoTrack | null>(null);
  const [otherScreen, setOtherScreen] = useState<RemoteVideoTrack | null>(null);
  const [otherSpeaking, setOtherSpeaking] = useState(false);
  const [otherMicOn, setOtherMicOn] = useState(false);
  const [localVideo, setLocalVideo] = useState<LocalVideoTrack | null>(null);
  const [localScreen, setLocalScreen] = useState<LocalVideoTrack | null>(null);
  const [recording, setRecording] = useState(false);

  useEffect(() => {
    if (!bookingId) return;
    let cancelled = false;
    const room = new Room({ adaptiveStream: true, dynacast: true });
    roomRef.current = room;
    const audio = new Map<string, HTMLMediaElement>();

    /** Re-reads the other person's state from the room (simpler than tracking every event separately). */
    const refresh = () => {
      const p: RemoteParticipant | undefined = [...room.remoteParticipants.values()][0];
      if (!p) {
        setOther(null);
        setOtherVideo(null);
        setOtherScreen(null);
        setOtherSpeaking(false);
        setOtherMicOn(false);
        return;
      }
      setOther({ identity: p.identity, name: p.name ?? "", role: p.attributes?.role ?? "" });
      const cam = p.getTrackPublication(Track.Source.Camera);
      const screen = p.getTrackPublication(Track.Source.ScreenShare);
      const mic = p.getTrackPublication(Track.Source.Microphone);
      setOtherVideo(cam && !cam.isMuted ? ((cam.videoTrack as RemoteVideoTrack | undefined) ?? null) : null);
      setOtherScreen(screen && !screen.isMuted ? ((screen.videoTrack as RemoteVideoTrack | undefined) ?? null) : null);
      setOtherMicOn(Boolean(mic && !mic.isMuted));
      setOtherSpeaking(p.isSpeaking);
    };
    const refreshLocal = () => {
      setLocalVideo((room.localParticipant.getTrackPublication(Track.Source.Camera)?.videoTrack as LocalVideoTrack | undefined) ?? null);
      setLocalScreen((room.localParticipant.getTrackPublication(Track.Source.ScreenShare)?.videoTrack as LocalVideoTrack | undefined) ?? null);
    };

    room
      .on(RoomEvent.TrackSubscribed, (track: RemoteTrack) => {
        // Sound plays through hidden <audio> elements.
        if (track.kind === Track.Kind.Audio) {
          const el = track.attach();
          audio.set(track.sid ?? String(audio.size), el);
          document.body.appendChild(el);
        }
        refresh();
      })
      .on(RoomEvent.TrackUnsubscribed, (track: RemoteTrack) => {
        track.detach().forEach((el) => el.remove());
        refresh();
      })
      .on(RoomEvent.TrackMuted, refresh)
      .on(RoomEvent.TrackUnmuted, refresh)
      .on(RoomEvent.TrackPublished, refresh)
      .on(RoomEvent.TrackUnpublished, refresh)
      .on(RoomEvent.ParticipantConnected, refresh)
      .on(RoomEvent.ParticipantDisconnected, refresh)
      .on(RoomEvent.ActiveSpeakersChanged, refresh)
      .on(RoomEvent.LocalTrackPublished, refreshLocal)
      .on(RoomEvent.LocalTrackUnpublished, refreshLocal)
      .on(RoomEvent.DataReceived, (payload: Uint8Array, _p?: RemoteParticipant, _k?: unknown, topic?: string) => {
        if (topic !== "lesson") return;
        try {
          onMessageRef.current(JSON.parse(dec.decode(payload)) as CallMsg);
        } catch {
          /* a message from a newer version of the page: ignore */
        }
      })
      .on(RoomEvent.RecordingStatusChanged, (on: boolean) => setRecording(on))
      .on(RoomEvent.Reconnecting, () => setStatus("reconnecting"))
      .on(RoomEvent.Reconnected, () => setStatus("connected"))
      .on(RoomEvent.Disconnected, (reason?: DisconnectReason) => !cancelled && setStatus(reason === DisconnectReason.ROOM_DELETED ? "ended" : "closed"));

    (async () => {
      try {
        const ticket = await api<LessonTicket>(`/bookings/${bookingId}/join`, { body: {} });
        if (cancelled) return;
        await room.connect(ticket.serverUrl, ticket.token);
        if (cancelled) return room.disconnect();
        setStatus("connected");
        setRecording(room.isRecording);
        refresh();
        // Devices may be refused or busy; the lesson goes on without them.
        await room.localParticipant.setMicrophoneEnabled(initialRef.current.mic).catch(() => undefined);
        await room.localParticipant.setCameraEnabled(initialRef.current.cam).catch(() => undefined);
        refreshLocal();
      } catch (err) {
        if (cancelled) return;
        setStatus("error");
        setError(err instanceof ApiError ? err.code : "connect_failed");
        setErrorParams(err instanceof ApiError ? err.params : {});
      }
    })();

    return () => {
      cancelled = true;
      audio.forEach((el) => el.remove());
      room.disconnect();
      roomRef.current = null;
    };
  }, [bookingId]);

  const send = useCallback((msg: CallMsg) => {
    const room = roomRef.current;
    if (!room || room.state !== "connected") return;
    room.localParticipant.publishData(enc.encode(JSON.stringify(msg)), { reliable: true, topic: "lesson" }).catch(() => undefined);
  }, []);

  const setMic = useCallback(async (on: boolean) => {
    await roomRef.current?.localParticipant.setMicrophoneEnabled(on).catch(() => undefined);
  }, []);

  const setCam = useCallback(async (on: boolean) => {
    const room = roomRef.current;
    if (!room) return false;
    try {
      await room.localParticipant.setCameraEnabled(on);
      setLocalVideo(on ? ((room.localParticipant.getTrackPublication(Track.Source.Camera)?.videoTrack as LocalVideoTrack | undefined) ?? null) : null);
      return true;
    } catch {
      return false;
    }
  }, []);

  const setScreen = useCallback(async (on: boolean) => {
    const room = roomRef.current;
    if (!room) return false;
    try {
      await room.localParticipant.setScreenShareEnabled(on);
      setLocalScreen(on ? ((room.localParticipant.getTrackPublication(Track.Source.ScreenShare)?.videoTrack as LocalVideoTrack | undefined) ?? null) : null);
      return true;
    } catch {
      return false;
    }
  }, []);

  const leave = useCallback(async () => {
    await roomRef.current?.disconnect();
  }, []);

  return { status, error, errorParams, other, otherVideo, otherScreen, otherSpeaking, otherMicOn, localVideo, localScreen, recording, send, setMic, setCam, setScreen, leave };
}
