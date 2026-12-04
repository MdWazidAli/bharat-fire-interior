"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Flame,
  MessageCircle,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { SITE, IMAGES, telLink, waLinkWith } from "@/lib/site";
import { cn } from "@/lib/utils";

const panels = [
  {
    key: "interior" as const,
    eyebrow: "Interior Design Division",
    title: "Spaces that feel",
    accent: "crafted for you.",
    description:
      "Modular kitchens, designer false ceilings, wardrobes and turnkey home interiors — delivered with 3D visualisation and warm, editorial detailing.",
    image: IMAGES.heroInterior,
    href: "/interior-services",
    cta: "Explore Interior Studio",
    tags: ["Modular Kitchen", "False Ceiling", "Turnkey Homes"],
    icon: Sparkles,
    accentClass: "text-amber-300",
    chipClass: "border-amber-200/30 bg-amber-100/10 text-amber-100",
    buttonClass: "bg-[#FAF8F5] text-[#1C1917] hover:bg-amber-300",
  },
  {
    key: "fire" as const,
    eyebrow: "Fire Safety Division",
    title: "Protection that",
    accent: "never sleeps.",
    description:
      "ISI-marked extinguishers, refilling, addressable alarms, hydrant & sprinkler networks and NOC-ready safety audits for homes and industry.",
    image: IMAGES.heroFire,
    href: "/fire-services",
    cta: "Explore Fire Safety",
    tags: ["ISI Refilling", "Alarm Systems", "Safety Audits"],
    icon: ShieldCheck,
    accentClass: "text-red-400",
    chipClass: "border-red-300/30 bg-red-500/10 text-red-100",
    buttonClass: "bg-red-600 text-white hover:bg-red-500",
  },
];

export function HeroSwitcher() {
  const [active, setActive] = useState<"interior" | "fire">("interior");

  return (
    <section className="relative overflow-hidden bg-[#0B0F19]">
      {/* mobile */}
      <div className="flex flex-col lg:hidden">
        {panels.map((p) => (
          <Link
            key={p.key}
            href={p.href}
            className="group relative flex min-h-[70vh] flex-col justify-end overflow-hidden p-6 pb-10"
          >
            <Image
              src={p.image}
              alt={p.eyebrow}
              fill
              priority={p.key === "interior"}
              sizes="100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/20" />
            <div className="relative">
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]",
                  p.chipClass
                )}
              >
                <p.icon className="h-3.5 w-3.5" />
                {p.eyebrow}
              </span>
              <h1 className="mt-4 font-display text-[2.1rem] leading-[1.08] text-white">
                {p.title}{" "}
                <span className={cn("italic", p.accentClass)}>{p.accent}</span>
              </h1>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
                {p.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                {p.cta} <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* desktop split */}
      <div className="relative hidden h-[calc(100vh-112px)] min-h-[660px] max-h-[900px] w-full lg:flex">
        {panels.map((p) => {
          const isActive = active === p.key;
          return (
            <div
              key={p.key}
              onMouseEnter={() => setActive(p.key)}
              onClick={() => setActive(p.key)}
              className={cn(
                "group relative h-full cursor-pointer overflow-hidden transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                isActive ? "w-[58%]" : "w-[42%]"
              )}
            >
              <Image
                src={p.image}
                alt={p.eyebrow}
                fill
                priority
                sizes="60vw"
                className={cn(
                  "object-cover transition-all duration-[1200ms]",
                  isActive
                    ? "scale-100 brightness-100"
                    : "scale-105 brightness-[0.55] saturate-[0.8]"
                )}
              />
              <div
                className={cn(
                  "absolute inset-0 transition-opacity duration-700",
                  isActive
                    ? "bg-gradient-to-t from-black/92 via-black/45 to-black/25"
                    : "bg-gradient-to-t from-black/90 via-black/60 to-black/40"
                )}
              />

              <div className="relative flex h-full flex-col justify-between p-9 pb-12 xl:p-12">
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] backdrop-blur",
                      p.chipClass
                    )}
                  >
                    <p.icon className="h-3.5 w-3.5" />
                    {p.eyebrow}
                  </span>
                  <span
                    className={cn(
                      "hidden font-industrial text-[11px] uppercase tracking-[0.28em] transition-opacity xl:inline",
                      isActive ? "text-white/50" : "text-white/25"
                    )}
                  >
                    0{p.key === "interior" ? "1" : "2"}
                  </span>
                </div>

                <div
                  className={cn(
                    "max-w-xl transition-all duration-500",
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-90"
                  )}
                >
                  <h1
                    className={cn(
                      "font-display leading-[1.02] text-white transition-all duration-700",
                      isActive
                        ? "text-[3.3rem] xl:text-[4.1rem]"
                        : "text-[2.4rem] xl:text-[2.8rem]"
                    )}
                  >
                    {p.title}
                    <br />
                    <span className={cn("italic", p.accentClass)}>
                      {p.accent}
                    </span>
                  </h1>

                  <p
                    className={cn(
                      "mt-4 max-w-md text-[13.5px] leading-relaxed text-white/70 transition-all duration-500",
                      isActive
                        ? "max-h-40 opacity-100"
                        : "max-h-0 overflow-hidden opacity-0"
                    )}
                  >
                    {p.description}
                  </p>

                  <div
                    className={cn(
                      "mt-5 flex flex-wrap gap-2 transition-all duration-500",
                      isActive
                        ? "max-h-20 opacity-100"
                        : "max-h-0 overflow-hidden opacity-0"
                    )}
                  >
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10.5px] font-medium text-white/75 backdrop-blur"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={p.href}
                    className={cn(
                      "mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13px] font-bold tracking-wide transition-all duration-500",
                      p.buttonClass,
                      isActive
                        ? "pointer-events-auto opacity-100"
                        : "pointer-events-none translate-y-2 opacity-0"
                    )}
                  >
                    {p.cta}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}

        {/* floating brand strip */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center pt-7">
          <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-white/15 bg-black/35 px-4 py-2 backdrop-blur-md">
            <Flame className="h-3.5 w-3.5 text-amber-400" />
            <span className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-white/80">
              {SITE.tagline}
            </span>
          </div>
        </div>

        {/* quick actions */}
        <div className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-black/40 p-1.5 backdrop-blur-md">
          <a
            href={telLink}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
          >
            <Phone className="h-3.5 w-3.5 text-amber-400" />
            {SITE.phonePrimaryDisplay}
          </a>
          <span className="h-5 w-px bg-white/15" />
          <a
            href={waLinkWith(
              `Hello ${SITE.name}, I found you online and would like a consultation.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-[#04331A] transition hover:bg-[#3ae07d]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>
        </div>

        <div className="absolute bottom-7 right-6 z-30 hidden items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-white/45 xl:flex">
          <Ruler className="h-3.5 w-3.5" />
          Fire · Interiors · Since {SITE.established}
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
        </div>
      </div>
    </section>
  );
}
