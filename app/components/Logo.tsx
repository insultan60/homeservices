import Image from "next/image";
import Link from "next/link";

/** Home Physiotherapy logo: blue figure mark on a white tile (same as the main site), plus the wordmark. */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Home Physiotherapy, home">
      <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(15,40,70,.12)] transition-transform group-hover:scale-105">
        <Image src="/logo.svg" alt="" width={40} height={40} priority className="size-10 object-contain" />
      </span>
      <span className={`font-heading text-[22px] font-extrabold tracking-tight ${light ? "text-white" : "text-navy-900"}`}>
        Home Physio<span className={light ? "text-[#01edc9]" : "text-brand"}>therapy</span>
      </span>
    </Link>
  );
}
