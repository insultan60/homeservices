import Link from "next/link";
import { SERVICES, SITE } from "@/lib/site";
import CurrentYear from "./CurrentYear";
import Logo from "./Logo";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Certified physiotherapists at home and in clinic across {SITE.cities}, trusted by patients for {SITE.years} years.
          </p>
          <a href={SITE.facebook} target="_blank" rel="noopener" className="mt-4 inline-block text-sm font-semibold text-turq hover:text-white">
            Follow us on Facebook →
          </a>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={s.path} className="hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ["About us", "/about-us/"],
              ["Our team", "/about-us/#team"],
              ["Soothex Pain Relief Oil", "/product/soothex-pain-relief-oil/"],
              ["Blogs", "/blogs/"],
              ["Contact", "/contact-us/"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Get in Touch</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={SITE.phoneHref} className="flex items-center gap-2.5 hover:text-white">
                <PhoneIcon className="size-4 text-turq" />
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5 break-all hover:text-white">
                <MailIcon className="size-4 shrink-0 text-turq" />
                {SITE.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <ClockIcon className="size-4 text-turq" />
              {SITE.hours}
            </li>
            {SITE.locations.map((l) => (
              <li key={l.name} className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-turq" />
                <span>
                  {l.name}, {l.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-6 text-xs leading-relaxed text-white/60 sm:px-6">
          <p>
            <span className="font-semibold text-white/80">Home physiotherapy near you:</span> {SITE.areas.join(" · ")}, and across{" "}
            {SITE.cities}.
          </p>
          <p className="mt-3">
            © <CurrentYear /> {SITE.name}. Information on this site is general and is not a substitute for an assessment by a qualified
            physiotherapist or doctor.
          </p>
        </div>
      </div>
    </footer>
  );
}
