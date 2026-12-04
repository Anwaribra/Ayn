"use client";
import { useRef, useState } from "react";
import { useSpring } from "./useSpring";
import styles from "./hold-confirm.module.css";

/**
 * Press and hold to confirm. The fill follows your finger with inertia: it
 * speeds up while held, and drains with the same weight when you let go early.
 * Space and Enter work too. The action fires once, when the fill is full.
 */
export function HoldToConfirm({
  onConfirm,
  children = "Hold to confirm",
  doneLabel = "Confirmed",
  holdMs = 1100,
  resetMs = 2200,
  disabled = false,
}: {
  onConfirm: () => void;
  children?: React.ReactNode;
  doneLabel?: string;
  /** About how long a steady hold takes to fill the button. */
  holdMs?: number;
  /** Time before the button arms again after confirming. 0 keeps it confirmed. */
  resetMs?: number;
  disabled?: boolean;
}) {
  const fill = useRef<HTMLSpanElement>(null);
  const root = useRef<HTMLButtonElement>(null);
  const done = useRef(false);
  const [confirmed, setConfirmed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const holding = useRef(false);
  // A critically damped spring reaches ~97% in about five time constants.
  const w = 5 / Math.max(holdMs / 1000, 0.3);

  const spring = useSpring(0, (x) => {
    fill.current?.style.setProperty("--fill", String(Math.max(0, Math.min(x, 1))));
    root.current?.style.setProperty("--press", String(Math.max(0, Math.min(x, 1))));
    if (x >= 0.97 && !done.current && holding.current) {
      done.current = true;
      setConfirmed(true);
      spring.jump(1);
      onConfirm();
      if (resetMs > 0) timer.current = setTimeout(() => { done.current = false; setConfirmed(false); spring.set(0); }, resetMs);
    }
  }, { stiffness: w * w, damping: 2 * w, precision: 0.002 });

  const start = () => { if (disabled || done.current) return; holding.current = true; spring.set(1); };
  const stop = () => { holding.current = false; if (!done.current) spring.set(0); };

  return (
    <button
      ref={root}
      type="button"
      className={styles.button}
      data-confirmed={confirmed || undefined}
      disabled={disabled}
      aria-live="polite"
      onPointerDown={(e) => { e.currentTarget.setPointerCapture?.(e.pointerId); start(); }}
      onPointerUp={stop}
      onPointerCancel={stop}
      onLostPointerCapture={stop}
      onKeyDown={(e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); start(); } }}
      onKeyUp={(e) => { if (e.key === " " || e.key === "Enter") stop(); }}
      onBlur={stop}
      onContextMenu={(e) => e.preventDefault()}
    >
      <span ref={fill} className={styles.fill} aria-hidden="true" />
      <span className={styles.label}>
        <svg className={styles.check} viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <span className={styles.text}>{confirmed ? doneLabel : children}</span>
      </span>
    </button>
  );
}
