'use client';

import { useEffect, useRef, useState } from 'react';
import { TimelineWidget } from '@/components/ui/chatcn/timeline-widget';
import { Workflow } from '@/components/ui/chatcn/workflow';
import { PixelMark } from '@/components/kit/pixel-mark';
import { steps } from '@/data/site';

const NODE = { width: 196, height: 52 };

/** Finished is the default. It runs once when it is first seen, if motion is welcome. */
export function Steps() {
  const [done, setDone] = useState(steps.length);
  const [width, setWidth] = useState(1340);
  const box = useRef<HTMLDivElement>(null);

  // The graph takes the full width: the gaps grow, the steps keep their size.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const size = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    size.observe(el);
    return () => size.disconnect();
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const see = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      see.disconnect();
      setDone(0);
      steps.forEach((_, i) => timers.push(setTimeout(() => setDone(i + 1), (i + 1) * 800)));
    }, { threshold: 0.4 });
    see.observe(el);
    return () => {
      see.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const column = (width - NODE.width) / (steps.length - 1);

  return (
    <section className="bg-chatcn-bg-subtle">
      <div className="wrap band">
        <div className="flex items-end justify-between gap-8">
          <div>
            <h2 className="h3">How we build</h2>
            <p className="b0 mt-2 text-chatcn-fg-muted">The same 5 steps, for every product.</p>
          </div>
          <PixelMark mode="fill" progress={done / steps.length} label="The mark fills in as each step is done" className="hidden size-32 shrink-0 md:block" />
        </div>
        <div ref={box} className="mt-10">
          <div className="hidden lg:block">
            <Workflow
              label="How we build, in 5 steps"
              nodeWidth={NODE.width}
              nodeHeight={NODE.height}
              nodes={steps.map((s, i) => ({ id: s.name, label: s.name, status: done > i ? 'done' : done === i ? 'in-progress' : 'pending', x: Math.max(1, Math.floor(column * i) - 1), y: 2 }))}
              edges={steps.slice(1).map((s, i) => ({ from: steps[i].name, to: s.name }))}
            />
            <ol className="relative mt-3 h-12">
              {steps.map((s, i) => (
                <li key={s.name} className="b3 absolute text-balance text-chatcn-fg-muted" style={{ left: `calc((100% - ${NODE.width}px) * ${i / (steps.length - 1)})`, width: NODE.width }}>
                  <span className="sr-only">{s.name}: </span>{s.line}
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:hidden">
            <TimelineWidget
              variant="steps"
              card={false}
              items={steps.map((s, i) => ({ id: s.name, title: s.name, description: s.line, status: done > i ? 'done' : done === i ? 'current' : 'upcoming' }))}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
