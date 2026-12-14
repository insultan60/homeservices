
/** Business details. Header, footer, contact page and structured data all read from here. */
export const SITE = {
  name: "Home Physiotherapy",
  tagline: "Physiotherapy at your door",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://homephysiopro.com",
  phone: "0313 6127383",
  phoneHref: "tel:+923136127383",
  whatsapp: "923136127383",
  email: "info@homephysiopro.com",
  facebook: "https://www.facebook.com/share/3SJE7W6t7qC1atEc/",
  price: "Rs 3,000",
  sessionLength: "50 minutes",
  years: 8,
  hours: "Open 24/7 for home visits",
  cities: "Rawalpindi & Islamabad",
  areas: ["Bahria Town", "DHA", "Saddar", "Satellite Town", "Gulberg", "F-6 to F-11", "G-6 to G-13", "I-8 & I-10", "PWD", "Chaklala"],
  locations: [
    { name: "Hayat Wali Medical Center", detail: "Alqaim Hospital" },
    { name: "Hayat Wali Physiotherapy Clinic", detail: "Health Tree Medical Complex" },
  ],
} as const;

export const wa = (text = "Hello Home Physiotherapy, I would like to book a physiotherapy session.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export { SERVICES, type Service } from "./services";
import { SERVICES } from "./services";

export const NAV = [
  { label: "Services", href: "/services/", sub: SERVICES.map((s) => ({ label: s.short, href: s.path })) },
  { label: "Shop", href: "/product/soothex-pain-relief-oil/" },
  { label: "About", href: "/about-us/" },
  { label: "Blogs", href: "/blogs/" },
  { label: "Contact", href: "/contact-us/" },
];
