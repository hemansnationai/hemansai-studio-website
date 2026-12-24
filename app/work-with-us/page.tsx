import { PixelGlyph } from '@/components/kit';
import { Doors } from '@/components/site/doors';
import { page } from '@/lib/seo';

export const metadata = page('/work-with-us', 'Work with us, HemansAI', 'Learn AI, train a team or build a private AI system. 2 questions to the right place.');

export default function Work() {
  return (
    <div className="wrap grid gap-12 pt-16 pb-24 md:pt-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
      <div className="flex flex-col">
        <h1 className="h1 hai-rise">Work with us</h1>
        <p className="b0 hai-rise mt-6 text-chatcn-fg-muted" style={{ animationDelay: '60ms' }}>2 quick questions, then the right door.</p>
        <PixelGlyph name="work" className="mt-auto size-56 max-lg:hidden" />
      </div>
      <div className="min-h-[440px] min-w-0"><Doors /></div>
    </div>
  );
}
