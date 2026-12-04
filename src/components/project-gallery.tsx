"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Flame, Sparkles } from "lucide-react";
import { SmartImage } from "@/components/smart-image";
import type { PortfolioProject } from "@/lib/store";
import { cn } from "@/lib/utils";

type Filter = "ALL" | "INTERIOR" | "FIRE";

export function ProjectGallery({
  projects,
  theme = "light",
  limit,
  heading = true,
}: {
  projects: PortfolioProject[];
  theme?: "light" | "dark";
  limit?: number;
  heading?: boolean;
}) {
  const [filter, setFilter] = useState<Filter>("ALL");

  const filtered = useMemo(() => {
    const list =
      filter === "ALL"
        ? projects
        : projects.filter((p) => p.division === filter);
    return limit ? list.slice(0, limit) : list;
  }, [projects, filter, limit]);

  const isDark = theme === "dark";

  return (
    <div>
      {heading && (
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span
              className={cn(
                "inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.26em]",
                isDark ? "text-amber-400" : "text-amber-700"
              )}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Featured Projects
            </span>
            <h2
              className={cn(
                "mt-3 font-display text-3xl leading-tight sm:text-[2.6rem]",
                isDark ? "text-white" : "text-stone-900"
              )}
            >
              Work that speaks for{" "}
              <span className={cn("italic", isDark ? "text-amber-300" : "text-amber-700")}>
                itself.
              </span>
            </h2>
          </div>

          <div
            className={cn(
              "inline-flex w-fit gap-1 rounded-full border p-1",
              isDark
                ? "border-white/12 bg-white/[0.04]"
                : "border-stone-200 bg-stone-100/70"
            )}
          >
            {(
              [
                { key: "ALL", label: "All Work" },
                { key: "INTERIOR", label: "Interiors" },
                { key: "FIRE", label: "Fire Safety" },
              ] as const
            ).map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={cn(
                  "rounded-full px-4 py-2 text-[11.5px] font-bold tracking-wide transition",
                  filter === f.key
                    ? isDark
                      ? "bg-white text-stone-900"
                      : "bg-stone-900 text-white"
                    : isDark
                      ? "text-white/50 hover:text-white"
                      : "text-stone-500 hover:text-stone-900"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div
          className={cn(
            "rounded-2xl border border-dashed px-6 py-14 text-center text-sm",
            isDark
              ? "border-white/15 text-white/50"
              : "border-stone-300 text-stone-500"
          )}
        >
          No projects in this division yet.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {filtered.map((p, i) => {
            const feature = i === 0 && filtered.length >= 5;
            return (
            <article
              key={p.id}
              className={cn(
                "group relative overflow-hidden rounded-2xl",
                feature
                  ? "col-span-2 row-span-2 aspect-square lg:aspect-auto lg:min-h-[430px]"
                  : "aspect-[4/5]"
              )}
            >
              <div className="absolute inset-0">
                <SmartImage
                  src={p.imageUrl}
                  alt={p.title}
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="transition-transform duration-[900ms] group-hover:scale-[1.06]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] backdrop-blur",
                    p.division === "FIRE"
                      ? "bg-red-600/85 text-white"
                      : "bg-amber-500/90 text-stone-900"
                  )}
                >
                  {p.division === "FIRE" ? (
                    <Flame className="h-3 w-3" />
                  ) : (
                    <Sparkles className="h-3 w-3" />
                  )}
                  {p.division === "FIRE" ? "Fire Safety" : "Interior"}
                </span>
                <h3
                  className={cn(
                    "mt-2 font-display leading-snug text-white",
                    feature ? "text-xl sm:text-2xl" : "text-sm sm:text-base"
                  )}
                >
                  {p.title}
                </h3>
                {p.description && (
                  <p
                    className={cn(
                      "mt-1 line-clamp-2 text-[11px] leading-relaxed text-white/60",
                      feature ? "sm:text-xs" : "hidden sm:block"
                    )}
                  >
                    {p.description}
                  </p>
                )}
              </div>

              <ArrowUpRight className="absolute right-3 top-3 h-4 w-4 text-white/0 transition group-hover:text-white/80" />
            </article>
            );
          })}
        </div>
      )}

      {limit && projects.length > limit && (
        <div className="mt-8 text-center">
          <Link
            href="/#projects"
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-6 py-3 text-xs font-bold tracking-wide transition",
              isDark
                ? "border-white/20 text-white hover:border-amber-400"
                : "border-stone-300 text-stone-800 hover:border-amber-700 hover:text-amber-800"
            )}
          >
            View all projects <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
