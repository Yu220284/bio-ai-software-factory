"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Lang } from "@/lib/copy";

type MicCopy = {
  mic: string;
  micStop: string;
  micListening: string;
  micWorking: string;
  micDenied: string;
  micMissing: string;
  micUnconfigured: string;
  micFailed: string;
  micEmpty: string;
};

export function DictateButton({
  lang,
  copy,
  tone,
  onText,
}: {
  lang: Lang;
  copy: MicCopy;
  tone: "light" | "dark";
  onText: (text: string) => void;
}) {
  const [phase, setPhase] = useState<"idle" | "recording" | "sending">("idle");
  const [notice, setNotice] = useState("");
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);

  async function toggle() {
    if (phase === "sending") return;
    if (phase === "recording") {
      recorder.current?.stop();
      return;
    }
    setNotice("");
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setNotice(copy.micMissing);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferred = MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : "";
      const media = preferred
        ? new MediaRecorder(stream, { mimeType: preferred })
        : new MediaRecorder(stream);
      chunks.current = [];
      media.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.current.push(event.data);
      };
      media.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(chunks.current, { type: media.mimeType || "audio/webm" });
        void send(blob);
      };
      recorder.current = media;
      media.start();
      setPhase("recording");
    } catch {
      setNotice(copy.micDenied);
      setPhase("idle");
    }
  }

  async function send(blob: Blob) {
    setPhase("sending");
    try {
      const body = new FormData();
      body.set("audio", blob, "dictation.webm");
      body.set("lang", lang);
      const response = await fetch("/api/transcribe", { method: "POST", body });
      const data = (await response.json()) as { text?: unknown; error?: unknown };
      if (response.status === 503 || data.error === "unconfigured") {
        setNotice(copy.micUnconfigured);
        return;
      }
      if (!response.ok) {
        setNotice(copy.micFailed);
        return;
      }
      const text = typeof data.text === "string" ? data.text.trim() : "";
      if (!text) {
        setNotice(copy.micEmpty);
        return;
      }
      onText(text);
      setNotice("");
    } catch {
      setNotice(copy.micFailed);
    } finally {
      setPhase("idle");
    }
  }

  const label =
    phase === "recording" ? copy.micStop : phase === "sending" ? copy.micWorking : copy.mic;
  const status = phase === "recording" ? copy.micListening : notice;

  return (
    <div className="mt-2 flex flex-wrap items-center gap-3">
      <Button
        type="button"
        size="sm"
        variant={tone === "dark" ? "outlineLight" : "outline"}
        aria-pressed={phase === "recording"}
        disabled={phase === "sending"}
        onClick={() => void toggle()}
      >
        {label}
      </Button>
      {status ? (
        <p className={tone === "dark" ? "text-xs text-cream-dim" : "text-xs text-muted"} role="status">
          {status}
        </p>
      ) : null}
    </div>
  );
}
