# HemansAI website

Next.js 16, React 19, Tailwind 4 and [chatcn](https://chatcn.dev).

```bash
pnpm install
pnpm dev
```

## Hosting

Cloudflare Workers. `pnpm build` writes plain files to `out/`, and `npx wrangler deploy` sends them with one small Worker (`worker/`) that answers `/api/contact`.

| Name | Use |
|---|---|
| `DISCORD_WEBHOOK_URL` | Where the contact form delivers messages. Only the Worker reads it. Without it, the form says the message was not sent |

- **Live site:** add it in the Cloudflare dashboard under the Worker's **Settings > Variables and Secrets**, as a **Secret**. The variables under **Build** are a different list and the form can't read them.
- **Your machine:** put it in `.env.local`. `pnpm dev` runs the pages only; `pnpm preview` builds the site and runs it with the form (needs Node 22).

Never put the address in the code or give it a `NEXT_PUBLIC_` name. Redirects are in `public/_redirects`.

## Where things are

| Path | What |
|---|---|
| `app/hemansai.css` | Colours, type, space and motion. Change the look here |
| `components/kit/` | Our design kit: logo, pixel mark, page signs, buttons, cards, rows, motion |
| `components/site/` | Parts of this site: menu, hero, footer, forms |
| `components/ui/chatcn/` | Installed from chatcn. `questionnaire.tsx` has a small addition marked `HemansAI` |
| `worker/` | The contact form's server side |
| `data/site.ts` | The one product list, steps, FAQ, links and company details |

Run the site and open `/design-kit` to see every part of the kit. Search engines skip that page.

chatcn's free parts may be used in products, but not given away as a kit. Do not publish this repository as a template.

## To do often

- **Add a product:** add it to `products` in `data/site.ts`. It appears in the hero, menu, filter and search. The home cards are placed by hand in `app/page.tsx`. Put its screenshot in `public/products/` as a `.jpg`, then run `pnpm images` to make the smaller sizes
- **Check the numbers:** GitHub stars and Learn pages are in `counts` in `data/site.ts`
- **Add the founder photo:** put it in `public/` and set `photo` in `app/about/page.tsx`
