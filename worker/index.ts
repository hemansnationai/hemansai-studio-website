import { contact } from './contact';

type Env = {
  ASSETS: { fetch(request: Request): Promise<Response> };
  /** A secret in the Cloudflare dashboard. It never reaches the browser. */
  DISCORD_WEBHOOK_URL?: string;
};

/** Cloudflare serves the pages itself. Only /api/* runs this code. */
const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/contact') {
      if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
      return contact(request, env.DISCORD_WEBHOOK_URL);
    }
    return env.ASSETS.fetch(request);
  },
};

export default worker;
