import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
  Compass,
  Gem,
  Hammer,
  LayoutGrid,
  Lamp,
  MessageCircle,
  Phone,
  Sofa,
  Sparkles,
  TreePalm,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingActions } from "@/components/floating-actions";
import { DesignShowcase } from "@/components/interior/design-showcase";
import { ProjectEstimator } from "@/components/estimator/project-estimator";
import { ProjectGallery } from "@/components/project-gallery";
import { TestimonialsSection } from "@/components/testimonials-section";
import { MapSection } from "@/components/map-section";
import { listProjects, listTestimonials } from "@/lib/store";
import { IMAGES, SITE, telLink, waLinkWith } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Interior & Exterior Design Studio — Modular Kitchens, Bedrooms, Facades",
  description:
    "Editorial-grade interior and exterior design in Bihar Sharif: straight, L, U, parallel, island and G-shaped modular kitchens, five bedroom types, pooja mandirs, false ceilings, front elevations and CNC gates.",
};

const materials = [
  { icon: TreePalm, name: "BWP Marine Ply", note: "710-grade, boil-water proof" },
  { icon: Gem, name: "Acrylic & PU", note: "High-gloss, scratch-resistant" },
  { icon: Boxes, name: "Hettich / Hafele", note: "Soft-close German hardware" },
  { icon: Lamp, name: "LED Cove Lighting", note: "Warm 3000K, dimmable" },
  { icon: LayoutGrid, name: "Gypsum & POP", note: "Saint-Gobain boards" },
  { icon: Hammer, name: "Veneer & Fluting", note: "Natural oak, walnut, teak" },
];

const process = [
  { step: "01", title: "Consultation", text: "We listen to how you live, cook and host." },
  { step: "02", title: "3D Design", text: "Photo-real visuals, material boards, one fixed quote." },
  { step: "03", title: "Factory Finish", text: "Modular units built off-site for clean, precise installs." },
  { step: "04", title: "Handover", text: "Snag list closed, care guide shared, warranty documented." },
];

export default async function InteriorServicesPage() {
  const [projects, testimonials] = await Promise.all([
    listProjects(),
    listTestimonials(true),
  ]);
  const interiorProjects = projects.filter((p) => p.division === "INTERIOR");
  const interiorTestimonials = testimonials.filter(
    (t) => t.division === "INTERIOR"
  );

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917]">
      <SiteHeader variant="interior" />

      {/* editorial hero */}
      <section className="relative overflow-hidden border-b border-stone-200 bg-[#FAF8F5]">
        <div className="absolute inset-0 bg-paper opacity-50" />
        <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.08fr] lg:items-center">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#B45309]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B45309]">
                  The Interior Studio
                </span>
              </div>

              <h1 className="mt-6 font-display text-[2.7rem] leading-[1.02] tracking-tight text-[#1C1917] sm:text-[3.6rem] lg:text-[4.1rem]">
                Considered
                <br />
                interiors for
                <br />
                <span className="italic text-[#B45309]">Bihar homes.</span>
              </h1>

              <p className="mt-6 max-w-md text-[13.5px] leading-relaxed text-stone-600">
                A design-led studio for modular kitchens, bedrooms, pooja
                mandirs, cove-lit false ceilings and complete exterior facades.
                We pair warm, editorial aesthetics with marine-ply construction
                and branded hardware — so your home is as durable as it is
                beautiful.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#designs"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-6 py-3.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#B45309]"
                >
                  Explore the Design Library
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={telLink}
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-6 py-3.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-stone-800 transition hover:border-[#B45309] hover:text-[#B45309]"
                >
                  <Phone className="h-4 w-4" />
                  {SITE.phonePrimaryDisplay}
                </a>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-stone-300/70 pt-5 text-[10px] uppercase tracking-[0.16em] text-stone-500">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3 w-3 text-[#B45309]" /> 3D Before Build
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3 w-3 text-[#B45309]" /> Fixed Quotes
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3 w-3 text-[#B45309]" /> On-Time Handover
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                <Image
                  src={IMAGES.livingRoom}
                  alt="Luxury living room interior design"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 hidden w-48 border border-stone-300 bg-[#FAF8F5] p-4 shadow-[0_24px_50px_-30px_rgba(28,25,23,0.5)] sm:block">
                <p className="font-display text-2xl text-[#1C1917]">500+</p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-stone-500">
                  Interiors delivered across Bihar
                </p>
              </div>
              <div className="absolute -right-4 -top-4 hidden h-24 w-24 border border-[#B45309]/30 sm:block" />
            </div>
          </div>
        </div>
      </section>

      {/* editorial intro band */}
      <section className="border-b border-stone-200 bg-[#F3EEE6]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-9 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl font-display text-lg italic leading-relaxed text-stone-700 sm:text-xl">
            “A home should be quiet, warm and effortless — every material
            chosen with intent.”
          </p>
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.18em] text-stone-500">
            <span>Est. {SITE.established}</span>
            <span className="h-4 w-px bg-stone-300" />
            <span>Bihar Sharif</span>
          </div>
        </div>
      </section>

      {/* design library — 6 kitchens, 5 bedrooms, 6 interiors, 5 exteriors */}
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-24">
        <DesignShowcase />
      </div>

      {/* material finishes */}
      <section className="border-y border-stone-200 bg-[#1C1917] py-16 text-[#FAF8F5] lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#D9A85C]">
                Material Library
              </span>
              <h2 className="mt-3 font-display text-[2rem] leading-tight text-white sm:text-[2.6rem]">
                Finishes we{" "}
                <span className="italic text-[#D9A85C]">stand behind.</span>
              </h2>
              <p className="mt-4 max-w-sm text-[12.5px] leading-relaxed text-stone-400">
                No mystery materials. Every board, hinge and light we specify is
                branded, tested and written into your quotation.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[10px] uppercase tracking-[0.16em] text-stone-400">
                <Compass className="h-3.5 w-3.5 text-[#D9A85C]" />
                Curated with your budget in mind
              </div>
            </div>

            <div className="grid gap-px overflow-hidden rounded-sm bg-white/10 sm:grid-cols-2">
              {materials.map((m) => (
                <div
                  key={m.name}
                  className="group flex items-start gap-3 bg-[#1C1917] p-5 transition hover:bg-[#241F1C]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D9A85C]/30 text-[#D9A85C]">
                    <m.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold text-white">
                      {m.name}
                    </p>
                    <p className="mt-0.5 text-[10.5px] leading-snug text-stone-400">
                      {m.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* estimator */}
      <section
        id="budget"
        className="relative scroll-mt-24 overflow-hidden bg-[#F3EEE6] py-16 lg:py-24"
      >
        <div className="absolute inset-0 bg-paper opacity-40" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-9 max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B45309]">
              Budget Studio
            </span>
            <h2 className="mt-3 font-display text-[2.2rem] leading-tight text-[#1C1917] sm:text-[2.9rem]">
              Estimate before you{" "}
              <span className="italic text-[#B45309]">decorate.</span>
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-stone-600">
              Pick a category and layout, choose a style and tier, set the area
              and see the material-and-labour split instantly. Send the full
              breakdown to our WhatsApp in one tap.
            </p>
          </div>
          <ProjectEstimator tone="light" initialMode="interior" showModeToggle />
        </div>
      </section>

      {/* process */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B45309]">
              The Studio Process
            </span>
            <h2 className="mt-3 font-display text-[2rem] leading-tight text-[#1C1917] sm:text-[2.5rem]">
              From first sketch to{" "}
              <span className="italic text-[#B45309]">final key.</span>
            </h2>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-stone-600">
              A structured, four-stage engagement with clear deliverables at
              every step — so you always know what comes next.
            </p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-sm border border-stone-200 bg-stone-200 sm:grid-cols-2">
            {process.map((p) => (
              <div key={p.step} className="bg-[#FAF8F5] p-6">
                <span className="font-display text-2xl italic text-[#B45309]/50">
                  {p.step}
                </span>
                <h3 className="mt-2 font-display text-lg text-[#1C1917]">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-stone-500">
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* projects */}
      <section className="border-y border-stone-200 bg-[#F3EEE6] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <ProjectGallery
            projects={interiorProjects.length ? interiorProjects : projects}
            theme="light"
            heading={false}
          />
        </div>
      </section>

      {/* testimonials */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20">
        <TestimonialsSection
          testimonials={
            interiorTestimonials.length ? interiorTestimonials : testimonials
          }
          theme="light"
        />
      </section>

      {/* map */}
      <section className="border-t border-stone-200 bg-[#F3EEE6] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <MapSection theme="light" />
        </div>
      </section>

      {/* cta */}
      <section className="relative overflow-hidden bg-[#1C1917] py-16 text-white">
        <div className="absolute inset-0 opacity-25">
          <Image
            src={IMAGES.dining}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917] via-[#1C1917]/92 to-[#1C1917]/55" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-7 px-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.26em] text-[#D9A85C]">
              <Sofa className="h-3.5 w-3.5" />
              Book a free 3D consultation
            </p>
            <h2 className="mt-3 max-w-xl font-display text-[2rem] leading-tight sm:text-[2.7rem]">
              Your home deserves a{" "}
              <span className="italic text-[#D9A85C]">considered plan.</span>
            </h2>
            <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-white/55">
              Share your floor plan on WhatsApp and receive a free layout
              direction, material board and budget range.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={waLinkWith(
                `Hello ${SITE.name}, I would like a free 3D interior consultation.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#04331A] transition hover:bg-[#3ae07d]"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Now
            </a>
            <a
              href={telLink}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-white transition hover:border-[#D9A85C] hover:text-[#D9A85C]"
            >
              <Phone className="h-4 w-4" /> Call Studio
            </a>
          </div>
        </div>
      </section>

      <div className="border-t border-stone-200 bg-[#FAF8F5] px-5 py-5 text-center sm:px-6">
        <Link
          href="/fire-services"
          className="inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-stone-500 transition hover:text-[#B45309]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Need fire safety instead? Visit our Fire Division
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <SiteFooter variant="interior" />
      <FloatingActions />
    </div>
  );
}
