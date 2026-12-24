import { preview } from '@/lib/preview';

export const dynamic = 'force-static';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Work with us, HemansAI';

export default function Image() {
  return preview('Work with us');
}
