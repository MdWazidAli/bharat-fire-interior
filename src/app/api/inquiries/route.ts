import { NextResponse } from "next/server";
import { createInquiry, listInquiries } from "@/lib/store";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const inquiries = await listInquiries();
  return NextResponse.json({ inquiries });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const phone = String(body?.phone ?? "").trim();
    const division = String(body?.division ?? "INTERIOR").toUpperCase();

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please share your name." },
        { status: 400 }
      );
    }
    if (!/^[0-9+\-\s()]{8,18}$/.test(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    const inquiry = await createInquiry({
      name,
      phone,
      email: body?.email ? String(body.email).trim() : undefined,
      division: division === "FIRE" ? "FIRE" : "INTERIOR",
      service: body?.service ? String(body.service).slice(0, 160) : undefined,
      message: body?.message ? String(body.message).slice(0, 1200) : undefined,
      details: body?.details ? String(body.details).slice(0, 3000) : undefined,
      estimate: body?.estimate ? String(body.estimate).slice(0, 160) : undefined,
    });

    return NextResponse.json({ ok: true, inquiry }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Could not save your request. Please call us directly." },
      { status: 500 }
    );
  }
}
