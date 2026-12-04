"use client";
import { useId } from "react";
import styles from "./dock.module.css";

export type DockItem = { id: string; label: string; icon: React.ReactNode };
export function MaterialDock({
  items,
  value,
  onChange,
  label = "Preview navigation",
}: {
  items: DockItem[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
}) {
  const labelId = useId();
  return (
    <div className={styles.wrap}>
      <div
        className={styles.dock}
        data-lens
        data-lens-bevel="18"
        data-lens-scale="22"
        role="group"
        aria-label={label}
        aria-describedby={labelId}
      >
        {items.map((item) => (
          <button
            type="button"
            key={item.id}
            aria-label={item.label}
            aria-pressed={value === item.id}
            onClick={() => onChange(item.id)}
            className={styles.item}
          >
            <span aria-hidden="true" className={styles.icon}>
              {item.icon}
            </span>
            <span className={styles.tooltip}>{item.label}</span>
          </button>
        ))}
      </div>
      <p id={labelId} className={styles.label} aria-live="polite">
        {items.find((item) => item.id === value)?.label ??
          "Choose a destination"}
      </p>
    </div>
  );
}
