import type { Metadata } from 'next';

export const site = 'https://www.hemansai.com';

/** Title, description and canonical address for one page. */
export function page(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: 'HemansAI', type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  };
}
