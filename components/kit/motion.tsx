'use client';

import { type ComponentProps, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

const ARRIVE = 'cubic-bezier(.22, 1, .36, 1)';
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Rises 32px once, when it is first seen. Without JavaScript it is simply there. */
export function Rise({ delay = 0, ...props }: ComponentProps<'div'> & { delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || calm()) return;
    const see = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      see.disconnect();
      el.animate([{ opacity: 0, transform: 'translateY(32px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay, easing: ARRIVE, fill: 'backwards' });
    });
    see.observe(el);
    return () => see.disconnect();
  }, [delay]);
  return <div ref={ref} {...props} />;
}

/** Words go from quiet to full as they are scrolled to, once. */
export function LightUp({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || calm()) return;
    const words = [...el.children] as HTMLElement[];
    const quiet = new Map<Element, Animation>(
      words.map((word) => {
        const a = word.animate([{ opacity: 0.28 }, { opacity: 1 }], { duration: 700, easing: ARRIVE, fill: 'both' });
        a.pause();
        return [word, a];
      }),
    );
    const timers: ReturnType<typeof setTimeout>[] = [];
    const read = new IntersectionObserver(
      (list) =>
        list.filter((e) => e.isIntersecting).forEach((e, i) => {
          read.unobserve(e.target);
          timers.push(setTimeout(() => quiet.get(e.target)?.play(), i * 40));
        }),
      { rootMargin: '0px 0px -20% 0px' },
    );
    words.forEach((word) => read.observe(word));
    return () => {
      read.disconnect();
      timers.forEach(clearTimeout);
      quiet.forEach((a) => a.cancel());
    };
  }, [text]);
  return (
    <p ref={ref} className={cn(className)}>
      {text.split(' ').map((word, i) => (
        <span key={i} className="inline-block whitespace-pre">{`${word} `}</span>
      ))}
    </p>
  );
}
