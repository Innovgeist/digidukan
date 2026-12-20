# Homepage research — DigiDukan

Date: 21 Dec 2026. Branch: `feat/homepage-rework`.

Two parts: (A) what the product really does today, verified in code, and (B) how the market presents similar products. Only Part A features are allowed on the homepage.

---

## A. What DigiDukan actually does (verified in code)

| Area | Built feature | Where in code |
|---|---|---|
| Owner signup | Email + password + **invite code** (signup is invite-gated) | `lib/validations/auth.ts` (`inviteCode` required), `app/(auth)/signup/page.tsx` |
| Onboarding | 7-step wizard: account, business type, shop (name, slug, phone, WhatsApp), branding (logo, cover, colour), first category, first items, publish + QR | `app/(owner)/onboarding/steps/Step1..Step7` |
| Catalogue | Categories, items (name, price, old price, description, photo, available/sold out, featured, bestseller, veg/non-veg/egg mark), collections (e.g. Bestsellers, Wedding Season) | `lib/actions/item.ts`, `category.ts`, `collection.ts` |
| Images | Upload to Cloudinary | `lib/actions/upload.ts` |
| Storefront `/s/[slug]` | Cover + logo + shop colour, Open/Closed pill, offer banner, Call / WhatsApp / Directions / Share buttons, featured carousel, collection chips, category tabs, search, item grid, cart drawer with qty stepper and order note | `components/storefront/*` |
| WhatsApp order | Cart becomes a pre-filled WhatsApp message: shop name, numbered items with qty and line total, estimated total, customer note, "Please confirm availability and delivery details." Opens `wa.me/<number>` | `lib/whatsapp.ts` |
| QR | QR for the shop link, download, **QR Studio** print sheets on A4 with 1, 4, 6 or 8 cards per page; QR regenerated when slug changes | `components/owner/QRStudio.tsx`, `lib/qr-studio-presets.ts`, `app/api/owner/shops/[shopId]/qr/regenerate` |
| Shop settings | Open/closed toggle, offer banner text on/off | `app/(owner)/shops/[shopId]/settings/ShopSettingsForm.tsx` |
| Analytics (paid) | Storefront views, QR scans, WhatsApp orders (clicks), call clicks, share clicks, map clicks, cart adds; 7 and 30 days | `app/(owner)/shops/[shopId]/analytics/page.tsx` |
| Plans | Free: 1 shop, 25 items, 3 categories, 2 collections, no analytics, "Made with DigiDukan" watermark. Paid Monthly: 3 shops, 500 items, unlimited categories/collections, analytics, no watermark, full branding | `prisma/seed.ts`, `docs/BUSINESS-RULES.md` |
| Super admin | Owners, shops, plans, flags, impersonation with logs, premium "heritage" theme toggle per shop | `app/(admin)/admin/*` |

### Not built (must NOT appear on the homepage)
- Online payments, delivery, order management, inventory, customer accounts, reviews, coupons, multilingual storefront, custom domains (PRD out of scope).
- Business hours: the schema has `ShopHours`, but the settings form always saves `businessHoursEnabled: false`, so hours are not an owner-facing feature yet.
- Everything in the internal Hinglish sales pitch that is not in this repo: Google Rating Bot, WhatsApp ad campaigns, Elite plan, directory listing, multiple QR codes per shop, peak-hour analytics. The pitch prices (₹4,000/yr Pro, ₹8,000/yr Elite) also do not match the two plans in code (Free / Paid Monthly), so **no paid price is shown** until Rahul confirms it.
- No real customer count, testimonials or logos exist, so none are shown.

### Consequences for the page
- "No commission" is safe to say: DigiDukan never touches the money. The order is a WhatsApp message and payment happens between shop and customer.
- "No app for customers" is safe: the storefront is a web page opened from the QR or link.
- "Free plan" is safe (seeded Free plan, ₹0, no card because there is no payment flow).
- Signup needs an invite code. The page must say so near the main CTA, or people hit a wall on `/signup`.
- Hero time claim: the previous page said "5 minutes". This has not been measured, so the new page avoids a number.

---

## B. Market research (homepages fetched 21 Dec 2026)

### Competitors

| Product | Hero | CTA | Visual | Notes |
|---|---|---|---|---|
| [Dukaan](https://mydukaan.io/) | "Launch Your Online Store" / "Go live in 30 seconds" | START FREE, See Demo | Terminal-style mock, link to a demo store | Prices shown (Free + 4.99%/order; paid from ₹1,999/yr). "Active Stores" counter rendered **0**: a broken stat hurts trust. English only. |
| [Instamojo](https://www.instamojo.com/) | "Sell online with your own website" | Get started for free | Before/after comparison | "20 Lakh small businesses", example stores by category, prices shown (₹0, from ₹3,999/yr). |
| [Shopify India](https://www.shopify.com/in) | "Be the next…" (rotating) | Start for free | Brand-led, ~20 sections | Aspirational; poor fit for kirana owners. No ₹ prices on home. |
| [WhatsApp Business app](https://whatsappbusiness.com/products/business-app/) | "Business App" | Store badges | Lifestyle photos of shopkeepers | Benefit-verb sections; no price. |
| [Take App](https://take.app/) | "Online Store for WhatsApp & Order Management", "0% sales commission" | Start free | Sample restaurant **next to a WhatsApp chat with the structured order** | Closest analogue. FAQ: free store? only WhatsApp? commission? skills needed? Free plan + ₹999/mo. |
| [OkCredit](https://okcredit.in/) | "Digital Udhar Bahi Khata App" / "Udhar likho. Yaad dilao. Wasool karo." | Store badges, "Web par chalayein" | Phone mock of "Ramesh Kirana" + **WhatsApp reminder bubble**, watermarked SAMPLE | Best tone model for kirana: Hinglish eyebrow on every section ("Har Dhandhe Ke Liye", "Aapke Sawaal"), "Bilkul free, hamesha ke liye". |
| [Khatabook](https://khatabook.com/en) | "Business hua Easy!" | — | Celebrity cutout | "100% free", "0% Fees on QR Transactions". |
| [Dotpe](https://www.dotpe.in/) | "One restaurant system for your guests, your team and you" | Get started / Request demo | Kiosk + table QR + POS composite | **Use-case tabs by venue type**, FAQ, no prices. |
| [Petpooja](https://www.petpooja.com/) | "All-in-One Software…" | Get Started (demo form) | — | Enterprise, demo-led. |
| [Zobaze](https://zobaze.com/) | "Trusted by Millions of Business Owners" | Play Store | POS mock | Shows GST/Udyam numbers as trust. |

Could not fetch: bikayi.com (redirects to a Notion memo with no text), mydigimenu.com (nav only). Nothing is reported for them.

### Patterns
- The primary CTA always contains "free" (Dukaan, Instamojo, Shopify, Take App). Small-shop tools add "free forever / no hidden charges" (OkCredit, Khatabook).
- "No commission" is a headline differentiator (Take App, Khatabook); Dukaan charges 4.99% on its free plan.
- The strongest visuals show **the result**: the WhatsApp message next to the product UI (OkCredit, Take App). Abstract mocks (Dukaan's terminal) say less to a shopkeeper.
- Examples by business type (Dotpe tabs, Instamojo categories, OkCredit "Har Dhandhe Ke Liye").
- Trust in this market is numeric and local (lakh/crore users, cities, Play Store rating). DigiDukan has none yet, so it should lean on **showing the real product** and plain honesty instead of fake numbers.
- Hinglish is rare but memorable; OkCredit's "English body + Hinglish eyebrows" is readable for non-Hindi states too.
- FAQ near the end is standard (OkCredit, Dotpe, Take App).

### Supporting data
- India web traffic Nov 2026: **83.81% mobile**, 15.58% desktop ([StatCounter](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/india)).
- ~57% of viewing time is above the fold, 74% in the first two screenfuls ([NN/g, Scrolling and Attention](https://www.nngroup.com/articles/scrolling-and-attention/)). The first phone screen must carry value, CTA and visual.
- India has 65M+ SMBs but only ~5M sell online (Meta/Bain via [TechCrunch, Sep 2024](https://techcrunch.com/2024/09/12/whatsapp-brings-meta-verified-customized-messages-to-small-businesses-in-india)).
- WhatsApp Business keeps adding India SMB tools ([Business Standard, Sep 2025](https://www.business-standard.com/companies/news/whatsapp-expands-business-tools-features-india-125091601364_1.html); [Meta, May 2026](https://about.fb.com/news/2026/05/introducing-business-ai-on-whatsapp-for-small-businesses-in-india/)).
- 68% of Indian-language internet users find local-language content more reliable (Google-KPMG 2017, dated) ([PDF](https://assets.kpmg.com/content/dam/kpmg/in/pdf/2017/04/Indian-languages-Defining-Indias-Internet.pdf)).
- Mobile landing practice: one primary CTA early, specific button text ([Smashing Magazine](https://www.smashingmagazine.com/2016/12/strategies-for-effective-mobile-landing-pages/)).

### Naming note
Zobaze's blog links a post titled "What is DigiDukaan?", and a Pakistani app "DigiDokaan" ([App Store](https://apps.apple.com/us/app/id1591178970)) sells a similar WhatsApp-store idea. Worth a trademark/SEO check.

---

## C. Takeaways applied to the new homepage
1. Hero = outcome + WhatsApp proof: a phone with a real-looking storefront and the exact WhatsApp order message format from `lib/whatsapp.ts`.
2. One primary CTA with "free" in it ("Start free"), repeated after the demo, in pricing and at the end. Secondary: "Try the demo" (in-page interactive demo).
3. Objection chips under the CTA: free plan, no app for customers, zero commission.
4. Order: hero → made-for strip → problem/solution → 3 steps → interactive demo with business-type tabs → features → owner dashboard → pricing → FAQ → final CTA.
5. Free plan limits shown exactly; paid price left as a placeholder until confirmed.
6. Light Hinglish: English body, Hinglish eyebrows; full Hindi version behind a toggle (kept from the old page).
7. Sample shops (from `prisma/seed.ts`) clearly labelled as sample data. No fake numbers or testimonials.
8. Say plainly what it is not: no payments or delivery; customers pay you the usual way.
9. FAQ covers: app needed? website needed? normal WhatsApp ok? commission? payments? free plan limits? print QR? change prices? invite code?
10. Mobile-first: value + CTA + visual in the first 844px screen at 390px width.
11. Make the QR tangible: a printed counter-card style QR, like the QR Studio output.
