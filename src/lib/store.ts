import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { SEED_PROJECTS, SEED_TESTIMONIALS } from "./site";

export type Division = "FIRE" | "INTERIOR";
export type InquiryStatus = "NEW" | "CONTACTED" | "COMPLETED";
export type TestimonialStatus = "PENDING" | "APPROVED" | "HIDDEN";

export type Inquiry = {
  id: string;
  name: string;
  phone: string;
  email?: string | null;
  division: string;
  service?: string | null;
  message?: string | null;
  details?: string | null;
  estimate?: string | null;
  status: string;
  createdAt: string;
};

export type PortfolioProject = {
  id: string;
  title: string;
  division: string;
  description?: string | null;
  imageUrl: string;
  featured: boolean;
  createdAt: string;
};

export type Testimonial = {
  id: string;
  name: string;
  location?: string | null;
  message: string;
  rating: number;
  division?: string | null;
  status: string;
  createdAt: string;
};

type DB = {
  inquiries: Inquiry[];
  projects: PortfolioProject[];
  testimonials: Testimonial[];
};

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "db.json");

declare global {
  // eslint-disable-next-line no-var
  var __bfisPrisma: unknown;
}

async function getPrisma(): Promise<{
  inquiry: any;
  portfolioProject: any;
  testimonial: any;
} | null> {
  if (!process.env.DATABASE_URL || process.env.DATABASE_URL.trim() === "") {
    return null;
  }
  try {
    if (!global.__bfisPrisma) {
      const mod: any = await import("@prisma/client");
      global.__bfisPrisma = new mod.PrismaClient();
    }
    return global.__bfisPrisma as any;
  } catch {
    return null;
  }
}

function now() {
  return new Date().toISOString();
}

function seed(): DB {
  const stamp = now();
  return {
    inquiries: [],
    projects: SEED_PROJECTS.map((p, i) => ({
      id: `seed-project-${i + 1}`,
      title: p.title,
      division: p.division,
      description: p.description,
      imageUrl: p.imageUrl,
      featured: p.featured,
      createdAt: stamp,
    })),
    testimonials: SEED_TESTIMONIALS.map((t, i) => ({
      id: `seed-testimonial-${i + 1}`,
      name: t.name,
      location: t.location,
      message: t.message,
      rating: t.rating,
      division: t.division,
      status: t.status,
      createdAt: stamp,
    })),
  };
}

async function readJson(): Promise<DB> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<DB>;
    return {
      inquiries: parsed.inquiries ?? [],
      projects: parsed.projects?.length ? parsed.projects : seed().projects,
      testimonials: parsed.testimonials?.length
        ? parsed.testimonials
        : seed().testimonials,
    };
  } catch {
    const initial = seed();
    await writeJson(initial);
    return initial;
  }
}

async function writeJson(data: DB) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${DATA_FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2), "utf8");
  await fs.rename(tmp, DATA_FILE);
}

function iso(value: unknown): string {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string") return value;
  return now();
}

function normalizeInquiry(row: any): Inquiry {
  return {
    id: row.id,
    name: row.name,
    phone: row.phone,
    email: row.email ?? null,
    division: row.division,
    service: row.service ?? null,
    message: row.message ?? null,
    details: row.details ?? null,
    estimate: row.estimate ?? null,
    status: row.status ?? "NEW",
    createdAt: iso(row.createdAt),
  };
}

function normalizeProject(row: any): PortfolioProject {
  return {
    id: row.id,
    title: row.title,
    division: row.division,
    description: row.description ?? null,
    imageUrl: row.imageUrl,
    featured: Boolean(row.featured),
    createdAt: iso(row.createdAt),
  };
}

function normalizeTestimonial(row: any): Testimonial {
  return {
    id: row.id,
    name: row.name,
    location: row.location ?? null,
    message: row.message,
    rating: Number(row.rating ?? 5),
    division: row.division ?? null,
    status: row.status ?? "PENDING",
    createdAt: iso(row.createdAt),
  };
}

/* ------------------------------- Inquiries ------------------------------- */

export async function listInquiries(): Promise<Inquiry[]> {
  const prisma = await getPrisma();
  if (prisma) {
    try {
      const rows = await prisma.inquiry.findMany({
        orderBy: { createdAt: "desc" },
      });
      return rows.map(normalizeInquiry);
    } catch {}
  }
  const db = await readJson();
  return [...db.inquiries].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export type NewInquiry = {
  name: string;
  phone: string;
  email?: string;
  division: string;
  service?: string;
  message?: string;
  details?: string;
  estimate?: string;
};

export async function createInquiry(input: NewInquiry): Promise<Inquiry> {
  const prisma = await getPrisma();
  if (prisma) {
    try {
      const row = await prisma.inquiry.create({ data: input });
      return normalizeInquiry(row);
    } catch {}
  }
  const db = await readJson();
  const row: Inquiry = {
    id: randomUUID(),
    name: input.name,
    phone: input.phone,
    email: input.email ?? null,
    division: input.division,
    service: input.service ?? null,
    message: input.message ?? null,
    details: input.details ?? null,
    estimate: input.estimate ?? null,
    status: "NEW",
    createdAt: now(),
  };
  db.inquiries.unshift(row);
  await writeJson(db);
  return row;
}

export async function updateInquiryStatus(
  id: string,
  status: string
): Promise<boolean> {
  const prisma = await getPrisma();
  if (prisma) {
    try {
      await prisma.inquiry.update({ where: { id }, data: { status } });
      return true;
    } catch {}
  }
  const db = await readJson();
  const row = db.inquiries.find((i) => i.id === id);
  if (!row) return false;
  row.status = status;
  await writeJson(db);
  return true;
}

export async function deleteInquiry(id: string): Promise<boolean> {
  const prisma = await getPrisma();
  if (prisma) {
    try {
      await prisma.inquiry.delete({ where: { id } });
      return true;
    } catch {}
  }
  const db = await readJson();
  const before = db.inquiries.length;
  db.inquiries = db.inquiries.filter((i) => i.id !== id);
  if (db.inquiries.length === before) return false;
  await writeJson(db);
  return true;
}

/* -------------------------------- Projects -------------------------------- */

export async function listProjects(): Promise<PortfolioProject[]> {
  const prisma = await getPrisma();
  if (prisma) {
    try {
      const rows = await prisma.portfolioProject.findMany({
        orderBy: { createdAt: "desc" },
      });
      return rows.map(normalizeProject);
    } catch {}
  }
  const db = await readJson();
  return [...db.projects].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export type NewProject = {
  title: string;
  division: string;
  description?: string;
  imageUrl: string;
  featured?: boolean;
};

export async function createProject(
  input: NewProject
): Promise<PortfolioProject> {
  const prisma = await getPrisma();
  if (prisma) {
    try {
      const row = await prisma.portfolioProject.create({
        data: { ...input, featured: input.featured ?? true },
      });
      return normalizeProject(row);
    } catch {}
  }
  const db = await readJson();
  const row: PortfolioProject = {
    id: randomUUID(),
    title: input.title,
    division: input.division,
    description: input.description ?? null,
    imageUrl: input.imageUrl,
    featured: input.featured ?? true,
    createdAt: now(),
  };
  db.projects.unshift(row);
  await writeJson(db);
  return row;
}

export async function deleteProject(id: string): Promise<boolean> {
  const prisma = await getPrisma();
  if (prisma) {
    try {
      await prisma.portfolioProject.delete({ where: { id } });
      return true;
    } catch {}
  }
  const db = await readJson();
  const before = db.projects.length;
  db.projects = db.projects.filter((p) => p.id !== id);
  if (db.projects.length === before) return false;
  await writeJson(db);
  return true;
}

/* ------------------------------ Testimonials ------------------------------ */

export async function listTestimonials(
  approvedOnly = false
): Promise<Testimonial[]> {
  const prisma = await getPrisma();
  if (prisma) {
    try {
      const rows = await prisma.testimonial.findMany({
        where: approvedOnly ? { status: "APPROVED" } : undefined,
        orderBy: { createdAt: "desc" },
      });
      return rows.map(normalizeTestimonial);
    } catch {}
  }
  const db = await readJson();
  const rows = approvedOnly
    ? db.testimonials.filter((t) => t.status === "APPROVED")
    : db.testimonials;
  return [...rows].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export type NewTestimonial = {
  name: string;
  location?: string;
  message: string;
  rating?: number;
  division?: string;
  status?: string;
};

export async function createTestimonial(
  input: NewTestimonial
): Promise<Testimonial> {
  const prisma = await getPrisma();
  if (prisma) {
    try {
      const row = await prisma.testimonial.create({
        data: {
          ...input,
          rating: input.rating ?? 5,
          status: input.status ?? "PENDING",
        },
      });
      return normalizeTestimonial(row);
    } catch {}
  }
  const db = await readJson();
  const row: Testimonial = {
    id: randomUUID(),
    name: input.name,
    location: input.location ?? null,
    message: input.message,
    rating: input.rating ?? 5,
    division: input.division ?? null,
    status: input.status ?? "PENDING",
    createdAt: now(),
  };
  db.testimonials.unshift(row);
  await writeJson(db);
  return row;
}

export async function updateTestimonialStatus(
  id: string,
  status: string
): Promise<boolean> {
  const prisma = await getPrisma();
  if (prisma) {
    try {
      await prisma.testimonial.update({ where: { id }, data: { status } });
      return true;
    } catch {}
  }
  const db = await readJson();
  const row = db.testimonials.find((t) => t.id === id);
  if (!row) return false;
  row.status = status;
  await writeJson(db);
  return true;
}

export async function deleteTestimonial(id: string): Promise<boolean> {
  const prisma = await getPrisma();
  if (prisma) {
    try {
      await prisma.testimonial.delete({ where: { id } });
      return true;
    } catch {}
  }
  const db = await readJson();
  const before = db.testimonials.length;
  db.testimonials = db.testimonials.filter((t) => t.id !== id);
  if (db.testimonials.length === before) return false;
  await writeJson(db);
  return true;
}
