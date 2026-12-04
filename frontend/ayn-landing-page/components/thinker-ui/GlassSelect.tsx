'use client';
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import s from './glass-select.module.css';

export type GlassOption = { value: string; label: string };

/** A listbox that replaces the native select popup: rounded glass trigger and menu, keyboard and type-ahead. */
export function GlassSelect({
  value,
  onChange,
  options,
  ariaLabel,
  className,
  id,
}: {
  value: string;
  onChange: (value: string) => void;
  options: GlassOption[];
  ariaLabel: string;
  className?: string;
  id?: string;
}) {
  const uid = useId();
  const listId = `${uid}-list`;
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: '', at: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState<{ left: number; top: number; width: number; up: boolean; max: number } | null>(null);
  const selected = Math.max(0, options.findIndex((o) => o.value === value));

  const place = useCallback(() => {
    const el = trigger.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const want = Math.min(options.length * 44 + 16, 320);
    const below = window.innerHeight - r.bottom - 12;
    const up = below < Math.min(want, 180) && r.top > below;
    const max = Math.max(120, Math.min(want, (up ? r.top : below) - 8));
    const width = Math.max(r.width, 180);
    const left = Math.min(Math.max(8, r.left), window.innerWidth - width - 8);
    setPos({ left, top: up ? r.top - 8 : r.bottom + 8, width, up, max });
  }, [options.length]);

  function show() {
    setActive(selected);
    place();
    setOpen(true);
  }
  function close(refocus = true) {
    setOpen(false);
    if (refocus) trigger.current?.focus();
  }
  function choose(i: number) {
    const o = options[i];
    if (o) onChange(o.value);
    close();
  }

  useLayoutEffect(() => {
    if (open) menu.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const row = menu.current?.children[active] as HTMLElement | undefined;
    row?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      const t = e.target as Node;
      if (menu.current?.contains(t) || trigger.current?.contains(t)) return;
      setOpen(false);
    };
    const move = () => place();
    window.addEventListener('pointerdown', away, true);
    window.addEventListener('resize', move);
    window.addEventListener('scroll', move, true);
    return () => {
      window.removeEventListener('pointerdown', away, true);
      window.removeEventListener('resize', move);
      window.removeEventListener('scroll', move, true);
    };
  }, [open, place]);

  function onTriggerKey(e: React.KeyboardEvent) {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
      e.preventDefault();
      show();
    }
  }
  function onMenuKey(e: React.KeyboardEvent) {
    const last = options.length - 1;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(last, a + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
    else if (e.key === 'End') { e.preventDefault(); setActive(last); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(active); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
    else if (e.key === 'Tab') { setOpen(false); }
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const now = Date.now();
      const t = typed.current;
      t.text = now - t.at > 700 ? e.key.toLowerCase() : t.text + e.key.toLowerCase();
      t.at = now;
      const from = t.text.length === 1 ? active + 1 : active;
      const order = [...options.keys()].map((_, i) => (from + i) % options.length);
      const hit = order.find((i) => options[i].label.toLowerCase().startsWith(t.text));
      if (hit !== undefined) setActive(hit);
    }
  }

  return (
    <>
      <button
        ref={trigger}
        id={id}
        type="button"
        className={`${s.trigger} ${className ?? ''}`}
        role="combobox"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => (open ? close(false) : show())}
        onKeyDown={onTriggerKey}
      >
        <span className={s.value}>{options[selected]?.label}</span>
        <svg className={s.chevron} width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 5.2 7 9l4-3.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && pos && typeof document !== 'undefined' &&
        createPortal(
          <ul
            ref={menu}
            id={listId}
            role="listbox"
            tabIndex={-1}
            aria-label={ariaLabel}
            aria-activedescendant={`${uid}-o${active}`}
            className={s.menu}
            data-up={pos.up}
            style={{ left: pos.left, top: pos.top, minWidth: pos.width, maxHeight: pos.max, transform: pos.up ? 'translateY(-100%)' : undefined }}
            onKeyDown={onMenuKey}
            onBlur={(e) => { if (!menu.current?.contains(e.relatedTarget as Node) && e.relatedTarget !== trigger.current) setOpen(false); }}
          >
            {options.map((o, i) => (
              <li
                key={o.value}
                id={`${uid}-o${i}`}
                role="option"
                aria-selected={i === selected}
                data-active={i === active}
                className={s.option}
                onPointerEnter={() => setActive(i)}
                onClick={() => choose(i)}
              >
                <span>{o.label}</span>
                {i === selected && <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="m3 7.4 2.7 2.7L11 4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>}
              </li>
            ))}
          </ul>,
          document.body,
        )}
    </>
  );
}
