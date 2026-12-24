'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Questionnaire, type QuestionnaireAnswers, type QuestionnaireQuestion } from '@/components/ui/chatcn/questionnaire';
import { Button, ButtonLink } from '@/components/kit/button';
import { PixelMark } from '@/components/kit/pixel-mark';
import { type Answer, products, teams } from '@/data/site';

const find = (id: string) => products.find((p) => p.id === id) as Answer;

const person: Answer = { id: 'person', name: 'A real person', answer: 'Send us a short message. We read every one.', href: '/contact-us', cta: 'Write to us' };

const who: QuestionnaireQuestion = {
  id: 'who', type: 'single', required: true, title: 'Who is this for?',
  options: [{ id: 'me', label: 'Me' }, { id: 'company', label: 'My company' }, { id: 'idea', label: 'I have a product idea' }],
};
const mine: QuestionnaireQuestion = {
  id: 'me', type: 'single', required: true, title: 'What do you want?',
  options: [{ id: 'masterdexter', label: 'Build AI with a cohort' }, { id: 'learn', label: 'Read on my own, free' }],
};
const theirs: QuestionnaireQuestion = {
  id: 'company', type: 'single', required: true, title: 'What does the company need?',
  options: [{ id: 'teams', label: 'Train our engineers' }, { id: 'dextar', label: 'Build a private AI system' }],
};

export function Doors() {
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({});
  const [door, setDoor] = useState<Answer | null>(null);
  const result = useRef<HTMLHeadingElement>(null);
  const first = answers.who?.choices?.[0];

  useEffect(() => {
    if (door) result.current?.focus({ preventScroll: true });
  }, [door]);

  const answer = (next: QuestionnaireAnswers) => {
    const pick = next.who?.choices?.[0];
    if (pick !== first) {
      // A new first answer makes the old second one meaningless.
      setAnswers({ who: next.who });
      if (pick === 'idea') setDoor(person);
      return;
    }
    setAnswers(next);
    const need = pick && next[pick]?.choices?.[0];
    if (need) setDoor(need === 'teams' ? teams : find(need));
  };

  if (door) {
    return (
      <div className="hai-pop grid overflow-hidden rounded-3xl border border-chatcn-border bg-chatcn-card p-2 xl:grid-cols-2">
        <div className="grid content-center justify-items-start gap-4 p-4 py-10 md:p-10">
          <div>
            <h2 ref={result} tabIndex={-1} className="h3 outline-none">{door.name}</h2>
            <p className="b0 mt-2 text-chatcn-fg-muted">{door.answer}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <ButtonLink href={door.href} arrow>{door.cta}</ButtonLink>
            <Button look="quiet" onClick={() => { setAnswers({}); setDoor(null); }}>Start again</Button>
          </div>
        </div>
        <div className="relative grid min-h-60 place-items-center overflow-hidden rounded-2xl bg-chatcn-inset xl:min-h-[420px]">
          {door.image ? (
            <Image src={door.image} alt={`${door.name} home page`} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" style={{ objectPosition: door.focus }} />
          ) : (
            <PixelMark className="size-[200px]" />
          )}
        </div>
      </div>
    );
  }

  return (
    <Questionnaire
      className="hai-questions rounded-3xl! p-2 md:p-4"
      title="2 quick questions"
      questions={[who, first === 'company' ? theirs : mine]}
      value={answers}
      onValueChange={answer}
      advanceOnPick
    />
  );
}
