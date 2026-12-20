import Image from "next/image";
import { Lock, MapPin, Minus, Phone, Plus, Share2, ShoppingBag, Star } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { getCategoryIcon } from "@/lib/category-icon";
import type { DemoItem, DemoShop } from "@/lib/marketing";

type Props = {
  shop: DemoShop;
  host: string;
  quantities?: Record<string, number>;
  onChange?: (id: string, delta: number) => void;
  addLabel: string;
  activeCategory?: string;
  maxItems?: number;
  scroll?: boolean;
  cover?: React.ReactNode;
  logo?: React.ReactNode;
  tap?: string;
};

const rupee = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function DietMark({ type }: { type?: DemoItem["dietaryType"] }) {
  if (!type) return null;
  const tone = type === "VEG" ? "border-leaf" : type === "NON_VEG" ? "border-brick" : "border-egg";
  const dot = type === "VEG" ? "bg-leaf" : type === "NON_VEG" ? "bg-brick" : "bg-egg";
  return (
    <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-[2px] border-[1.5px] bg-white ${tone}`}>
      <span className={`block h-1.5 w-1.5 rounded-full ${dot}`} />
      <span className="sr-only">{type === "VEG" ? "Vegetarian" : type === "NON_VEG" ? "Non-vegetarian" : "Contains egg"}</span>
    </span>
  );
}

export function StorefrontScreen({
  shop,
  host,
  quantities = {},
  onChange,
  addLabel,
  activeCategory,
  maxItems,
  scroll = false,
  cover,
  logo,
  tap,
}: Props) {
  const items = maxItems ? shop.items.slice(0, maxItems) : shop.items;
  const count = Object.values(quantities).reduce((a, b) => a + b, 0);
  const total = shop.items.reduce((sum, item) => sum + (quantities[item.id] ?? 0) * item.price, 0);
  const color = shop.primaryColor;
  const interactive = typeof onChange === "function";

  return (
    <div className="relative flex h-full flex-col bg-paper text-ink">
      <div className="flex items-center justify-between px-5 pb-1 pt-2.5 text-[10px] font-semibold text-ink tabular">
        <span>9:41</span>
        <span className="flex items-center gap-1" aria-hidden="true">
          <span className="flex items-end gap-[1.5px]">
            <span className="h-1 w-[3px] rounded-sm bg-ink" />
            <span className="h-1.5 w-[3px] rounded-sm bg-ink" />
            <span className="h-2 w-[3px] rounded-sm bg-ink" />
            <span className="h-2.5 w-[3px] rounded-sm bg-ink/30" />
          </span>
          <span className="ml-1 h-2.5 w-5 rounded-[3px] border border-ink/60 p-[1.5px]">
            <span className="block h-full w-3/4 rounded-[1px] bg-ink" />
          </span>
        </span>
      </div>
      <div className="px-3 pb-2">
        <div className="flex items-center justify-center gap-1 rounded-full bg-paper-3 px-3 py-1.5 text-[10px] font-medium text-ink-2">
          <Lock className="h-2.5 w-2.5" strokeWidth={2.6} aria-hidden="true" />
          <span className="truncate">
            {host}/s/{shop.slug}
          </span>
        </div>
      </div>

      <div className={`relative flex-1 ${scroll ? "overflow-y-auto overscroll-contain scrollbar-hide" : "overflow-hidden"}`}>
        {cover ? (
          <div className="relative h-28 overflow-hidden">
            {cover}
            <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-paper to-transparent" />
          </div>
        ) : (
          <div
            className="relative h-20"
            style={{ background: `linear-gradient(135deg, ${color} 0%, ${color}b3 55%, #93c5fd 140%)` }}
          >
            <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-paper to-transparent" />
          </div>
        )}
        <div className="px-3.5">
          <div className="relative -mt-8 flex items-end justify-between">
            {logo ?? (
              <div
                className="flex h-14 w-14 items-center justify-center rounded-xl font-display text-2xl font-bold text-white shadow-[0_6px_16px_rgba(11,27,58,0.18)]"
                style={{ background: color, border: `2px solid ${color}` }}
                aria-hidden="true"
              >
                {shop.name.charAt(0)}
              </div>
            )}
            <span className="stamp mb-1 -rotate-2 rounded border border-leaf/30 bg-leaf-soft px-2 py-1 text-[8px] font-bold text-leaf">
              ● Open now
            </span>
          </div>
          <p className="mt-2 font-display text-[19px] font-semibold leading-tight tracking-tight">{shop.name}</p>
          <p className="mt-0.5 text-[10.5px] leading-snug text-ink-2">{shop.description}</p>
          <p className="mt-1 flex items-center gap-1 text-[10px] text-ink-2">
            <MapPin className="h-2.5 w-2.5" aria-hidden="true" />
            {shop.city}
          </p>
        </div>

        {shop.banner && (
          <div className="mx-3.5 mt-2.5 rounded-lg bg-mango-soft px-2.5 py-1.5 text-[10px] font-semibold text-ink">
            {shop.banner}
          </div>
        )}

        <div className="mt-2.5 grid grid-cols-4 gap-1.5 px-3.5" aria-hidden="true">
          {[
            { Icon: Phone, label: "Call" },
            { Icon: WhatsAppIcon, label: "WhatsApp" },
            { Icon: MapPin, label: "Map" },
            { Icon: Share2, label: "Share" },
          ].map(({ Icon, label }) => (
            <span
              key={label}
              className="flex flex-col items-center gap-0.5 rounded-lg border border-ink-line bg-paper-2 py-1.5 text-[8.5px] font-medium text-ink-2"
            >
              <Icon className="h-3 w-3" />
              {label}
            </span>
          ))}
        </div>

        <div className="mt-3 flex gap-1.5 overflow-hidden px-3.5" aria-hidden="true">
          {["All", ...shop.categories].map((c) => {
            const on = (activeCategory ?? "All") === c;
            return (
              <span
                key={c}
                className={`shrink-0 rounded-full px-2.5 py-1 text-[9.5px] font-semibold ${on ? "text-white" : "border border-ink-line bg-paper-2 text-ink-2"}`}
                style={on ? { background: "#0b1b3a" } : undefined}
              >
                {c}
              </span>
            );
          })}
        </div>

        <ul className={`mt-2.5 grid grid-cols-2 gap-2 px-3.5 ${count > 0 ? "pb-16" : "pb-4"}`}>
          {items.map((item) => {
            const Icon = getCategoryIcon(item.name, item.category);
            const qty = quantities[item.id] ?? 0;
            return (
              <li key={item.id} className="flex flex-col overflow-hidden rounded-xl border border-ink-line bg-paper-2">
                <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-paper-3">
                  {item.image ? (
                    <Image src={item.image} alt={item.name} fill sizes="140px" className="object-cover" />
                  ) : (
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-lg"
                      style={{ backgroundColor: `${color}1f`, color }}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                  )}
                  <span className="absolute right-1.5 top-1.5">
                    <DietMark type={item.dietaryType} />
                  </span>
                  {item.isBestseller && (
                    <span className="absolute left-1.5 top-1.5 z-10 inline-flex -rotate-2 font-display uppercase tracking-[0.06em] items-center gap-0.5 rounded bg-mango px-1 py-0.5 text-[7px] font-bold text-ink">
                      <Star className="h-2 w-2" fill="currentColor" strokeWidth={0} aria-hidden="true" />
                      Bestseller
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-2">
                  <p className="line-clamp-1 font-display text-[11.5px] font-semibold leading-tight">{item.name}</p>
                  <p className="mt-1 flex items-baseline gap-1 tabular">
                    <span className="font-display text-[13px] font-bold">{rupee(item.price)}</span>
                    {item.oldPrice && <span className="text-[9px] text-ink-3 line-through">{rupee(item.oldPrice)}</span>}
                  </p>
                  <div className="mt-1.5">
                    {qty > 0 ? (
                      <div className="flex items-center justify-between rounded-lg bg-paper-3 p-0.5">
                        {interactive ? (
                          <button
                            type="button"
                            onClick={() => onChange?.(item.id, -1)}
                            className="flex h-7 w-7 items-center justify-center rounded-md border border-ink-line bg-paper-2 text-ink-2"
                            aria-label={`Remove one ${item.name}`}
                          >
                            <Minus className="h-3 w-3" strokeWidth={2.6} />
                          </button>
                        ) : (
                          <span className="flex h-6 w-6 items-center justify-center rounded-md border border-ink-line bg-paper-2 text-ink-2">
                            <Minus className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
                          </span>
                        )}
                        <span className="font-display text-[12px] font-bold tabular" aria-live="polite">
                          {qty}
                        </span>
                        {interactive ? (
                          <button
                            type="button"
                            onClick={() => onChange?.(item.id, 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-md text-white"
                            style={{ backgroundColor: color }}
                            aria-label={`Add one more ${item.name}`}
                          >
                            <Plus className="h-3 w-3" strokeWidth={2.6} />
                          </button>
                        ) : (
                          <span
                            className={`relative flex h-6 w-6 items-center justify-center rounded-md text-white ${tap === item.id ? "tap-pulse" : ""}`}
                            style={{ backgroundColor: color }}
                          >
                            <Plus className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
                          </span>
                        )}
                      </div>
                    ) : interactive ? (
                      <button
                        type="button"
                        onClick={() => onChange?.(item.id, 1)}
                        className="flex h-8 w-full items-center justify-center gap-1 rounded-lg text-[10.5px] font-semibold text-white transition-transform active:scale-[0.97]"
                        style={{ backgroundColor: color }}
                        aria-label={`${addLabel} ${item.name}`}
                      >
                        <Plus className="h-3 w-3" strokeWidth={2.8} aria-hidden="true" />
                        {addLabel}
                      </button>
                    ) : (
                      <span
                        className="flex h-7 w-full items-center justify-center gap-1 rounded-lg text-[10px] font-semibold text-white"
                        style={{ backgroundColor: color }}
                      >
                        <Plus className="h-3 w-3" strokeWidth={2.8} aria-hidden="true" />
                        {addLabel}
                      </span>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {count > 0 && (
        <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5">
          <div className="flex h-11 items-center gap-2 rounded-xl bg-ink pl-1.5 pr-3 text-paper shadow-[0_8px_20px_rgba(11,27,58,0.35)]">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg" style={{ backgroundColor: color }}>
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="absolute -right-1 -top-1 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-mango px-0.5 text-[8px] font-bold text-ink tabular">
                {count}
              </span>
            </span>
            <span className="flex-1">
              <span className="block text-[8px] uppercase tracking-[0.14em] text-paper/60">Your basket</span>
              <span className="block font-display text-[13px] font-semibold tabular">{rupee(total)}</span>
            </span>
            <span className={`relative rounded-md px-1.5 py-0.5 text-[10px] font-semibold text-paper ${tap === "view" ? "tap-pulse bg-white/15" : "text-paper/80"}`}>
              View
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
