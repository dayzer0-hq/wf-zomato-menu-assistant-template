# Zomato · Menu assistant (DZ0 simulation)

This repository was made for you from the DZ0 template. It is a starting point, not the answer.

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

1. `npm install`
2. Get a free key at [openrouter.ai/keys](https://openrouter.ai/keys). Copy `.env.example` to `.env.local` and paste the key there. Never commit `.env.local`.
3. `npm run dev` and open http://localhost:3000.

The model is OpenRouter's free router, `openrouter/free`, called through the Vercel AI SDK (`ai` + `@openrouter/ai-sdk-provider`). It costs nothing; free models have a daily limit, so your app should say so plainly when a call is refused.

## Put it live

Deploy free on [Vercel](https://vercel.com): import this repository, add `OPENROUTER_API_KEY` under Environment Variables, and deploy. The `….vercel.app` link is what you submit on the last ticket.

## How work is reviewed

One branch and one pull request per ticket, with `Closes #N` in the pull request body (`Closes #1`, `Closes #2`, `Closes #3`). Your pull request is reviewed automatically, and an approved one is merged for you. The last ticket is not a pull request: you submit the live link.
