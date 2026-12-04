import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Flame,
  HardHat,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingActions } from "@/components/floating-actions";
import { HeroSwitcher } from "@/components/home/hero-switcher";
import { ProjectEstimator } from "@/components/estimator/project-estimator";
import { ProjectGallery } from "@/components/project-gallery";
import { TestimonialsSection } from "@/components/testimonials-section";
import { MapSection } from "@/components/map-section";
import { listProjects, listTestimonials } from "@/lib/store";
import { IMAGES, SITE, telLink, waLinkWith } from "@/lib/site";

export const dynamic = "force-dynamic";

const trust = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    text: "ISI-marked equipment and audit-ready documentation on every job.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Assured",
    text: "Marine ply, branded hardware and pressure-tested cylinders only.",
  },
  {
    icon: HardHat,
    title: "Professional Service",
    text: "Trained technicians, written timelines and post-handover support.",
  },
];

const stats = [
  { value: "500+", label: "Projects Delivered" },
  { value: "9+", label: "Years in Bihar" },
  { value: "1,200+", label: "Cylinders Refilled" },
  { value: "4.9★", label: "Client Rating" },
];

const process = [
  {
    step: "01",
    title: "Free Site Visit",
    text: "We measure, inspect and understand how you actually use the space.",
  },
  {
    step: "02",
    title: "Design & Quote",
    text: "3D visuals for interiors; load calculations and BOQ for fire systems.",
  },
  {
    step: "03",
    title: "Execution",
    text: "In-house teams, branded materials and weekly progress updates.",
  },
  {
    step: "04",
    title: "Handover & Support",
    text: "Snag-free handover, refill reminders and annual maintenance options.",
  },
];

export default async function HomePage() {
  const [projects, testimonials] = await Promise.all([
    listProjects(),
    listTestimonials(true),
  ]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900">
      <SiteHeader variant="home" />
      <HeroSwitcher />

      {/* trust strip */}
      <section className="relative z-10 -mt-px border-b border-stone-200 bg-[#FAF8F5]">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-9 sm:grid-cols-3 sm:px-6">
          {trust.map((t) => (
            <div key={t.title} className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-amber-600/20 bg-amber-50 text-amber-700">
                <t.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[13px] font-bold tracking-wide text-stone-900">
                  {t.title}
                </p>
                <p className="mt-0.5 text-[11.5px] leading-relaxed text-stone-500">
                  {t.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* intro + stats */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-amber-700">
              One Team · Two Specialisms
            </span>
            <h2 className="mt-4 max-w-xl font-display text-[2.15rem] leading-[1.12] text-stone-900 sm:text-[2.9rem]">
              We protect what you build — and{" "}
              <span className="italic text-amber-700">beautify how you live.</span>
            </h2>
            <p className="mt-5 max-w-xl text-[13.5px] leading-relaxed text-stone-600">
              From ISI-marked extinguishers and hydrant networks to modular
              kitchens and cove-lit ceilings, {SITE.name} is the only team in
              Bihar Sharif that handles both fire safety and interiors under one
              accountable roof.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-stone-200 bg-white px-3 py-4"
                >
                  <p className="font-display text-xl text-stone-900">{s.value}</p>
                  <p className="mt-1 text-[9.5px] uppercase tracking-[0.12em] text-stone-500">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={telLink}
                className="inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-6 py-3 text-xs font-bold tracking-wide text-white transition hover:bg-amber-700"
              >
                <Phone className="h-4 w-4" />
                {SITE.phonePrimaryDisplay}
              </a>
              <a
                href={waLinkWith(
                  `Hello ${SITE.name}, I would like to discuss a project.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-6 py-3 text-xs font-bold tracking-wide text-stone-800 transition hover:border-emerald-600 hover:text-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/interior-services"
              className="group relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl"
            >
              <Image
                src={IMAGES.livingRoom}
                alt="Luxury living room interior"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-0 p-5">
                <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.2em] text-amber-300">
                  <Sparkles className="h-3 w-3" /> Interior Division
                </span>
                <p className="mt-1.5 font-display text-xl text-white">
                  Interiors with an editorial soul
                </p>
                <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-white/70">
                  Explore studio <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
            <Link
              href="/fire-services"
              className="group relative aspect-square overflow-hidden rounded-2xl"
            >
              <Image
                src={IMAGES.fireExtinguisherCabinet}
                alt="Fire extinguisher cabinet"
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-0 p-4">
                <span className="inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-red-400">
                  <Flame className="h-3 w-3" /> Fire Division
                </span>
                <p className="mt-1 font-display text-base text-white">
                  Code-compliant safety
                </p>
              </div>
            </Link>
            <Link
              href="/interior-services"
              className="group relative aspect-square overflow-hidden rounded-2xl"
            >
              <Image
                src={IMAGES.modularKitchen}
                alt="Modular kitchen"
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-0 p-4">
                <span className="inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-amber-300">
                  <Sparkles className="h-3 w-3" /> Kitchens
                </span>
                <p className="mt-1 font-display text-base text-white">
                  Marine-ply built to last
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* calculator */}
      <section
        id="calculator"
        className="relative scroll-mt-24 overflow-hidden border-y border-stone-200 bg-[#F3EEE6] py-16 lg:py-24"
      >
        <div className="absolute inset-0 bg-paper opacity-60" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-9 max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-amber-700">
              Transparent Pricing
            </span>
            <h2 className="mt-3 font-display text-[2.1rem] leading-tight text-stone-900 sm:text-[2.9rem]">
              Know your budget before{" "}
              <span className="italic text-amber-700">you commit.</span>
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-stone-600">
              Switch between the interior estimator and the fire safety
              estimator. Save your requirement and send the full breakdown
              straight to our WhatsApp.
            </p>
          </div>
          <ProjectEstimator
            id="estimator"
            tone="light"
            initialMode="interior"
            showModeToggle
          />
          <p className="mt-4 text-center text-[10.5px] text-stone-500">
            Estimates are indicative and vary with site conditions, material
            selection and scope. A free site visit confirms the final quote.
          </p>
        </div>
      </section>

      {/* projects */}
      <section
        id="projects"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-6 lg:py-24"
      >
        <ProjectGallery projects={projects} theme="light" />
      </section>

      {/* process */}
      <section className="border-y border-stone-200 bg-[#F3EEE6] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-amber-700">
                How We Work
              </span>
              <h2 className="mt-3 font-display text-[2rem] leading-tight text-stone-900 sm:text-[2.6rem]">
                A calm, documented{" "}
                <span className="italic text-amber-700">process.</span>
              </h2>
              <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-stone-600">
                No surprises, no hidden costs. Every project follows the same
                four-stage workflow — whether it is a kitchen or a hydrant
                network.
              </p>
              <div className="mt-6 flex items-center gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3">
                <Users className="h-5 w-5 text-amber-700" />
                <p className="text-[11.5px] leading-snug text-stone-600">
                  In-house carpenters, electricians and fire technicians — no
                  outsourced labour.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {process.map((p) => (
                <div
                  key={p.step}
                  className="group rounded-xl border border-stone-200 bg-white p-5 transition hover:border-amber-600/40"
                >
                  <span className="font-industrial text-[11px] font-semibold tracking-[0.2em] text-amber-700">
                    {p.step}
                  </span>
                  <h3 className="mt-2 font-display text-lg text-stone-900">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-stone-500">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* testimonials */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-24">
        <TestimonialsSection testimonials={testimonials} theme="light" />
      </section>

      {/* map + contact */}
      <section
        id="contact"
        className="scroll-mt-24 border-t border-stone-200 bg-[#F3EEE6] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-amber-700">
                Find Us
              </span>
              <h2 className="mt-3 font-display text-[2rem] leading-tight text-stone-900 sm:text-[2.5rem]">
                Behind City Palace, Sherpur
              </h2>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-stone-500">
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              Open all week · {SITE.hours}
            </div>
          </div>
          <MapSection theme="light" />
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#1C1917] py-16 text-white">
        <div className="absolute inset-0 opacity-30">
          <Image
            src={IMAGES.heroInterior}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917] via-[#1C1917]/90 to-[#1C1917]/50" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-7 px-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.26em] text-amber-400">
              <Building2 className="h-3.5 w-3.5" />
              Ready when you are
            </p>
            <h2 className="mt-3 max-w-xl font-display text-[2rem] leading-tight sm:text-[2.7rem]">
              Let&apos;s build something safe and{" "}
              <span className="italic text-amber-300">beautiful.</span>
            </h2>
            <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-white/55">
              Call, WhatsApp or walk in for a free consultation. We serve Bihar
              Sharif, Nalanda, Patna and across Bihar.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={telLink}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-[12.5px] font-bold text-stone-900 transition hover:bg-amber-300"
            >
              <Phone className="h-4 w-4" /> Call {SITE.phonePrimaryDisplay}
            </a>
            <a
              href={waLinkWith(
                `Hello ${SITE.name}, I would like to book a free consultation.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-[12.5px] font-bold text-[#04331A] transition hover:bg-[#3ae07d]"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Now
            </a>
          </div>
        </div>
      </section>

      <SiteFooter variant="home" />
      <FloatingActions />
    </div>
  );
}
