# Homepage plan — DigiDukan

Branch: `feat/homepage-rework`. Research behind this plan: `docs/homepage-research.md`.

## 1. What was wrong with the old homepage

Screenshots: `docs/homepage-screens/before/` (`before-1280.png`, `before-390.png`, plus `*-fold.png` first-screen crops at 390/768/1280/1920).

1. **Generic hero.** A navy-to-blue gradient that could belong to any SaaS. It did not look like the product, which is a warm "paper and ink" storefront.
2. **A fake product visual.** The QR was a hand-drawn pattern that does not scan, inside a tiny phone (about 180px) with clip-art "HOME DECOR" shop art for a shop called "Raj Store".
3. **On a phone, nothing visual in the first screen.** At 390px the first screen was only text and stat boxes. The product appeared after the fold.
4. **Mixed, low-resolution stock and AI images.** The feature bento used nine AI-style photos at about 550×255, upscaled into large cards, and three more stock photos at 275px in "Who it's for". None of them showed DigiDukan.
5. **Fake numbers.** The analytics image showed "3,456 QR scans" with no "sample" label.
6. **Selling internal tools.** "Admin panel" was presented to shop owners as a feature.
7. **Vague plans.** "Paid Plan: more products, better branding" gave no limits, and there was no price or explanation.
8. **No proof of the core promise.** The page never showed the WhatsApp message the owner actually receives.
9. **No FAQ.** The main objections (app? payments? commission? WhatsApp Business?) went unanswered.
10. **Sign-up wall hidden.** `/signup` needs an invite code, and the page never said so.
11. **Broken routes.** `/pricing` and `/features` are allowed in middleware and listed in ROUTES.md, but returned 404.
12. **Small issues.**
    - A floating language button covered content on mobile.
    - The language was read from localStorage after load, so the text flipped after first paint.
    - The footer said © 2025.
    - `<html lang="hi">` was set for every page in the app.

## 2. New section order (and why)

| # | Section | Purpose |
|---|---|---|
| 1 | Sticky header | Logo, anchor links, हिंदी/English switch, Log in, **Start free** |
| 2 | Hero | Outcome + proof: phone with a real-looking storefront, a scannable QR counter card, and the WhatsApp order the owner receives |
| 3 | "Har dukaan ke liye" strip | Business types (kirana, cafes, dhabas, bakeries, salons, boutiques, gift shops) |
| 4 | Problem → solution | Three "today vs with DigiDukan" cards (menu photos, unclear orders, reprinting) |
| 5 | How it works (#how) | Three steps with small real-UI visuals: setup wizard, A4 QR sheet, WhatsApp message |
| 6 | Interactive demo (#demo) | Tabs for Restaurant / Boutique / Salon. Tap + and the WhatsApp message builds live using the real `generateWhatsAppMessage()` |
| 7 | Features (#features) | Two groups of four, only built features |
| 8 | Owner dashboard | Analytics card (labelled **sample data**) + QR Studio print layouts |
| 9 | Pricing (#pricing) | Free (exact limits) vs Pro (limits; price is a placeholder) + a plain note that there are no payments or delivery |
| 10 | FAQ (#faq) | Nine objections, using native `<details>` |
| 11 | Final CTA | Blue band, Start free / Log in |
| 12 | Footer | Brand, product links, account links, current year |

## 3. Copy (English; the full Hindi version is in `lib/i18n/home.ts`)

All copy lives in `lib/i18n/home.ts`. It uses English body text with Hinglish eyebrows, following OkCredit's approach.

- **Hero.**
  - Eyebrow: "Apni dukaan, ab har phone par"
  - H1: "Your shop on every phone. **Orders straight to WhatsApp.**"
  - Body: "Put your products, prices and photos in one simple catalogue. Customers scan your QR, pick what they want, and the full order lands in your WhatsApp."
  - CTAs: Start free / Try the demo
  - Chips: Free plan · No app for customers · Zero commission
  - Note: "Sign-up needs an invite code for now." The link "Ask us for one" appears only when a sales WhatsApp number is configured.
- **Strip:** "Har dukaan ke liye": Kirana stores, Cafes & restaurants, Dhabas & tiffin, Bakeries & sweets, Salons & parlours, Boutiques, Gift shops.
- **Problem.**
  - Eyebrow: "Roz ki problem". Title: "Still sending menu photos on WhatsApp?"
  - Card 1: "Sending the same blurry menu photo to every customer" → "One link with every item, price and photo. Always up to date."
  - Card 2: "Orders like 'bhaiya, woh wala bhej do' that need five replies" → "Customers pick from your list, so you get item, quantity and total."
  - Card 3: "Reprinting the menu every time a price changes" → "Change a price from your dashboard. The QR stays the same."
- **How it works.**
  - Eyebrow: "Shuru karna aasan hai". Title: "Live in three steps". Subtitle: "No website, no developer, no app to install."
  - Step 1: "Set up your shop"
  - Step 2: "Print your QR" (1/4/6/8 cards per A4)
  - Step 3: "Get orders on WhatsApp"
- **Demo.**
  - Eyebrow: "Khud try karo". Title: "See what your customer sees".
  - Body: "Tap + on a few items. The WhatsApp message builds itself — this is the exact format your shop receives."
  - Every view is labelled "Sample shop".
- **Features.**
  - Eyebrow: "Kya kya milta hai". Title: "Everything a local shop needs. Nothing it doesn't."
  - Catalogue: categories & collections; photos, prices & offers; veg/non-veg marks; search.
  - Shop page: your brand; open/closed; offer banner; call, directions, share.
- **Owner.**
  - Eyebrow: "Dukaan aapke control mein". Title: "One simple dashboard for the owner".
  - Points: 3 shops on Paid; analytics for 7 and 30 days (Paid); change your link and the QR is regenerated.
- **Pricing.**
  - Eyebrow: "Saaf pricing". Title: "Start free. Upgrade when you grow."
  - Body: "No commission on any order, on any plan."
  - Free ₹0: 1 shop, 25 items, 3 categories, 2 collections, QR + print sheets, WhatsApp ordering, badge.
  - Pro: 3 shops, 500 items, unlimited categories and collections, analytics, no badge, full branding.
  - Footnote: payments and delivery are not part of DigiDukan.
- **FAQ** ("Aapke sawaal"):
  1. Does the customer need an app?
  2. Normal WhatsApp or Business?
  3. How do I receive an order?
  4. How do customers pay, and do you deliver?
  5. Do you take a commission?
  6. Do I need a website?
  7. What is on the Free plan?
  8. Can I change prices later?
  9. Why an invite code?
- **Final CTA.** Eyebrow: "Aaj hi shuru karo". Title: "Your shop could take its first WhatsApp order today."

Deliberately left out:
- No setup-time number. "5 minutes" was never measured.
- No user counts, testimonials or logos, because none exist yet.
- Nothing from the sales pitch that is not built: Google Rating Bot, WhatsApp campaigns, Elite plan.

## 4. Design direction

- **Brand.** The homepage now uses the storefront's own palette: warm paper backgrounds (`paper`, `paper-2`), ink text, saffron and mango accents, leaf green for checks. The brand blue (`blue-600/700`) is reserved for primary CTAs and the headline accent. WhatsApp green appears only on WhatsApp elements. The page now looks like the product it sells.
- **Type.**
  - English headings: Fraunces (already loaded), medium weight, tight tracking, `text-balance`.
  - Body text: Geist.
  - Hindi uses the sans stack in bold for headings, because Fraunces has no Devanagari.
  - Body text is 15.5–17px. Muted text uses `ink-2` (#4a3f35, AA on paper). `ink-3` is never used for body text.
- **Spacing.**
  - 6xl container (1152px).
  - Sections use py-20 on mobile and py-28 on larger screens.
  - Cards use 24px radii with 1px ink-line borders.
  - Tap targets are 44px or more: CTAs 52px, tabs 44px, FAQ rows 56px.
- **Imagery.**
  - No stock photos.
  - Every visual is the product drawn in code from the seed data in `prisma/seed.ts`: the storefront in a phone frame, the WhatsApp chat with the real message generator, the A4 QR sheet, the setup wizard, the analytics card (labelled sample).
  - The hero QR is a real QR code made with the `qrcode` package and points to `${NEXT_PUBLIC_APP_URL}/s/${NEXT_PUBLIC_DEMO_SHOP_SLUG}`.
- **Logo.** The 1.6 MB `logo.png` is blurry with jagged edges. The homepage uses a crisp inline SVG mark in the same blue (awning + QR) plus a "DigiDukan" wordmark. `logo.png` is kept for the favicon and other pages.
- **Performance.**
  - No new dependencies and no images on the page.
  - The only client JavaScript is the header (menu, language) and the demo.
  - The language is read from a cookie on the server, so the text never flips after load.
- **Accessibility.**
  - Skip link; the decorative mockups are `aria-hidden` or exposed as one image with a label.
  - Demo tabs follow the ARIA tab pattern (arrow keys work), and the order message is in an `aria-live` region.
  - Native `<details>` for the FAQ; visible focus outlines.

## 5. Extra pages

- **Built:** `/pricing` → `/#pricing` and `/features` → `/#features` redirects in `next.config.ts`. These fix the 404s at no cost.
- **Proposed, not built:**
  1. `/for/cafes`, `/for/kirana`, `/for/salons`: SEO landing pages per business type, reusing the demo tabs. Build them once there is one real shop per type to show.
  2. `/privacy` and `/terms`: needed before any paid launch. The footer can link to them once Rahul has the text.
  3. A public live demo shop on production. The hero QR and "Try the demo" could then open a real `/s/…` page. This needs the demo shop to exist in the production database.
