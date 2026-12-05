"use client";
import { useId, useRef } from "react";
import { useSpring } from "./useSpring";
import styles from "./switch.module.css";

const TRAVEL = 15; // px between off and on

export function MaterialSwitch({
  checked,
  onChange,
  label = "Material mode",
  description,
  showLabel = false,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  showLabel?: boolean;
}) {
  const descriptionId = useId();
  const thumb = useRef<HTMLSpanElement>(null);
  const drag = useRef<{ startX: number; from: number; moved: boolean; id: number } | null>(null);
  const pressed = useRef(false);

  const spring = useSpring(checked ? TRAVEL : 0, (x, v) => {
    const el = thumb.current;
    if (!el) return;
    const stretch = Math.min(Math.abs(v) / 90, 1) * 10 + (pressed.current ? 6 : 0);
    // the thumb grows toward its direction of travel and squashes slightly in height
    el.style.width = `${46 + stretch}px`;
    el.style.height = `${32 - stretch * 0.18}px`;
    el.style.transform = `translateX(${x - (v > 0 ? 0 : stretch)}px)`;
  }, { stiffness: 380, damping: 16 });

  // keep thumb in sync when `checked` changes from outside (keyboard, parent state)
  const prev = useRef(checked);
  if (prev.current !== checked) { prev.current = checked; if (!drag.current) queueMicrotask(() => spring.set(checked ? TRAVEL : 0)); }

  const finish = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current; drag.current = null; pressed.current = false;
    if (!d) return;
    if (d.moved) {
      const next = spring.value() > TRAVEL / 2;
      spring.set(next ? TRAVEL : 0);
      if (next !== checked) onChange(next);
    } else {
      spring.set(!checked ? TRAVEL : 0);
      onChange(!checked);
    }
    try { e.currentTarget.releasePointerCapture(d.id); } catch {}
  };

  return (
    <span className={styles.control}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        aria-describedby={description ? descriptionId : undefined}
        className={styles.switch}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { startX: e.clientX, from: spring.value(), moved: false, id: e.pointerId };
          pressed.current = true; spring.set(spring.value());
        }}
        onPointerMove={(e) => {
          const d = drag.current; if (!d) return;
          const dx = e.clientX - d.startX;
          if (!d.moved && Math.abs(dx) > 3) d.moved = true;
          if (d.moved) spring.jump(Math.max(-3, Math.min(TRAVEL + 3, d.from + dx)));
        }}
        onPointerUp={finish}
        onPointerCancel={(e) => { drag.current = null; pressed.current = false; spring.set(checked ? TRAVEL : 0); void e; }}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") { e.preventDefault(); spring.set(!checked ? TRAVEL : 0); onChange(!checked); }
        }}
        onClick={(e) => e.preventDefault()}
      >
        <span ref={thumb} className={styles.thumb} />
      </button>
      {showLabel && <span className={styles.label}>{label}</span>}
      {description && (
        <span id={descriptionId} className={styles.description}>
          {description}
        </span>
      )}
    </span>
  );
}
