import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ButtonLink, glyphs, LightUp, Logo, Mark, PixelEdge, PixelGlyph, ProductCard, Row, StatusTag, TextLink } from '@/components/kit';
import { Handbook, Repo } from '@/components/site/product-parts';
import { ButtonStates, CheckStates, PixelModes } from '@/components/site/kit-demos';
import { products, type Status } from '@/data/site';

/** Our own reference. Search engines skip it and no page links to it. */
export const metadata: Metadata = { title: 'Design kit, HemansAI', robots: { index: false, follow: false } };

const ramp = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000];
const main = [
  { name: 'Blue', value: '#3859CF', use: 'Focus, links, progress' },
  { name: 'Blue press', value: '#2C48AD', use: 'Links on hover' },
  { name: 'Cyan', value: '#7BF6FE', use: 'Logo and selected text only' },
  { name: 'Ink', value: '#11141A', use: 'Main button and text' },
  { name: 'Page', value: '#FFFFFF', use: 'Background and cards' },
];
const type = [
  ['h1', 'Heading 1', '44 / 48, 32 / 36 on phones'],
  ['h3', 'Heading 3', '28 / 34, 24 / 30 on phones'],
  ['h5', 'Heading 5', '20 / 28'],
  ['h6', 'Heading 6', '17 / 24'],
  ['t2', 'Title 2', '16 / 24, 500'],
  ['t3', 'Title 3', '15 / 22, 500'],
  ['t4', 'Title 4', '14 / 20, 500'],
  ['b0', 'Body large', '16 / 26, 400'],
  ['b3', 'Body 3', '15 / 22, 400'],
  ['b6', 'Body 6', '13 / 20, 400'],
  ['c4', 'Caption 4', '12 / 16, 500'],
];
const corners = [['4px', 'Text focus'], ['8px', 'Buttons, fields, images'], ['16px', 'Cards, menu bar'], ['24px', 'Large panels']];
const depths = [['Flat', '0 0 0 1px var(--chatcn-border)', 'Cards, rows'], ['Raised', '0 0 0 1px var(--chatcn-border), var(--hai-raised)', 'Second button'], ['Floating', '0 0 0 1px var(--chatcn-border), var(--hai-float)', 'Menu bar, question box, dialogs']];
const motion = [['Press', '100ms in, 150ms out', '97%'], ['Hover', '150ms', 'Colour only'], ['Menu', '180ms', 'From 96% with a fade'], ['Line', '280ms', 'Grows from the left'], ['Title', '520ms', 'Rises 16px'], ['Card', '700ms', 'Rises 32px, once'], ['Square', '520ms', 'Corner to corner']];

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="wrap border-t border-chatcn-border py-16">
      <h2 className="h3 mb-8">{title}</h2>
      {children}
    </section>
  );
}

const get = (id: string) => products.find((p) => p.id === id)!;

export default function Kit() {
  return (
    <>
      <header className="wrap pt-20 pb-12"><h1 className="h1">Design kit</h1></header>

      <Part title="Logo">
        <div className="grid gap-4 md:grid-cols-4">
          <div className="grid min-h-48 place-items-center rounded-2xl border border-chatcn-border"><Logo size={40} /></div>
          <div className="grid min-h-48 place-items-center rounded-2xl border border-chatcn-border"><Mark size={96} /></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="grid min-h-48 place-items-center rounded-2xl border border-chatcn-border"><img src="/brand/mark-ink.svg" alt="One colour mark" width={96} height={96} /></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="grid min-h-48 place-items-center rounded-2xl bg-chatcn-accent"><img src="/brand/mark-on-blue.svg" alt="Mark on blue" width={96} height={96} /></div>
        </div>
      </Part>

      <Part title="Pixel mark"><PixelModes /></Part>

      <Part title="Page signs">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {glyphs.map((name) => (
            <li key={name} className="rounded-2xl border border-chatcn-border p-6"><PixelGlyph name={name} className="w-full" /><p className="t4 mt-4 capitalize">{name}</p></li>
          ))}
        </ul>
      </Part>

      <Part title="Edge">
        <PixelEdge /><div className="h-16 bg-chatcn-bg-subtle" /><PixelEdge flip />
      </Part>

      <Part title="Colour">
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {main.map(({ name, value, use }) => (
            <li key={name}><div className="h-24 rounded-2xl border border-chatcn-border" style={{ background: value }} /><p className="t3 mt-3">{name}</p><p className="b6 font-mono text-chatcn-fg-muted">{value}</p><p className="b6 text-chatcn-fg-muted">{use}</p></li>
          ))}
        </ul>
        <ul className="mt-8 grid grid-cols-5 gap-2 md:grid-cols-10">
          {ramp.map((step) => <li key={step}><div className="h-16 rounded-lg" style={{ background: `var(--chatcn-gray-${step})` }} /><p className="c4 num mt-2">{step}</p></li>)}
        </ul>
        <p className="mt-8 flex flex-wrap gap-6">{(['live', 'open', 'progress', 'retired'] as Status[]).map((s) => <StatusTag key={s} status={s} />)}</p>
      </Part>

      <Part title="Type">
        <ul className="grid gap-6">
          {type.map(([look, name, use]) => (
            <li key={look} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1"><span className={look}>{name}</span><span className="b6 text-chatcn-fg-muted">{use}</span></li>
          ))}
        </ul>
      </Part>

      <Part title="Buttons">
        <ButtonStates />
        <p className="mt-6 flex flex-wrap items-center gap-3"><ButtonLink href="/contact-us" arrow>Write to us</ButtonLink><ButtonLink href={get('masterdexter').href} look="second" arrow>Open MasterDexter</ButtonLink><TextLink href="/products">See all</TextLink></p>
      </Part>

      <Part title="Shape and depth">
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {corners.map(([r, use]) => <li key={r}><div className="h-24 border border-chatcn-border-strong" style={{ borderRadius: r }} /><p className="t3 mt-3">{r}</p><p className="b6 text-chatcn-fg-muted">{use}</p></li>)}
        </ul>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {depths.map(([name, shadow, use]) => <li key={name}><div className="h-24 rounded-2xl" style={{ boxShadow: shadow }} /><p className="t3 mt-4">{name}</p><p className="b6 text-chatcn-fg-muted">{use}</p></li>)}
        </ul>
      </Part>

      <Part title="Motion">
        <dl className="grid">
          {motion.map(([name, time, what]) => <div key={name} className="grid grid-cols-3 gap-4 border-t border-chatcn-border py-3 first:border-0"><dt className="t3">{name}</dt><dd className="b6 num self-center text-chatcn-fg-muted">{time}</dd><dd className="b6 self-center text-chatcn-fg-muted">{what}</dd></div>)}
        </dl>
        <div className="mt-8"><CheckStates /></div>
        <LightUp className="h5 mt-12 max-w-[680px]" text="If a script solves the problem, we don’t add AI." />
      </Part>

      <Part title="Cards and rows">
        <div className="grid gap-4 *:min-w-0 lg:grid-cols-3">
          <ProductCard small product={get('dextar')} sizes="400px" />
          <Handbook />
          <Repo />
        </div>
        <div className="mt-4"><Row product={get('masterdexter')} /></div>
      </Part>
    </>
  );
}
