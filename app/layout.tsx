import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MobileBar from "./components/MobileBar";
import Reveal from "./components/Reveal";
import { JsonLd } from "./components/ui";
import { SERVICES, SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Physiotherapy at Home in Rawalpindi & Islamabad | Home Physiotherapy",
    template: "%s | Home Physiotherapy",
  },
  description:
    "Certified physiotherapists at your home or in clinic across Rawalpindi & Islamabad. Stroke and paralysis, bed-bound care, joint replacement and fracture rehab, back pain, chest physio, cerebral palsy and more. Rs 3,000 per session, 24/7.",
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_PK",
    images: [{ url: "/images/home-session-poster.jpg", width: 1280, height: 720, alt: "Physiotherapist exercising with a patient at home" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0b1b36",
};

const business = {
  "@context": "https://schema.org",
  "@type": ["MedicalBusiness", "PhysicalTherapy"],
  name: SITE.name,
  slogan: SITE.tagline,
  url: SITE.url,
  telephone: "+92-313-6127383",
  email: SITE.email,
  image: `${SITE.url}/images/home-session-poster.jpg`,
  priceRange: SITE.price,
  openingHours: "Mo-Su 00:00-23:59",
  areaServed: [
    { "@type": "City", name: "Rawalpindi" },
    { "@type": "City", name: "Islamabad" },
  ],
  sameAs: [SITE.facebook],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Physiotherapy services",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, url: `${SITE.url}${s.path}` },
    })),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-navy-900 focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileBar />
        <Reveal />
        <JsonLd data={business} />
      </body>
    </html>
  );
}
