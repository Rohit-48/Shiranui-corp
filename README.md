# shiranui.corp

Website for **Shiranui Corp**, a solarpunk company that is still being formed.

## Stack
- **Next.js 16** (App Router, static) + **Tailwind CSS v4**
- **shadcn/ui** (Base UI primitives): Button, Badge, Accordion, Input
- **Motion** (Framer Motion) for every animation. Respects `prefers-reduced-motion`.
- Effects inspired by Fancy Components and Codrops, built in `src/components/fx/`:
  - `text-rotate`: per-letter word rotator
  - `scroll-text`: scroll-linked word reveal
  - `magnetic`: cursor-attracted button
  - `reveal`: fade-up on scroll

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit content
Each page section is its own file in `src/components/site/`. These are hero, manifesto, work, principles, roadmap, faq, join and footer.
Brand colours (paper, ink, moss, sun, sea) are set in `src/app/globals.css` under `:root`.

## Mailing list (Buttondown)
The "Join" form calls a server action at `src/app/actions/subscribe.ts`. That action adds the address to [Buttondown](https://buttondown.com).
1. Create a free Buttondown account and copy your API key from https://buttondown.com/keys.
2. `cp .env.example .env.local`, then paste the key into the `BUTTONDOWN_API_KEY` line.
3. When you deploy (for example on Vercel), add the same `BUTTONDOWN_API_KEY` environment variable there.

Details:
- New subscribers get a confirmation email from Buttondown (double opt-in), so only real, consenting addresses join the list.
- Signing up again with an address that's already on the list doesn't show an error.
- Spam protection is a hidden "honeypot" field plus a limit of 5 tries per IP every 10 minutes.
- With no API key, `npm run dev` pretends to succeed and logs a warning. A production build shows "Sign-ups are paused".

## TODO before launch
- `hello@shiranui.corp` is a placeholder. Swap in a real address once the domain is registered.
