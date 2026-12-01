import { SITE, wa } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

/** Call / WhatsApp bar fixed to the bottom of phone screens. */
export default function MobileBar() {
  return (
    <>
      <div aria-hidden="true" className="h-16 sm:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-navy-100 bg-white/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(6,38,58,0.25)] backdrop-blur sm:hidden">
        <a href={SITE.phoneHref} className="flex h-12 items-center justify-center gap-2 rounded-full border border-navy-900 text-sm font-semibold text-navy-900">
          <PhoneIcon className="size-4" />
          Call now
        </a>
        <a href={wa()} target="_blank" rel="noopener" className="flex h-12 items-center justify-center gap-2 rounded-full bg-wa text-sm font-semibold text-white">
          <WhatsAppIcon className="size-5" />
          Book Home Visit
        </a>
      </div>
    </>
  );
}
