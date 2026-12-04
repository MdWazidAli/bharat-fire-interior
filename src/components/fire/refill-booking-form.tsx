"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Flame,
  Loader2,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { SITE, waLinkWith } from "@/lib/site";
import { cn } from "@/lib/utils";

const extinguisherTypes = [
  "ABC Dry Powder",
  "CO₂ (Carbon Dioxide)",
  "Foam (AFFF)",
  "Clean Agent (FE-227 / Novec)",
  "Water CO₂",
];

const capacities = ["2 kg", "4 kg", "6 kg", "9 kg", "4.5 kg CO₂", "50 kg Trolley"];

const bookingTypes = [
  "Extinguisher Refilling",
  "New Extinguisher Supply",
  "Fire Safety Audit",
  "Alarm / Hydrant Service",
];

function addMonths(dateStr: string, months: number): Date | null {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return null;
  const target = new Date(d);
  target.setMonth(target.getMonth() + months);
  return target;
}

function prettyDate(d: Date | null) {
  if (!d) return "—";
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function toInputDate(d: Date) {
  return d.toISOString().slice(0, 10);
}

export function RefillBookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bookingType, setBookingType] = useState(bookingTypes[0]);
  const [type, setType] = useState(extinguisherTypes[0]);
  const [capacity, setCapacity] = useState(capacities[2]);
  const [quantity, setQuantity] = useState(6);
  const [lastRefill, setLastRefill] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "done">("idle");
  const [error, setError] = useState("");

  const dueDate = useMemo(() => addMonths(lastRefill, 12), [lastRefill]);
  const overdue = useMemo(() => {
    if (!dueDate) return false;
    return dueDate.getTime() < Date.now();
  }, [dueDate]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (name.trim().length < 2) return setError("Please enter your name.");
    if (!/^[0-9+\-\s()]{8,18}$/.test(phone.trim()))
      return setError("Please enter a valid phone number.");

    setStatus("saving");

    const details = [
      `Booking: ${bookingType}`,
      bookingType === "Extinguisher Refilling" ||
      bookingType === "New Extinguisher Supply"
        ? `Type: ${type} · ${capacity} · ${quantity} units`
        : `Scope: ${quantity} units / points`,
      lastRefill
        ? `Last refill: ${new Date(lastRefill).toLocaleDateString("en-IN")}`
        : "Last refill: not provided",
      dueDate ? `Next refill due: ${prettyDate(dueDate)}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const message = [
      `Hello ${SITE.name}, I would like to book a fire safety service.`,
      "",
      `*Service:* ${bookingType}`,
      bookingType === "Extinguisher Refilling" ||
      bookingType === "New Extinguisher Supply"
        ? `*Equipment:* ${type} · ${capacity} · ${quantity} units`
        : `*Units / points:* ${quantity}`,
      lastRefill
        ? `*Last Refill:* ${new Date(lastRefill).toLocaleDateString("en-IN")}`
        : "",
      dueDate ? `*Next Refill Due:* ${prettyDate(dueDate)}` : "",
      "",
      `*Name:* ${name}`,
      `*Phone:* ${phone}`,
      "",
      "Please confirm the visit slot and quotation.",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          division: "FIRE",
          service: bookingType,
          estimate: dueDate ? `Refill due ${prettyDate(dueDate)}` : undefined,
          details,
          message: "Booking submitted from the Fire Safety page.",
        }),
      });
    } catch {
      // WhatsApp hand-off should still happen.
    }

    setStatus("done");
    window.open(waLinkWith(message), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101623]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent" />
      <div className="grid lg:grid-cols-[1fr_0.85fr]">
        <form onSubmit={submit} className="p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-red-400">
            <CalendarClock className="h-4 w-4" />
            Refill Due-Date &amp; Audit Booking
          </div>
          <h3 className="mt-3 font-industrial text-3xl font-semibold uppercase leading-none tracking-wide text-white sm:text-4xl">
            Book your next safety check
          </h3>
          <p className="mt-2 text-[12px] leading-relaxed text-white/45">
            Enter your last refill date — we calculate the 12-month due date and
            dispatch a reminder.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                Full name
              </span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rakesh Kumar"
                className="w-full rounded-lg border border-white/12 bg-white/[0.05] px-3.5 py-2.5 text-sm text-white placeholder:text-white/25 outline-none transition focus:border-red-500/70"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                Phone / WhatsApp
              </span>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                inputMode="tel"
                placeholder="+91 …"
                className="w-full rounded-lg border border-white/12 bg-white/[0.05] px-3.5 py-2.5 text-sm text-white placeholder:text-white/25 outline-none transition focus:border-red-500/70"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                Service required
              </span>
              <select
                value={bookingType}
                onChange={(e) => setBookingType(e.target.value)}
                className="w-full appearance-none rounded-lg border border-white/12 bg-[#141A26] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-red-500/70"
              >
                {bookingTypes.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                Extinguisher type
              </span>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full appearance-none rounded-lg border border-white/12 bg-[#141A26] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-red-500/70"
              >
                {extinguisherTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                Capacity
              </span>
              <select
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                className="w-full appearance-none rounded-lg border border-white/12 bg-[#141A26] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-red-500/70"
              >
                {capacities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                Quantity
              </span>
              <input
                type="number"
                min={1}
                max={500}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full rounded-lg border border-white/12 bg-white/[0.05] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-red-500/70"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                Last refill date
              </span>
              <input
                type="date"
                value={lastRefill}
                max={toInputDate(new Date())}
                onChange={(e) => setLastRefill(e.target.value)}
                className="w-full rounded-lg border border-white/12 bg-white/[0.05] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-red-500/70 [color-scheme:dark]"
              />
            </label>
          </div>

          {error && (
            <p className="mt-4 flex items-center gap-1.5 text-[11.5px] text-red-400">
              <AlertTriangle className="h-3.5 w-3.5" /> {error}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "saving"}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.1em] text-white transition hover:bg-red-500 disabled:opacity-70"
          >
            {status === "saving" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Saving booking…
              </>
            ) : status === "done" ? (
              <>
                <CheckCircle2 className="h-4 w-4" /> Booking saved — WhatsApp
                opened
              </>
            ) : (
              <>
                <MessageCircle className="h-4 w-4" /> Confirm Booking on WhatsApp
              </>
            )}
          </button>
          {status === "done" && (
            <p className="mt-2 flex items-center gap-1.5 text-[10.5px] text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" /> Our safety desk will call
              to confirm the slot.
            </p>
          )}
        </form>

        {/* due date panel */}
        <div className="relative flex flex-col justify-center overflow-hidden border-t border-white/10 bg-[#0B0F19] p-6 sm:p-8 lg:border-l lg:border-t-0">
          <div className="pointer-events-none absolute -left-16 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-red-600/10 blur-3xl" />
          <div className="relative">
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/35">
              Calculated 12-Month Due Date
            </span>
            <div
              className={cn(
                "mt-4 rounded-xl border p-5",
                overdue
                  ? "border-red-500/40 bg-red-500/[0.07]"
                  : "border-white/10 bg-white/[0.03]"
              )}
            >
              <div className="flex items-center gap-2">
                {overdue ? (
                  <AlertTriangle className="h-4 w-4 text-red-400" />
                ) : (
                  <ShieldCheck className="h-4 w-4 text-amber-400" />
                )}
                <span
                  className={cn(
                    "text-[10px] font-bold uppercase tracking-[0.18em]",
                    overdue ? "text-red-400" : "text-amber-400"
                  )}
                >
                  {overdue ? "Refill overdue" : "Next refill due"}
                </span>
              </div>
              <p className="mt-3 font-industrial text-3xl font-semibold uppercase tracking-wide text-white">
                {prettyDate(dueDate)}
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-white/40">
                {dueDate
                  ? "As per IS 15683 / NBC 2016 practice, extinguishers must be refilled every 12 months and pressure-tested periodically."
                  : "Select your last refill date to see the next due date automatically."}
              </p>
            </div>

            <ul className="mt-6 space-y-3 text-[11.5px]">
              {[
                "Refill certificate & due-date register provided",
                "ISI-marked spares and safety seals",
                "Bulk rates for factories, schools & societies",
                "Audit report accepted for NOC filing",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-white/55">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-2 rounded-lg border border-amber-500/20 bg-amber-500/[0.06] px-3.5 py-3">
              <Flame className="h-4 w-4 shrink-0 text-amber-400 animate-flicker" />
              <p className="text-[10.5px] leading-snug text-amber-200/80">
                Emergency refill? Call {SITE.phonePrimaryDisplay} — same-week
                service across Nalanda.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
