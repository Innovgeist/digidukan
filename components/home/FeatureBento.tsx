"use client";

import Image from "next/image";
import { FolderTree, Leaf, MapPin, Megaphone, Palette, Phone, Power, Search, Share2, Star, Tag } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import type { HomeCopy } from "@/lib/i18n/home";
import { ShopCover, ShopLogo } from "./ShopBrand";

type Feature = { title: string; body: string };

const icons: LucideIcon[] = [FolderTree, Tag, Leaf, Search, Palette, Power, Megaphone, MapPin];
const spans = ["lg:col-span-2", "", "", "", "", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];
const order = [0, 1, 2, 3, 5, 4, 6, 7];

function DietSquare({ veg }: { veg: boolean }) {
  return (
    <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border-2 bg-white ${veg ? "border-leaf" : "border-brick"}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${veg ? "bg-leaf" : "bg-brick"}`} />
    </span>
  );
}

function Thumb({ src, className = "h-10 w-10" }: { src: string; className?: string }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-lg ${className}`}>
      <Image src={src} alt="" fill sizes="80px" className="object-cover" />
    </span>
  );
}

function Visual({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <div className="w-full max-w-[420px]">
          <div className="flex gap-1.5">
            {["All", "Starters", "Main Course", "Beverages"].map((c, i) => (
              <span key={c} className={`rounded-full px-3 py-1 text-[11.5px] font-semibold ${i === 2 ? "bg-blue-600 text-white" : "bg-white text-ink-2 ring-1 ring-blue-100"}`}>
                {c}
              </span>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {[
              { t: "Bestsellers", n: "8 items", imgs: ["/demo/food/butter-chicken.jpg", "/demo/food/dal-makhani.jpg"] },
              { t: "Wedding season", n: "12 items", imgs: ["/demo/boutique/banarasi-saree.jpg", "/demo/boutique/kundan-earrings.jpg"] },
            ].map((c) => (
              <div key={c.t} className="rounded-2xl bg-white p-2 shadow-[0_10px_24px_-16px_rgba(37,99,235,0.6)] ring-1 ring-blue-100">
                <div className="flex gap-1">
                  {c.imgs.map((src) => (
                    <Thumb key={src} src={src} className="h-14 flex-1" />
                  ))}
                </div>
                <p className="mt-1.5 text-[12.5px] font-semibold text-ink">{c.t}</p>
                <p className="text-[11px] text-ink-3">{c.n}</p>
              </div>
            ))}
          </div>
        </div>
      );
    case 1:
      return (
        <div className="flex gap-2.5">
          <div className="w-[120px] overflow-hidden rounded-2xl bg-white shadow-[0_10px_24px_-16px_rgba(37,99,235,0.6)] ring-1 ring-blue-100">
            <div className="relative h-20">
              <Image src="/demo/food/seekh-kebab.jpg" alt="" fill sizes="120px" className="object-cover" />
              <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-0.5 rounded bg-blue-200 px-1 py-0.5 text-[8px] font-bold uppercase text-ink">
                <Star className="h-2 w-2" fill="currentColor" strokeWidth={0} />
                Bestseller
              </span>
            </div>
            <div className="p-2">
              <p className="text-[11px] font-semibold text-ink">Seekh Kebab</p>
              <p className="mt-0.5 flex items-baseline gap-1">
                <span className="text-[13px] font-bold text-ink">₹280</span>
                <span className="text-[10px] text-ink-3 line-through">₹320</span>
              </p>
            </div>
          </div>
          <div className="w-[120px] overflow-hidden rounded-2xl bg-white opacity-90 shadow-[0_10px_24px_-16px_rgba(37,99,235,0.6)] ring-1 ring-blue-100">
            <div className="relative h-20">
              <Image src="/demo/food/mango-lassi.jpg" alt="" fill sizes="120px" className="object-cover grayscale" />
              <span className="absolute inset-0 flex items-center justify-center bg-white/45">
                <span className="rounded-md bg-ink px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">Sold out</span>
              </span>
            </div>
            <div className="p-2">
              <p className="text-[11px] font-semibold text-ink-2">Mango Lassi</p>
              <p className="mt-0.5 text-[13px] font-bold text-ink-3">₹80</p>
            </div>
          </div>
        </div>
      );
    case 2:
      return (
        <ul className="w-full max-w-[220px] space-y-1.5">
          {[
            { n: "Dal Makhani", v: true, img: "/demo/food/dal-makhani.jpg" },
            { n: "Butter Chicken", v: false, img: "/demo/food/butter-chicken.jpg" },
            { n: "Paneer Tikka", v: true, img: "/demo/food/paneer-tikka.jpg" },
          ].map((d) => (
            <li key={d.n} className="flex items-center gap-2 rounded-xl bg-white p-1.5 pr-2.5 ring-1 ring-blue-100">
              <Thumb src={d.img} className="h-8 w-8" />
              <span className="flex-1 text-[11.5px] font-semibold text-ink">{d.n}</span>
              <DietSquare veg={d.v} />
            </li>
          ))}
        </ul>
      );
    case 3:
      return (
        <div className="w-full max-w-[230px]">
          <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 ring-2 ring-blue-500">
            <Search className="h-3.5 w-3.5 text-blue-600" />
            <span className="text-[12px] font-medium text-ink">
              pan<span className="ml-px inline-block h-3 w-px translate-y-0.5 animate-pulse bg-blue-600" />
            </span>
          </div>
          <div className="mt-1.5 flex items-center gap-2 rounded-xl bg-white p-1.5 shadow-[0_10px_24px_-16px_rgba(37,99,235,0.6)] ring-1 ring-blue-100">
            <Thumb src="/demo/food/paneer-tikka.jpg" className="h-9 w-9" />
            <span className="flex-1">
              <span className="block text-[11.5px] font-semibold text-ink">
                <mark className="rounded bg-blue-100 px-0.5 text-blue-800">Pan</mark>eer Tikka
              </span>
              <span className="block text-[10.5px] text-ink-3">Starters · ₹220</span>
            </span>
          </div>
        </div>
      );
    case 4:
      return (
        <div className="flex w-full max-w-[460px] items-center gap-4">
          <div className="relative h-[120px] flex-1 overflow-hidden rounded-2xl ring-1 ring-blue-100">
            <ShopCover kind="restaurant" name="Raj Ka Dhaba" />
            <span className="absolute bottom-2 left-2 rounded-xl bg-white p-[3px] shadow-md">
              <ShopLogo kind="restaurant" className="h-10 w-10" />
            </span>
          </div>
          <div className="hidden shrink-0 flex-col gap-2 sm:flex">
            {(["restaurant", "boutique", "salon"] as const).map((k) => (
              <span key={k} className="rounded-xl bg-white p-[3px] ring-1 ring-blue-100">
                <ShopLogo kind={k} className="h-9 w-9" />
              </span>
            ))}
          </div>
        </div>
      );
    case 5:
      return (
        <div className="flex flex-col items-center gap-2.5">
          <span className="flex h-9 w-16 items-center rounded-full bg-blue-600 p-1 shadow-inner">
            <span className="ml-auto h-7 w-7 rounded-full bg-white shadow" />
          </span>
          <span className="rounded-full bg-leaf-soft px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-leaf">● Open now</span>
        </div>
      );
    case 6:
      return (
        <div className="w-full max-w-[420px] overflow-hidden rounded-2xl bg-white shadow-[0_10px_24px_-16px_rgba(37,99,235,0.6)] ring-1 ring-blue-100">
          <div className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 px-3 py-2.5 text-white">
            <Megaphone className="h-4 w-4 shrink-0" />
            <span className="text-[12.5px] font-semibold">Free delivery on orders above ₹300!</span>
          </div>
          <div className="flex gap-2 p-2.5">
            {["/demo/food/dal-makhani.jpg", "/demo/food/butter-chicken.jpg", "/demo/food/paneer-tikka.jpg"].map((src) => (
              <Thumb key={src} src={src} className="h-12 flex-1" />
            ))}
          </div>
        </div>
      );
    default:
      return (
        <div className="grid w-full max-w-[380px] grid-cols-4 gap-2">
          {[
            { Icon: Phone, l: "Call", c: "bg-blue-600 text-white" },
            { Icon: WhatsAppIcon, l: "WhatsApp", c: "bg-[#25d366] text-[#073b20]" },
            { Icon: MapPin, l: "Map", c: "bg-white text-blue-700 ring-1 ring-blue-100" },
            { Icon: Share2, l: "Share", c: "bg-white text-blue-700 ring-1 ring-blue-100" },
          ].map(({ Icon, l, c }) => (
            <span key={l} className="flex flex-col items-center gap-1.5">
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-[0_10px_24px_-14px_rgba(37,99,235,0.7)] ${c}`}>
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-semibold text-ink-2">{l}</span>
            </span>
          ))}
        </div>
      );
  }
}

export function FeatureBento({ items }: { items: Feature[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {order.map((index, pos) => {
        const f = items[index];
        const Icon = icons[index];
        return (
          <li
            key={f.title}
            className={`group flex flex-col overflow-hidden rounded-3xl border border-blue-100 bg-white transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(37,99,235,0.55)] ${spans[pos]}`}
          >
            <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 to-white px-5" aria-hidden="true">
              <div className="absolute inset-0 bg-[radial-gradient(rgba(37,99,235,0.08)_1px,transparent_1px)] [background-size:14px_14px]" />
              <div className="relative flex w-full justify-center transition-transform duration-300 group-hover:scale-[1.03]">
                <Visual index={index} />
              </div>
            </div>
            <div className="flex flex-1 gap-3 border-t border-blue-50 p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-[16.5px] font-semibold leading-snug text-ink">{f.title}</h3>
                <p className="mt-1 text-[14.5px] leading-relaxed text-ink-2">{f.body}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
