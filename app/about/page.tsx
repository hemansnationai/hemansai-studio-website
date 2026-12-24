import Image from 'next/image';
import { ContactCard } from '@/components/ui/chatcn/contact-card';
import { HourglassIcon, MessagesSquareIcon, ToolIcon, UserRoundCheckIcon } from '@/lib/chatcn-icons';
import { company } from '@/data/site';
import { PageHead, PixelEdge, PixelMark, Rise } from '@/components/kit';
import { page } from '@/lib/seo';

export const metadata = page('/about', 'Studio, HemansAI', 'Who builds HemansAI products, and how we choose what to build.');

/** Add the photo to public/ and put its path here, for example '/himanshu.jpg'. */
const photo: string | null = null;

const rules = [
  { icon: MessagesSquareIcon, rule: 'We know 5 people with the problem', detail: 'And we have spoken to them.' },
  { icon: ToolIcon, rule: 'A simpler tool can’t solve it', detail: 'If it can, we say so.' },
  { icon: UserRoundCheckIcon, rule: 'We would use it ourselves', detail: 'We are the first users.' },
  { icon: HourglassIcon, rule: 'We know when to stop', detail: 'No real users in 60 days, and we retire it.' },
];

export default function Studio() {
  return (
    <>
      <PageHead title="A small studio that builds in the open" line="We build AI products, use them ourselves and teach what we learn." glyph="studio" />

      <section className="wrap grid items-center gap-10 pt-4 pb-16 md:grid-cols-2 md:pb-24 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="relative grid aspect-square lg:aspect-[4/3] place-items-center overflow-hidden rounded-3xl bg-chatcn-inset">
          {photo ? (
            <Image src={photo} alt="Himanshu Ramchandani" fill sizes="(min-width: 768px) 540px, 100vw" className="object-cover" />
          ) : (
            <PixelMark label="The HemansAI mark, built from small squares" className="aspect-square w-3/5 lg:w-2/5" />
          )}
        </div>
        <div>
          <h2 className="h3">Himanshu Ramchandani</h2>
          <p className="b0 mt-4 max-w-[680px] text-chatcn-fg-muted">
            Himanshu builds AI systems for businesses and runs AI Engineer HQ, where engineers take real projects from problem statement to deployment. Microsoft MVP.
          </p>
          <ContactCard
            className="mt-8 max-w-[480px]"
            name="Himanshu Ramchandani"
            jobTitle="Founder"
            company="HemansAI"
            email={company.email}
            timeZone={company.timeZone}
            links={[{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/hemansnation/' }, { label: 'GitHub', href: 'https://github.com/hemansnation' }]}
          />
        </div>
      </section>

      <PixelEdge />
      <section className="bg-chatcn-bg-subtle">
        <div className="wrap band">
          <h2 className="h3 mb-10">How we choose what to build</h2>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {rules.map(({ icon: Icon, rule, detail }, i) => (
              <li key={rule} data-icon-trigger="">
                <Rise delay={(i % 2) * 60} className="flex h-full flex-col gap-10 rounded-2xl border border-chatcn-border bg-chatcn-card p-6">
                  <Icon draw="parent" aria-hidden="true" className="size-6 text-chatcn-accent" />
                  <div>
                    <h3 className="h6">{rule}</h3>
                    <p className="b3 mt-1 text-chatcn-fg-muted">{detail}</p>
                  </div>
                </Rise>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
