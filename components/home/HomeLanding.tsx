import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CakeSlice,
  Coffee,
  Gift,
  Scissors,
  Shirt,
  Store,
  UtensilsCrossed,
  Check,
  Eye,
  LayoutGrid,
  MessageCircle,
  Plus,
  QrCode,
  ShoppingCart,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import type { HomeCopy, HomeLanguage } from "@/lib/i18n/home";
import { demoShops, paidPlanPrice, salesWhatsAppUrl, shopHost } from "@/lib/marketing";
import { BrandMark } from "./BrandMark";
import { FeatureBento } from "./FeatureBento";
import { HeroFlow } from "./HeroFlow";
import { InnovgeistMark } from "./InnovgeistMark";
import { LiveDemo } from "./LiveDemo";
import { SiteHeader } from "./SiteHeader";
import { WhatsAppChat } from "./WhatsAppChat";

type Props = { copy: HomeCopy; lang: HomeLanguage; qrSvg: string };

const madeForIcons: LucideIcon[] = [Store, Coffee, UtensilsCrossed, CakeSlice, Scissors, Shirt, Gift];


function Qr({ svg, className = "" }: { svg: string; className?: string }) {
  return <span className={`block [&>svg]:h-full [&>svg]:w-full ${className}`} dangerouslySetInnerHTML={{ __html: svg }} />;
}

function Eyebrow({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.01em] ${
        tone === "dark" ? "text-mango" : "text-saffron-deep"
      }`}
    >
      <span className={`h-px w-6 ${tone === "dark" ? "bg-mango/70" : "bg-saffron-deep/60"}`} aria-hidden="true" />
      {children}
    </p>
  );
}

export function HomeLanding({ copy, lang, qrSvg }: Props) {
  const display =
    lang === "hi" ? "font-sans font-bold tracking-[-0.01em] text-balance" : "font-display font-medium tracking-[-0.025em] text-balance";
  const host = shopHost();
  const heroShop = demoShops[0];
  const inviteUrl = salesWhatsAppUrl("Hi, I want an invite code for DigiDukan.");
  const proUrl = salesWhatsAppUrl("Hi, I want to know about the DigiDukan Pro plan.");
  const year = new Date().getFullYear();

  return (
    <div lang={lang} className="theme-blue min-h-screen w-full bg-white text-ink antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <SiteHeader copy={copy.nav} lang={lang} />

      <main id="main">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-white to-white" />
            <div className="absolute -right-32 top-0 h-[620px] w-[620px] rounded-full bg-blue-200/50 blur-3xl" />
            <div className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-blue-100/70 blur-3xl" />
          </div>

          <div className="relative mx-auto grid w-full max-w-[1240px] items-center gap-10 px-4 pb-12 pt-6 sm:px-8 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 lg:pb-14 lg:pt-10 xl:gap-24">
            <div className="max-w-2xl">
              <Eyebrow>{copy.hero.eyebrow}</Eyebrow>
              <h1 className={`mt-4 text-[2.6rem] leading-[1.04] text-ink sm:text-6xl lg:text-[4.1rem] ${display}`}>
                {copy.hero.title}{" "}
                <span className="relative whitespace-normal text-blue-700">{copy.hero.titleAccent}</span>
              </h1>
              <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-ink-2 sm:text-lg">{copy.hero.body}</p>

              <div className="mt-7 flex flex-row gap-2.5 sm:gap-3">
                <Link
                  href="/signup"
                  className="group inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 text-[16px] font-semibold text-white shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_14px_28px_-12px_rgba(37,99,235,0.7)] transition-colors hover:bg-blue-700 sm:flex-none sm:px-7"
                >
                  {copy.hero.primary}
                  <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
                <a
                  href="#demo"
                  className="inline-flex min-h-[52px] flex-1 items-center justify-center rounded-2xl border border-ink-line-strong bg-paper-2/70 px-5 text-[16px] font-semibold text-ink transition-colors hover:bg-paper-3 sm:flex-none sm:px-7"
                >
                  {copy.hero.secondary}
                </a>
              </div>

              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {copy.hero.chips.map((c) => (
                  <li key={c} className="flex items-center gap-1.5 text-[14px] font-medium text-ink">
                    <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-blue-600 text-white">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[13.5px] text-ink-2">
                {copy.hero.invite}{" "}
                {inviteUrl && (
                  <a href={inviteUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline decoration-blue-700/30 underline-offset-4 hover:decoration-blue-700">
                    {copy.hero.inviteLink}
                  </a>
                )}
              </p>
            </div>

            <HeroFlow
              shop={heroShop}
              host={host}
              qrSvg={qrSvg}
              addLabel={copy.demo.add}
              qrCaption={copy.hero.qrCaption}
              copy={copy.hero.flow}
            />
          </div>
        </section>

        <section className="border-y border-blue-100 bg-gradient-to-b from-blue-50/70 to-white py-8" aria-label={copy.madeFor.label}>
          <p className="flex items-center justify-center gap-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-blue-700">
            <span className="h-px w-8 bg-blue-200" aria-hidden="true" />
            {copy.madeFor.label}
            <span className="h-px w-8 bg-blue-200" aria-hidden="true" />
          </p>
          <div className="group relative mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <div className="flex w-max animate-scroll-left gap-3 pr-3 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
              {[0, 1].map((copyIndex) => (
                <ul key={copyIndex} className="flex gap-3" aria-hidden={copyIndex === 1 ? true : undefined}>
                  {copy.madeFor.items.map((label, i) => {
                    const Icon = madeForIcons[i % madeForIcons.length];
                    return (
                      <li
                        key={label}
                        className="flex shrink-0 items-center gap-2.5 rounded-2xl border border-blue-100 bg-white py-2 pl-2 pr-4 text-[15px] font-semibold text-ink shadow-[0_6px_18px_-12px_rgba(37,99,235,0.45)]"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        {label}
                      </li>
                    );
                  })}
                </ul>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-none px-4 sm:px-8 lg:px-14 xl:px-20">
            <div className="max-w-2xl">
              <Eyebrow>{copy.pains.eyebrow}</Eyebrow>
              <h2 className={`mt-3 text-[2rem] leading-[1.1] sm:text-5xl ${display}`}>{copy.pains.title}</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-ink-2">{copy.pains.body}</p>
            </div>
            <ul className="mt-12 grid gap-4 md:grid-cols-3">
              {copy.pains.items.map((p) => (
                <li key={p.before} className="flex flex-col overflow-hidden rounded-3xl border border-ink-line bg-paper">
                  <div className="flex-1 p-6">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-2">{copy.pains.beforeLabel}</p>
                    <p className="mt-3 flex gap-2.5 text-[16px] leading-snug text-ink-2">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-brick" strokeWidth={2.6} aria-hidden="true" />
                      {p.before}
                    </p>
                  </div>
                  <div className="flex-1 border-t border-dashed border-ink-line-strong bg-paper-2 p-6">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-blue-700">{copy.pains.afterLabel}</p>
                    <p className="mt-3 flex gap-2.5 text-[16px] font-medium leading-snug text-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" strokeWidth={2.8} aria-hidden="true" />
                      {p.after}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="how" className="scroll-mt-16 bg-paper py-20 sm:py-28">
          <div className="mx-auto max-w-none px-4 sm:px-8 lg:px-14 xl:px-20">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>{copy.how.eyebrow}</Eyebrow>
              <h2 className={`mt-3 text-[2rem] leading-[1.1] sm:text-5xl ${display}`}>{copy.how.title}</h2>
              <p className="mt-4 text-[17px] text-ink-2">{copy.how.body}</p>
            </div>
            <ol className="mt-14 grid gap-5 lg:grid-cols-3">
              {copy.how.steps.map((s, i) => (
                <li key={s.title} className="flex flex-col overflow-hidden rounded-3xl border border-ink-line bg-paper-2">
                  <div className="relative flex h-52 items-center justify-center overflow-hidden border-b border-ink-line bg-paper-3/60">
                    <div className="relative" aria-hidden="true">
                      {i === 0 && <SetupVisual />}
                      {i === 1 && <QrSheetVisual svg={qrSvg} />}
                      {i === 2 && <OrderVisual />}
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="font-display text-[15px] font-semibold text-saffron-deep tabular">0{i + 1}</p>
                    <h3 className={`mt-1 text-[22px] leading-tight ${display}`}>{s.title}</h3>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-ink-2">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex justify-center">
              <Link
                href="/signup"
                className="group inline-flex min-h-[52px] items-center gap-2 rounded-2xl bg-ink px-7 text-[16px] font-semibold text-paper transition-colors hover:bg-ink-2"
              >
                {copy.hero.primary}
                <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section id="demo" className="scroll-mt-16 py-20 sm:py-28">
          <div className="mx-auto max-w-none px-4 sm:px-8 lg:px-14 xl:px-20">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>{copy.demo.eyebrow}</Eyebrow>
              <h2 className={`mt-3 text-[2rem] leading-[1.1] sm:text-5xl ${display}`}>{copy.demo.title}</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-ink-2">{copy.demo.body}</p>
            </div>
            <div className="mt-10">
              <LiveDemo shops={demoShops} copy={copy.demo} host={host} />
            </div>
          </div>
        </section>

        <section id="features" className="relative scroll-mt-16 overflow-hidden bg-paper py-20 sm:py-28">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-blue-100/60 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto max-w-none px-4 sm:px-8 lg:px-14 xl:px-20">
            <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
              <div>
                <Eyebrow>{copy.features.eyebrow}</Eyebrow>
                <h2 className={`mt-3 text-[2rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem] ${display}`}>
                  {copy.features.title} <span className="text-blue-700">{copy.features.titleAccent}</span>
                </h2>
              </div>
              <div className="lg:pb-2">
                <p className="text-[17px] leading-relaxed text-ink-2">{copy.features.body}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {copy.features.groups.map((g) => (
                    <li key={g.title} className="rounded-full border border-blue-200 bg-white px-3 py-1 text-[13px] font-semibold text-blue-700">
                      {g.title} · {g.items.length}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-12">
              <FeatureBento items={copy.features.groups.flatMap((g) => g.items)} />
            </div>
          </div>
        </section>

        <section className="bg-ink py-20 text-paper sm:py-28">
          <div className="mx-auto grid max-w-none items-center gap-12 px-4 sm:px-8 lg:px-14 xl:px-20 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <Eyebrow tone="dark">{copy.owner.eyebrow}</Eyebrow>
              <h2 className={`mt-3 text-[2rem] leading-[1.1] text-paper sm:text-5xl ${display}`}>{copy.owner.title}</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-paper/75">{copy.owner.body}</p>
              <ul className="mt-8 space-y-4">
                {copy.owner.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[16px] leading-snug text-paper/90">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mango text-ink">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4 sm:grid-cols-[1.35fr_1fr]" aria-hidden="true">
              <div className="rounded-3xl bg-paper-2 p-5 text-ink shadow-2xl">
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-2 text-[15px] font-semibold">
                    <BarChart3 className="h-4 w-4 text-blue-700" />
                    {copy.owner.statsTitle}
                  </p>
                  <span className="rounded-full bg-paper-3 px-2.5 py-1 text-[11px] font-medium text-ink-2">{copy.owner.statsRange}</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {[
                    { Icon: Eye, v: "412" },
                    { Icon: QrCode, v: "268" },
                    { Icon: MessageCircle, v: "57" },
                    { Icon: ShoppingCart, v: "143" },
                  ].map(({ Icon, v }, i) => (
                    <div key={i} className="rounded-2xl border border-ink-line bg-paper p-3">
                      <Icon className="h-4 w-4 text-ink-2" />
                      <p className="mt-2 font-display text-[24px] font-semibold leading-none tabular">{v}</p>
                      <p className="mt-1 text-[11.5px] text-ink-2">{copy.owner.stats[i]}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex h-16 items-end gap-1.5">
                  {[38, 52, 44, 70, 62, 88, 76].map((h, i) => (
                    <span key={i} className="flex-1 rounded-t-md bg-blue-600/85" style={{ height: `${h}%` }} />
                  ))}
                </div>
                <p className="mt-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-2">{copy.owner.sample}</p>
              </div>
              <div className="rounded-3xl bg-paper-2 p-5 text-ink shadow-2xl">
                <p className="flex items-center gap-2 text-[15px] font-semibold">
                  <LayoutGrid className="h-4 w-4 text-blue-700" />
                  {copy.owner.qrTitle}
                </p>
                <p className="mt-0.5 text-[12px] text-ink-2">{copy.owner.qrBody}</p>
                <div className="mx-auto mt-4 grid aspect-[210/297] w-full max-w-[150px] grid-cols-2 gap-1.5 rounded-md bg-white p-2 shadow-[0_8px_24px_-8px_rgba(11,27,58,0.3)] ring-1 ring-ink-line">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="flex flex-col items-center justify-center rounded border border-dashed border-ink-line-strong p-1">
                      <Qr svg={qrSvg} className="w-full" />
                      <span className="mt-0.5 text-[5.5px] font-bold uppercase tracking-wide text-ink">Scan to order</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {copy.owner.layouts.map((l, i) => (
                    <span
                      key={l}
                      className={`rounded-md px-2 py-1 text-[11px] font-semibold ${i === 1 ? "bg-ink text-paper" : "bg-paper-3 text-ink-2"}`}
                    >
                      {l}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-16 py-20 sm:py-28">
          <div className="mx-auto max-w-none px-4 sm:px-8 lg:px-14 xl:px-20">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>{copy.pricing.eyebrow}</Eyebrow>
              <h2 className={`mt-3 text-[2rem] leading-[1.1] sm:text-5xl ${display}`}>{copy.pricing.title}</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-ink-2">{copy.pricing.body}</p>
            </div>
            <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
              <article className="flex flex-col rounded-3xl border border-ink-line bg-paper p-7 sm:p-8">
                <h3 className="text-[18px] font-semibold text-ink">{copy.pricing.free.name}</h3>
                <p className="mt-1 text-[15px] text-ink-2">{copy.pricing.free.blurb}</p>
                <p className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-5xl font-semibold tracking-tight tabular">{copy.pricing.free.price}</span>
                  <span className="text-[15px] text-ink-2">{copy.pricing.free.per}</span>
                </p>
                <ul className="mt-7 flex-1 space-y-3">
                  {copy.pricing.free.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-[15.5px] text-ink">
                      <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-blue-600" strokeWidth={2.6} aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/signup"
                  className="mt-8 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 text-[16px] font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  {copy.pricing.free.cta}
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </Link>
              </article>
              <article className="relative flex flex-col overflow-hidden rounded-3xl bg-ink p-7 text-paper sm:p-8">
                <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-600/30 blur-3xl" aria-hidden="true" />
                <div className="relative flex items-center justify-between gap-3">
                  <h3 className="text-[18px] font-semibold">{copy.pricing.paid.name}</h3>
                  <span className="rounded-full bg-mango px-2.5 py-1 text-[11.5px] font-semibold text-ink">{copy.pricing.paid.badge}</span>
                </div>
                <p className="relative mt-1 text-[15px] text-paper/75">{copy.pricing.paid.blurb}</p>
                <p className="relative mt-6 flex items-baseline gap-2">
                  <span className={`font-display font-semibold tracking-tight tabular ${paidPlanPrice ? "text-5xl" : "text-[2.1rem] leading-[3rem]"}`}>
                    {paidPlanPrice || copy.pricing.paid.price}
                  </span>
                </p>
                <ul className="relative mt-7 flex-1 space-y-3">
                  {copy.pricing.paid.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-[15.5px] text-paper/90">
                      <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-mango" strokeWidth={2.6} aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                {proUrl ? (
                  <a
                    href={proUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative mt-8 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-paper px-6 text-[16px] font-semibold text-ink transition-colors hover:bg-paper-3"
                  >
                    <WhatsAppIcon className="h-[18px] w-[18px]" />
                    {copy.pricing.paid.price}
                  </a>
                ) : (
                  <Link
                    href="/signup"
                    className="relative mt-8 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-paper px-6 text-[16px] font-semibold text-ink transition-colors hover:bg-paper-3"
                  >
                    {copy.pricing.paid.cta}
                    <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                  </Link>
                )}
              </article>
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-center text-[14px] leading-relaxed text-ink-2">{copy.pricing.footnote}</p>
          </div>
        </section>

        <section id="faq" className="scroll-mt-16 border-t border-ink-line bg-paper py-20 sm:py-28">
          <div className="mx-auto grid max-w-none gap-10 px-4 sm:px-8 lg:px-14 xl:px-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <Eyebrow>{copy.faq.eyebrow}</Eyebrow>
              <h2 className={`mt-3 text-[2rem] leading-[1.1] sm:text-5xl ${display}`}>{copy.faq.title}</h2>
            </div>
            <div className="divide-y divide-ink-line border-y border-ink-line">
              {copy.faq.items.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[16.5px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-line bg-paper-2 transition-transform group-open:rotate-45">
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="pb-5 pr-12 text-[15.5px] leading-relaxed text-ink-2">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#0b1b3a] px-4 pt-16 sm:px-8 sm:pt-24 lg:px-14 xl:px-20">
          <div className="relative mx-auto max-w-none overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-blue-600 via-blue-700 to-[#12306e] px-6 py-14 text-center text-white shadow-[0_40px_80px_-40px_rgba(37,99,235,0.7)] sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
              <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-400/40 blur-3xl" />
              <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-sky-300/25 blur-3xl" />
            </div>
            <div className="relative mx-auto max-w-2xl">
              <p className="text-[13px] font-semibold text-blue-100">{copy.final.eyebrow}</p>
              <h2 className={`mt-3 text-[2rem] leading-[1.1] sm:text-5xl ${display}`}>{copy.final.title}</h2>
              <p className="mx-auto mt-4 max-w-lg text-[17px] leading-relaxed text-blue-100">{copy.final.body}</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/signup"
                  className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-white px-7 text-[16px] font-semibold text-blue-700 transition-colors hover:bg-blue-50"
                >
                  {copy.final.primary}
                  <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-2xl border border-white/30 px-7 text-[16px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {copy.final.secondary}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative overflow-hidden bg-[#0b1b3a] text-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-blue-500/15 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-none px-4 pb-10 pt-20 sm:px-8 lg:px-14 xl:px-20">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.5fr_0.5fr_1.6fr] lg:gap-10">
            <div>
              <Link href="/" className="inline-flex items-center gap-2.5">
                <BrandMark className="h-9 w-9" />
                <span className="text-[20px] font-semibold tracking-[-0.02em] text-white">
                  Digi<span className="text-blue-400">Dukan</span>
                </span>
              </Link>
              <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-blue-100/80">{copy.footer.tagline}</p>
              {inviteUrl && (
                <a
                  href={inviteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-9 items-center gap-2 text-[14.5px] font-medium text-blue-50/85 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25d366]" />
                  {copy.footer.chat}
                </a>
              )}
              <a
                href="https://innovgeist.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-10 inline-flex items-center gap-3 border-t border-white/10 pt-6 text-blue-50/85 transition-colors hover:text-white"
              >
                <InnovgeistMark className="h-9 w-11 shrink-0 text-[#f1eeea]" />
                <span>
                  <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-blue-100/55">{copy.footer.by}</span>
                  <span className="block text-[17px] font-semibold tracking-[-0.01em] text-white group-hover:underline group-hover:decoration-white/40 group-hover:underline-offset-4">Innovgeist</span>
                </span>
              </a>
            </div>

            <nav aria-label={copy.footer.product}>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-blue-300">{copy.footer.product}</p>
              <ul className="mt-4 space-y-1">
                {copy.nav.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="inline-flex min-h-9 items-center text-[15px] text-blue-50/85 transition-colors hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label={copy.footer.account}>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-blue-300">{copy.footer.account}</p>
              <ul className="mt-4 space-y-1">
                <li>
                  <Link href="/signup" className="inline-flex min-h-9 items-center text-[15px] text-blue-50/85 transition-colors hover:text-white">
                    {copy.nav.start}
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="inline-flex min-h-9 items-center text-[15px] text-blue-50/85 transition-colors hover:text-white">
                    {copy.nav.login}
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label={copy.footer.more}>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-blue-300">{copy.footer.more}</p>
              <p className="mt-1.5 text-[13.5px] text-blue-100/60">{copy.footer.moreBody}</p>
              <ul className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {copy.footer.products.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className="group block">
                      <span className="flex items-center gap-1 text-[15px] font-semibold text-blue-50/90 transition-colors group-hover:text-white">
                        {p.name}
                        <ArrowUpRight className="h-3.5 w-3.5 text-blue-300/70 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                      </span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-blue-100/55">{p.body}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-[13px] text-blue-100/60 md:flex-row md:items-center md:justify-between">
            <p>
              © {year} DigiDukan. {copy.footer.rights}
            </p>
            <p className="text-blue-100/60">{copy.footer.made}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SetupVisual() {
  return (
    <div className="w-[230px] rotate-[-2deg] rounded-2xl border border-ink-line bg-white p-4 shadow-[0_18px_36px_-18px_rgba(11,27,58,0.4)]">
      <div className="flex items-center justify-between text-[10px] font-semibold text-ink-2">
        <span>Step 3 of 7</span>
        <span>Create shop</span>
      </div>
      <div className="mt-2 h-1.5 rounded-full bg-paper-3">
        <div className="h-full w-[43%] rounded-full bg-blue-600" />
      </div>
      <div className="mt-3 space-y-2">
        <div className="rounded-lg border border-ink-line px-2.5 py-1.5">
          <p className="text-[8.5px] font-medium text-ink-2">Shop name</p>
          <p className="text-[12px] font-semibold text-ink">Sharma Kirana Store</p>
        </div>
        <div className="rounded-lg border border-ink-line px-2.5 py-1.5">
          <p className="text-[8.5px] font-medium text-ink-2">WhatsApp number</p>
          <p className="text-[12px] font-semibold text-ink tabular">+91 98765 43210</p>
        </div>
        <div className="flex items-center gap-1.5 pt-0.5">
          {["#2563EB", "#0EA5E9", "#1E3A8A", "#7C3AED", "#15803D"].map((c, i) => (
            <span key={c} className={`h-5 w-5 rounded-full ${i === 0 ? "ring-2 ring-ink ring-offset-2" : ""}`} style={{ background: c }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function QrSheetVisual({ svg }: { svg: string }) {
  return (
    <div className="relative">
      <div className="grid w-[124px] rotate-[3deg] grid-cols-2 gap-1.5 rounded-md bg-white p-2 shadow-[0_18px_36px_-18px_rgba(11,27,58,0.45)] ring-1 ring-ink-line" style={{ aspectRatio: "210 / 297" }}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex flex-col items-center justify-center rounded border border-dashed border-ink-line-strong p-1">
            <Qr svg={svg} className="w-full" />
            <span className="mt-0.5 text-[5.5px] font-bold uppercase tracking-wide text-ink">Scan to order</span>
          </div>
        ))}
      </div>
      <span className="absolute -right-16 top-4 rounded-full bg-ink px-2.5 py-1 text-[10px] font-semibold text-paper shadow">A4 · 4 per page</span>
    </div>
  );
}

function OrderVisual() {
  return (
    <div className="w-[240px] rotate-[-1.5deg] overflow-hidden rounded-2xl border border-ink-line shadow-[0_18px_36px_-18px_rgba(11,27,58,0.4)]">
      <div className="h-[170px]">
        <WhatsAppChat
          shopName="Sharma Kirana Store"
          color="#15803D"
          compact
          message={"Hello, I want to order from *Sharma Kirana Store*.\n\nItems:\n1. Atta 5kg x1 - ₹265\n2. Toor Dal 1kg x2 - ₹340"}
        />
      </div>
    </div>
  );
}
