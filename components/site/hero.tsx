'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Arrow, awayProps, ButtonLink } from '@/components/kit/button';
import { PixelMark } from '@/components/kit/pixel-mark';
import { StatusTag } from '@/components/kit/status';
import { products } from '@/data/site';

/** Point at a product, and the logo opens to show it. */
export function Hero() {
  const [shown, setShown] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  // The pictures are only for people who can point. They load after the page has settled.
  useEffect(() => {
    if (!matchMedia('(min-width: 1024px) and (hover: hover)').matches) return;
    const t = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const active = ready ? shown : null;

  return (
    <section className="flex flex-col lg:min-h-[calc(100dvh-64px)]">
      <div className="wrap grid flex-1 items-center gap-12 py-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-10">
        <div>
          <h1 className="font-semibold tracking-[-0.05em] text-[clamp(40px,5vw,80px)] leading-[1.02]">We build<br />AI products</h1>
          <p className="b0 mt-6 max-w-[480px] text-chatcn-fg-muted lg:mt-6 xl:text-lg xl:leading-7">When a problem needs AI, we build it, test it with real users and stay with it.</p>
          <p className="mt-8 flex flex-wrap gap-2 lg:mt-8">
            <ButtonLink href="/products" size="lg" arrow>See the products</ButtonLink>
            <ButtonLink href="/work-with-us" size="lg" look="second">Work with us</ButtonLink>
          </p>
        </div>
        <div className="relative aspect-square w-full max-w-[520px] justify-self-center lg:w-[min(100%,calc(100dvh-280px))] lg:max-w-[860px] lg:min-w-[320px] lg:justify-self-end">
          {ready &&
            products.map((p) => (
              <Image
                key={p.id}
                src={p.shot}
                alt=""
                fill
                loading="eager"
                sizes="860px"
                className="rounded-3xl border border-chatcn-border object-cover"
                style={{ objectPosition: p.focus, opacity: active === p.id ? 1 : 0 }}
              />
            ))}
          <PixelMark
            key={active ?? 'mark'}
            label="The HemansAI mark, built from small squares"
            mode={active ? 'show' : 'arrive'}
            className="absolute inset-0 h-full w-full"
          />
        </div>
      </div>

      <nav aria-label="Our products" className="hidden border-y border-chatcn-border lg:block">
        <ul className="wrap grid grid-cols-5" onPointerLeave={() => setShown(null)}>
          {products.map((p) => (
            <li key={p.id} className="border-l border-chatcn-border last:border-r">
              <a
                href={p.href}
                {...awayProps(p.href)}
                onPointerEnter={() => setShown(p.id)}
                onFocus={() => setShown(p.id)}
                onBlur={() => setShown(null)}
                className="group/card relative flex h-full flex-col justify-between gap-4 px-5 py-4 transition-colors duration-150 hover:bg-chatcn-bg-subtle focus-visible:-outline-offset-2"
              >
                <span aria-hidden="true" className="hai-move absolute inset-x-0 -top-px h-0.5 origin-left scale-x-0 bg-chatcn-accent transition-transform duration-280 ease-chatcn-out group-hover/card:scale-x-100 group-focus-visible/card:scale-x-100" />
                <span className="flex items-start justify-between gap-3"><span className="t3">{p.name}</span><Arrow href={p.href} size={16} className="mt-1" /></span>
                <StatusTag status={p.status} />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
