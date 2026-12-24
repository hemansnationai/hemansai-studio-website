'use client';

import { RubberTabs } from '@/components/ui/chatcn/rubber-tabs';
import { Row } from '@/components/kit/cards';
import { products, type Product } from '@/data/site';

function Rows({ list }: { list: Product[] }) {
  if (!list.length) return <p className="b3 py-12 text-chatcn-fg-muted">Nothing here yet. Choose All to see every product.</p>;
  return <ul className="grid gap-4 xl:grid-cols-2">{list.map((product, i) => <li key={product.id} className={i === 0 && list.length % 2 ? 'xl:col-span-2' : undefined}><Row product={product} /></li>)}</ul>;
}

const only = (status: Product['status']) => products.filter((p) => p.status === status);

export function ProductList() {
  return (
    <RubberTabs
      className="hai-tabs"
      // Panels share one grid cell, so the page keeps its height when the filter changes.
      panelClassName="mt-8 grid h-auto overflow-visible *:relative *:[grid-area:1/1]"
      tabs={[
        { value: 'all', label: 'All', content: <Rows list={products} /> },
        { value: 'live', label: 'Live', content: <Rows list={only('live')} /> },
        { value: 'open', label: 'Open source', content: <Rows list={only('open')} /> },
      ]}
    />
  );
}
