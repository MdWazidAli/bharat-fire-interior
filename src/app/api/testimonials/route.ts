import { NextResponse } from "next/server";
import {
  createTestimonial,
  listTestimonials,
} from "@/lib/store";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const wantsAll = url.searchParams.get("all") === "1";
  if (wantsAll && !(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const testimonials = await listTestimonials(!wantsAll);
  return NextResponse.json({ testimonials });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (name.length < 2 || message.length < 10) {
      return NextResponse.json(
        { error: "Please share your name and a short review." },
        { status: 400 }
      );
    }

    const testimonial = await createTestimonial({
      name: name.slice(0, 90),
      location: body?.location ? String(body.location).slice(0, 90) : undefined,
      message: message.slice(0, 800),
      rating: Math.min(5, Math.max(1, Number(body?.rating) || 5)),
      division: body?.division
        ? String(body.division).toUpperCase() === "FIRE"
          ? "FIRE"
          : "INTERIOR"
        : undefined,
      status: "PENDING",
    });

    return NextResponse.json({ ok: true, testimonial }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Could not submit review." },
      { status: 500 }
    );
  }
}
