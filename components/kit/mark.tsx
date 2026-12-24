import { cn } from '@/lib/utils';

export function Mark({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true" className={cn('shrink-0', className)}>
      <path fill="#3859CF" d="M70 0 96 28V96H28L0 70H70Z" />
      <path fill="#7BF6FE" d="M0 0H70V26H26V70H0Z" />
    </svg>
  );
}

/** The mark with the name. The gap is half the mark. */
export function Logo({ size = 24 }: { size?: number }) {
  return (
    <span className="inline-flex items-center leading-none font-semibold tracking-[-0.015em]" style={{ gap: size / 2, fontSize: size * 0.75 }}>
      <Mark size={size} />
      HemansAI
    </span>
  );
}
