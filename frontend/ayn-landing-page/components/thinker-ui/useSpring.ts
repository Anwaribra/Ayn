"use client";
import { useCallback, useEffect, useRef } from "react";

type Opts = { stiffness?: number; damping?: number; mass?: number; precision?: number };

/** Minimal spring. Returns set(target), jump(value) and a ref of the current value. onFrame gets (value, velocity). */
export function useSpring(initial: number, onFrame: (value: number, velocity: number) => void, opts: Opts = {}) {
  const { stiffness = 320, damping = 17, mass = 1, precision = 0.01 } = opts;
  const s = useRef({ x: initial, v: 0, target: initial, raf: 0, last: 0 });
  const cb = useRef(onFrame);
  cb.current = onFrame;

  const reduce = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const tick = useCallback(
    (t: number) => {
      const st = s.current;
      const dt = Math.min((t - st.last) / 1000 || 0.016, 0.032);
      st.last = t;
      const a = (-stiffness * (st.x - st.target) - damping * st.v) / mass;
      st.v += a * dt;
      st.x += st.v * dt;
      cb.current(st.x, st.v);
      if (Math.abs(st.x - st.target) < precision && Math.abs(st.v) < precision) {
        st.x = st.target; st.v = 0; cb.current(st.x, 0); st.raf = 0;
      } else st.raf = requestAnimationFrame(tick);
    },
    [stiffness, damping, mass, precision],
  );

  const set = useCallback(
    (target: number) => {
      const st = s.current;
      st.target = target;
      if (reduce()) { st.x = target; st.v = 0; cb.current(target, 0); return; }
      if (!st.raf) { st.last = performance.now(); st.raf = requestAnimationFrame(tick); }
    },
    [tick],
  );
  const jump = useCallback((value: number) => {
    const st = s.current;
    cancelAnimationFrame(st.raf); st.raf = 0; st.x = value; st.target = value; st.v = 0; cb.current(value, 0);
  }, []);
  useEffect(() => { const st = s.current; return () => cancelAnimationFrame(st.raf); }, []);
  useEffect(() => { cb.current(s.current.x, 0); }, []);
  return { set, jump, value: () => s.current.x, velocity: () => s.current.v };
}
