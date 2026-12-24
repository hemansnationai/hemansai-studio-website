# HemansAI website

Next.js 16, React 19, Tailwind 4 and [chatcn](https://chatcn.dev).

```bash
pnpm install
pnpm dev
```

## Settings

| Name | Use |
|---|---|
| `DISCORD_WEBHOOK_URL` | Where the contact form delivers messages. Server only. Without it, the form says the message was not sent |

Set it in `.env.local` on your machine and in the hosting settings for the live site.

## Where things are

| Path | What |
|---|---|
| `app/hemansai.css` | Colours, type, space and motion. Change the look here |
| `components/kit/` | Our design kit: logo, pixel mark, page signs, buttons, cards, rows, motion |
| `components/site/` | Parts of this site: menu, hero, footer, forms |
| `components/ui/chatcn/` | Installed from chatcn. `questionnaire.tsx` has a small addition marked `HemansAI` |
| `data/site.ts` | The one product list, steps, FAQ, links and company details |

Run the site and open `/design-kit` to see every part of the kit. Search engines skip that page.

chatcn's free parts may be used in products, but not given away as a kit. Do not publish this repository as a template.

## To do often

- **Add a product:** add it to `products` in `data/site.ts`. It appears in the hero, menu, filter and search. The home cards are placed by hand in `app/page.tsx`
- **Check the numbers:** GitHub stars and Learn pages are in `counts` in `data/site.ts`
- **Add the founder photo:** put it in `public/` and set `photo` in `app/about/page.tsx`
