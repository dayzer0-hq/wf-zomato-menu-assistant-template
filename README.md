# Zomato · Menu assistant (DZ0 simulation)

This is the DZ0 starter, as your own repository or a ZIP. It is a starting point, not the answer.

> **Practice project on a made-up menu.** We invented this restaurant, its dishes and its prices. Nothing here describes a real restaurant, and it must not be used for real food or allergy decisions. Your code writes every answer from the menu, and that still cannot make a dish safe.

## What is here

| Path | What it is for |
|---|---|
| `data/zomato-sample-menu.csv` | The Zomato Sample Menu — 51 dishes. Some labels are wrong on purpose (ticket 1). |
| `lib/data.ts` | Reads the CSV. Your menu tools go in `lib/menu.ts`: `findDishes` and `dishDetails` (ticket 1). |
| `docs/` | `docs/menu-rules.md` (ticket 1) and `docs/answer-checks.md` (ticket 2) go here. |
| `app/api/chat/route.ts` | The chat route: a free OpenRouter model calling your menu tools (ticket 2). A stub for now. |
| `app/page.tsx` | The menu chat diners order from. Build it from the Figma design (ticket 3). |
| `.env.example` | The one setting you need: `OPENROUTER_API_KEY`. |

## Run it

You need Node.js 22.12 or a later 22, any 24, or 26 and above. The easiest choice is the LTS version from [nodejs.org](https://nodejs.org). Check yours with `node -v`.

1. `npm install`
2. Get a free key at [openrouter.ai/keys](https://openrouter.ai/keys). Copy `.env.example` to `.env.local` and paste the key there. Never commit `.env.local`.
3. `npm run dev` and open http://localhost:3000.

The model is OpenRouter's free router, `openrouter/free`, called through the Vercel AI SDK (`ai` + `@openrouter/ai-sdk-provider`). It costs nothing; free models have a daily limit, so your app should say so plainly when a call is refused.

## Put it live

Deploy free on [Vercel](https://vercel.com), either way:

- **From your repository:** in Vercel, Add New → Project → import it. Add `OPENROUTER_API_KEY` under Environment Variables in the sidebar, then redeploy.
- **From this folder, no GitHub:** `npx vercel login`, `npx vercel`, `npx vercel env add OPENROUTER_API_KEY --environment production`, then `npx vercel --prod`.

A new key only reaches a new deploy. The `….vercel.app` link is what you submit on the last ticket.

## How work is handed in

I give you the work in the project chat on DZ0, one ticket at a time. When a ticket is ready, press **Submit** at the top of the ticket, next to Brief, and send me one of these:

- a link to your own public pull request or repository, or
- a ZIP of this folder, without `node_modules`, `.next` or `.env.local`.

You do not need a GitHub issue, and you do not connect GitHub to DZ0. I review the work, then ask you a few questions about why you built it that way. The last ticket puts that reviewed code online: press **Submit**, choose Live link and paste it. The link does not replace the code, so if you changed anything since the review, send me the changed code first.
