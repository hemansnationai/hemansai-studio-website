import { FocusAccordion } from '@/components/ui/chatcn/focus-accordion';
import { ButtonLink, LightUp, PixelEdge, ProductCard, Rise, TextLink } from '@/components/kit';
import { Hero } from '@/components/site/hero';
import { Handbook, ProductRail, Redline, Repo } from '@/components/site/product-parts';
import { Steps } from '@/components/site/steps';
import { products, questions } from '@/data/site';

const product = (id: string) => products.find((p) => p.id === id)!;

export default function Home() {
  return (
    <>
      <Hero />

      <section className="wrap band">
        <div className="mb-6 flex items-baseline max-lg:hidden justify-between gap-4">
          <h2 className="h3">Products</h2>
          <TextLink href="/products" className="b6">See all</TextLink>
        </div>
        <div className="lg:hidden"><ProductRail /></div>
        <div className="hidden gap-4 lg:grid lg:grid-cols-12">
          <Rise className="min-w-0 lg:col-span-7"><ProductCard product={product('masterdexter')} sizes="(min-width: 1024px) 57vw, 100vw" className="[&>span:first-child]:min-h-0 [&>span:first-child]:aspect-video" /></Rise>
          <Rise className="min-w-0 lg:col-span-5" delay={60}><ProductCard product={product('dextar')} sizes="(min-width: 1024px) 40vw, 100vw" /></Rise>
          <Rise className="min-w-0 lg:col-span-4"><Repo /></Rise>
          <Rise className="min-w-0 lg:col-span-4" delay={60}><Handbook /></Rise>
          <Rise className="min-w-0 lg:col-span-4" delay={120}><Redline sizes="32vw" /></Rise>
        </div>
      </section>

      <section className="wrap pt-8 pb-20 md:pb-36">
        <LightUp
          className="h1 max-w-[1000px] text-balance!"
          text="If a script solves the problem, we don’t add AI. When a problem needs AI, we build it, test it with real users and stay with it."
        />
      </section>

      <PixelEdge />
      <Steps />
      <PixelEdge flip />

      <section className="wrap band grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <h2 className="h3">Questions</h2>
        <FocusAccordion items={questions} className="hai-faq max-w-none rounded-none border-0 border-b pb-0 shadow-none" />
      </section>

      <PixelEdge />
      <section className="bg-chatcn-bg-subtle">
        <div className="wrap band flex flex-wrap items-center justify-between gap-8">
          <h2 className="h1">Have a problem worth solving?</h2>
          <ButtonLink href="/contact-us" size="lg" arrow>Write to us</ButtonLink>
        </div>
      </section>
    </>
  );
}
