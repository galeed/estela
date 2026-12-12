import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FieldControls } from "@/components/field-controls";
import { ParticleField } from "@/components/particle-field";
import type { FieldEngineApi } from "@/lib/field-engine";
import {
  DEFAULT_SETTINGS,
  STORAGE_KEY,
  resolveField,
  sanitizeSettings,
  type FieldSettings,
} from "@/lib/field-presets";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [settings, setSettings] = useState<FieldSettings>(DEFAULT_SETTINGS);
  const [open, setOpen] = useState(true);
  const [flash, setFlash] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const engineRef = useRef<FieldEngineApi | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSettings(sanitizeSettings(JSON.parse(raw)));
    } catch {
      /* keep defaults */
    }
    setHydrated(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings, hydrated]);

  const field = useMemo(() => resolveField(settings, reduced), [settings, reduced]);

  const patch = useCallback((next: Partial<FieldSettings>) => {
    setSettings((prev) => ({ ...prev, ...next }));
  }, []);

  const reset = useCallback(() => {
    engineRef.current?.reset();
  }, []);

  const capture = useCallback(async () => {
    const engine = engineRef.current;
    if (!engine || capturing) return;
    setCapturing(true);
    try {
      const blob = await engine.capture();
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const now = new Date();
      const p = (n: number) => String(n).padStart(2, "0");
      a.href = url;
      a.download = `estela-${now.getFullYear()}${p(now.getMonth() + 1)}${p(now.getDate())}-${p(now.getHours())}${p(now.getMinutes())}${p(now.getSeconds())}.png`;
      a.click();
      URL.revokeObjectURL(url);
      setFlash(true);
      window.setTimeout(() => setFlash(false), 220);
    } finally {
      setCapturing(false);
    }
  }, [capturing]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target;
      if (target instanceof HTMLElement) {
        const tag = target.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable) return;
      }
      if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        reset();
      } else if (e.key === "c" || e.key === "C") {
        e.preventDefault();
        void capture();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [capture, reset]);

  return (
    <main className="stage">
      <div className="viewport">
        <ParticleField field={field} engineRef={engineRef} />
        <div className={flash ? "shutter is-on" : "shutter"} aria-hidden="true" />
      </div>
      <FieldControls
        settings={settings}
        open={open}
        onToggle={() => setOpen((v) => !v)}
        onChange={patch}
        onReset={reset}
        onCapture={() => void capture()}
        capturing={capturing}
      />
    </main>
  );
}
