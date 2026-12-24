import { preview } from '@/lib/preview';

export const dynamic = 'force-static';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Studio, HemansAI';

export default function Image() {
  return preview('A small studio that builds in the open');
}
