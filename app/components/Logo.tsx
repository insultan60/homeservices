import Image from "next/image";
import Link from "next/link";

/** Home Physio Pro logo mark (from the client's logo file) with the wordmark beside it. */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Home Physio Pro, home">
      <span className={`grid size-12 shrink-0 place-items-center rounded-2xl transition-transform group-hover:scale-105 ${light ? "bg-white" : "bg-white ring-1 ring-navy-100"}`}>
        <Image src="/logo.svg" alt="" width={36} height={36} className="h-9 w-auto" priority />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-heading text-[21px] font-extrabold tracking-tight ${light ? "text-white" : "text-navy-900"}`}>
          Home Physio <span className="text-sky">Pro</span>
        </span>
        <span className={`mt-1.5 text-[10.5px] font-bold uppercase tracking-[0.18em] ${light ? "text-turq" : "text-brand"}`}>
          Physiotherapy at your door
        </span>
      </span>
    </Link>
  );
}
