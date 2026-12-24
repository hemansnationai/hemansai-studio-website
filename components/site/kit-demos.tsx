'use client';

import { useState } from 'react';
import { MagnifyingGlassIcon } from '@phosphor-icons/react/dist/ssr';
import { RunCheck, type RunCheckStatus } from '@/components/ui/chatcn/run-check';
import { Button } from '@/components/kit/button';
import { PixelMark, type FieldMode } from '@/components/kit/pixel-mark';

const modes: { mode: FieldMode; means: string }[] = [
  { mode: 'arrive', means: 'We are here' },
  { mode: 'think', means: 'We are matching' },
  { mode: 'show', means: 'Here is the product' },
  { mode: 'fill', means: 'Step by step' },
];

export function PixelModes() {
  const [run, setRun] = useState(0);
  const [progress, setProgress] = useState(0.6);
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {modes.map(({ mode, means }) => (
          <figure key={mode} className="rounded-2xl border border-chatcn-border p-2">
            <div className="relative grid aspect-square place-items-center overflow-hidden rounded-lg bg-[url(/products/masterdexter.jpg)] bg-cover">
              {mode !== 'show' && <span className="absolute inset-0 bg-chatcn-bg" />}
              <PixelMark key={`${mode}-${run}`} mode={mode} progress={progress} className="relative aspect-square w-full" />
            </div>
            <figcaption className="px-2 py-3"><p className="t3">{mode}</p><p className="b6 text-chatcn-fg-muted">{means}</p></figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-6">
        <Button look="second" onClick={() => setRun((n) => n + 1)}>Play again</Button>
        <label className="b6 flex items-center gap-3">Fill<input type="range" min={0} max={1} step={0.05} value={progress} onChange={(e) => setProgress(Number(e.target.value))} className="accent-chatcn-accent" /></label>
      </div>
    </>
  );
}

export function ButtonStates() {
  const [busy, setBusy] = useState(false);
  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button>Write to us</Button>
        <Button look="second">Copy link</Button>
        <Button look="quiet">Ask again</Button>
        <Button size="sm">Contact</Button>
        <Button look="quiet" size="icon" aria-label="Search"><MagnifyingGlassIcon size={20} /></Button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button disabled>Write to us</Button>
        <Button busy={busy ? 'Sending' : undefined} onClick={() => { setBusy(true); setTimeout(() => setBusy(false), 1600); }}>Send message</Button>
      </div>
    </div>
  );
}

const states: RunCheckStatus[] = ['queued', 'running', 'done', 'error'];

export function CheckStates() {
  const [i, setI] = useState(1);
  return (
    <div className="flex flex-wrap items-center gap-6">
      {states.map((s) => <RunCheck key={s} status={s} size={24} />)}
      <RunCheck status={states[i]} size={40} />
      <Button look="second" size="sm" onClick={() => setI(i === 1 ? 2 : 1)}>{i === 1 ? 'Finish' : 'Run again'}</Button>
    </div>
  );
}
