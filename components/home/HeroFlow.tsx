"use client";

import { useEffect, useId, useState } from "react";
import { Link2, Loader2, Lock } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { generateWhatsAppMessage } from "@/lib/whatsapp";
import type { DemoShop } from "@/lib/marketing";
import type { HomeCopy } from "@/lib/i18n/home";
import { BrandMark } from "./BrandMark";
import { PhoneFrame } from "./PhoneFrame";
import { ShopCover, ShopLogo, ShopLogoBadge } from "./ShopBrand";
import { StorefrontScreen } from "./StorefrontScreen";
import { WhatsAppChat } from "./WhatsAppChat";

type Phase = "scan" | "detect" | "load" | "browse" | "add1" | "add2" | "add3" | "view" | "cart" | "send" | "chat";

const timeline: { phase: Phase; ms: number; step: number }[] = [
  { phase: "scan", ms: 1900, step: 0 },
  { phase: "detect", ms: 1100, step: 0 },
  { phase: "load", ms: 1000, step: 1 },
  { phase: "browse", ms: 1000, step: 1 },
  { phase: "add1", ms: 750, step: 2 },
  { phase: "add2", ms: 750, step: 2 },
  { phase: "add3", ms: 1000, step: 2 },
  { phase: "view", ms: 750, step: 3 },
  { phase: "cart", ms: 1900, step: 3 },
  { phase: "send", ms: 900, step: 4 },
  { phase: "chat", ms: 4000, step: 4 },
];

const quantitiesFor: Partial<Record<Phase, Record<string, number>>> = {
  add1: { r1: 1 },
  add2: { r1: 2 },
  add3: { r1: 2, r2: 1 },
  view: { r1: 2, r2: 1 },
  cart: { r1: 2, r2: 1 },
  send: { r1: 2, r2: 1 },
};

const tapFor: Partial<Record<Phase, string>> = { add1: "r1", add2: "r1", add3: "r2", view: "view" };

const rupee = (n: number) => `₹${n.toLocaleString("en-IN")}`;

type Props = {
  shop: DemoShop;
  host: string;
  qrSvg: string;
  addLabel: string;
  qrCaption: string;
  copy: HomeCopy["hero"]["flow"];
};

export function HeroFlow({ shop, host, qrSvg, addLabel, qrCaption, copy }: Props) {
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % timeline.length), timeline[index].ms);
    return () => window.clearTimeout(id);
  }, [index, reduced]);

  const current = reduced ? timeline[8] : timeline[index];
  const phase = current.phase;
  const finalQty = quantitiesFor.add3 ?? {};
  const lines = shop.items
    .filter((i) => (finalQty[i.id] ?? 0) > 0)
    .map((i) => ({ itemId: i.id, name: i.name, price: i.price, quantity: finalQty[i.id] }));
  const total = lines.reduce((s, l) => s + l.price * l.quantity, 0);
  const message = generateWhatsAppMessage(shop.name, lines, total);
  const inStore = ["browse", "add1", "add2", "add3", "view", "cart", "send"].includes(phase);

  return (
    <div className="flex justify-center">
      <div className="flex flex-col items-center">
        <PhoneFrame className="h-[560px] w-[276px] sm:h-[600px] sm:w-[296px] xl:h-[640px] xl:w-[316px]" label={`${copy.steps.join(", ")}: ${shop.name}`}>
          <div className="h-full" aria-hidden="true">
            {(phase === "scan" || phase === "detect") && (
              <CameraScreen shop={shop} host={host} qrSvg={qrSvg} detected={phase === "detect"} copy={copy} qrCaption={qrCaption} />
            )}
            {phase === "load" && <LoadingScreen host={host} slug={shop.slug} powered={copy.powered} />}
            {inStore && (
              <div className="relative h-full animate-fade-in">
                <StorefrontScreen
                  shop={shop}
                  host={host}
                  quantities={quantitiesFor[phase] ?? {}}
                  addLabel={addLabel}
                  cover={<ShopCover kind={shop.key} name={shop.name} />}
                  logo={<ShopLogoBadge kind={shop.key} />}
                  tap={tapFor[phase]}
                />
                {(phase === "cart" || phase === "send") && (
                  <CartSheet lines={lines} total={total} sending={phase === "send"} copy={copy} />
                )}
              </div>
            )}
            {phase === "chat" && (
              <div className="flex h-full flex-col animate-fade-in">
                <div className="flex items-center justify-between bg-[#075e54] px-5 pb-1 pt-2.5 text-[10px] font-semibold text-white">
                  <span>9:42</span>
                  <WhatsAppIcon className="h-3 w-3" />
                </div>
                <div className="min-h-0 flex-1">
                  <WhatsAppChat shopName={shop.name} color={shop.primaryColor} message={message} compact animate avatar={<ShopLogo kind={shop.key} className="h-7 w-7" />} />
                </div>
              </div>
            )}
          </div>
        </PhoneFrame>
      </div>
    </div>
  );
}

function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`flex items-center justify-between px-5 pb-1 pt-2.5 text-[10px] font-semibold ${dark ? "text-white" : "text-ink"}`}>
      <span>9:41</span>
      <span className="flex items-end gap-[1.5px]">
        <span className={`h-1 w-[3px] rounded-sm ${dark ? "bg-white" : "bg-ink"}`} />
        <span className={`h-1.5 w-[3px] rounded-sm ${dark ? "bg-white" : "bg-ink"}`} />
        <span className={`h-2 w-[3px] rounded-sm ${dark ? "bg-white" : "bg-ink"}`} />
        <span className={`h-2.5 w-[3px] rounded-sm ${dark ? "bg-white/40" : "bg-ink/30"}`} />
      </span>
    </div>
  );
}

function CameraScreen({
  shop,
  host,
  qrSvg,
  detected,
  copy,
  qrCaption,
}: {
  shop: DemoShop;
  host: string;
  qrSvg: string;
  detected: boolean;
  copy: HomeCopy["hero"]["flow"];
  qrCaption: string;
}) {
  const corner = `absolute h-7 w-7 transition-colors duration-300 ${detected ? "border-blue-400" : "border-white/90"}`;
  return (
    <div className="relative flex h-full flex-col bg-[#3d2612] text-white">
      <StatusBar dark />
      <div className="relative flex-1 overflow-hidden">
        <WoodTable />
        <div className="absolute left-1/2 top-[40%] w-[140px] -translate-x-1/2 -translate-y-1/2 rounded-md bg-white p-2.5 text-ink shadow-[0_1px_2px_rgba(0,0,0,0.4),0_0_0_1px_rgba(0,0,0,0.06)]">
          <p className="text-center text-[10.5px] font-semibold leading-tight">{shop.name}</p>
          <span className="mx-auto mt-1.5 block aspect-square w-full [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: qrSvg }} />
          <p className="mt-1 text-center text-[7.5px] font-bold uppercase tracking-[0.14em]">{qrCaption}</p>
        </div>

        <div className="absolute left-1/2 top-[40%] h-[186px] w-[186px] -translate-x-1/2 -translate-y-1/2">
          <span className={`${corner} left-0 top-0 rounded-tl-2xl border-l-[3px] border-t-[3px]`} />
          <span className={`${corner} right-0 top-0 rounded-tr-2xl border-r-[3px] border-t-[3px]`} />
          <span className={`${corner} bottom-0 left-0 rounded-bl-2xl border-b-[3px] border-l-[3px]`} />
          <span className={`${corner} bottom-0 right-0 rounded-br-2xl border-b-[3px] border-r-[3px]`} />
          {!detected && <span className="absolute inset-x-3 h-[2px] rounded-full bg-blue-400 shadow-[0_0_14px_3px_rgba(96,165,250,0.8)] animate-scan-sweep" />}
        </div>

        {detected ? (
          <div className="absolute inset-x-4 bottom-6 flex items-center gap-2 rounded-2xl bg-white p-2 pl-3 text-ink shadow-xl animate-bubble-pop">
            <Link2 className="h-3.5 w-3.5 shrink-0 text-blue-600" aria-hidden="true" />
            <span className="min-w-0 flex-1 truncate text-[10px] font-medium text-ink-2">
              {host}/s/{shop.slug}
            </span>
            <span className="tap-pulse shrink-0 rounded-lg bg-blue-600 px-2.5 py-1.5 text-[10px] font-semibold text-white">{copy.open}</span>
          </div>
        ) : (
          <p className="absolute inset-x-0 bottom-8 text-center text-[11px] font-medium text-white/90 [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]">{copy.camera}</p>
        )}
      </div>
    </div>
  );
}

function WoodTable() {
  const id = useId();
  const planks = [0, 1, 2, 3, 4, 5, 6, 7];
  const shades = ["#9a6a3c", "#8b5d33", "#a3723f", "#946538", "#87592f", "#9e6d3d", "#8f6036", "#a06f3e"];
  return (
    <svg viewBox="0 0 300 560" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <filter id={`${id}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.16" numOctaves="4" seed="7" />
          <feColorMatrix values="0 0 0 0 0.22  0 0 0 0 0.12  0 0 0 0 0.05  1.6 0 0 0 -0.55" />
        </filter>
        <filter id={`${id}-fine`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.9" numOctaves="2" seed="3" />
          <feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.18  0 0 0 0 0.08  0.9 0 0 0 -0.35" />
        </filter>
      </defs>
      {planks.map((i) => (
        <rect key={i} x="0" y={i * 72} width="300" height="72" fill={shades[i]} />
      ))}
      <rect width="300" height="560" filter={`url(#${id}-grain)`} />
      <rect width="300" height="560" filter={`url(#${id}-fine)`} />
      {planks.slice(1).map((i) => (
        <g key={i}>
          <rect x="0" y={i * 72 - 1} width="300" height="1.6" fill="#3b220e" opacity="0.75" />
          <rect x="0" y={i * 72 + 0.6} width="300" height="0.8" fill="#e9c08a" opacity="0.25" />
        </g>
      ))}
    </svg>
  );
}

function LoadingScreen({ host, slug, powered }: { host: string; slug: string; powered: string }) {
  return (
    <div className="flex h-full flex-col bg-white">
      <StatusBar />
      <div className="px-3 pb-2">
        <div className="flex items-center justify-center gap-1 rounded-full bg-paper-3 px-3 py-1.5 text-[10px] font-medium text-ink-2">
          <Lock className="h-2.5 w-2.5" strokeWidth={2.6} aria-hidden="true" />
          <span className="truncate">
            {host}/s/{slug}
          </span>
        </div>
      </div>
      <div className="h-[3px] w-full overflow-hidden bg-blue-50">
        <div className="h-full w-2/3 bg-blue-600 animate-shimmer [background-image:linear-gradient(90deg,#2563eb,#60a5fa,#2563eb)]" />
      </div>
      <div className="h-28 animate-shimmer" />
      <div className="px-3.5">
        <div className="-mt-7 h-14 w-14 rounded-xl border-2 border-white animate-shimmer" />
        <div className="mt-3 h-4 w-36 rounded animate-shimmer" />
        <div className="mt-2 h-2.5 w-48 rounded animate-shimmer" />
        <div className="mt-4 grid grid-cols-2 gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-32 rounded-xl animate-shimmer" />
          ))}
        </div>
      </div>
      <p className="mt-auto flex items-center justify-center gap-1.5 pb-5 text-[10px] font-medium text-ink-3">
        {powered}
        <BrandMark className="h-4 w-4" />
        <span className="font-semibold text-ink">
          Digi<span className="text-blue-600">Dukan</span>
        </span>
      </p>
    </div>
  );
}

function CartSheet({
  lines,
  total,
  sending,
  copy,
}: {
  lines: { itemId: string; name: string; price: number; quantity: number }[];
  total: number;
  sending: boolean;
  copy: HomeCopy["hero"]["flow"];
}) {
  return (
    <div className="absolute inset-0 z-10">
      <div className="absolute inset-0 bg-[#0b1b3a]/45 animate-fade-in" />
      <div className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-white px-3.5 pb-4 pt-2 shadow-[0_-12px_30px_rgba(11,27,58,0.25)] animate-slide-up">
        <span className="mx-auto block h-1 w-9 rounded-full bg-ink/15" />
        <p className="mt-2.5 text-[13px] font-semibold text-ink">{copy.cartTitle}</p>
        <ul className="mt-2 space-y-1.5">
          {lines.map((l) => (
            <li key={l.itemId} className="flex items-center justify-between gap-2 rounded-lg bg-paper-3 px-2.5 py-2 text-[10.5px]">
              <span className="font-medium text-ink">
                {l.name} <span className="text-ink-2">× {l.quantity}</span>
              </span>
              <span className="font-semibold text-ink tabular">{rupee(l.price * l.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-2.5 flex items-center justify-between border-t border-ink-line pt-2.5">
          <span className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-2">{copy.total}</span>
          <span className="text-[15px] font-bold text-ink tabular">{rupee(total)}</span>
        </div>
        <span
          className={`mt-3 flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#25d366] text-[11.5px] font-semibold text-[#073b20] ${sending ? "tap-pulse" : ""}`}
        >
          {sending ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : <WhatsAppIcon className="h-3.5 w-3.5" />}
          {sending ? copy.opening : copy.send}
        </span>
      </div>
    </div>
  );
}
