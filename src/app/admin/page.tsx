import type { Metadata } from "next";
import { isAdmin } from "@/lib/auth";
import { listInquiries, listProjects, listTestimonials } from "@/lib/store";
import { AdminLogin } from "@/components/admin/login-form";
import { AdminDashboard } from "@/components/admin/dashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Owner Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!(await isAdmin())) {
    return <AdminLogin />;
  }

  const [inquiries, projects, testimonials] = await Promise.all([
    listInquiries(),
    listProjects(),
    listTestimonials(false),
  ]);

  return (
    <AdminDashboard
      initialInquiries={inquiries}
      initialProjects={projects}
      initialTestimonials={testimonials}
    />
  );
}
