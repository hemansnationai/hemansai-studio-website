'use client';

import { useEffect, useRef } from 'react';

export type FieldMode = 'arrive' | 'think' | 'show' | 'fill';

const N = 24;
const LIGHT = [[0, 0], [70, 0], [70, 26], [26, 26], [26, 70], [0, 70]];
const DEPTH = [[70, 0], [96, 28], [96, 96], [28, 96], [0, 70], [70, 70]];

const inside = (poly: number[][], x: number, y: number) => {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, ay] = poly[i];
    const [bx, by] = poly[j];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) hit = !hit;
  }
  return hit;
};

const cells = Array.from({ length: N * N }, (_, i) => {
  const col = i % N;
  const row = Math.floor(i / N);
  const x = col * 4 + 2;
  const y = row * 4 + 2;
  return { col, row, order: (col + row) / 46, part: inside(LIGHT, x, y) ? 'light' : inside(DEPTH, x, y) ? 'depth' : '' };
});

const ease = (v: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, v)), 4);

/** The logo in 24 by 24 squares. In `fill`, move `progress` from 0 to 1. */
export function PixelMark({ mode = 'arrive', progress = 1, label, className }: { mode?: FieldMode; progress?: number; label?: string; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const level = useRef(progress);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const start = performance.now();
    let frame = 0;
    let awake = 0;
    let pointer: [number, number] | null = null;

    const draw = (t: number, still: boolean) => {
      const size = Math.max(1, Math.round(el.clientWidth * Math.min(2, devicePixelRatio || 1)));
      if (el.width !== size) el.width = el.height = size;
      const unit = size / N;
      level.current = still ? progress : level.current + (progress - level.current) * 0.12;
      ctx.clearRect(0, 0, size, size);
      for (const c of cells) {
        const on = c.part ? 1 : 0;
        let s = 0;
        let shift = 0;
        let cover = 0;
        let quiet = false;
        if (mode === 'arrive') {
          const e = ease((t - c.order * 420) / 700);
          s = on * 0.8 * e;
          shift = (1 - e) * (c.part === 'light' ? -5 : 5);
        }
        if (mode === 'think') {
          const wave = Math.sin((t / 1000) * 5 - c.order * 9);
          s = on ? 0.56 + 0.3 * wave : Math.max(0, wave - 0.7) * 0.8;
        }
        if (mode === 'show') {
          const e = ease((t - c.order * 520) / 520);
          s = on * 0.8 * (1 - e);
          cover = 1 - e;
        }
        if (mode === 'fill') {
          const e = ease((level.current * 1.2 - c.order) / 0.2);
          s = on * (0.24 + 0.56 * e);
          quiet = e < 0.1;
        }
        if (pointer && mode !== 'show') {
          const near = Math.max(0, 1 - Math.hypot(c.col + 0.5 - pointer[0], c.row + 0.5 - pointer[1]) / 4);
          s = on ? s + near * 0.2 : Math.max(s, near * 0.3);
        }
        const square = (color: string, side: number, move: number) => {
          ctx.fillStyle = color;
          ctx.fillRect((c.col + 0.5 + move) * unit - side / 2, (c.row + 0.5 + move) * unit - side / 2, side, side);
        };
        if (cover > 0.01) square('#ffffff', unit * Math.min(1, cover * 1.08) + 1, 0);
        if (s > 0.02) square(quiet || !on ? '#cfd1d6' : c.part === 'light' ? '#7bf6fe' : '#3859cf', unit * s, shift);
      }
    };

    const loop = () => {
      const now = performance.now();
      draw(now - start, false);
      const busy = mode === 'think' || now - start < 1500 || now < awake || pointer;
      frame = busy ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      awake = performance.now() + 500;
      if (calm.matches) draw(1e9, true);
      else frame = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      pointer = [((e.clientX - box.left) / box.width) * N, ((e.clientY - box.top) / box.height) * N];
      if (!frame) wake();
    };
    const leave = () => {
      pointer = null;
      wake();
    };
    const resize = new ResizeObserver(wake);
    resize.observe(el);
    calm.addEventListener('change', wake);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      calm.removeEventListener('change', wake);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [mode, progress]);

  return <canvas ref={canvas} className={className} {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })} />;
}
