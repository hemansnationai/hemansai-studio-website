import { topics } from '@/data/site';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;
// Per server instance. It stops a stuck button and simple scripts, not a determined attacker.
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW);
  times.push(now);
  recent.set(ip, times);
  return times.length > LIMIT;
}

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const fail = (status: number) => Response.json({ ok: false }, { status });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return fail(400);
  if (text(body.website, 10)) return Response.json({ ok: true });

  const name = text(body.name, 100);
  const email = text(body.email, 200);
  const topic = text(body.topic, 60);
  const message = text(body.message, 1500);
  if (!name || !message || !EMAIL.test(email) || !topics.includes(topic)) return fail(400);
  if (tooMany(request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown')) return fail(429);

  const url = process.env.DISCORD_WEBHOOK_URL;
  if (!url) {
    console.error('DISCORD_WEBHOOK_URL is not set, so the contact form cannot send.');
    return fail(503);
  }
  // No markdown and no pings: the text comes from strangers.
  const sent = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      allowed_mentions: { parse: [] },
      embeds: [{ title: `Website: ${topic}`, description: message, fields: [{ name: 'Name', value: name, inline: true }, { name: 'Email', value: email, inline: true }] }],
    }),
    signal: AbortSignal.timeout(10_000),
  }).catch((error) => {
    console.error('The contact message was not delivered.', error instanceof Error ? error.name : '');
    return null;
  });
  return sent?.ok ? Response.json({ ok: true }) : fail(502);
}
