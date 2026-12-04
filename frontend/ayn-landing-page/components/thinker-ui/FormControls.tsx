"use client";
import { useEffect, useId, useRef } from "react";
import { useSpring } from "./useSpring";
import { GlassSelect } from "./GlassSelect";
import s from "./forms.module.css";
export function MaterialCheckbox({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}) {
  return (
    <label className={s.checkRow}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
      />
      <span>
        <strong>{label}</strong>
        {description && <small>{description}</small>}
      </span>
    </label>
  );
}
export function ChoiceCards({
  items,
  value,
  onChange,
  label,
}: {
  items: { id: string; label: string; description: string }[];
  value: string;
  onChange: (value: string) => void;
  label: string;
}) {
  const id = useId();
  return (
    <fieldset className={s.choices}>
      <legend>{label}</legend>
      {items.map((item) => (
        <label className={s.choice} key={item.id}>
          <input
            type="radio"
            name={id}
            checked={value === item.id}
            onChange={() => onChange(item.id)}
          />
          <span>
            <strong>{item.label}</strong>
            <small>{item.description}</small>
          </span>
        </label>
      ))}
    </fieldset>
  );
}
export function MaterialSlider({
  value,
  onChange,
  label,
  min = 0,
  max = 100,
  step = 1,
  unit = "",
}: {
  value: number;
  onChange: (value: number) => void;
  label: string;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const last = useRef(value);
  const stretch = useSpring(0, (x) => {
    input.current?.style.setProperty("--stretch", x.toFixed(2));
  }, { stiffness: 260, damping: 12 });
  const span = Math.max(1, max - min);
  return (
    <div className={s.field}>
      <div className={s.top}>
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>
          {value}
          {unit}
        </output>
      </div>
      <input
        ref={input}
        className={s.range}
        id={id}
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const next = e.target.valueAsNumber;
          // fast drags stretch the thumb along the track, then it springs back
          const kick = Math.min(Math.abs(next - last.current) / span, 0.2) * 90;
          last.current = next;
          stretch.jump(Math.min(14, stretch.value() + kick));
          stretch.set(0);
          onChange(next);
        }}
      />
    </div>
  );
}
export function QuantityStepper({
  value,
  onChange,
  label,
  min = 0,
  max = 10,
}: {
  value: number;
  onChange: (value: number) => void;
  label: string;
  min?: number;
  max?: number;
}) {
  const id = useId();
  const out = useRef<HTMLOutputElement>(null);
  const prev = useRef(value);
  const pop = useSpring(0, (x) => {
    const el = out.current;
    if (!el) return;
    el.style.transform = `translateY(${x * 9}px) scale(${1 + Math.abs(x) * 0.18})`;
  }, { stiffness: 420, damping: 15 });
  useEffect(() => {
    if (prev.current === value) return;
    // number drops in from the direction of change and settles with overshoot
    pop.jump(prev.current < value ? -1 : 1);
    prev.current = value;
    pop.set(0);
  }, [value, pop]);
  return (
    <div className={s.field}>
      <label htmlFor={id}>{label}</label>
      <div className={s.stepper}>
        <button
          type="button"
          aria-label={`Decrease ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          −
        </button>
        <output id={id} ref={out} aria-live="polite">
          {value}
        </output>
        <button
          type="button"
          aria-label={`Increase ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          +
        </button>
      </div>
    </div>
  );
}
export function MaterialSelect({
  value,
  onChange,
  label,
  items,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  items: { id: string; label: string }[];
}) {
  const id = useId();
  return (
    <div className={s.field}>
      <label htmlFor={id}>{label}</label>
      <GlassSelect
        id={id}
        ariaLabel={label}
        className={s.glassSelect}
        value={value}
        onChange={onChange}
        options={items.map((i) => ({ value: i.id, label: i.label }))}
      />
    </div>
  );
}
export function NoteField({
  value,
  onChange,
  label,
  maxLength = 240,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  maxLength?: number;
}) {
  const id = useId();
  return (
    <div className={s.field}>
      <label htmlFor={id}>{label}</label>
      <textarea
        className={s.textarea}
        id={id}
        value={value}
        maxLength={maxLength}
        aria-describedby={`${id}-count`}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Room for a thought…"
      />
      <small id={`${id}-count`}>
        {value.length} / {maxLength} characters
      </small>
    </div>
  );
}
export function TagPicker({
  items,
  value,
  onChange,
  label,
  max = 3,
}: {
  items: string[];
  value: string[];
  onChange: (value: string[]) => void;
  label: string;
  max?: number;
}) {
  return (
    <fieldset className={s.tags}>
      <legend>
        {label} <small>Choose up to {max}</small>
      </legend>
      {items.map((item) => (
        <button
          type="button"
          key={item}
          aria-pressed={value.includes(item)}
          disabled={!value.includes(item) && value.length >= max}
          onClick={() =>
            onChange(
              value.includes(item)
                ? value.filter((v) => v !== item)
                : [...value, item],
            )
          }
        >
          {value.includes(item) && <span aria-hidden="true">✓ </span>}
          {item}
        </button>
      ))}
    </fieldset>
  );
}
export function RatingControl({
  value,
  onChange,
  label,
  max = 5,
}: {
  value: number;
  onChange: (value: number) => void;
  label: string;
  max?: number;
}) {
  const id = useId();
  return (
    <fieldset className={s.rating}>
      <legend>{label}</legend>
      {Array.from({ length: max }, (_, i) => (
        <label key={i} title={`${i + 1} of ${max}`}>
          <input
            type="radio"
            name={id}
            checked={value === i + 1}
            onChange={() => onChange(i + 1)}
            aria-label={`${i + 1} of ${max}`}
          />
          <span aria-hidden="true" data-filled={value > i}>
            ★
          </span>
        </label>
      ))}
      <output aria-live="polite">
        {value ? `${value} of ${max}` : "Not rated"}
      </output>
    </fieldset>
  );
}
