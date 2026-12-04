"use client";

import { useMemo, useState } from "react";
import {
  Building2,
  CheckCircle2,
  Flame,
  Grid2x2,
  Loader2,
  MessageCircle,
  Palette,
  Ruler,
  ShieldCheck,
  Sparkles,
  Siren,
  Wallet,
} from "lucide-react";
import { SITE, formatINRShort, waLinkWith } from "@/lib/site";
import { cn } from "@/lib/utils";

type Mode = "interior" | "fire";
type Tone = "light" | "dark";
type StyleKey = "Indian Traditional" | "Modern Western" | "Indo-Western Fusion";

const STYLES: StyleKey[] = [
  "Indian Traditional",
  "Modern Western",
  "Indo-Western Fusion",
];

const STYLE_FACTOR: Record<StyleKey, number> = {
  "Indian Traditional": 0.96,
  "Modern Western": 1.1,
  "Indo-Western Fusion": 1.03,
};

const TIERS = [
  { name: "Standard", note: "Prelam, laminate, essential hardware" },
  { name: "Premium", note: "Acrylic / PU, branded soft-close hardware" },
  { name: "Luxury", note: "Veneer, imported fittings, full detailing" },
];

type SubType = { label: string; factor: number };
type Category = {
  id: string;
  label: string;
  defaultArea: number;
  min: number;
  max: number;
  step: number;
  rates: [number, number, number];
  subtypes: SubType[];
};

const CATEGORIES: Category[] = [
  {
    id: "kitchen",
    label: "Modular Kitchen",
    defaultArea: 90,
    min: 30,
    max: 400,
    step: 5,
    rates: [1850, 2750, 4100],
    subtypes: [
      { label: "Straight / One-Wall Kitchen", factor: 0.92 },
      { label: "L-Shaped Kitchen", factor: 1 },
      { label: "U-Shaped Kitchen", factor: 1.12 },
      { label: "Parallel / Galley Kitchen", factor: 1.05 },
      { label: "Island Kitchen", factor: 1.25 },
      { label: "Peninsula / G-Shaped Kitchen", factor: 1.18 },
    ],
  },
  {
    id: "bedroom",
    label: "Bedroom",
    defaultArea: 150,
    min: 60,
    max: 600,
    step: 10,
    rates: [1350, 2050, 3050],
    subtypes: [
      { label: "Master Bedroom", factor: 1 },
      { label: "Kids Bedroom", factor: 0.9 },
      { label: "Guest Bedroom", factor: 0.92 },
      { label: "Parents / Grandparents Bedroom", factor: 1.05 },
      { label: "Single / Compact Bedroom & Study", factor: 0.8 },
    ],
  },
  {
    id: "living",
    label: "Living & False Ceiling",
    defaultArea: 220,
    min: 40,
    max: 900,
    step: 10,
    rates: [1250, 1900, 2800],
    subtypes: [
      { label: "Living Room & Dining Area", factor: 1 },
      { label: "False Ceiling & Cove Lighting", factor: 0.35 },
      { label: "TV Unit & Wall Panelling", factor: 0.55 },
      { label: "Home Office / Study Area", factor: 0.85 },
    ],
  },
  {
    id: "pooja",
    label: "Pooja Mandir",
    defaultArea: 40,
    min: 12,
    max: 200,
    step: 2,
    rates: [1600, 2400, 3600],
    subtypes: [
      { label: "Dedicated Pooja Room", factor: 1 },
      { label: "Compact Mandir Unit", factor: 0.65 },
      { label: "Marble Mandir with Jaali", factor: 1.25 },
    ],
  },
  {
    id: "bathroom",
    label: "Bathroom",
    defaultArea: 45,
    min: 20,
    max: 200,
    step: 5,
    rates: [2200, 3200, 4800],
    subtypes: [
      { label: "Full Bathroom Renovation", factor: 1 },
      { label: "Dry & Wet Zone Separation", factor: 0.85 },
      { label: "Vanity & Storage Only", factor: 0.6 },
    ],
  },
  {
    id: "exterior",
    label: "Exterior Elevation & Gate",
    defaultArea: 200,
    min: 40,
    max: 3000,
    step: 10,
    rates: [900, 1400, 2100],
    subtypes: [
      { label: "Front Elevation / Facade", factor: 1 },
      { label: "Main Gate & Boundary Wall", factor: 0.9 },
      { label: "Balcony & Terrace with Swing", factor: 0.75 },
      { label: "Landscaping & Garden", factor: 0.55 },
      { label: "Exterior Lighting & Car Porch", factor: 0.65 },
    ],
  },
  {
    id: "turnkey",
    label: "Full Home Turnkey",
    defaultArea: 1200,
    min: 400,
    max: 6000,
    step: 50,
    rates: [1500, 2350, 3500],
    subtypes: [
      { label: "2BHK Turnkey", factor: 0.95 },
      { label: "3BHK Turnkey", factor: 1 },
      { label: "4BHK+ Turnkey", factor: 1.08 },
      { label: "Duplex / Villa Turnkey", factor: 1.2 },
    ],
  },
];

const BUILDINGS = [
  { label: "Home / Apartment", factor: 0.85, extinguishers: 2 },
  { label: "Shop / Showroom", factor: 0.95, extinguishers: 3 },
  { label: "Office", factor: 1, extinguishers: 4 },
  { label: "Hospital", factor: 1.35, extinguishers: 10 },
  { label: "School / College", factor: 1.15, extinguishers: 8 },
  { label: "Warehouse / Factory", factor: 1.5, extinguishers: 12 },
];

const roundTo = (n: number, step = 500) => Math.round(n / step) * step;

const num = (n: number) => Math.round(n).toLocaleString("en-IN");

export function ProjectEstimator({
  tone = "light",
  initialMode = "interior",
  showModeToggle = true,
  id,
}: {
  tone?: Tone;
  initialMode?: Mode;
  showModeToggle?: boolean;
  id?: string;
}) {
  const isDark = tone === "dark";

  const [mode, setMode] = useState<Mode>(initialMode);
  const [categoryId, setCategoryId] = useState("kitchen");
  const [subtypeIdx, setSubtypeIdx] = useState(1);
  const [style, setStyle] = useState<StyleKey>("Indo-Western Fusion");
  const [area, setArea] = useState(90);
  const [tier, setTier] = useState(1);

  const [buildingIdx, setBuildingIdx] = useState(0);
  const [extinguishers, setExtinguishers] = useState(4);
  const [detectors, setDetectors] = useState(6);
  const [hydrant, setHydrant] = useState(false);
  const [audit, setAudit] = useState(true);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "done">("idle");
  const [error, setError] = useState("");

  const category =
    CATEGORIES.find((c) => c.id === categoryId) ?? CATEGORIES[0];
  const subtype = category.subtypes[Math.min(subtypeIdx, category.subtypes.length - 1)];
  const building = BUILDINGS[buildingIdx];

  /* ------------------------------ interior calc ----------------------------- */
  const interior = useMemo(() => {
    const base =
      category.rates[tier] *
      Math.max(area, 1) *
      subtype.factor *
      STYLE_FACTOR[style];
    const material = base * 0.66;
    const labour = base * 0.34;
    return {
      base,
      material,
      labour,
      low: roundTo(base * 0.94),
      high: roundTo(base * 1.16),
    };
  }, [category, subtype, style, area, tier]);

  /* -------------------------------- fire calc ------------------------------- */
  const fire = useMemo(() => {
    const f = building.factor;
    const extMid = extinguishers * 1450 * f;
    const detMid = detectors * 1850 * f;
    const hydrantLow = hydrant ? 55000 * f : 0;
    const hydrantHigh = hydrant ? 165000 * f : 0;
    const auditLow = audit ? 12500 * f : 0;
    const auditHigh = audit ? 35000 * f : 0;

    return {
      extLow: roundTo(extMid * 0.9, 100),
      extHigh: roundTo(extMid * 1.25, 100),
      detLow: roundTo(detMid * 0.9, 100),
      detHigh: roundTo(detMid * 1.3, 100),
      hydrantLow,
      hydrantHigh,
      auditLow,
      auditHigh,
      low: roundTo(extMid * 0.9 + detMid * 0.9 + hydrantLow + auditLow),
      high: roundTo(extMid * 1.25 + detMid * 1.3 + hydrantHigh + auditHigh),
    };
  }, [building, extinguishers, detectors, hydrant, audit]);

  function switchMode(next: Mode) {
    setMode(next);
    setStatus("idle");
    setError("");
  }

  function changeCategory(nextId: string) {
    const next = CATEGORIES.find((c) => c.id === nextId) ?? CATEGORIES[0];
    setCategoryId(next.id);
    setSubtypeIdx(0);
    setArea(next.defaultArea);
  }

  async function submit() {
    setError("");
    if (phone.trim() && !/^[0-9+\-\s()]{8,18}$/.test(phone.trim())) {
      setError("Please check the phone number, or leave it blank.");
      return;
    }

    const isInterior = mode === "interior";
    const estimate = isInterior
      ? `${formatINRShort(interior.low)} – ${formatINRShort(interior.high)}`
      : `${formatINRShort(fire.low)} – ${formatINRShort(fire.high)}`;

    const details = isInterior
      ? [
          `Category: ${category.label}`,
          `Sub-type: ${subtype.label}`,
          `Style: ${style}`,
          `Area: ${num(area)} sq.ft.`,
          `Tier: ${TIERS[tier].name}`,
          `Material: ${formatINRShort(interior.material)}`,
          `Labour: ${formatINRShort(interior.labour)}`,
          `3D Design: FREE`,
        ].join("\n")
      : [
          `Building: ${building.label}`,
          `Extinguishers: ${extinguishers} units`,
          `Smoke / heat detectors: ${detectors} points`,
          `Hydrant / sprinkler: ${hydrant ? "Required" : "Not required"}`,
          `Fire NOC audit: ${audit ? "Required" : "Not required"}`,
        ].join("\n");

    const message = [
      `Hello ${SITE.name}, I used your website instant estimator.`,
      "",
      `*Division:* ${isInterior ? "Interior & Exterior" : "Fire Safety"}`,
      details,
      "",
      `*Indicative Budget:* ${estimate}`,
      name.trim() ? `*Name:* ${name.trim()}` : "",
      phone.trim() ? `*Phone:* ${phone.trim()}` : "",
      "",
      "Please share the detailed estimate and a site-visit slot.",
    ]
      .filter((l) => l !== "")
      .join("\n");

    if (name.trim().length >= 2 && phone.trim()) {
      setStatus("saving");
      try {
        await fetch("/api/inquiries", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            phone: phone.trim(),
            division: isInterior ? "INTERIOR" : "FIRE",
            service: isInterior
              ? `${category.label} · ${subtype.label}`
              : `Fire safety · ${building.label}`,
            estimate,
            details,
            message: "Estimate generated from the instant project estimator.",
          }),
        });
      } catch {
        // WhatsApp hand-off must still work if storage is unavailable.
      }
    }

    setStatus("done");
    window.open(waLinkWith(message), "_blank", "noopener,noreferrer");
  }

  /* --------------------------------- classes -------------------------------- */
  const shell = isDark
    ? "border-white/10 bg-[#0F1420] text-slate-200"
    : "border-stone-200 bg-white text-stone-900";
  const label = isDark
    ? "text-white/40"
    : "text-stone-500";
  const field = isDark
    ? "border-white/12 bg-[#141A26] text-white focus:border-red-500/70"
    : "border-stone-200 bg-stone-50/70 text-stone-900 focus:border-[#B45309] focus:bg-white";
  const activePill = isDark
    ? "border-red-500/60 bg-red-500/10 text-red-300"
    : "border-[#B45309] bg-[#B45309]/8 text-[#8A3F07]";
  const idlePill = isDark
    ? "border-white/10 text-slate-400 hover:border-white/25 hover:text-white"
    : "border-stone-200 text-stone-500 hover:border-stone-300 hover:text-stone-800";
  const resultShell = isDark
    ? "bg-[#080B12] border-white/10"
    : "bg-[#1C1917] border-stone-800";
  const accentText = isDark ? "text-red-400" : "text-[#D9A85C]";
  const accentBg = isDark
    ? "bg-red-600 hover:bg-red-500 text-white"
    : "bg-[#D9A85C] hover:bg-[#E8BE7E] text-[#1C1917]";

  const range = isDark
    ? "accent-red-600"
    : "accent-[#B45309]";
  const muted = isDark ? "text-white/45" : "text-white/45";

  return (
    <div
      id={id}
      className={cn(
        "scroll-mt-24 overflow-hidden rounded-2xl border shadow-[0_40px_90px_-60px_rgba(0,0,0,0.6)]",
        shell
      )}
    >
      <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
        {/* ------------------------------- inputs ------------------------------- */}
        <div className="p-6 sm:p-8">
          <div className={cn("flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em]", accentText)}>
            <Wallet className="h-4 w-4" />
            Instant Project Cost Estimator
          </div>
          <h3
            className={cn(
              "mt-3 text-2xl leading-tight sm:text-[1.75rem]",
              isDark ? "font-industrial font-semibold uppercase tracking-wide text-white" : "font-display text-[#1C1917]"
            )}
          >
            Real numbers before you{" "}
            <span className={cn("italic", isDark ? "not-italic" : "text-[#B45309]")}>
              commit.
            </span>
          </h3>

          {showModeToggle && (
            <div
              className={cn(
                "mt-5 grid grid-cols-2 gap-1 rounded-full border p-1",
                isDark ? "border-white/10 bg-white/[0.03]" : "border-stone-200 bg-stone-100/70"
              )}
            >
              <button
                type="button"
                onClick={() => switchMode("interior")}
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-full py-2.5 text-[11px] font-bold uppercase tracking-[0.08em] transition",
                  mode === "interior"
                    ? isDark
                      ? "bg-white text-[#0B0F19]"
                      : "bg-[#1C1917] text-white"
                    : isDark
                      ? "text-slate-400 hover:text-white"
                      : "text-stone-500 hover:text-stone-900"
                )}
              >
                <Sparkles className="h-3.5 w-3.5" /> Interior & Exterior
              </button>
              <button
                type="button"
                onClick={() => switchMode("fire")}
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-full py-2.5 text-[11px] font-bold uppercase tracking-[0.08em] transition",
                  mode === "fire"
                    ? "bg-red-600 text-white"
                    : isDark
                      ? "text-slate-400 hover:text-white"
                      : "text-stone-500 hover:text-stone-900"
                )}
              >
                <ShieldCheck className="h-3.5 w-3.5" /> Fire Safety
              </button>
            </div>
          )}

          {mode === "interior" ? (
            <div className="mt-5 space-y-4">
              <label className="block">
                <span className={cn("mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em]", label)}>
                  <Grid2x2 className="h-3 w-3" /> Category
                </span>
                <select
                  value={categoryId}
                  onChange={(e) => changeCategory(e.target.value)}
                  className={cn("w-full appearance-none rounded-lg border px-3.5 py-2.5 text-[13px] font-medium outline-none transition", field)}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className={cn("mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em]", label)}>
                  Sub-type / layout
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {category.subtypes.map((s, i) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setSubtypeIdx(i)}
                      className={cn(
                        "rounded-lg border px-2.5 py-2 text-left text-[10.5px] font-semibold leading-tight transition",
                        subtypeIdx === i ? activePill : idlePill
                      )}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </label>

              <div>
                <span className={cn("mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em]", label)}>
                  <Palette className="h-3 w-3" /> Style
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {STYLES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStyle(s)}
                      className={cn(
                        "rounded-lg border px-2 py-2 text-[10px] font-semibold leading-tight transition",
                        style === s ? activePill : idlePill
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-end justify-between gap-3">
                  <span className={cn("flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em]", label)}>
                    <Ruler className="h-3 w-3" /> Area
                  </span>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      min={category.min}
                      max={category.max}
                      step={category.step}
                      value={area}
                      onChange={(e) =>
                        setArea(
                          Math.min(
                            category.max,
                            Math.max(category.min, Number(e.target.value) || category.min)
                          )
                        )
                      }
                      className={cn("w-24 rounded-lg border px-2.5 py-1.5 text-right text-[12.5px] font-semibold outline-none transition", field)}
                    />
                    <span className={cn("text-[10.5px] font-semibold", label)}>sq.ft.</span>
                  </div>
                </div>
                <input
                  type="range"
                  min={category.min}
                  max={category.max}
                  step={category.step}
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  className={cn("h-1.5 w-full cursor-pointer appearance-none rounded-full", range, isDark ? "bg-white/15" : "bg-stone-200")}
                  style={{ accentColor: isDark ? "#DC2626" : "#B45309" }}
                />
                <div className={cn("mt-1 flex justify-between text-[9.5px]", label)}>
                  <span>{num(category.min)} sq.ft.</span>
                  <span>{num(category.max)} sq.ft.</span>
                </div>
              </div>

              <div>
                <span className={cn("mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em]", label)}>
                  Tier
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {TIERS.map((t, i) => (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => setTier(i)}
                      className={cn(
                        "rounded-lg border px-2 py-2 text-center transition",
                        tier === i ? activePill : idlePill
                      )}
                    >
                      <span className="block text-[10.5px] font-bold">{t.name}</span>
                      <span className={cn("mt-0.5 block text-[8px] leading-tight", isDark ? "text-white/35" : "text-stone-400")}>
                        {t.note}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              <label className="block">
                <span className={cn("mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em]", label)}>
                  <Building2 className="h-3 w-3" /> Building type
                </span>
                <select
                  value={buildingIdx}
                  onChange={(e) => {
                    const idx = Number(e.target.value);
                    setBuildingIdx(idx);
                    setExtinguishers(BUILDINGS[idx].extinguishers);
                  }}
                  className={cn("w-full appearance-none rounded-lg border px-3.5 py-2.5 text-[13px] font-medium outline-none transition", field)}
                >
                  {BUILDINGS.map((b, i) => (
                    <option key={b.label} value={i}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className={cn("mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em]", label)}>
                    <Flame className="h-3 w-3" /> Extinguishers
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={200}
                    value={extinguishers}
                    onChange={(e) => setExtinguishers(Math.max(0, Math.min(200, Number(e.target.value) || 0)))}
                    className={cn("w-full rounded-lg border px-3 py-2.5 text-[13px] font-semibold outline-none transition", field)}
                  />
                  <span className={cn("mt-1 block text-[9px] uppercase tracking-[0.1em]", label)}>
                    units · abc / co₂ / foam
                  </span>
                </label>
                <label className="block">
                  <span className={cn("mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em]", label)}>
                    <Siren className="h-3 w-3" /> Smoke detectors
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={300}
                    value={detectors}
                    onChange={(e) => setDetectors(Math.max(0, Math.min(300, Number(e.target.value) || 0)))}
                    className={cn("w-full rounded-lg border px-3 py-2.5 text-[13px] font-semibold outline-none transition", field)}
                  />
                  <span className={cn("mt-1 block text-[9px] uppercase tracking-[0.1em]", label)}>
                    points · detectors + mcp
                  </span>
                </label>
              </div>

              <div className="grid gap-1.5">
                {[
                  {
                    key: "hydrant" as const,
                    on: hydrant,
                    set: setHydrant,
                    title: "Hydrant / Hose Reel / Sprinkler",
                    note: "Wet riser network, landing valves, sprinkler heads",
                  },
                  {
                    key: "audit" as const,
                    on: audit,
                    set: setAudit,
                    title: "Fire NOC & Safety Audit",
                    note: "Inspection, gap report and NOC documentation",
                  },
                ].map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => t.set(!t.on)}
                    className={cn(
                      "flex items-start gap-2.5 rounded-lg border px-3 py-2.5 text-left transition",
                      t.on ? activePill : idlePill
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border",
                        t.on
                          ? isDark
                            ? "border-red-400 bg-red-500/25"
                            : "border-[#B45309] bg-[#B45309]"
                          : isDark
                            ? "border-white/25"
                            : "border-stone-300"
                      )}
                    >
                      {t.on && <CheckCircle2 className="h-3 w-3 text-white" />}
                    </span>
                    <span>
                      <span className="block text-[11px] font-bold">{t.title}</span>
                      <span className={cn("mt-0.5 block text-[9.5px] leading-snug", isDark ? "text-white/35" : "text-stone-500")}>
                        {t.note}
                      </span>
                    </span>
                  </button>
                ))}
              </div>

              <p className={cn("text-[10px] leading-relaxed", label)}>
                Budget scales with your building type. Our engineer confirms
                exact counts after a free site survey.
              </p>
            </div>
          )}
        </div>

        {/* ------------------------------- results ------------------------------ */}
        <div className={cn("relative flex flex-col justify-between border-t p-6 text-white sm:p-8 lg:border-l lg:border-t-0", resultShell)}>
          <div
            className={cn(
              "pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl",
              isDark ? "bg-red-600/15" : "bg-[#D9A85C]/15"
            )}
          />
          <div className="relative">
            <div className="flex items-center justify-between">
              <span className={cn("text-[10px] font-bold uppercase tracking-[0.24em]", accentText)}>
                Your indicative budget
              </span>
              {mode === "fire" ? (
                <ShieldCheck className={cn("h-4 w-4", accentText)} />
              ) : (
                <Sparkles className={cn("h-4 w-4", accentText)} />
              )}
            </div>

            <p className="mt-4 font-display text-[1.9rem] leading-tight sm:text-[2.3rem]">
              {formatINRShort(mode === "interior" ? interior.low : fire.low)}
              <span className="mx-1 text-white/35">–</span>
              {formatINRShort(mode === "interior" ? interior.high : fire.high)}
            </p>
            <p className={cn("mt-1.5 text-[10.5px] leading-relaxed", muted)}>
              {mode === "interior"
                ? `Includes material, labour and a free 3D design for ${subtype.label.toLowerCase()}.`
                : "Indicative supply, installation and audit budget for your building type."}
            </p>

            <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-[11.5px]">
              {mode === "interior" ? (
                <>
                  <Row label="Material & hardware" value={formatINRShort(interior.material)} />
                  <Row label="Labour & installation" value={formatINRShort(interior.labour)} />
                  <Row label="3D design & drawings" value="FREE" highlight={accentText} />
                  <Row
                    label="Scope"
                    value={`${category.label} · ${num(area)} sq.ft.`}
                  />
                  <Row label="Style / tier" value={`${style} · ${TIERS[tier].name}`} />
                </>
              ) : (
                <>
                  <Row
                    label={`Extinguishers (${extinguishers} units)`}
                    value={
                      extinguishers > 0
                        ? `${formatINRShort(fire.extLow)} – ${formatINRShort(fire.extHigh)}`
                        : "—"
                    }
                  />
                  <Row
                    label={`Detectors (${detectors} points)`}
                    value={
                      detectors > 0
                        ? `${formatINRShort(fire.detLow)} – ${formatINRShort(fire.detHigh)}`
                        : "—"
                    }
                  />
                  <Row
                    label="Hydrant / sprinkler"
                    value={
                      hydrant
                        ? `${formatINRShort(fire.hydrantLow)} – ${formatINRShort(fire.hydrantHigh)}`
                        : "Not included"
                    }
                  />
                  <Row
                    label="NOC & safety audit"
                    value={
                      audit
                        ? `${formatINRShort(fire.auditLow)} – ${formatINRShort(fire.auditHigh)}`
                        : "Not included"
                    }
                  />
                  <Row label="Building type" value={building.label} />
                </>
              )}
            </div>
          </div>

          <div className="relative mt-6 space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name (optional)"
                className="w-full rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2.5 text-[11.5px] text-white placeholder:text-white/35 outline-none transition focus:border-white/40"
              />
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone (optional)"
                inputMode="tel"
                className="w-full rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2.5 text-[11.5px] text-white placeholder:text-white/35 outline-none transition focus:border-white/40"
              />
            </div>
            {error && <p className="text-[10.5px] text-red-300">{error}</p>}

            <button
              type="button"
              onClick={submit}
              disabled={status === "saving"}
              className={cn(
                "inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3.5 text-[11.5px] font-bold uppercase tracking-[0.08em] transition disabled:opacity-70",
                accentBg
              )}
            >
              {status === "saving" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Preparing…
                </>
              ) : (
                <>
                  <MessageCircle className="h-4 w-4" />
                  Send Detailed Estimate on WhatsApp
                </>
              )}
            </button>
            <p className="text-center text-[9.5px] uppercase tracking-[0.1em] text-white/35">
              {SITE.phonePrimaryDisplay} · reply within business hours
            </p>
            {status === "done" && (
              <p className="flex items-center justify-center gap-1.5 text-[10px] text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" /> WhatsApp opened with your
                full breakdown.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-white/45">{label}</span>
      <span className={cn("text-right font-medium text-white/85", highlight)}>
        {value}
      </span>
    </div>
  );
}
