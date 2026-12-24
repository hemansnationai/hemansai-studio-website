import { PageHead } from '@/components/kit';
import { ProductList } from '@/components/site/product-list';
import { page } from '@/lib/seo';

export const metadata = page('/products', 'Products, HemansAI', 'Every AI product, tool and open source project from HemansAI, with its status today.');

export default function Products() {
  return (
    <>
      <PageHead title="Products" line="Everything we have built, and where each one stands today." glyph="products" />
      <section className="wrap pb-24"><ProductList /></section>
    </>
  );
}
