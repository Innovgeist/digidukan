"use client";

import { useId, useState } from "react";
import { ArrowRight, RotateCcw, Scissors, Shirt, UtensilsCrossed } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { generateWhatsAppMessage } from "@/lib/whatsapp";
import type { DemoShop } from "@/lib/marketing";
import type { HomeCopy } from "@/lib/i18n/home";
import { PhoneFrame } from "./PhoneFrame";
import { ShopCover, ShopLogo, ShopLogoBadge } from "./ShopBrand";
import { StorefrontScreen } from "./StorefrontScreen";
import { WhatsAppChat } from "./WhatsAppChat";

const tabIcons = { restaurant: UtensilsCrossed, boutique: Shirt, salon: Scissors } as const;

const starter: Record<DemoShop["key"], Record<string, number>> = {
  restaurant: { r1: 2, r5: 1 },
  boutique: { b2: 1 },
  salon: { s1: 1, s3: 1 },
};

export function LiveDemo({ shops, copy, host }: { shops: DemoShop[]; copy: HomeCopy["demo"]; host: string }) {
  const [active, setActive] = useState<DemoShop["key"]>("restaurant");
  const [carts, setCarts] = useState(starter);
  const baseId = useId();
  const shop = shops.find((s) => s.key === active) ?? shops[0];
  const quantities = carts[shop.key];

  const lines = shop.items
    .filter((i) => (quantities[i.id] ?? 0) > 0)
    .map((i) => ({ itemId: i.id, name: i.name, price: i.price, quantity: quantities[i.id] }));
  const total = lines.reduce((s, l) => s + l.price * l.quantity, 0);
  const count = lines.reduce((s, l) => s + l.quantity, 0);
  const message = lines.length ? generateWhatsAppMessage(shop.name, lines, total) : null;

  const change = (id: string, delta: number) =>
    setCarts((prev) => {
      const next = Math.max(0, Math.min(9, (prev[shop.key][id] ?? 0) + delta));
      return { ...prev, [shop.key]: { ...prev[shop.key], [id]: next } };
    });

  const onTabKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const idx = shops.findIndex((s) => s.key === active);
    const nextIdx = (idx + (e.key === "ArrowRight" ? 1 : -1) + shops.length) % shops.length;
    setActive(shops[nextIdx].key);
    document.getElementById(`${baseId}-tab-${shops[nextIdx].key}`)?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label={copy.title}
        onKeyDown={onTabKey}
        className="mx-auto flex w-full max-w-md items-center gap-1 rounded-2xl border border-ink-line bg-paper-2 p-1 shadow-[0_1px_0_rgba(11,27,58,0.04)]"
      >
        {shops.map((s) => {
          const Icon = tabIcons[s.key];
          const on = s.key === active;
          return (
            <button
              key={s.key}
              id={`${baseId}-tab-${s.key}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${baseId}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(s.key)}
              className={`flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl px-2 text-[13.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                on ? "bg-ink text-paper shadow-sm" : "text-ink-2 hover:bg-paper-3"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {copy.tabs[s.key]}
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="mt-10 grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-6"
      >
        <div className="flex flex-col items-center lg:items-end">
          <PhoneFrame className="h-[600px] w-[300px] sm:h-[620px] sm:w-[310px]">
            <StorefrontScreen
              shop={shop}
              host={host}
              quantities={quantities}
              onChange={change}
              addLabel={copy.add}
              scroll
              cover={<ShopCover kind={shop.key} name={shop.name} />}
              logo={<ShopLogoBadge kind={shop.key} />}
            />
          </PhoneFrame>
          <p className="mt-4 text-center text-[13px] text-ink-2 lg:pr-6">
            <span className="rounded-full bg-mango-soft px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
              {copy.sample}
            </span>
          </p>
        </div>

        <div className="hidden flex-col items-center gap-2 text-ink-3 lg:flex" aria-hidden="true">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ink-line bg-paper-2">
            <ArrowRight className="h-5 w-5 text-ink-2" />
          </span>
        </div>

        <div className="mx-auto w-full max-w-[400px] lg:mx-0">
          <div className="overflow-hidden rounded-3xl border border-ink-line bg-paper-2 shadow-[0_30px_60px_-30px_rgba(11,27,58,0.35)]">
            <div className="flex items-center justify-between gap-3 border-b border-ink-line px-4 py-3">
              <p className="flex items-center gap-2 text-[14px] font-semibold text-ink">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25d366] text-[#073b20]">
                  <WhatsAppIcon className="h-4 w-4" />
                </span>
                {copy.chatTitle}
              </p>
              <button
                type="button"
                onClick={() => setCarts((prev) => ({ ...prev, [shop.key]: {} }))}
                disabled={!count}
                className="inline-flex min-h-9 items-center gap-1 rounded-lg px-2.5 text-[12.5px] font-medium text-ink-2 hover:bg-paper-3 disabled:opacity-40"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {copy.reset}
              </button>
            </div>
            <div className="h-[340px]" aria-live="polite">
              <WhatsAppChat shopName={shop.name} color={shop.primaryColor} message={message}
                empty={copy.chatEmpty}
                avatar={<ShopLogo kind={shop.key} className="h-7 w-7" />}
              />
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-ink-line px-4 py-3.5">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">{copy.total}</p>
                <p className="font-display text-[22px] font-semibold leading-tight text-ink tabular">
                  ₹{total.toLocaleString("en-IN")}
                  <span className="ml-1.5 font-sans text-[12px] font-medium text-ink-2">
                    · {count} {copy.items}
                  </span>
                </p>
              </div>
              <span
                className={`inline-flex h-11 items-center gap-1.5 rounded-xl px-4 text-[13.5px] font-semibold ${count ? "bg-[#25d366] text-[#073b20]" : "bg-paper-3 text-ink-3"}`}
                aria-hidden="true"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {copy.send}
              </span>
            </div>
          </div>
          <p className="mt-4 text-[13.5px] leading-relaxed text-ink-2">{copy.chatHint}</p>
        </div>
      </div>
      <p className="mt-8 text-center text-[12.5px] text-ink-2">{copy.note}</p>
    </div>
  );
}
