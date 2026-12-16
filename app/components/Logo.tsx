import Image from "next/image";
import Link from "next/link";

/** Home Physiotherapy logo: purple and teal ring with a stretching figure and spine, plus the wordmark. */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Home Physiotherapy, home">
      <Image
        src="/logo-mark.svg"
        alt=""
        width={48}
        height={48}
        priority
        className="size-11 shrink-0 drop-shadow-sm transition-transform group-hover:scale-105 sm:size-12"
      />
      <span className={`font-heading text-[22px] font-extrabold tracking-tight ${light ? "text-white" : "text-navy-900"}`}>
        Home Physio<span className={light ? "text-[#2cc3b3]" : "text-[#8a2785]"}>therapy</span>
      </span>
    </Link>
  );
}
