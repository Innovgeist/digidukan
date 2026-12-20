# Homepage rework — guide

Branch: `feat/homepage-rework` (not committed, not pushed). Plan: `docs/homepage-plan.md`. Research: `docs/homepage-research.md`. Screenshots: `docs/homepage-screens/before/` and `docs/homepage-screens/after/`.

## What changed
- The homepage (`/`) is rebuilt. It reuses the storefront's paper/ink palette, uses Fraunces headings and real product UI drawn in code, has an interactive WhatsApp-order demo, exact Free plan limits, and a FAQ.
- English is now the default. The हिंदी/English switch in the header stores a cookie (`dd-home-lang`), and the server renders the chosen language, so the text does not flip after load.
- `/pricing` and `/features` now redirect to the homepage sections instead of returning 404.
- The root `<html lang>` changed from `hi` to `en`. The rest of the app is English; the homepage sets `lang` on its own wrapper.

## Files
| File | Change |
|---|---|
| `app/page.tsx` | Server page: reads the language cookie, builds metadata, generates the hero QR SVG |
| `app/layout.tsx` | `lang="en"` |
| `next.config.ts` | `/pricing` and `/features` redirects |
| `components/home/HomeLanding.tsx` | Rewritten: all sections |
| `components/home/SiteHeader.tsx` | New: sticky header, mobile menu, language switch |
| `components/home/LiveDemo.tsx` | New: interactive demo (tabs + cart + live WhatsApp message) |
| `components/home/StorefrontScreen.tsx` | New: storefront drawn in a phone (mirrors `components/storefront/*`) |
| `components/home/WhatsAppChat.tsx` | New: WhatsApp chat preview |
| `components/home/PhoneFrame.tsx` | New: phone frame |
| `components/home/BrandMark.tsx` | New: SVG logo mark and wordmark |
| `lib/i18n/home.ts` | Rewritten: typed English and Hindi copy |
| `lib/marketing.ts` | New: demo shop data (from `prisma/seed.ts`) and optional marketing env vars |
| `docs/homepage-*.md`, `docs/homepage-screens/` | Research, plan, this guide, screenshots |

No new npm packages.

Assets that are now unused by the homepage are kept:
- `public/features/card_*.png`: no other page uses them, so Rahul can delete them.
- `public/landing*.png`: still used by the auth layout.
- `public/shop.png`: the storefront's default cover.

## Optional env vars (all public, no secrets)
| Var | Effect when set | When empty |
|---|---|---|
| `NEXT_PUBLIC_SALES_WHATSAPP` | Shows "Ask us for one" (invite code) in the hero, and the Pro card button opens WhatsApp | The links are hidden; the Pro button goes to `/signup` |
| `NEXT_PUBLIC_PAID_PLAN_PRICE` | Shows the Pro price, for example `₹333/month` | Shows "Talk to us" |
| `NEXT_PUBLIC_DEMO_SHOP_SLUG` | The hero QR points to `${NEXT_PUBLIC_APP_URL}/s/<slug>` | `raj-ka-dhaba` |

## Run locally (no real keys)
The homepage needs no database. Create `.env.local` with dummy values. The file is gitignored; one already exists in the working copy.

```
DATABASE_URL=postgresql://dummy:dummy@localhost:5432/digidukan_dummy
AUTH_SECRET=dummy-local-secret-not-for-production-0000000000
AUTH_URL=http://localhost:3100
AUTH_TRUST_HOST=true
CLOUDINARY_CLOUD_NAME=dummy
CLOUDINARY_API_KEY=000000000000000
CLOUDINARY_API_SECRET=dummy
NEXT_PUBLIC_APP_URL=http://localhost:3100
```

```
npm ci
npx next dev -p 3100
```

Then open http://localhost:3100.

With this dummy DB, `/`, `/login` and `/signup` render. Submitting login or signup, or opening `/s/<slug>`, needs a real Postgres with `npm run db:migrate` and `npm run db:seed`. The seeded invite code is `DUKAN2026`.

## What was tested (Playwright, Chromium)
- Widths 390, 768, 1280 and 1920:
  - no console errors and no failed requests;
  - no horizontal scroll (`scrollWidth == clientWidth`);
  - no broken images and no images without alt text.
- Demo:
  - starts with a message;
  - + adds Paneer Tikka, and the message and total update (₹660);
  - the stepper increments;
  - switching to Boutique changes the shop;
  - the arrow key moves between tabs;
  - Clear empties the cart.
- Other checks:
  - the FAQ opens;
  - the Pricing anchor scrolls;
  - Hindi switches, survives a reload, and switches back to English;
  - `/signup` and `/login` return 200;
  - the header "Start free" button goes to `/signup`;
  - `/pricing` redirects to `/#pricing`.
- Mobile: the menu opens and closes on link tap; the skip link is the first tab stop.
- `npx tsc --noEmit` passes. ESLint (eslint-config-next, run with a temporary flat config because the repo has none) reports no issues in the changed files.

## Checklist for Rahul
- [ ] Open `/` on your phone. Does the first screen make sense to a shop owner in 5 seconds?
- [ ] Tap "Try the demo", add items in each tab, and read the WhatsApp message.
- [ ] Switch to हिंदी and check the Hindi wording reads naturally to you.
- [ ] Check every claim is true for production: Free limits (1 shop / 25 items / 3 categories / 2 collections), Pro limits (3 shops / 500 items), "no commission", "no app".
- [ ] Decide the Pro price → set `NEXT_PUBLIC_PAID_PLAN_PRICE`.
- [ ] Add your sales WhatsApp number → `NEXT_PUBLIC_SALES_WHATSAPP`, then check the "Ask us for one" and Pro buttons.
- [ ] Make sure the demo shop slug exists in production so the hero QR opens a real shop.
- [ ] Tap "Start free" and "Log in" (header, hero, pricing, final band) — all go to `/signup` or `/login`.
- [ ] Visit `/pricing` and `/features` — both land on the right section.
- [ ] Desktop at 1280 and 1920: the hero composition, demo and pricing look right.
