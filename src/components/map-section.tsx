import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { SITE, telLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export function MapSection({ theme = "light" }: { theme?: "light" | "dark" }) {
  const isDark = theme === "dark";
  return (
    <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <div
        className={cn(
          "flex flex-col justify-between rounded-2xl border p-6 sm:p-8",
          isDark
            ? "border-white/10 bg-[#101623] text-white"
            : "border-stone-200 bg-white"
        )}
      >
        <div>
          <span
            className={cn(
              "inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.26em]",
              isDark ? "text-red-400" : "text-amber-700"
            )}
          >
            <Navigation className="h-3.5 w-3.5" />
            Visit Our Office
          </span>
          <h2
            className={cn(
              "mt-3 font-display text-2xl leading-tight sm:text-[2rem]",
              isDark ? "text-white" : "text-stone-900"
            )}
          >
            Kanta Per, Bihar Sharif
          </h2>

          <div className="mt-6 space-y-4 text-sm">
            <div className="flex gap-3">
              <MapPin
                className={cn(
                  "mt-0.5 h-4 w-4 shrink-0",
                  isDark ? "text-red-400" : "text-amber-600"
                )}
              />
              <p
                className={cn(
                  "leading-relaxed",
                  isDark ? "text-white/60" : "text-stone-600"
                )}
              >
                {SITE.address}
              </p>
            </div>
            <a
              href={telLink}
              className={cn(
                "flex items-center gap-3 transition",
                isDark
                  ? "text-white/80 hover:text-red-400"
                  : "text-stone-700 hover:text-amber-700"
              )}
            >
              <Phone className="h-4 w-4" />
              {SITE.phonePrimaryDisplay}
            </a>
            <a
              href={`tel:${SITE.phoneSecondaryRaw}`}
              className={cn(
                "flex items-center gap-3 transition",
                isDark
                  ? "text-white/80 hover:text-red-400"
                  : "text-stone-700 hover:text-amber-700"
              )}
            >
              <Phone className="h-4 w-4" />
              {SITE.phoneSecondary}
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className={cn(
                "flex items-center gap-3 break-all transition",
                isDark
                  ? "text-white/80 hover:text-red-400"
                  : "text-stone-700 hover:text-amber-700"
              )}
            >
              <Mail className="h-4 w-4 shrink-0" />
              {SITE.email}
            </a>
            <div
              className={cn(
                "flex items-center gap-3",
                isDark ? "text-white/60" : "text-stone-600"
              )}
            >
              <Clock className="h-4 w-4" />
              {SITE.hours}
            </div>
          </div>

          <p
            className={cn(
              "mt-6 rounded-xl px-4 py-3 text-[11.5px] leading-relaxed",
              isDark
                ? "bg-white/[0.04] text-white/45"
                : "bg-stone-50 text-stone-500"
            )}
          >
            {SITE.serviceAreas}. Free site visits for projects across Nalanda
            district.
          </p>
        </div>

        <a
          href={SITE.directions}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "mt-6 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-[12.5px] font-bold tracking-wide transition",
            isDark
              ? "bg-red-600 text-white hover:bg-red-500"
              : "bg-stone-900 text-white hover:bg-amber-700"
          )}
        >
          Get Directions on Google Maps
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      <div
        className={cn(
          "relative min-h-[340px] overflow-hidden rounded-2xl border lg:min-h-full",
          isDark ? "border-white/10" : "border-stone-200"
        )}
      >
        <iframe
          title={`${SITE.name} office location on Google Maps`}
          src={SITE.mapsEmbed}
          className="absolute inset-0 h-full w-full"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  );
}
