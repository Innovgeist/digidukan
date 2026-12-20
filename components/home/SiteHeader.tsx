"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { Languages, Menu, X } from "lucide-react";
import { homeLanguageCookie, type HomeCopy, type HomeLanguage } from "@/lib/i18n/home";
import { BrandMark, Wordmark } from "./BrandMark";

export function SiteHeader({ copy, lang }: { copy: HomeCopy["nav"]; lang: HomeLanguage }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const switchLanguage = () => {
    const next: HomeLanguage = lang === "en" ? "hi" : "en";
    document.cookie = `${homeLanguageCookie}=${next}; path=/; max-age=31536000; samesite=lax`;
    setOpen(false);
    startTransition(() => router.refresh());
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-200 ${
        scrolled || open ? "border-b border-ink-line bg-paper-2/90 backdrop-blur-md" : "border-b border-transparent bg-paper-2"
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-none items-center justify-between gap-3 px-4 sm:px-8 lg:px-14 xl:px-20" aria-label="Main">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
          <BrandMark className="h-8 w-8" />
          <Wordmark />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {copy.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-lg px-3 py-2 text-[14px] font-medium text-ink-2 transition-colors hover:bg-paper-3 hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={switchLanguage}
            disabled={pending}
            className="hidden min-h-10 items-center gap-1.5 rounded-lg px-3 text-[13.5px] font-medium text-ink-2 transition-colors hover:bg-paper-3 hover:text-ink disabled:opacity-60 sm:inline-flex"
            lang={lang === "en" ? "hi" : "en"}
          >
            <Languages className="h-4 w-4" aria-hidden="true" />
            {copy.switchTo}
          </button>
          <Link
            href="/login"
            className="hidden min-h-10 items-center rounded-lg px-3 text-[14px] font-medium text-ink-2 transition-colors hover:bg-paper-3 hover:text-ink sm:inline-flex"
          >
            {copy.login}
          </Link>
          <Link
            href="/signup"
            className="inline-flex min-h-10 items-center rounded-xl bg-blue-600 px-4 text-[14px] font-semibold text-white shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_6px_16px_-6px_rgba(37,99,235,0.6)] transition-colors hover:bg-blue-700"
          >
            {copy.start}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-paper-3 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? copy.close : copy.menu}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-nav" className="border-t border-ink-line bg-paper-2 lg:hidden">
          <ul className="mx-auto max-w-none px-4 py-2 sm:px-6">
            {copy.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center border-b border-ink-line text-[16px] font-medium text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="flex gap-2 py-3">
              <Link
                href="/login"
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border border-ink-line-strong text-[15px] font-semibold text-ink"
              >
                {copy.login}
              </Link>
              <button
                type="button"
                onClick={switchLanguage}
                disabled={pending}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-ink-line-strong text-[15px] font-semibold text-ink"
                lang={lang === "en" ? "hi" : "en"}
              >
                <Languages className="h-4 w-4" aria-hidden="true" />
                {copy.switchTo}
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
