import type { ServiceIconName } from "@/app/components/Icons";

/** Business details. Header, footer, contact page and structured data all read from here. */
export const SITE = {
  name: "Home Physio Pro",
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

export const wa = (text = "Hello Home Physio Pro, I would like to book a physiotherapy session.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export type Service = {
  slug: string;
  path: string;
  name: string;
  short: string;
  blurb: string;
  icon: ServiceIconName;
  image: string;
  imageAlt: string;
  popular?: boolean;
};

export const SERVICES: Service[] = [
  { slug: "physiotherapy-home-services", path: "/physiotherapy-home-services-in-rawalpindi-and-islamabad/", name: "Physiotherapy Home Services", short: "Home Physiotherapy",
    blurb: "A certified physiotherapist comes to your home with the equipment needed, for elderly patients, post-surgery recovery and chronic pain.", icon: "home",
    image: "/images/home-visit-exercise.jpg", imageAlt: "Physiotherapist guiding an elderly patient through strength exercises at home", popular: true },
  { slug: "pre-post-operative-physiotherapy", path: "/pre-and-post-operative-physiotherapy/", name: "Pre & Post Operative Physiotherapy", short: "Pre & Post Surgery",
    blurb: "Prepare your body before surgery and recover strength, movement and confidence safely afterwards.", icon: "scalpel",
    image: "/images/post-surgery-crutches-home.jpg", imageAlt: "Physiotherapist with a patient on crutches recovering at home" },
  { slug: "women-health-physiotherapy", path: "/women-health-physiotherapy/", name: "Women’s Health Physiotherapy", short: "Women’s Health",
    blurb: "Pelvic floor care, pregnancy and postnatal recovery and osteoporosis, treated by female physiotherapists.", icon: "woman",
    image: "/images/womens-health-back-treatment.jpg", imageAlt: "Physiotherapist treating a woman's back" },
  { slug: "pediatric-physiotherapy", path: "/pediatric-physiotherapy-in-rawalpindi-and-islamabad/", name: "Pediatric Physiotherapy", short: "Pediatric",
    blurb: "Gentle, play-based therapy that supports children with developmental, neurological and orthopedic needs.", icon: "child",
    image: "/images/pediatric-leg-therapy.jpg", imageAlt: "Gentle leg therapy for a child" },
  { slug: "neurological-rehabilitation", path: "/neurological-rehabilitation-in-rawalpindi-and-islamabad/", name: "Neurological Rehabilitation", short: "Neuro Rehab",
    blurb: "Rehabilitation after stroke, brain injury, Parkinson’s and multiple sclerosis to rebuild balance and movement.", icon: "brain",
    image: "/images/neuro-rehab-walking-support.jpg", imageAlt: "Physiotherapist helping a patient stand and walk at home" },
  { slug: "hijama-cupping-therapy", path: "/hijama-cupping-center-in-rawalpindi-and-islamabad/", name: "Hijama / Cupping Therapy", short: "Hijama / Cupping",
    blurb: "Hygienic hijama by a qualified therapist for headaches, back and neck pain, fatigue and arthritis.", icon: "cup",
    image: "/images/back-therapy-session.jpg", imageAlt: "Therapist treating a patient's back" },
];

export const NAV = [
  { label: "Services", href: "/services/", sub: SERVICES.map((s) => ({ label: s.short, href: s.path })) },
  { label: "Shop", href: "/product/soothex-pain-relief-oil/" },
  { label: "About", href: "/about-us/" },
  { label: "Blogs", href: "/blogs/" },
  { label: "Contact", href: "/contact-us/" },
];
