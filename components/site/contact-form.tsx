'use client';

import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from 'react';
import { ArrowRightIcon, ChatCircleDotsIcon, HandshakeIcon, LightbulbIcon, MicrophoneStageIcon, WarningCircleIcon } from '@phosphor-icons/react/dist/ssr';
import { CharacterCounter } from '@/components/ui/chatcn/character-counter';
import { RunCheck, type RunCheckStatus } from '@/components/ui/chatcn/run-check';
import { Button } from '@/components/kit/button';
import { Field } from '@/components/kit/field';
import { PixelGlyph } from '@/components/kit/pixel-glyph';
import { topics } from '@/data/site';
import { cn } from '@/lib/utils';

const LIMIT = 1500;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** In the order of `topics`. The hint asks for what we need to answer well. */
const about = [
  { icon: LightbulbIcon, hint: 'Who has the problem, and how do they solve it today?' },
  { icon: HandshakeIcon, hint: 'What do you do, and what could we build together?' },
  { icon: MicrophoneStageIcon, hint: 'What is it about, and when do you need an answer?' },
  { icon: ChatCircleDotsIcon, hint: 'What is on your mind?' },
];

type Name = 'name' | 'email' | 'message';
type Values = Record<Name, string>;
const empty: Values = { name: '', email: '', message: '' };

function check(values: Values): Partial<Values> {
  const out: Partial<Values> = {};
  const email = values.email.trim();
  if (!values.name.trim()) out.name = 'Enter your name.';
  if (!email) out.email = 'Enter your email address.';
  else if (!EMAIL.test(email)) out.email = 'Check the address. It should look like name@company.com.';
  if (!values.message.trim()) out.message = 'Write a short message.';
  else if (values.message.length > LIMIT) out.message = 'Shorten the message to 1,500 characters.';
  return out;
}

/** The receipt. The ring closes into a check once, when the message is really sent. */
function Receipt({ topic, values, onAgain }: { topic: string; values: Values; onAgain: () => void }) {
  const [status, setStatus] = useState<RunCheckStatus>('running');
  const title = useRef<HTMLHeadingElement>(null);
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    // The form is longer than the receipt, so on a phone the good news would be above the screen.
    top.current?.scrollIntoView({ block: 'nearest' });
    const t = setTimeout(() => setStatus('done'), 200);
    return () => clearTimeout(t);
  }, []);
  const rows = [['Topic', topic], ['Name', values.name], ['Email', values.email], ['Message', values.message]];
  return (
    <div className="hai-pop overflow-hidden rounded-3xl border border-chatcn-border">
      <div ref={top} className="flex items-center justify-between gap-6 bg-chatcn-bg-subtle p-6 md:p-10">
        <div>
          <RunCheck status={status} size={40} aria-hidden="true" className="-ml-2" />
          <h2 ref={title} tabIndex={-1} className="h3 mt-3 outline-none">Message sent.</h2>
        </div>
        <PixelGlyph name="contact" className="size-28 md:size-36" />
      </div>
      <dl className="px-6 md:px-10">
        {rows.map(([label, value]) => (
          <div key={label} className="grid gap-1 border-b border-chatcn-border py-4 sm:grid-cols-[120px_1fr]">
            <dt className="b6 text-chatcn-fg-subtle">{label}</dt>
            <dd className="b3 min-w-0 whitespace-pre-line wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="p-6 md:px-10"><Button look="second" onClick={onAgain}>Write another message</Button></p>
    </div>
  );
}

export function ContactForm() {
  const [topic, setTopic] = useState(0);
  const [values, setValues] = useState(empty);
  const [touched, setTouched] = useState<Partial<Record<Name, boolean>>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'failed' | 'sent'>('idle');
  const form = useRef<HTMLFormElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const errors = check(values);
  const sending = state === 'sending';

  const bind = (name: Name) => ({
    id: name,
    value: values[name],
    disabled: sending,
    error: touched[name] ? errors[name] : undefined,
    onChange: (value: string) => setValues((now) => ({ ...now, [name]: value })),
    // Passing through an empty field is not a mistake yet.
    onBlur: () => values[name].trim() && setTouched((now) => ({ ...now, [name]: true })),
  });

  const send = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;
    setTouched({ name: true, email: true, message: true });
    const first = (Object.keys(empty) as Name[]).find((name) => errors[name]);
    if (first) return form.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
    setState('sending');
    const ok = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...values, topic: topics[topic], website: trap.current?.value ?? '' }),
    }).then((r) => r.ok, () => false);
    setState(ok ? 'sent' : 'failed');
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey) && !event.nativeEvent.isComposing) {
      event.preventDefault();
      form.current?.requestSubmit();
    }
  };

  if (state === 'sent') {
    return <Receipt topic={topics[topic]} values={values} onAgain={() => { setValues(empty); setTouched({}); setState('idle'); }} />;
  }

  return (
    <form ref={form} noValidate onSubmit={send} onKeyDown={onKeyDown} aria-label="Write to us" className="relative rounded-3xl bg-chatcn-bg-subtle p-4 sm:p-6 md:p-8">
      <fieldset disabled={sending}>
        <legend className="t2 mb-3">What is it about?</legend>
        <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
          {topics.map((name, i) => {
            const { icon: Icon } = about[i];
            const on = topic === i;
            return (
              <label
                key={name}
                className={cn(
                  'relative flex cursor-pointer flex-col justify-between gap-5 rounded-xl bg-chatcn-card p-4 transition-shadow duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-chatcn-accent',
                  on ? 'shadow-[0_0_0_2px_var(--chatcn-accent)]' : 'shadow-[0_0_0_1px_var(--chatcn-border)] hover:shadow-[0_0_0_1px_var(--chatcn-border-strong)]',
                )}
              >
                <input type="radio" name="topic" value={name} checked={on} onChange={() => setTopic(i)} className="sr-only" />
                <span className="flex items-start justify-between">
                  <Icon size={24} weight={on ? 'fill' : 'regular'} aria-hidden="true" className={on ? 'text-chatcn-accent' : 'text-chatcn-fg-muted'} />
                  {/* A square from the logo marks the choice. */}
                  <span aria-hidden="true" className={cn('size-2.5 bg-chatcn-accent transition-[scale,opacity] duration-150', on ? 'scale-100 opacity-100' : 'scale-0 opacity-0')} />
                </span>
                <span className="t4">{name}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8 grid items-start gap-4 sm:grid-cols-2">
        <Field {...bind('name')} label="Name" autoComplete="name" good={values.name.trim().length > 1} />
        <Field {...bind('email')} label="Email" type="email" autoComplete="email" good={!errors.email} />
      </div>
      <div className="mt-4">
        <Field {...bind('message')} label="Message" rows={6} placeholder={about[topic].hint} aside={<CharacterCounter value={values.message} limit={LIMIT} hideBelow={1} className="ml-auto" />} />
      </div>

      {state === 'failed' && (
        <p role="alert" className="b3 hai-pop mt-4 flex items-center gap-2 rounded-xl bg-chatcn-card px-4 py-3 text-chatcn-red shadow-[0_0_0_1px_var(--chatcn-red)]">
          <WarningCircleIcon size={20} aria-hidden="true" className="shrink-0" />The message was not sent. Try again.
        </p>
      )}

      <Button type="submit" size="lg" disabled={sending} className="mt-6 w-full justify-between disabled:opacity-100">
        {sending ? 'Sending' : 'Send message'}
        {sending ? <RunCheck status="running" size={20} aria-hidden="true" className="text-chatcn-primary-fg" /> : <ArrowRightIcon size={20} aria-hidden="true" className="hai-move transition-transform duration-150 group-hover/btn:translate-x-0.5" />}
      </Button>

      <p role="status" className="sr-only">{sending ? 'Sending' : ''}</p>

      {/* People never see this field. Bots fill it in. */}
      <div aria-hidden="true" className="absolute size-0 overflow-hidden">
        <label>Website<input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
    </form>
  );
}
