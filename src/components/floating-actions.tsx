"use client";

import { MessageCircle, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { SITE, telLink, waLinkWith } from "@/lib/site";

export function FloatingActions() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  const message = `Hello ${SITE.name}, I would like to enquire about your fire safety / interior services.`;

  return (
    <>
      <a
        href={waLinkWith(message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group fixed bottom-[86px] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_16px_40px_-10px_rgba(37,211,102,0.75)] animate-wa-ring transition-transform hover:scale-105 md:bottom-7 md:right-7"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="pointer-events-none absolute right-[70px] hidden whitespace-nowrap rounded-full bg-[#0B0F19] px-3.5 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 md:block">
          Chat on WhatsApp
        </span>
      </a>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/10 bg-[#0B0F19]/95 backdrop-blur md:hidden">
        <a
          href={telLink}
          className="flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-white"
        >
          <Phone className="h-4 w-4 text-amber-400" />
          Call Now
        </a>
        <a
          href={waLinkWith(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#128C4A] py-3.5 text-sm font-bold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </>
  );
}
