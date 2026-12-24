'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CaretDownIcon, ListIcon, MagnifyingGlassIcon, XIcon } from '@phosphor-icons/react/dist/ssr';
import { Dialog as Sheet, NavigationMenu as Nav } from 'radix-ui';
import { Arrow, awayProps, Button, ButtonLink } from '@/components/kit/button';
import { Logo } from '@/components/kit/mark';
import { StatusTag } from '@/components/kit/status';
import { KbdPress } from '@/components/ui/chatcn/kbd-press';
import { menu, products } from '@/data/site';
import { cn } from '@/lib/utils';

// Loaded the first time someone searches, to keep the first page light.
const load = () => import('./search').then((m) => m.Search);
const Search = dynamic(load, { ssr: false });

const item = 'group t4 relative flex h-full items-center gap-1.5 px-4 transition-colors duration-150 hover:text-chatcn-fg focus-visible:-outline-offset-4';

/** The blue line sits on the bar's own edge. It grows on hover and stays on the current page. */
function Line({ here }: { here: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'hai-move absolute inset-x-4 -bottom-px h-0.5 origin-left bg-chatcn-accent transition-transform duration-280 ease-chatcn-out',
        here ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 group-data-[state=open]:scale-x-100',
      )}
    />
  );
}

export function Header() {
  const path = usePathname();
  const [search, setSearch] = useState(false);
  const [wanted, setWanted] = useState(false);
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState('');

  useEffect(() => {
    if (search) setWanted(true);
  }, [search]);

  useEffect(() => setPanel(''), [path]);

  // Fetched once the page is quiet, so the first Ctrl K is instant too. Phones fetch it on the first touch.
  useEffect(() => {
    if (!matchMedia('(hover: hover)').matches) return;
    const t = setTimeout(load, 4000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return;
      event.preventDefault();
      setSearch((now) => !now);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const tone = (here: boolean) => (here ? 'text-chatcn-fg' : 'text-chatcn-fg-muted');

  return (
    <>
      <a href="#main" className="chatcn-focus sr-only z-50 rounded-lg bg-chatcn-card px-3 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <header className="hai-bar sticky top-0 z-40 border-b border-chatcn-border bg-chatcn-bg">
        <div className="wrap flex h-16 items-center justify-between gap-6 md:h-16">
          <div className="flex h-full items-center gap-6 lg:gap-10">
            <Link href="/" aria-label="HemansAI home" className="chatcn-focus flex items-center rounded-sm pointer-coarse:min-h-11">
              <Logo size={24} />
            </Link>
            <Nav.Root aria-label="Main" value={panel} onValueChange={setPanel} delayDuration={80} className="static! hidden h-full md:block [&>div:first-child]:static! [&>div:first-child]:h-full">
              <Nav.List className="flex h-full">
                <Nav.Item value="products" className="h-full">
                  {/* Pointing opens the panel, so a click must not close it again. */}
                  <Nav.Trigger className={cn(item, tone(path === '/products'))} onClick={(e) => panel && e.detail > 0 && e.preventDefault()}>
                    Products
                    <CaretDownIcon size={14} aria-hidden="true" className="hai-move transition-transform duration-180 group-data-[state=open]:rotate-180" />
                    <Line here={path === '/products'} />
                  </Nav.Trigger>
                  <Nav.Content className="wrap py-8">
                    <ul className="grid grid-cols-3 gap-4 lg:grid-cols-5">
                      {products.map((p) => (
                        <li key={p.id}>
                          <Nav.Link asChild>
                            <a href={p.href} {...awayProps(p.href)} className="group/card chatcn-focus block rounded-lg">
                              <span className="relative block aspect-[4/3] overflow-hidden rounded-lg border border-chatcn-border bg-chatcn-inset transition-colors duration-150 group-hover/card:border-chatcn-border-strong">
                                <Image src={p.shot} alt="" fill sizes="300px" className="object-cover" style={{ objectPosition: p.focus }} />
                              </span>
                              <span className="mt-3 flex items-center justify-between gap-2"><span className="t3">{p.name}</span><Arrow href={p.href} /></span>
                              <span className="b6 mt-0.5 mb-2 block text-chatcn-fg-muted">{p.line}</span>
                              <StatusTag status={p.status} />
                            </a>
                          </Nav.Link>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-8 border-t border-chatcn-border pt-5">
                      <Nav.Link asChild><Link href="/products" className="group/btn chatcn-focus t4 inline-flex items-center gap-2 rounded-sm hover:text-chatcn-accent">See all products<Arrow href="/products" /></Link></Nav.Link>
                    </p>
                  </Nav.Content>
                </Nav.Item>
                {menu.slice(1).map(({ name, href }) => (
                  <Nav.Item key={href} className="h-full">
                    <Nav.Link asChild active={path === href}>
                      <Link href={href} className={cn(item, tone(path === href))}>{name}<Line here={path === href} /></Link>
                    </Nav.Link>
                  </Nav.Item>
                ))}
              </Nav.List>
              <Nav.Viewport className="hai-drop absolute inset-x-0 top-full h-(--radix-navigation-menu-viewport-height) border-b border-chatcn-border bg-chatcn-bg shadow-(--hai-float)" />
            </Nav.Root>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearch(true)}
              onPointerEnter={load}
              className="chatcn-focus b6 hidden h-10 w-64 items-center gap-2 rounded-lg bg-chatcn-fill px-3 text-chatcn-fg-subtle transition-colors duration-150 hover:bg-chatcn-fill-hover hover:text-chatcn-fg-muted lg:flex xl:w-80"
            >
              <MagnifyingGlassIcon size={16} aria-hidden="true" />
              Search
              <span aria-hidden="true" className="ml-auto"><KbdPress keys={['mod', 'k']} listen /></span>
            </button>
            <Button look="quiet" size="icon" aria-label="Search" onPointerDown={load} onClick={() => setSearch(true)} className="lg:hidden">
              <MagnifyingGlassIcon size={20} />
            </Button>
            <ButtonLink href="/contact-us" className="px-4 max-md:hidden" aria-current={path === '/contact-us' ? 'page' : undefined}>Contact</ButtonLink>
            <Sheet.Root open={open} onOpenChange={setOpen}>
              <Sheet.Trigger asChild>
                <Button look="quiet" size="icon" aria-label="Open menu" className="-mr-2 md:hidden"><ListIcon size={24} /></Button>
              </Sheet.Trigger>
              <Sheet.Portal>
                <Sheet.Content aria-describedby={undefined} className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-chatcn-bg outline-none md:hidden">
                  <Sheet.Title className="sr-only">Menu</Sheet.Title>
                  <div className="wrap flex h-16 shrink-0 items-center justify-between border-b border-chatcn-border">
                    <Logo size={24} />
                    <Sheet.Close asChild><Button look="quiet" size="icon" aria-label="Close menu" className="-mr-2"><XIcon size={24} /></Button></Sheet.Close>
                  </div>
                  <nav aria-label="Menu" className="wrap flex flex-1 flex-col pt-4 pb-8">
                    {menu.map(({ name, href }, i) => (
                      <Link
                        key={href}
                        href={href}
                        onClick={() => setOpen(false)}
                        aria-current={path === href ? 'page' : undefined}
                        className="group/card h3 hai-rise flex items-center justify-between border-b border-chatcn-border py-5 aria-[current=page]:text-chatcn-accent"
                        style={{ animationDelay: `${i * 60}ms` }}
                      >
                        {name}
                        <Arrow href={href} size={24} />
                      </Link>
                    ))}
                    <ButtonLink href="/contact-us" size="lg" onClick={() => setOpen(false)} className="hai-rise mt-auto w-full" style={{ animationDelay: '180ms' }}>Contact</ButtonLink>
                  </nav>
                </Sheet.Content>
              </Sheet.Portal>
            </Sheet.Root>
          </div>
        </div>
      </header>
      {wanted && <Search open={search} onOpenChange={setSearch} />}
    </>
  );
}
