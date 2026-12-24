import type { Metadata } from 'next';
import { ButtonLink, PixelMark } from '@/components/kit';

export const metadata: Metadata = { title: 'Page not found, HemansAI', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <PixelMark className="size-40" />
      <h1 className="h1 mt-12">This page doesn’t exist</h1>
      <p className="b0 mt-6 text-chatcn-fg-muted">The link may be old. Our products are still here.</p>
      <p className="mt-8 flex flex-wrap justify-center gap-2">
        <ButtonLink href="/products" arrow>See the products</ButtonLink>
        <ButtonLink href="/" look="second">Go home</ButtonLink>
      </p>
    </section>
  );
}
