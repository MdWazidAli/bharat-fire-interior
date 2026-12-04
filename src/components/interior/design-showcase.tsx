"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, LayoutGrid, MessageCircle, Ruler } from "lucide-react";
import {
  DESIGN_CATEGORIES,
  DESIGN_ITEMS,
  styleChip,
  type DesignCategory,
} from "@/lib/designs";
import { SITE, waLinkWith } from "@/lib/site";
import { cn } from "@/lib/utils";

const counts: Record<string, number> = DESIGN_CATEGORIES.reduce(
  (acc, c) => {
    acc[c] =
      c === "All"
        ? DESIGN_ITEMS.length
        : DESIGN_ITEMS.filter((d) => d.category === c).length;
    return acc;
  },
  {} as Record<string, number>
);

export function DesignShowcase() {
  const [active, setActive] = useState<"All" | DesignCategory>("All");

  const items = useMemo(
    () =>
      active === "All"
        ? DESIGN_ITEMS
        : DESIGN_ITEMS.filter((d) => d.category === active),
    [active]
  );

  return (
    <section id="designs" className="scroll-mt-24">
      <div className="mb-9 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#B45309]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B45309]">
              Design Library
            </span>
          </div>
          <h2 className="mt-4 font-display text-[2.2rem] leading-[1.06] text-[#1C1917] sm:text-[3rem]">
            Twenty-two ways to{" "}
            <span className="italic text-[#B45309]">shape a home.</span>
          </h2>
          <p className="mt-3 text-[13px] leading-relaxed text-stone-600">
            Every layout below is one we build — Indian, Western and
            Indo-Western. Filter a category, then send us the reference you love
            and we will re-draw it for your floor plan.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-sm border border-stone-300 bg-white/70 p-1.5">
          {DESIGN_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              className={cn(
                "inline-flex items-center gap-1.5 px-3.5 py-2 text-[10.5px] font-bold uppercase tracking-[0.1em] transition",
                active === c
                  ? "bg-[#1C1917] text-[#FAF8F5]"
                  : "text-stone-500 hover:text-[#1C1917]"
              )}
            >
              {c === "All" && <LayoutGrid className="h-3 w-3" />}
              {c}
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[9px] font-semibold",
                  active === c
                    ? "bg-white/15 text-white/80"
                    : "bg-stone-200/80 text-stone-500"
                )}
              >
                {counts[c]}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div
        className={cn(
          "grid gap-4",
          active === "Modular Kitchens" || active === "Bedrooms"
            ? "sm:grid-cols-2 lg:grid-cols-3"
            : "sm:grid-cols-2 lg:grid-cols-3"
        )}
      >
        {items.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-sm border border-stone-200 bg-white transition hover:border-[#B45309]/40 hover:shadow-[0_30px_60px_-45px_rgba(28,25,23,0.7)]"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              <span className="absolute left-3 top-3 rounded-sm bg-[#FAF8F5]/92 px-2 py-1 text-[8.5px] font-bold uppercase tracking-[0.14em] text-[#8A3F07] backdrop-blur">
                {styleChip[item.style]}
              </span>
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-sm bg-black/45 px-2 py-1 text-[8.5px] font-semibold uppercase tracking-[0.12em] text-white/85 backdrop-blur">
                <Ruler className="h-2.5 w-2.5" /> {item.spec}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-4">
              <span className="text-[8.5px] font-bold uppercase tracking-[0.18em] text-stone-400">
                {item.category}
              </span>
              <h3 className="mt-1.5 font-display text-lg leading-snug text-[#1C1917]">
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-[11.5px] leading-relaxed text-stone-500">
                {item.description}
              </p>
              <a
                href={waLinkWith(
                  `Hello ${SITE.name}, I like the "${item.title}" design from your website. Please share the estimate and 3D design options.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 inline-flex items-center justify-between gap-2 border-t border-stone-200 pt-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#B45309] transition hover:text-[#1C1917]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <MessageCircle className="h-3 w-3" /> Ask for this design
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-5 text-[10.5px] text-stone-500">
        Photos are reference visualisations. Your quotation and 3D views are
        prepared from your own floor plan and site measurements.
      </p>
    </section>
  );
}
