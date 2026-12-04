"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  Flame,
  Image as ImageIcon,
  Loader2,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  Plus,
  RefreshCw,
  Sparkles,
  Star,
  Trash2,
  XCircle,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import type {
  Inquiry,
  PortfolioProject,
  Testimonial,
} from "@/lib/store";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

type Tab = "inquiries" | "projects" | "testimonials";

const statusStyles: Record<string, string> = {
  NEW: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  CONTACTED: "border-sky-500/30 bg-sky-500/10 text-sky-300",
  COMPLETED: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  PENDING: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  APPROVED: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  HIDDEN: "border-slate-500/30 bg-slate-500/10 text-slate-400",
};

function waHref(phone: string, name: string, division: string) {
  const digits = phone.replace(/[^0-9]/g, "");
  const withCode = digits.length === 10 ? `91${digits}` : digits;
  const msg = `Hello ${name}, this is ${SITE.name}. Thank you for your ${division === "FIRE" ? "fire safety" : "interior"} enquiry. When would be a good time to discuss your requirement?`;
  return `https://wa.me/${withCode}?text=${encodeURIComponent(msg)}`;
}

export function AdminDashboard({
  initialInquiries,
  initialProjects,
  initialTestimonials,
}: {
  initialInquiries: Inquiry[];
  initialProjects: PortfolioProject[];
  initialTestimonials: Testimonial[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("inquiries");
  const [inquiries, setInquiries] = useState(initialInquiries);
  const [projects, setProjects] = useState(initialProjects);
  const [testimonials, setTestimonials] = useState(initialTestimonials);
  const [busy, setBusy] = useState<string | null>(null);
  const [toast, setToast] = useState("");

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  }, []);

  const refresh = useCallback(async () => {
    try {
      const [i, p, t] = await Promise.all([
        fetch("/api/inquiries", { cache: "no-store" }).then((r) => r.json()),
        fetch("/api/projects", { cache: "no-store" }).then((r) => r.json()),
        fetch("/api/testimonials?all=1", { cache: "no-store" }).then((r) =>
          r.json()
        ),
      ]);
      if (i.inquiries) setInquiries(i.inquiries);
      if (p.projects) setProjects(p.projects);
      if (t.testimonials) setTestimonials(t.testimonials);
      notify("Dashboard refreshed");
    } catch {
      notify("Refresh failed");
    }
  }, [notify]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    router.refresh();
  }

  const counts = useMemo(
    () => ({
      new: inquiries.filter((i) => i.status === "NEW").length,
      pending: testimonials.filter((t) => t.status === "PENDING").length,
    }),
    [inquiries, testimonials]
  );

  return (
    <div className="min-h-screen bg-[#080B12] text-slate-200">
      {/* top bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0F19]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-4">
            <BrandLogo theme="dark" showTagline={false} markClassName="h-9 w-9" />
            <span className="hidden rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-red-300 sm:inline">
              Owner Console
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 px-3 py-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-slate-300 transition hover:border-amber-400/50 hover:text-amber-300"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">View site</span>
            </Link>
            <button
              type="button"
              onClick={refresh}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 px-3 py-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-slate-300 transition hover:border-white/25"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-slate-300 transition hover:bg-red-600 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-industrial text-3xl font-semibold uppercase tracking-tight text-white">
              Business Overview
            </h1>
            <p className="mt-1 text-[12px] text-slate-500">
              Manage enquiries, publish projects and moderate reviews.
            </p>
          </div>
          <div className="flex gap-2">
            <span className="rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-[10.5px] font-semibold text-amber-300">
              {counts.new} new enquiries
            </span>
            <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[10.5px] font-semibold text-slate-400">
              {counts.pending} pending reviews
            </span>
          </div>
        </div>

        {/* tabs */}
        <div className="mt-7 inline-flex gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1">
          {(
            [
              { key: "inquiries", label: "Inquiries", icon: Mail, count: inquiries.length },
              { key: "projects", label: "Projects", icon: ImageIcon, count: projects.length },
              { key: "testimonials", label: "Testimonials", icon: Star, count: testimonials.length },
            ] as const
          ).map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-[11.5px] font-bold uppercase tracking-[0.08em] transition",
                tab === t.key
                  ? "bg-white text-[#0B0F19]"
                  : "text-slate-400 hover:text-white"
              )}
            >
              <t.icon className="h-3.5 w-3.5" />
              {t.label}
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[9px]",
                  tab === t.key
                    ? "bg-[#0B0F19]/10 text-[#0B0F19]"
                    : "bg-white/10 text-slate-400"
                )}
              >
                {t.count}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-6">
          {tab === "inquiries" && (
            <InquiriesPanel
              inquiries={inquiries}
              setInquiries={setInquiries}
              notify={notify}
              busy={busy}
              setBusy={setBusy}
            />
          )}
          {tab === "projects" && (
            <ProjectsPanel
              projects={projects}
              setProjects={setProjects}
              notify={notify}
              busy={busy}
              setBusy={setBusy}
            />
          )}
          {tab === "testimonials" && (
            <TestimonialsPanel
              testimonials={testimonials}
              setTestimonials={setTestimonials}
              notify={notify}
              busy={busy}
              setBusy={setBusy}
            />
          )}
        </div>
      </main>

      {toast && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/15 bg-[#101623] px-5 py-2.5 text-[11.5px] font-semibold text-white shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}

/* ------------------------------- Inquiries ------------------------------- */

function InquiriesPanel({
  inquiries,
  setInquiries,
  notify,
  busy,
  setBusy,
}: {
  inquiries: Inquiry[];
  setInquiries: (v: Inquiry[]) => void;
  notify: (m: string) => void;
  busy: string | null;
  setBusy: (v: string | null) => void;
}) {
  const [filter, setFilter] = useState<"ALL" | "NEW" | "CONTACTED" | "COMPLETED">(
    "ALL"
  );

  const filtered =
    filter === "ALL"
      ? inquiries
      : inquiries.filter((i) => i.status === filter);

  async function updateStatus(id: string, status: string) {
    setBusy(id);
    const res = await fetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setBusy(null);
    if (res.ok) {
      setInquiries(inquiries.map((i) => (i.id === id ? { ...i, status } : i)));
      notify(`Marked as ${status.toLowerCase()}`);
    } else notify("Could not update");
  }

  async function remove(id: string) {
    if (!confirm("Delete this enquiry permanently?")) return;
    setBusy(id);
    const res = await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
    setBusy(null);
    if (res.ok) {
      setInquiries(inquiries.filter((i) => i.id !== id));
      notify("Enquiry deleted");
    } else notify("Could not delete");
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {(["ALL", "NEW", "CONTACTED", "COMPLETED"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] transition",
              filter === f
                ? "border-red-500/50 bg-red-500/10 text-red-300"
                : "border-white/10 text-slate-500 hover:text-white"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Mail}
          title="No enquiries yet"
          text="Calculator submissions and booking forms will appear here."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((i) => (
            <article
              key={i.id}
              className="rounded-xl border border-white/10 bg-[#0F1420] p-4 sm:p-5"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-white">{i.name}</h3>
                    <span
                      className={cn(
                        "rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em]",
                        statusStyles[i.status] ?? statusStyles.NEW
                      )}
                    >
                      {i.status}
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em]",
                        i.division === "FIRE"
                          ? "bg-red-500/15 text-red-300"
                          : "bg-amber-500/15 text-amber-300"
                      )}
                    >
                      {i.division}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] text-slate-400">
                    <a
                      href={`tel:${i.phone}`}
                      className="inline-flex items-center gap-1 hover:text-white"
                    >
                      <Phone className="h-3 w-3" /> {i.phone}
                    </a>
                    {i.email && (
                      <a
                        href={`mailto:${i.email}`}
                        className="inline-flex items-center gap-1 break-all hover:text-white"
                      >
                        <Mail className="h-3 w-3" /> {i.email}
                      </a>
                    )}
                    <span className="text-slate-600">
                      {new Date(i.createdAt).toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </span>
                  </div>
                  {i.service && (
                    <p className="mt-2 text-[11.5px] text-slate-300">
                      <span className="text-slate-500">Service:</span> {i.service}
                    </p>
                  )}
                  {i.estimate && (
                    <p className="mt-0.5 text-[11.5px] text-amber-300">
                      <span className="text-slate-500">Estimate:</span>{" "}
                      {i.estimate}
                    </p>
                  )}
                  {i.details && (
                    <p className="mt-1 whitespace-pre-line text-[11px] leading-relaxed text-slate-500">
                      {i.details}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                  <a
                    href={waHref(i.phone, i.name, i.division)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-2 text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#04331A] transition hover:bg-[#3ae07d]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> Reply
                  </a>
                  <select
                    value={i.status}
                    onChange={(e) => updateStatus(i.id, e.target.value)}
                    disabled={busy === i.id}
                    className="rounded-lg border border-white/12 bg-[#141A26] px-2 py-2 text-[10.5px] font-semibold text-slate-300 outline-none"
                  >
                    <option value="NEW">New</option>
                    <option value="CONTACTED">Contacted</option>
                    <option value="COMPLETED">Completed</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => remove(i.id)}
                    disabled={busy === i.id}
                    className="rounded-lg border border-white/12 p-2 text-slate-500 transition hover:border-red-500/40 hover:text-red-400"
                    aria-label="Delete enquiry"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------------------- Projects -------------------------------- */

function ProjectsPanel({
  projects,
  setProjects,
  notify,
  busy,
  setBusy,
}: {
  projects: PortfolioProject[];
  setProjects: (v: PortfolioProject[]) => void;
  notify: (m: string) => void;
  busy: string | null;
  setBusy: (v: string | null) => void;
}) {
  const [title, setTitle] = useState("");
  const [division, setDivision] = useState("INTERIOR");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [saving, setSaving] = useState(false);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim()) {
      notify("Title and image are required");
      return;
    }
    setSaving(true);
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, division, description, imageUrl }),
    });
    setSaving(false);
    if (res.ok) {
      const data = await res.json();
      setProjects([data.project, ...projects]);
      setTitle("");
      setDescription("");
      setImageUrl("");
      notify("Project published live");
    } else {
      const data = await res.json().catch(() => ({}));
      notify(data.error ?? "Could not add project");
    }
  }

  async function remove(id: string) {
    if (!confirm("Remove this project from the live site?")) return;
    setBusy(id);
    const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
    setBusy(null);
    if (res.ok) {
      setProjects(projects.filter((p) => p.id !== id));
      notify("Project removed");
    } else notify("Could not remove");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <form
        onSubmit={add}
        className="h-fit rounded-xl border border-white/10 bg-[#0F1420] p-5"
      >
        <h2 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300">
          <Plus className="h-3.5 w-3.5 text-red-400" />
          Add a site photo
        </h2>
        <p className="mt-1 text-[10.5px] text-slate-500">
          Published instantly on the Home and division pages.
        </p>

        <div className="mt-4 space-y-3">
          <label className="block">
            <span className="mb-1 block text-[9.5px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Project title
            </span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. 3BHK Turnkey, Rajgir Road"
              className="w-full rounded-lg border border-white/12 bg-white/[0.05] px-3 py-2.5 text-[12px] text-white placeholder:text-white/25 outline-none focus:border-red-500/60"
            />
          </label>

          <div>
            <span className="mb-1 block text-[9.5px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Division
            </span>
            <div className="grid grid-cols-2 gap-2">
              {[
                { key: "INTERIOR", label: "Interior Design", icon: Sparkles },
                { key: "FIRE", label: "Fire Safety", icon: Flame },
              ].map((d) => (
                <button
                  key={d.key}
                  type="button"
                  onClick={() => setDivision(d.key)}
                  className={cn(
                    "inline-flex items-center justify-center gap-1.5 rounded-lg border py-2 text-[10.5px] font-bold uppercase tracking-[0.06em] transition",
                    division === d.key
                      ? d.key === "FIRE"
                        ? "border-red-500/60 bg-red-500/10 text-red-300"
                        : "border-amber-500/60 bg-amber-500/10 text-amber-300"
                      : "border-white/10 text-slate-500"
                  )}
                >
                  <d.icon className="h-3 w-3" />
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <label className="block">
            <span className="mb-1 block text-[9.5px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Image URL
            </span>
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://images.unsplash.com/…"
              className="w-full rounded-lg border border-white/12 bg-white/[0.05] px-3 py-2.5 text-[12px] text-white placeholder:text-white/25 outline-none focus:border-red-500/60"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-[9.5px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Short description
            </span>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              placeholder="Materials, scope, location…"
              className="w-full resize-none rounded-lg border border-white/12 bg-white/[0.05] px-3 py-2.5 text-[12px] text-white placeholder:text-white/25 outline-none focus:border-red-500/60"
            />
          </label>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-white transition hover:bg-red-500 disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Plus className="h-3.5 w-3.5" />
            )}
            Publish project
          </button>
        </div>
      </form>

      <div>
        <h2 className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
          Live gallery ({projects.length})
        </h2>
        {projects.length === 0 ? (
          <EmptyState
            icon={ImageIcon}
            title="No projects yet"
            text="Add your first site photo using the form."
          />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {projects.map((p) => (
              <div
                key={p.id}
                className="group overflow-hidden rounded-lg border border-white/10 bg-[#0F1420]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <span
                    className={cn(
                      "absolute left-2 top-2 rounded px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.1em]",
                      p.division === "FIRE"
                        ? "bg-red-600 text-white"
                        : "bg-amber-500 text-stone-900"
                    )}
                  >
                    {p.division}
                  </span>
                  <button
                    type="button"
                    onClick={() => remove(p.id)}
                    disabled={busy === p.id}
                    className="absolute right-2 top-2 rounded bg-black/60 p-1.5 text-white/70 opacity-0 transition hover:bg-red-600 hover:text-white group-hover:opacity-100"
                    aria-label="Delete project"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="p-2.5">
                  <p className="truncate text-[11.5px] font-semibold text-white">
                    {p.title}
                  </p>
                  {p.description && (
                    <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-slate-500">
                      {p.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------ Testimonials ------------------------------ */

function TestimonialsPanel({
  testimonials,
  setTestimonials,
  notify,
  busy,
  setBusy,
}: {
  testimonials: Testimonial[];
  setTestimonials: (v: Testimonial[]) => void;
  notify: (m: string) => void;
  busy: string | null;
  setBusy: (v: string | null) => void;
}) {
  async function setStatus(id: string, status: string) {
    setBusy(id);
    const res = await fetch(`/api/testimonials/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setBusy(null);
    if (res.ok) {
      setTestimonials(
        testimonials.map((t) => (t.id === id ? { ...t, status } : t))
      );
      notify(`Review ${status.toLowerCase()}`);
    } else notify("Could not update");
  }

  async function remove(id: string) {
    if (!confirm("Delete this testimonial permanently?")) return;
    setBusy(id);
    const res = await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
    setBusy(null);
    if (res.ok) {
      setTestimonials(testimonials.filter((t) => t.id !== id));
      notify("Review deleted");
    } else notify("Could not delete");
  }

  if (testimonials.length === 0) {
    return (
      <EmptyState
        icon={Star}
        title="No reviews yet"
        text="Customer reviews submitted on the website will appear here for approval."
      />
    );
  }

  return (
    <div className="space-y-3">
      {testimonials.map((t) => (
        <article
          key={t.id}
          className="rounded-xl border border-white/10 bg-[#0F1420] p-4 sm:p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-bold text-white">{t.name}</h3>
                <span
                  className={cn(
                    "rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em]",
                    statusStyles[t.status] ?? statusStyles.PENDING
                  )}
                >
                  {t.status}
                </span>
                {t.division && (
                  <span className="rounded-full bg-white/5 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400">
                    {t.division}
                  </span>
                )}
              </div>
              <div className="mt-1 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-3 w-3",
                      i < t.rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-white/15"
                    )}
                  />
                ))}
                <span className="ml-1 text-[10px] text-slate-500">
                  {t.location ?? "Bihar"}
                </span>
              </div>
              <p className="mt-2 text-[12px] leading-relaxed text-slate-300">
                “{t.message}”
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-1.5">
              {t.status !== "APPROVED" && (
                <button
                  type="button"
                  onClick={() => setStatus(t.id, "APPROVED")}
                  disabled={busy === t.id}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600/90 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.06em] text-white transition hover:bg-emerald-500"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                </button>
              )}
              {t.status !== "HIDDEN" && (
                <button
                  type="button"
                  onClick={() => setStatus(t.id, "HIDDEN")}
                  disabled={busy === t.id}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.06em] text-slate-300 transition hover:border-amber-500/40 hover:text-amber-300"
                >
                  <XCircle className="h-3.5 w-3.5" /> Hide
                </button>
              )}
              <button
                type="button"
                onClick={() => remove(t.id)}
                disabled={busy === t.id}
                className="rounded-lg border border-white/12 p-2 text-slate-500 transition hover:border-red-500/40 hover:text-red-400"
                aria-label="Delete testimonial"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function EmptyState({
  icon: Icon,
  title,
  text,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-xl border border-dashed border-white/12 px-6 py-14 text-center">
      <Icon className="mx-auto h-8 w-8 text-slate-600" />
      <p className="mt-3 text-sm font-semibold text-slate-300">{title}</p>
      <p className="mx-auto mt-1 max-w-sm text-[11.5px] text-slate-500">{text}</p>
    </div>
  );
}
