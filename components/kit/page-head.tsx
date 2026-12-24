import type { ReactNode } from 'react';
import { type Glyph, PixelGlyph } from './pixel-glyph';

/** The top of every inner page: one title, one line, one sign made of squares. */
export function PageHead({ title, line, glyph, children }: { title: string; line?: string; glyph: Glyph; children?: ReactNode }) {
  return (
    <header className="wrap flex items-center justify-between gap-8 pt-16 pb-12 md:pt-20">
      <div className="max-w-[900px]">
        <h1 className="h1 hai-rise">{title}</h1>
        {line && <p className="b0 hai-rise mt-6 text-chatcn-fg-muted" style={{ animationDelay: '60ms' }}>{line}</p>}
        {children}
      </div>
      <PixelGlyph name={glyph} className="size-48 xl:size-56 max-md:hidden" />
    </header>
  );
}
