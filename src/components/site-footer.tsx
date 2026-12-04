import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { SITE, telLink, waLink } from "@/lib/site";
import { cn } from "@/lib/utils";

type Variant = "home" | "fire" | "interior";

export function SiteFooter({ variant = "home" }: { variant?: Variant }) {
  const isFire = variant === "fire";
  const isInterior = variant === "interior";

  return (
    <footer
      className={cn(
        "relative overflow-hidden",
        isFire
          ? "bg-[#080B12] text-slate-300"
          : isInterior
            ? "bg-[#1C1917] text-stone-300"
            : "bg-[#101418] text-slate-300"
      )}
    >
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-px",
          isFire
            ? "bg-gradient-to-r from-transparent via-red-600/70 to-transparent"
            : "bg-gradient-to-r from-transparent via-amber-500/70 to-transparent"
        )}
      />
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <BrandLogo theme="dark" showTagline={false} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              {SITE.subTagline}. ISI-marked fire safety systems, certified
              refilling and turnkey interior execution across Bihar.
            </p>
            <div className="mt-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-amber-400/90">
              <ShieldCheck className="h-4 w-4" />
              Safety Today · Better Tomorrow
            </div>
          </div>

          <div>
            <h4 className="font-industrial text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/fire-services", label: "Fire Safety Services" },
                { href: "/interior-services", label: "Interior Design" },
                { href: "/#projects", label: "Featured Projects" },
                { href: "/#contact", label: "Visit Our Office" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex items-center gap-1.5 text-slate-400 transition hover:text-amber-400"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-industrial text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>Fire Extinguisher Refilling</li>
              <li>Fire Alarm &amp; Detection</li>
              <li>Hydrant &amp; Sprinkler Systems</li>
              <li>NOC &amp; Safety Audits</li>
              <li>Modular Kitchen &amp; Wardrobes</li>
              <li>False Ceiling &amp; Turnkey Interiors</li>
            </ul>
          </div>

          <div>
            <h4 className="font-industrial text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Reach Us
            </h4>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <span className="leading-relaxed text-slate-400">
                  {SITE.address}
                </span>
              </li>
              <li>
                <a
                  href={telLink}
                  className="flex items-center gap-2.5 text-slate-300 transition hover:text-amber-400"
                >
                  <Phone className="h-4 w-4 text-amber-500" />
                  {SITE.phonePrimaryDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.phoneSecondaryRaw}`}
                  className="flex items-center gap-2.5 text-slate-300 transition hover:text-amber-400"
                >
                  <Phone className="h-4 w-4 text-amber-500" />
                  {SITE.phoneSecondary}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2.5 break-all text-slate-300 transition hover:text-amber-400"
                >
                  <Mail className="h-4 w-4 shrink-0 text-amber-500" />
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <Clock className="h-4 w-4 text-amber-500" />
                {SITE.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={SITE.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-amber-400"
            >
              Get Directions <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-emerald-400"
            >
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
            </a>
            <Link href="/admin" className="transition hover:text-amber-400">
              Owner Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
