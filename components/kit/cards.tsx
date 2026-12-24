import Image from 'next/image';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { Product } from '@/data/site';
import { Arrow, awayProps } from './button';
import { StatusTag } from './status';

const shell =
  'group/card flex h-full min-w-0 flex-col rounded-2xl border border-chatcn-border bg-chatcn-card p-2 transition-colors duration-150 hover:border-chatcn-border-hover';

function Caption({ product, small = false }: { product: Product; small?: boolean }) {
  return (
    <span className="flex items-start justify-between gap-4 px-2 pt-4 pb-2">
      <span className="grid gap-1">
        <span className={small ? 't3' : 'h6'}>{product.name}</span>
        <span className="b6 text-chatcn-fg-muted">{product.line}</span>
      </span>
      <span className="flex items-center gap-3 pt-1">
        <StatusTag status={product.status} />
        <Arrow href={product.href} size={20} />
      </span>
    </span>
  );
}

/** Picture, name, one line, status. The whole card is one link. */
export function ProductCard({ product, sizes, small, className, children }: { product: Product; sizes: string; small?: boolean; className?: string; children?: ReactNode }) {
  return (
    <a href={product.href} {...awayProps(product.href)} className={cn(shell, 'chatcn-focus', className)}>
      <span className="relative block min-h-60 flex-1 overflow-hidden rounded-lg bg-chatcn-inset">
        {product.image && <Image src={product.image} alt="" fill sizes={sizes} className="object-cover" style={{ objectPosition: product.focus }} />}
        <span aria-hidden="true" className="absolute inset-0 rounded-lg shadow-[inset_0_0_0_1px_rgb(17_20_26/0.08)]" />
        {children}
      </span>
      <Caption product={product} small={small} />
    </a>
  );
}

function Figure({ value, unit, children }: { value: number; unit: string; children: ReactNode }) {
  return (
    <span className="flex min-h-60 min-w-0 flex-1 flex-col justify-between gap-4 rounded-lg bg-chatcn-inset px-4 pt-4 pb-4">
      <span>
        <span className="h3 num block">{value.toLocaleString('en-US')}</span>
        <span className="b6 text-chatcn-fg-muted">{unit}</span>
      </span>
      {children}
    </span>
  );
}

/** The figure, something to use, and a link under it. */
export function FigureCard({ product, children, className }: { product: Product; children: ReactNode; className?: string }) {
  if (!product.figure) return null;
  return (
    <div className={cn(shell, className)}>
      <Figure {...product.figure}>{children}</Figure>
      <a href={product.href} {...awayProps(product.href)} className="chatcn-focus rounded-lg">
        <Caption product={product} small />
      </a>
    </div>
  );
}

/** Picture or figure, name, line, status, arrow. */
export function Row({ product }: { product: Product }) {
  return (
    <a
      href={product.href}
      {...awayProps(product.href)}
      className="group/card grid grid-cols-[96px_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-chatcn-border bg-chatcn-card p-2 pr-4 transition-colors duration-150 focus-visible:-outline-offset-2 hover:border-chatcn-border-hover sm:grid-cols-[176px_minmax(0,1fr)_auto] xl:grid-cols-[240px_minmax(0,1fr)_auto] sm:gap-6 sm:pr-6"
    >
      <span className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-chatcn-inset sm:aspect-video">
        {product.image ? (
          <Image src={product.image} alt="" fill sizes="240px" className="object-cover" style={{ objectPosition: product.focus }} />
        ) : (
          product.figure && (
            <span className="flex h-full flex-col items-start justify-end p-3">
              <span className="h6 num sm:text-2xl">{product.figure.value.toLocaleString('en-US')}</span>
              <span className="c4 text-chatcn-fg-muted">{product.figure.unit}</span>
            </span>
          )
        )}
        <span aria-hidden="true" className="absolute inset-0 rounded-lg shadow-[inset_0_0_0_1px_rgb(17_20_26/0.08)]" />
      </span>
      <span className="grid gap-1">
        <span className="h6 max-sm:text-base max-sm:leading-6">{product.name}</span>
        <span className="b3 text-chatcn-fg-muted max-sm:text-sm max-sm:leading-5">{product.line}</span>
        <span className="pt-1 sm:hidden"><StatusTag status={product.status} /></span>
      </span>
      <span className="flex items-center gap-6">
        <span className="hidden sm:flex"><StatusTag status={product.status} /></span>
        <Arrow href={product.href} size={20} />
      </span>
    </a>
  );
}
