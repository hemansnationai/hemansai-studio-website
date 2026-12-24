'use client';

import dynamic from 'next/dynamic';
import { useRef, useState } from 'react';
import { CardCarousel } from '@/components/ui/chatcn/card-carousel';
import { CopyFlight } from '@/components/ui/chatcn/copy-flight';
import { KbdPress } from '@/components/ui/chatcn/kbd-press';
import { FigureCard, ProductCard } from '@/components/kit/cards';
import { Near } from '@/components/kit/near';
import { repoTree } from '@/data/repo';
import { chapters, products } from '@/data/site';

// The two largest parts of the home page. Near asks for them when the section is on screen.
const Chart = dynamic(() => import('@/components/ui/chatcn/chart').then((m) => m.Chart), { ssr: false });
const FileTree = dynamic(() => import('@/components/ui/chatcn/file-tree').then((m) => m.FileTree), { ssr: false });

/** The space they take, so the cards keep their size while they load. */
const TREE = 208;
const CHART = 240;

const get = (id: string) => products.find((p) => p.id === id)!;

/** The repository's own folders, and the command to take it home. */
export function Repo() {
  const code = useRef<HTMLElement>(null);
  const repo = get('repo');
  const command = `git clone ${repo.href}`;
  const open = (path: string) => window.open(`${repo.href}/blob/HEAD/${path.split('/').map(encodeURIComponent).join('/')}`, '_blank', 'noopener');
  return (
    <FigureCard product={repo}>
      <span className="grid min-w-0 gap-2">
        <Near height={TREE}>
          <FileTree nodes={repoTree} onOpen={open} maxHeight={208} label="Folders in the repository" className="rounded-lg border border-chatcn-border bg-chatcn-card p-1" />
        </Near>
        <span className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-chatcn-border bg-chatcn-card py-1 pr-1 pl-3">
          <code ref={code} className="min-w-0 truncate font-mono text-xs">{command}</code>
          <CopyFlight value={command} from={code} showLines={false} className="pointer-coarse:min-h-11" />
        </span>
      </span>
    </FigureCard>
  );
}

/** Every page of the handbook, by chapter. */
export function Handbook() {
  return (
    <FigureCard product={get('learn')}>
      <Near height={CHART}>
        <Chart className="hai-chart" type="bar" variant="plain" title="Pages in each chapter" data={chapters} series={[{ key: 'value', label: 'Pages' }]} height={188} valueLabels="none" />
      </Near>
    </FigureCard>
  );
}

/** The game's real controls. The keys go down when you point at the card. */
export function Redline({ sizes }: { sizes: string }) {
  const [press, setPress] = useState(0);
  return (
    <div className="h-full" onPointerEnter={() => setPress((n) => n + 1)}>
      <ProductCard small product={get('redline')} sizes={sizes}>
        <span className="absolute right-4 bottom-4 flex gap-1.5">
          <KbdPress keys={['←']} press={press} />
          <KbdPress keys={['→']} press={press} />
        </span>
      </ProductCard>
    </div>
  );
}

const cards: Record<string, React.ReactNode> = { repo: <Repo />, learn: <Handbook />, redline: <Redline sizes="300px" /> };

/** Phones: one row to swipe, in place of 5 tall cards. */
export function ProductRail() {
  return (
    <CardCarousel
      className="hai-rail"
      title="Products"
      itemWidth={300}
      items={products.map((p) => ({ id: p.id, title: p.name }))}
      renderItem={(item) => cards[item.id] ?? <ProductCard small product={get(item.id)} sizes="300px" />}
    />
  );
}
