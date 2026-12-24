'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type ReactNode, useEffect, useState } from 'react';
import { type Glyph, PixelGlyph } from '@/components/kit/pixel-glyph';
import { legal } from '@/data/site';
import { cn } from '@/lib/utils';

export type Part = { id: string; title: string };

/** The frame around a legal text. The text itself is passed in and never changed here. */
export function LegalPage({ title, glyph, parts, children }: { title: string; glyph: Glyph; parts: Part[]; children: ReactNode }) {
  const path = usePathname();
  const [here, setHere] = useState(parts[0]?.id);

  useEffect(() => {
    const see = new IntersectionObserver((list) => {
      const hit = list.find((e) => e.isIntersecting);
      if (hit) setHere(hit.target.id);
    }, { rootMargin: '-96px 0px -65% 0px' });
    parts.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) see.observe(el);
    });
    return () => see.disconnect();
  }, [parts]);

  return (
    <div className="wrap pt-16 pb-24 md:pt-20">
      <header className="flex items-center justify-between gap-8">
        <h1 className="h1 hai-rise max-w-[1000px]">{title}</h1>
        <PixelGlyph name={glyph} className="size-32 max-md:hidden" />
      </header>
      <nav aria-label="Legal pages" className="mt-10 flex overflow-x-auto border-b border-chatcn-border [scrollbar-width:none]">
        {legal.map(({ name, href }) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? 'page' : undefined}
            className="t4 -mb-px shrink-0 border-b-2 border-transparent px-3 py-3 text-chatcn-fg-muted transition-colors duration-150 first:pl-0 hover:text-chatcn-fg focus-visible:-outline-offset-2 aria-[current=page]:border-chatcn-accent aria-[current=page]:text-chatcn-fg"
          >
            {name}
          </Link>
        ))}
      </nav>
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,960px)_320px] lg:justify-between lg:gap-16">
        <article className="prose">{children}</article>
        <nav aria-label="On this page" className="order-first hidden lg:order-none lg:block">
          <ol className="sticky top-24 grid max-w-72 border-l border-chatcn-border lg:ml-auto">
            {parts.map(({ id, title: name }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={here === id ? 'location' : undefined}
                  className={cn('b6 -ml-px block border-l-2 py-1.5 pl-4 transition-colors duration-150 hover:text-chatcn-fg', here === id ? 'border-chatcn-accent text-chatcn-fg' : 'border-transparent text-chatcn-fg-muted')}
                >
                  {name}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}
