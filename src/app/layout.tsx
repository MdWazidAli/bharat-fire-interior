import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display, Barlow_Condensed } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SITE } from "@/lib/site";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bharatfireinterior.in"),
  title: {
    default:
      "Bharat Fire & Interior Services | Fire Safety & Interior Design in Bihar Sharif",
    template: "%s | Bharat Fire & Interior Services",
  },
  description:
    "Bharat Fire & Interior Services — your trusted partner for ISI fire extinguishers, alarms, hydrants, safety audits, modular kitchens, false ceilings and turnkey interiors in Bihar Sharif, Nalanda & Patna.",
  keywords: [
    "fire safety Bihar Sharif",
    "fire extinguisher refilling Bihar",
    "fire alarm system Nalanda",
    "interior designer Bihar Sharif",
    "modular kitchen Patna",
    "false ceiling Bihar Sharif",
    "Bharat Fire & Interior Services",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    title: "Bharat Fire & Interior Services",
    description:
      "Safety Today... Better Tomorrow... Fire safety systems and luxury interior solutions across Bihar.",
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
    images: [
      {
        url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Luxury interior by Bharat Fire & Interior Services",
      },
    ],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0B0F19",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://bharatfireinterior.in/#business",
  name: SITE.name,
  slogan: SITE.tagline,
  description:
    "Fire safety equipment, refilling, alarm & hydrant systems plus luxury interior design, modular kitchens and false ceilings in Bihar Sharif, Bihar.",
  url: "https://bharatfireinterior.in",
  telephone: SITE.phonePrimaryRaw,
  email: SITE.email,
  priceRange: "₹₹",
  image:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "5GQ8+WR7 Kanta Per, Kohna Sarai Rd, Behind City Palace, Sherpur",
    addressLocality: "Bihar Sharif",
    addressRegion: "Bihar",
    postalCode: "803101",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 25.1982, longitude: 85.5235 },
  areaServed: [
    { "@type": "City", name: "Bihar Sharif" },
    { "@type": "City", name: "Nalanda" },
    { "@type": "City", name: "Patna" },
    { "@type": "State", name: "Bihar" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "21:00",
    },
  ],
  sameAs: [`https://wa.me/${SITE.whatsapp}`],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Fire Extinguisher Sale & Refilling",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Fire Alarm, Hydrant & Sprinkler Systems",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Modular Kitchen & Turnkey Interior Design",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${manrope.variable} ${playfair.variable} ${barlow.variable} antialiased`}
      >
        <TooltipProvider>
          <Toaster />
          {children}
        </TooltipProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
