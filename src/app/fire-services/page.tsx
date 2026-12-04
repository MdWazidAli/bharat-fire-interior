import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  ClipboardCheck,
  Droplets,
  FileCheck2,
  Flame,
  Gauge,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Siren,
  Wrench,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingActions } from "@/components/floating-actions";
import { RefillBookingForm } from "@/components/fire/refill-booking-form";
import { ProjectEstimator } from "@/components/estimator/project-estimator";
import { ProjectGallery } from "@/components/project-gallery";
import { TestimonialsSection } from "@/components/testimonials-section";
import { MapSection } from "@/components/map-section";
import { listProjects, listTestimonials } from "@/lib/store";
import { IMAGES, SITE, telLink, waLinkWith } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Fire Safety Services — Extinguishers, Alarms, Hydrants & Audits",
  description:
    "ISI-marked fire extinguisher sale & refilling, addressable fire alarms, hydrant & sprinkler installation, NOC and fire safety audits in Bihar Sharif, Nalanda and Patna.",
};

const services = [
  {
    id: "extinguishers",
    icon: Flame,
    code: "FS-01",
    title: "Fire Extinguisher Refilling & Sale",
    tagline: "ABC · CO₂ · Foam · Clean Agent",
    description:
      "ISI-marked cylinders supplied, refilled and pressure-tested in-house. Every unit leaves with a safety seal, refill certificate and 12-month due-date tag.",
    points: [
      "ABC dry powder, CO₂, AFFF foam & clean agent",
      "2 kg to 50 kg trolley-mounted units",
      "Hydrostatic pressure testing & new safety seals",
      "Annual refill register for audit compliance",
    ],
    image: IMAGES.fireExtinguisherProduct,
    metric: "12-month refill cycle",
  },
  {
    id: "alarms",
    icon: Bell,
    code: "FS-02",
    title: "Fire Alarm & Smoke Detector System",
    tagline: "Conventional & Addressable",
    description:
      "Design, supply and commissioning of detection networks — optical smoke, heat, beam and manual call points wired to an addressable control panel with zone-wise annunciation.",
    points: [
      "Addressable panels with zone-wise annunciation",
      "Optical smoke, heat & beam detectors",
      "Manual call points and hooters",
      "Battery backup and periodic testing",
    ],
    image: IMAGES.alarmPanel,
    metric: "Zone-wise detection",
  },
  {
    id: "hydrant",
    icon: Droplets,
    code: "FS-03",
    title: "Fire Hydrant & Sprinkler Installation",
    tagline: "Wet riser · Down-comer · Sprinklers",
    description:
      "MS/GI pipeline networks with landing valves, hose reels, jockey pumps and sprinkler heads laid out as per NBC 2016 and local fire officer requirements.",
    points: [
      "Wet riser & down-comer systems",
      "Hose reel, landing valve & branch pipe",
      "Automatic sprinkler head layout",
      "Pump house, jockey & pressure switch",
    ],
    image: IMAGES.hoseReel,
    metric: "NBC 2016 compliant",
  },
  {
    id: "audit",
    icon: ClipboardCheck,
    code: "FS-04",
    title: "NOC & Fire Safety Audit Services",
    tagline: "Inspection · Report · Documentation",
    description:
      "On-site hazard inspection, equipment inventory, compliance gap report and full documentation support for municipal fire NOC and insurance requirements.",
    points: [
      "Site inspection & risk assessment",
      "Equipment inventory & expiry mapping",
      "Compliance gap report with remedies",
      "NOC documentation & follow-up support",
    ],
    image: IMAGES.audit,
    metric: "Audit-ready reports",
  },
];

const specs = [
  {
    system: "ABC Dry Powder Extinguisher",
    standard: "IS 15683",
    capacity: "2 / 4 / 6 / 9 kg",
    application: "Class A, B, C fires",
    cycle: "12 months",
  },
  {
    system: "CO₂ Extinguisher",
    standard: "IS 15683",
    capacity: "2 / 4.5 kg",
    application: "Electrical & server rooms",
    cycle: "12 months",
  },
  {
    system: "Clean Agent (FE-227)",
    standard: "IS 15683 / NFPA 2001",
    capacity: "2 / 6 / 9 kg",
    application: "Sensitive electronics, labs",
    cycle: "12 months",
  },
  {
    system: "Optical Smoke Detector",
    standard: "IS 2189",
    capacity: "Addressable / conventional",
    application: "Corridors, offices, bedrooms",
    cycle: "6-month test",
  },
  {
    system: "Addressable Control Panel",
    standard: "IS 2189 / NBC 2016",
    capacity: "2 – 8 loop, 254 devices/loop",
    application: "Commercial & industrial",
    cycle: "Quarterly test",
  },
  {
    system: "Hydrant / Wet Riser",
    standard: "IS 3844 / NBC 2016",
    capacity: "63 mm landing valve",
    application: "Buildings above 15 m",
    cycle: "Annual flow test",
  },
  {
    system: "Automatic Sprinkler Head",
    standard: "IS 15105",
    capacity: "68°C / 79°C, K-80",
    application: "Warehouses, malls, factories",
    cycle: "Annual inspection",
  },
];

const stats = [
  { icon: Flame, value: "1,200+", label: "Cylinders refilled" },
  { icon: ShieldCheck, value: "180+", label: "Systems commissioned" },
  { icon: FileCheck2, value: "60+", label: "NOC audits supported" },
  { icon: Activity, value: "24/7", label: "Emergency response" },
];

export default async function FireServicesPage() {
  const [projects, testimonials] = await Promise.all([
    listProjects(),
    listTestimonials(true),
  ]);
  const fireProjects = projects.filter((p) => p.division === "FIRE");
  const fireTestimonials = testimonials.filter((t) => t.division === "FIRE");

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-200 selection:bg-red-600">
      <SiteHeader variant="fire" />

      {/* hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0B0F19]">
        <div className="absolute inset-0 bg-grid-obsidian opacity-70" />
        <div className="absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-red-700/15 blur-[130px]" />
        <div className="absolute -left-32 bottom-0 h-[380px] w-[380px] rounded-full bg-amber-600/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-red-300">
                <Siren className="h-3.5 w-3.5" />
                Fire Safety Division
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
                ISI Marked · NBC 2016
              </span>
            </div>

            <h1 className="mt-6 font-industrial text-[2.9rem] font-semibold uppercase leading-[0.94] tracking-tight text-white sm:text-[4rem] lg:text-[4.4rem]">
              Engineered
              <br />
              <span className="text-red-500">Fire Protection.</span>
              <br />
              Zero Compromise.
            </h1>

            <p className="mt-5 max-w-xl text-[13.5px] leading-relaxed text-slate-400">
              From a single ISI extinguisher refill to a full addressable alarm
              and hydrant network — we design, install, certify and maintain
              life-safety systems for homes, factories, schools and commercial
              buildings across Bihar.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.1em] text-white transition hover:bg-red-500"
              >
                Book Safety Audit
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={telLink}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.1em] text-white transition hover:border-amber-400 hover:text-amber-300"
              >
                <Phone className="h-4 w-4" />
                {SITE.phonePrimaryDisplay}
              </a>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <s.icon className="h-4 w-4 text-red-500" />
                  <p className="mt-2 font-industrial text-2xl font-semibold text-white">
                    {s.value}
                  </p>
                  <p className="mt-0.5 text-[9.5px] uppercase tracking-[0.14em] text-slate-500">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10">
              <Image
                src={IMAGES.fireExtinguisherCabinet}
                alt="Fire extinguisher cabinet installation"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/45 px-4 py-3 backdrop-blur">
                  <div>
                    <p className="text-[9.5px] uppercase tracking-[0.2em] text-red-400">
                      Live System Status
                    </p>
                    <p className="mt-1 font-industrial text-sm font-semibold uppercase tracking-wide text-white">
                      All zones monitored
                    </p>
                  </div>
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute -left-4 top-6 hidden rounded-xl border border-amber-500/30 bg-[#141A26]/95 px-4 py-3 shadow-xl backdrop-blur sm:block">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-400" />
                <p className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-amber-300">
                  Refill due?
                </p>
              </div>
              <p className="mt-1 text-[11px] text-slate-400">
                12-month cycle reminder
              </p>
            </div>

            <div className="absolute -right-3 bottom-24 hidden rounded-xl border border-white/10 bg-[#141A26]/95 px-4 py-3 shadow-xl backdrop-blur sm:block">
              <div className="flex items-center gap-2">
                <Gauge className="h-4 w-4 text-red-400" />
                <p className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-slate-300">
                  Pressure tested
                </p>
              </div>
              <p className="mt-1 text-[11px] text-slate-400">
                Every cylinder, every time
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* capability marquee */}
      <div className="border-b border-white/10 bg-[#080B12]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500 sm:px-6">
          {[
            "IS 15683 Extinguishers",
            "IS 2189 Detection",
            "NBC 2016 Hydrants",
            "IS 15105 Sprinklers",
            "NOC Documentation",
          ].map((t) => (
            <span key={t} className="inline-flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-red-500" />
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* services */}
      <section className="relative border-b border-white/10 bg-[#0B0F19] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-12 max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-red-500">
              Core Capabilities
            </span>
            <h2 className="mt-3 font-industrial text-4xl font-semibold uppercase leading-none tracking-tight text-white sm:text-5xl">
              Four pillars of <span className="text-red-500">protection.</span>
            </h2>
            <p className="mt-4 text-[13px] leading-relaxed text-slate-400">
              Everything required to pass a fire inspection, protect occupants
              and keep your insurance valid — supplied, installed and certified
              by one team.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {services.map((s, idx) => (
              <article
                key={s.id}
                id={s.id}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0F1420] transition hover:border-red-500/40"
              >
                <div className="flex flex-col sm:flex-row">
                  <div className="relative h-44 w-full shrink-0 overflow-hidden sm:h-auto sm:w-[42%]">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F1420] via-transparent to-transparent sm:bg-gradient-to-r" />
                    <span className="absolute left-3 top-3 rounded-md bg-black/60 px-2 py-1 font-industrial text-[10px] font-semibold tracking-[0.16em] text-red-300 backdrop-blur">
                      {s.code}
                    </span>
                  </div>

                  <div className="flex-1 p-5">
                    <div className="flex items-center gap-2">
                      <s.icon className="h-4 w-4 text-red-500" />
                      <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-slate-500">
                        {s.tagline}
                      </span>
                    </div>
                    <h3 className="mt-2 font-industrial text-xl font-semibold uppercase leading-tight tracking-wide text-white">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-[11.5px] leading-relaxed text-slate-400">
                      {s.description}
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {s.points.slice(0, 3).map((p) => (
                        <li
                          key={p}
                          className="flex items-start gap-1.5 text-[11px] text-slate-400"
                        >
                          <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-emerald-500" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3">
                      <span className="text-[9.5px] uppercase tracking-[0.14em] text-amber-400/80">
                        {s.metric}
                      </span>
                      <a
                        href={waLinkWith(
                          `Hello ${SITE.name}, I need a quote for: ${s.title}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-white/70 transition hover:text-red-400"
                      >
                        Enquire <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* spec table */}
      <section className="relative border-b border-white/10 bg-[#080B12] py-16 lg:py-20">
        <div className="absolute inset-0 bg-blueprint opacity-40" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.28em] text-red-500">
                <Layers className="h-3.5 w-3.5" />
                Technical Specifications
              </span>
              <h2 className="mt-3 font-industrial text-3xl font-semibold uppercase leading-none tracking-tight text-white sm:text-4xl">
                Standards &amp; service cycles
              </h2>
            </div>
            <p className="max-w-sm text-[11.5px] leading-relaxed text-slate-500">
              Reference matrix for the systems we supply and maintain. Exact
              sizing is confirmed against your building type and occupancy load.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/10">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="bg-white/[0.04] text-[9.5px] uppercase tracking-[0.16em] text-slate-400">
                    <th className="px-4 py-3 font-semibold">System</th>
                    <th className="px-4 py-3 font-semibold">Standard</th>
                    <th className="px-4 py-3 font-semibold">Capacity / Size</th>
                    <th className="px-4 py-3 font-semibold">Application</th>
                    <th className="px-4 py-3 font-semibold">Service Cycle</th>
                  </tr>
                </thead>
                <tbody>
                  {specs.map((row, i) => (
                    <tr
                      key={row.system}
                      className={
                        i % 2 === 0 ? "bg-transparent" : "bg-white/[0.02]"
                      }
                    >
                      <td className="border-t border-white/8 px-4 py-3.5 text-[12px] font-semibold text-white">
                        {row.system}
                      </td>
                      <td className="border-t border-white/8 px-4 py-3.5 text-[11.5px] text-amber-300/90">
                        {row.standard}
                      </td>
                      <td className="border-t border-white/8 px-4 py-3.5 text-[11.5px] text-slate-400">
                        {row.capacity}
                      </td>
                      <td className="border-t border-white/8 px-4 py-3.5 text-[11.5px] text-slate-400">
                        {row.application}
                      </td>
                      <td className="border-t border-white/8 px-4 py-3.5">
                        <span className="inline-flex rounded-full border border-red-500/25 bg-red-500/10 px-2.5 py-1 text-[10px] font-semibold text-red-300">
                          {row.cycle}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-3 text-[10.5px] text-slate-600">
            * Specifications are indicative. Final BOQ is prepared after site
            survey and load calculation.
          </p>
        </div>
      </section>

      {/* estimator */}
      <section
        id="calculator"
        className="relative scroll-mt-24 border-b border-white/10 bg-[#0B0F19] py-16 lg:py-24"
      >
        <div className="absolute inset-0 bg-grid-obsidian opacity-50" />
        <div className="absolute -right-32 top-10 h-[380px] w-[380px] rounded-full bg-red-700/10 blur-[130px]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-8 max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-red-500">
              Instant Safety Budget
            </span>
            <h2 className="mt-3 font-industrial text-4xl font-semibold uppercase leading-none tracking-tight text-white sm:text-5xl">
              Size your protection.
            </h2>
            <p className="mt-4 text-[13px] leading-relaxed text-slate-400">
              Choose your building type and equipment counts to see an instant
              budget range for extinguishers, detection, hydrants and NOC
              compliance — then send it to our WhatsApp in one tap.
            </p>
          </div>
          <ProjectEstimator
            tone="dark"
            initialMode="fire"
            showModeToggle={false}
          />
        </div>
      </section>

      {/* booking */}
      <section
        id="booking"
        className="relative scroll-mt-24 border-b border-white/10 bg-[#0B0F19] py-16 lg:py-24"
      >
        <div className="absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-red-700/10 blur-[130px]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-8 max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-red-500">
              Compliance Desk
            </span>
            <h2 className="mt-3 font-industrial text-4xl font-semibold uppercase leading-none tracking-tight text-white sm:text-5xl">
              Refill &amp; audit booking
            </h2>
            <p className="mt-4 text-[13px] leading-relaxed text-slate-400">
              Tell us what you have and when it was last serviced. We calculate
              the 12-month due date, save the request and send the full
              breakdown to our WhatsApp.
            </p>
          </div>
          <RefillBookingForm />
        </div>
      </section>

      {/* projects */}
      <section className="border-b border-white/10 bg-[#080B12] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <ProjectGallery
            projects={fireProjects.length ? fireProjects : projects}
            theme="dark"
            heading={false}
          />
        </div>
      </section>

      {/* testimonials */}
      <section className="border-b border-white/10 bg-[#0B0F19] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <TestimonialsSection
            testimonials={
              fireTestimonials.length ? fireTestimonials : testimonials
            }
            theme="dark"
          />
        </div>
      </section>

      {/* map */}
      <section className="bg-[#080B12] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <MapSection theme="dark" />
        </div>
      </section>

      {/* cta */}
      <section className="relative overflow-hidden border-t border-white/10 bg-red-700">
        <div className="absolute inset-0 bg-blueprint opacity-20" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-6 px-5 py-14 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-red-100/80">
              <Wrench className="h-3.5 w-3.5" /> Emergency &amp; scheduled service
            </p>
            <h2 className="mt-2 font-industrial text-3xl font-semibold uppercase leading-none tracking-tight text-white sm:text-4xl">
              Don&apos;t wait for an inspection notice.
            </h2>
            <p className="mt-2 max-w-xl text-[12.5px] text-red-50/70">
              Book a safety audit today and get a complete compliance report
              with a fixed-price refilling quote.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <a
              href={telLink}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.1em] text-red-700 transition hover:bg-red-50"
            >
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <a
              href={waLinkWith(
                `Hello ${SITE.name}, I need an urgent fire safety service.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B0F19] px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.1em] text-white transition hover:bg-black"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      <div className="border-t border-white/10 bg-[#080B12] px-5 py-5 text-center sm:px-6">
        <Link
          href="/interior-services"
          className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 transition hover:text-amber-400"
        >
          <MapPin className="h-3.5 w-3.5" />
          Looking for interior design? Visit our Interior Studio
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <SiteFooter variant="fire" />
      <FloatingActions />
    </div>
  );
}
