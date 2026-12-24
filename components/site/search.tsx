'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { FileTextIcon } from '@phosphor-icons/react/dist/ssr';
import { CommandPalette, type CommandPaletteItem } from '@/components/ui/chatcn/command-palette';
import { StatusTag } from '@/components/kit/status';
import { legal, menu, products, teams } from '@/data/site';

const groups = [{ id: 'products', label: 'Products' }, { id: 'pages', label: 'Pages' }];

export function Search({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  // Every search starts empty.
  useEffect(() => {
    if (open) setQuery('');
  }, [open]);
  const items = useMemo<CommandPaletteItem[]>(() => {
    const away = (href: string) => () => window.open(href, '_blank', 'noopener');
    const pages = [{ name: 'Home', href: '/' }, ...menu, { name: 'Contact', href: '/contact-us' }, ...legal];
    return [
      ...products.map((p) => ({ id: p.id, label: p.name, group: 'products', keywords: p.words.join(' '), hint: <StatusTag status={p.status} />, onSelect: away(p.href) })),
      { id: teams.id, label: teams.name, group: 'products', keywords: teams.words.join(' '), hint: <StatusTag status="live" />, onSelect: away(teams.href) },
      ...pages.map((p) => ({ id: p.href, label: p.name, group: 'pages', icon: <FileTextIcon />, onSelect: () => router.push(p.href) })),
    ];
  }, [router]);

  return (
    <CommandPalette
      items={items}
      groups={groups}
      open={open}
      onOpenChange={onOpenChange}
      query={query}
      onQueryChange={setQuery}
      hotkey={null}
      label="Search"
      placeholder="Search products and pages"
      emptyHint="Try a product name."
    />
  );
}
