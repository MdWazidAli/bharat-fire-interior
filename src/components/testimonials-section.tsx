"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Loader2,
  MessageSquareQuote,
  Quote,
  Send,
  Star,
} from "lucide-react";
import type { Testimonial } from "@/lib/store";
import { cn } from "@/lib/utils";

export function TestimonialsSection({
  testimonials,
  theme = "light",
}: {
  testimonials: Testimonial[];
  theme?: "light" | "dark";
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "done">("idle");
  const [error, setError] = useState("");

  const isDark = theme === "dark";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (name.trim().length < 2 || message.trim().length < 10) {
      setError("Please share your name and a short review (10+ characters).");
      return;
    }
    setStatus("saving");
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, location, rating, message }),
      });
      if (!res.ok) throw new Error();
      setStatus("done");
      setName("");
      setLocation("");
      setMessage("");
    } catch {
      setStatus("idle");
      setError("Could not submit right now. Please try again.");
    }
  }

  return (
    <div>
      <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span
            className={cn(
              "text-[10px] font-bold uppercase tracking-[0.26em]",
              isDark ? "text-red-400" : "text-amber-700"
            )}
          >
            Client Voices · Bihar Sharif
          </span>
          <h2
            className={cn(
              "mt-3 font-display text-3xl leading-tight sm:text-[2.6rem]",
              isDark ? "text-white" : "text-stone-900"
            )}
          >
            Trusted by families &amp;{" "}
            <span className={cn("italic", isDark ? "text-red-300" : "text-amber-700")}>
              businesses.
            </span>
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "inline-flex w-fit items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold tracking-wide transition",
            isDark
              ? "border-white/20 text-white hover:border-red-500"
              : "border-stone-300 text-stone-800 hover:border-amber-700 hover:text-amber-800"
          )}
        >
          <MessageSquareQuote className="h-4 w-4" />
          {open ? "Close review form" : "Write a review"}
        </button>
      </div>

      {open && (
        <form
          onSubmit={submit}
          className={cn(
            "mb-8 rounded-2xl border p-5 sm:p-6",
            isDark
              ? "border-white/12 bg-white/[0.04]"
              : "border-stone-200 bg-white"
          )}
        >
          {status === "done" ? (
            <div className="flex items-start gap-3 py-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
              <div>
                <p
                  className={cn(
                    "text-sm font-semibold",
                    isDark ? "text-white" : "text-stone-900"
                  )}
                >
                  Thank you for sharing your experience.
                </p>
                <p
                  className={cn(
                    "mt-1 text-xs",
                    isDark ? "text-white/50" : "text-stone-500"
                  )}
                >
                  Your review has been sent to our team for approval and will
                  appear on the site shortly.
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className={cn(
                    "rounded-xl border px-3.5 py-2.5 text-sm outline-none transition",
                    isDark
                      ? "border-white/15 bg-white/[0.05] text-white placeholder:text-white/35 focus:border-red-400/60"
                      : "border-stone-200 bg-stone-50 text-stone-900 focus:border-amber-600"
                  )}
                />
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Area / city (optional)"
                  className={cn(
                    "rounded-xl border px-3.5 py-2.5 text-sm outline-none transition",
                    isDark
                      ? "border-white/15 bg-white/[0.05] text-white placeholder:text-white/35 focus:border-red-400/60"
                      : "border-stone-200 bg-stone-50 text-stone-900 focus:border-amber-600"
                  )}
                />
                <select
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className={cn(
                    "rounded-xl border px-3.5 py-2.5 text-sm outline-none transition",
                    isDark
                      ? "border-white/15 bg-[#141A26] text-white"
                      : "border-stone-200 bg-stone-50 text-stone-900"
                  )}
                >
                  {[5, 4, 3, 2, 1].map((r) => (
                    <option key={r} value={r}>
                      {r} star{r > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                placeholder="Tell us about the service you received…"
                className={cn(
                  "mt-3 w-full resize-none rounded-xl border px-3.5 py-3 text-sm outline-none transition",
                  isDark
                    ? "border-white/15 bg-white/[0.05] text-white placeholder:text-white/35 focus:border-red-400/60"
                    : "border-stone-200 bg-stone-50 text-stone-900 focus:border-amber-600"
                )}
              />
              {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
              <button
                type="submit"
                disabled={status === "saving"}
                className={cn(
                  "mt-3 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-white transition disabled:opacity-60",
                  isDark ? "bg-red-600 hover:bg-red-500" : "bg-stone-900 hover:bg-amber-700"
                )}
              >
                {status === "saving" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                Submit review
              </button>
            </>
          )}
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {testimonials.slice(0, 4).map((t) => (
          <figure
            key={t.id}
            className={cn(
              "relative flex h-full flex-col rounded-2xl border p-5 transition",
              isDark
                ? "border-white/10 bg-white/[0.03] hover:border-red-500/30"
                : "border-stone-200 bg-white hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-38px_rgba(28,25,23,0.5)]"
            )}
          >
            <Quote
              className={cn(
                "h-6 w-6",
                isDark ? "text-red-500/50" : "text-amber-500/50"
              )}
            />
            <blockquote
              className={cn(
                "mt-3 flex-1 text-[12.5px] leading-relaxed",
                isDark ? "text-white/65" : "text-stone-600"
              )}
            >
              “{t.message}”
            </blockquote>
            <div className="mt-4 flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-3 w-3",
                    i < t.rating
                      ? "fill-amber-400 text-amber-400"
                      : isDark
                        ? "text-white/15"
                        : "text-stone-200"
                  )}
                />
              ))}
            </div>
            <figcaption className="mt-2">
              <p
                className={cn(
                  "text-sm font-semibold",
                  isDark ? "text-white" : "text-stone-900"
                )}
              >
                {t.name}
              </p>
              <p
                className={cn(
                  "text-[10.5px] uppercase tracking-[0.14em]",
                  isDark ? "text-white/35" : "text-stone-400"
                )}
              >
                {t.location ?? "Bihar"}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
