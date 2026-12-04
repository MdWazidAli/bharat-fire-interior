import { NextResponse } from "next/server";
import { createProject, listProjects } from "@/lib/store";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const projects = await listProjects();
  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const title = String(body?.title ?? "").trim();
    const imageUrl = String(body?.imageUrl ?? "").trim();
    const division = String(body?.division ?? "INTERIOR").toUpperCase();

    if (title.length < 2) {
      return NextResponse.json({ error: "Title is required." }, { status: 400 });
    }
    if (!imageUrl) {
      return NextResponse.json({ error: "Image is required." }, { status: 400 });
    }
    if (imageUrl.length > 3_000_000) {
      return NextResponse.json(
        { error: "Image is too large. Please use a smaller photo." },
        { status: 413 }
      );
    }

    const project = await createProject({
      title: title.slice(0, 140),
      division: division === "FIRE" ? "FIRE" : "INTERIOR",
      description: body?.description
        ? String(body.description).slice(0, 400)
        : undefined,
      imageUrl,
      featured: body?.featured !== false,
    });

    return NextResponse.json({ ok: true, project }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Could not add project." },
      { status: 500 }
    );
  }
}
