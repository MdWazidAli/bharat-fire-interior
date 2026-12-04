"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Loader2, Lock, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";

export function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Incorrect password.");
        setLoading(false);
        return;
      }
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0B0F19] px-5 py-16">
      <div className="absolute inset-0 bg-grid-obsidian opacity-60" />
      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-red-700/15 blur-[120px]" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-amber-600/10 blur-[120px]" />

      <div className="relative w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <BrandLogo theme="dark" showTagline={false} />
        </div>

        <form
          onSubmit={submit}
          className="rounded-2xl border border-white/10 bg-[#101623]/90 p-7 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)] backdrop-blur"
        >
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-red-400">
            <Lock className="h-3.5 w-3.5" />
            Owner Dashboard
          </div>
          <h1 className="mt-3 font-display text-2xl text-white">
            Welcome back
          </h1>
          <p className="mt-1.5 text-[12px] leading-relaxed text-slate-400">
            Enter your admin password to manage inquiries, projects and client
            reviews.
          </p>

          <label className="mt-6 block">
            <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
              Admin password
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
              placeholder="••••••••"
              className="w-full rounded-lg border border-white/12 bg-white/[0.05] px-4 py-3 text-sm text-white placeholder:text-white/25 outline-none transition focus:border-red-500/70"
            />
          </label>

          {error && (
            <p className="mt-3 rounded-lg border border-red-500/25 bg-red-500/10 px-3 py-2 text-[11.5px] text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-red-500 disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ShieldCheck className="h-4 w-4" />
            )}
            {loading ? "Signing in…" : "Sign in securely"}
            {!loading && <ArrowRight className="h-4 w-4" />}
          </button>

          <p className="mt-4 text-center text-[10px] text-slate-600">
            Authorised personnel only · Session expires in 12 hours
          </p>
        </form>
      </div>
    </div>
  );
}
