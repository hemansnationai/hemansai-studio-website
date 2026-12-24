import { ContactCard } from '@/components/ui/chatcn/contact-card';
import { ContactForm } from '@/components/site/contact-form';
import { company } from '@/data/site';
import { page } from '@/lib/seo';

export const metadata = page('/contact-us', 'Contact, HemansAI', 'Write to HemansAI about a product idea, a partnership or press.');

export default function Contact() {
  return (
    <div className="wrap relative grid gap-8 pt-16 pb-24 md:pt-20 lg:grid-cols-[1fr_1.4fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-8">
      <div>
        <h1 className="h1 hai-rise">Write to us</h1>
        <p className="b0 hai-rise mt-6 text-chatcn-fg-muted" style={{ animationDelay: '60ms' }}>A real person reads every message.</p>
      </div>
      <div className="min-w-0 max-lg:order-last">
        <ContactCard
          className="max-w-[480px]"
          kind="business"
          name="HemansAI"
          category="AI product studio"
          email={company.email}
          phone={company.phone.label}
          address={company.india.address}
          timeZone={company.timeZone}
          hours={company.hours}
        />
      </div>
      <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1"><ContactForm /></div>
    </div>
  );
}
