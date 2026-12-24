import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { ArrowRightIcon, ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr';
import { cn } from '@/lib/utils';

type Look = 'main' | 'second' | 'quiet';
type Size = 'lg' | 'md' | 'sm' | 'icon';

const looks: Record<Look, string> = {
  main: 'bg-chatcn-primary text-chatcn-primary-fg hover:bg-chatcn-primary-hover',
  second: 'bg-chatcn-card text-chatcn-fg shadow-chatcn-xs hover:bg-chatcn-fill-hover',
  quiet: 'text-chatcn-fg hover:bg-chatcn-fill-hover',
};

const sizes: Record<Size, string> = {
  lg: 'min-h-11 px-4 py-2.5 text-[15px] leading-6',
  md: 'min-h-10 px-3 py-2 text-sm leading-5 pointer-coarse:min-h-11',
  sm: 'min-h-8 px-3 py-1.5 text-[13px] leading-5 pointer-coarse:min-h-11',
  icon: 'size-10 pointer-coarse:size-11',
};

export function buttonLook({ look = 'main', size = 'md' }: { look?: Look; size?: Size } = {}) {
  return cn(
    'group/btn chatcn-focus inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap select-none',
    'transition-[background-color,color,scale] duration-150 active:scale-(--chatcn-press-scale) active:duration-100',
    'disabled:pointer-events-none disabled:opacity-45',
    looks[look],
    sizes[size],
  );
}

export const isAway = (href: string) => /^https?:/.test(href);
/** Other sites open in a new tab, so this one stays where it was. */
export const awayProps = (href: string) => (isAway(href) ? { target: '_blank', rel: 'noopener' } : {});

/** The arrow says where a link goes: right stays here, up and right leaves for another site. */
export function Arrow({ href, size = 16, className }: { href: string; size?: number; className?: string }) {
  const Icon = isAway(href) ? ArrowUpRightIcon : ArrowRightIcon;
  return (
    <Icon
      size={size}
      aria-hidden="true"
      className={cn(
        'hai-move shrink-0 transition-transform duration-150',
        isAway(href)
          ? 'group-hover/btn:translate-x-px group-hover/btn:-translate-y-px group-hover/card:translate-x-px group-hover/card:-translate-y-px'
          : 'group-hover/btn:translate-x-0.5 group-hover/card:translate-x-0.5',
        className,
      )}
    />
  );
}

type ButtonProps = ComponentProps<'button'> & {
  look?: Look;
  size?: Size;
  /** The word to show while it works. The button turns off. */
  busy?: string;
};

export function Button({ look, size, busy, className, type = 'button', disabled, children, ...props }: ButtonProps) {
  const button = (
    <button type={type} disabled={disabled || Boolean(busy)} className={cn(buttonLook({ look, size }), className)} {...props}>
      {children}
    </button>
  );
  if (busy === undefined) return button;
  return (
    <span className="inline-flex items-center gap-3">
      {button}
      <span role="status" className="chatcn-shimmer text-sm">{busy}</span>
    </span>
  );
}

type ButtonLinkProps = { href: string; look?: Look; size?: Size; arrow?: boolean; className?: string; children: ReactNode } & Omit<ComponentProps<'a'>, 'href'>;

export function ButtonLink({ href, look, size, arrow = false, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link href={href} {...awayProps(href)} className={cn(buttonLook({ look, size }), className)} {...props}>
      {children}
      {arrow && <Arrow href={href} />}
    </Link>
  );
}

/** A link inside text. Always underlined. */
export function TextLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      {...awayProps(href)}
      className={cn('chatcn-focus rounded-sm text-chatcn-accent underline decoration-1 underline-offset-4 transition-colors duration-150 hover:text-(--hai-blue-press) pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center', className)}
    >
      {children}
    </Link>
  );
}
