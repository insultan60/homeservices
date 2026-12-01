import Image from "next/image";
import Link from "next/link";

/** The client's own Home Physio Pro logo, unchanged, with the business name beside it. */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Home Physio Pro, home">
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white p-1.5 shadow-sm transition-transform group-hover:scale-105">
        <Image src="/logo.svg" alt="" width={40} height={40} priority className="h-full w-auto" />
      </span>
      <span className={`font-heading text-[22px] font-extrabold tracking-tight ${light ? "text-white" : "text-navy-900"}`}>Home Physio Pro</span>
    </Link>
  );
}
