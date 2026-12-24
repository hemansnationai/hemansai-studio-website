import Link from 'next/link';
import { awayProps } from '@/components/kit/button';
import { Logo } from '@/components/kit/mark';
import { company, follow, legal, menu } from '@/data/site';

const link = 'chatcn-focus b6 inline-flex min-h-8 items-center rounded-sm text-chatcn-fg-muted transition-colors duration-150 hover:text-chatcn-fg hover:underline hover:underline-offset-4 pointer-coarse:min-h-11';

function Column({ title, links }: { title: string; links: { name: string; href: string }[] }) {
  return (
    <div>
      <h2 className="t4 mb-2">{title}</h2>
      <ul>
        {links.map(({ name, href }) => (
          <li key={href}><Link href={href} {...awayProps(href)} className={link}>{name}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { india, us, email, phone } = company;
  return (
    <footer className="border-t border-chatcn-border py-12">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="b6 mt-2 text-chatcn-fg-muted">AI product studio</p>
          </div>
          <Column title="Studio" links={[...menu, { name: 'Contact', href: '/contact-us' }]} />
          <Column title="Follow" links={follow} />
          <Column title="Legal" links={legal} />
        </div>
        <div className="b6 mt-12 grid gap-8 border-t border-chatcn-border pt-8 text-chatcn-fg-muted md:grid-cols-2">
          <address className="not-italic">
            <p className="font-medium text-chatcn-fg">{india.name}</p>
            <p>{india.address}</p>
            <p className="flex flex-wrap gap-x-4">
              <a className={link} href={`mailto:${email}`}>{email}</a>
              <a className={link} href={phone.href}>{phone.label}</a>
            </p>
          </address>
          <address className="not-italic md:text-right">
            <p className="font-medium text-chatcn-fg">{us.name}</p>
            <p>{us.address}</p>
            <p>© 2026 HemansAI</p>
          </address>
        </div>
      </div>
    </footer>
  );
}
