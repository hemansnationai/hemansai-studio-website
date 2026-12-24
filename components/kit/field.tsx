'use client';

import type { ReactNode } from 'react';
import { WarningCircleIcon } from '@phosphor-icons/react/dist/ssr';
import { RunCheck } from '@/components/ui/chatcn/run-check';
import { cn } from '@/lib/utils';

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  /** Draws a check beside the label. */
  good?: boolean;
  /** Right side of the line under the field. */
  aside?: ReactNode;
  type?: 'text' | 'email';
  autoComplete?: string;
  placeholder?: string;
  rows?: number;
  disabled?: boolean;
};

/** One box holds the label and the text, so the whole box is the target. */
export function Field({ id, label, value, onChange, onBlur, error, good = false, aside, type = 'text', autoComplete, placeholder, rows, disabled }: FieldProps) {
  const shared = {
    id,
    name: id,
    value,
    placeholder,
    disabled,
    autoComplete,
    onBlur,
    'aria-required': true,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
    className: 'block w-full bg-transparent px-4 pt-7 pb-3 text-base leading-6 outline-none placeholder:text-chatcn-fg-subtle',
  };
  return (
    <div>
      <div
        className={cn(
          'relative rounded-xl bg-chatcn-card shadow-[0_0_0_1px_var(--chatcn-gray-700)] transition-shadow duration-150 hover:shadow-[0_0_0_1px_var(--chatcn-gray-900)] focus-within:shadow-[0_0_0_2px_var(--chatcn-accent)]',
          error && 'shadow-[0_0_0_1px_var(--chatcn-red)]',
        )}
      >
        <label htmlFor={id} className="c4 pointer-events-none absolute top-2.5 left-4 text-chatcn-fg-muted">{label}</label>
        {rows ? (
          <textarea {...shared} rows={rows} onChange={(e) => onChange(e.target.value)} className={cn(shared.className, 'field-sizing-content max-h-96 min-h-44 resize-none')} />
        ) : (
          <input {...shared} type={type} onChange={(e) => onChange(e.target.value)} />
        )}
        {good && <RunCheck status="done" size={20} aria-hidden="true" className="hai-pop pointer-events-none absolute top-4 right-3 bg-chatcn-card" />}
      </div>
      {(error || aside) && (
        <div className="mt-2 flex min-h-5 items-start justify-between gap-4 px-1">
          {error ? (
            <p id={`${id}-error`} className="b6 hai-pop flex items-start gap-1.5 text-chatcn-red">
              <WarningCircleIcon size={16} aria-hidden="true" className="mt-0.5 shrink-0" />{error}
            </p>
          ) : <span />}
          {aside}
        </div>
      )}
    </div>
  );
}
