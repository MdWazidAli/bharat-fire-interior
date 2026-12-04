"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Flame,
  Mail,
  Menu,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { SITE, telLink } from "@/lib/site";
import { cn } from "@/lib/utils";

type Variant = "home" | "fire" | "interior";

const links = [
  { href: "/", label: "Home" },
  { href: "/fire-services", label: "Fire Safety" },
  { href: "/interior-services", label: "Interior Design" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader({ variant = "home" }: { variant?: Variant }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isFire = variant === "fire";
  const isInterior = variant === "interior";

  return (
    <>
      {/* utility strip */}
      <div
        className={cn(
          "relative z-50 hidden border-b text-[11px] tracking-wide md:block",
          isFire
            ? "border-white/10 bg-[#080B12] text-slate-400"
            : isInterior
              ? "border-stone-200/80 bg-[#F3EEE6] text-stone-600"
              : "border-stone-200 bg-[#FBF7F1] text-stone-600"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-2">
          <p className="flex items-center gap-2">
            {isFire ? (
              <ShieldCheck className="h-3.5 w-3.5 text-red-500" />
            ) : (
              <Flame className="h-3.5 w-3.5 text-amber-600" />
            )}
            <span className="font-medium">{SITE.serviceAreas}</span>
          </p>
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-1.5 transition hover:text-amber-600"
            >
              <Mail className="h-3.5 w-3.5" />
              {SITE.email}
            </a>
            <a
              href={telLink}
              className="flex items-center gap-1.5 font-semibold transition hover:text-amber-600"
            >
              <Phone className="h-3.5 w-3.5" />
              {SITE.phonePrimaryDisplay}
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 w-full border-b transition-all duration-300",
          isFire
            ? "border-white/10 bg-[#0B0F19]/90 text-white backdrop-blur-xl"
            : isInterior
              ? "border-stone-200/80 bg-[#FAF8F5]/92 text-stone-900 backdrop-blur-xl"
              : "border-stone-200/80 bg-white/88 text-stone-900 backdrop-blur-xl",
          scrolled &&
            (isFire
              ? "shadow-[0_18px_50px_-20px_rgba(0,0,0,0.9)]"
              : "shadow-[0_18px_40px_-26px_rgba(28,25,23,0.45)]")
        )}
      >
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-6">
          <Link href="/" aria-label={SITE.name} className="group shrink-0">
            <BrandLogo
              theme={isFire ? "dark" : "light"}
              markClassName="transition-transform duration-500 group-hover:rotate-[-4deg]"
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => {
              const active =
                l.href === pathname ||
                (l.href !== "/" && pathname.startsWith(l.href.split("#")[0]));
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[13px] font-semibold tracking-wide transition-colors",
                    isFire
                      ? active
                        ? "text-white"
                        : "text-slate-400 hover:text-white"
                      : active
                        ? "text-stone-900"
                        : "text-stone-500 hover:text-stone-900",
                    isInterior && "font-medium"
                  )}
                >
                  {l.label}
                  {active && (
                    <span
                      className={cn(
                        "absolute inset-x-4 -bottom-0.5 h-px",
                        isFire ? "bg-red-500" : "bg-amber-600"
                      )}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <a
              href={telLink}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[12.5px] font-semibold transition",
                isFire
                  ? "border-white/15 text-slate-200 hover:border-red-500/60 hover:text-white"
                  : "border-stone-300 text-stone-700 hover:border-amber-600 hover:text-amber-700"
              )}
            >
              <Phone className="h-3.5 w-3.5" />
              Call Now
            </a>
            <Link
              href="/#calculator"
              className={cn(
                "group inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[12.5px] font-bold tracking-wide text-white transition",
                isFire
                  ? "bg-red-600 hover:bg-red-500"
                  : "bg-[#1C1917] hover:bg-[#B45309]"
              )}
            >
              Get Estimate
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-full border transition lg:hidden",
              isFire
                ? "border-white/15 text-white"
                : "border-stone-300 text-stone-800"
            )}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* mobile menu */}
        <div
          className={cn(
            "overflow-hidden border-t transition-all duration-300 lg:hidden",
            open ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0",
            isFire
              ? "border-white/10 bg-[#0B0F19]"
              : isInterior
                ? "border-stone-200 bg-[#FAF8F5]"
                : "border-stone-200 bg-white"
          )}
        >
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "rounded-xl px-4 py-3 text-sm font-semibold transition",
                  isFire
                    ? "text-slate-300 hover:bg-white/5 hover:text-white"
                    : "text-stone-700 hover:bg-stone-100"
                )}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a
                href={telLink}
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold",
                  isFire
                    ? "border-white/15 text-white"
                    : "border-stone-300 text-stone-800"
                )}
              >
                <Phone className="h-4 w-4" /> Call
              </a>
              <Link
                href="/#calculator"
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white",
                  isFire ? "bg-red-600" : "bg-[#1C1917]"
                )}
              >
                Get Estimate
              </Link>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
