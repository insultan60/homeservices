import type { SVGProps } from "react";

/** Small stroke icons, drawn at 24px and sized with className. */
type P = SVGProps<SVGSVGElement>;

const base = (props: P) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...props,
});

export const PhoneIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  </svg>
);
export const MailIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 6-10 7L2 6" />
  </svg>
);
export const ClockIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);
export const MapPinIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
export const CheckIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
export const ArrowRightIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);
export const HeartPulseIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z" />
    <path d="M3.2 12h4.3l1.5-3 3 6 1.5-3h7.3" />
  </svg>
);
export const ShieldIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
export const UsersIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
  </svg>
);
export const BuildingIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="4" y="2" width="16" height="20" rx="2" />
    <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
  </svg>
);
export const LaptopIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M2 20h20" />
  </svg>
);
export const CalendarIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);
export const AwardIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.5 13 17 22l-5-3-5 3 1.5-9" />
  </svg>
);
export const TruckIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8z" />
    <circle cx="5.5" cy="18.5" r="2.5" />
    <circle cx="18.5" cy="18.5" r="2.5" />
  </svg>
);
export const MenuIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
);
export const CloseIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
export const ChevronDownIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const WhatsAppIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.9 17.8L.2 24l6.4-1.7A11.8 11.8 0 0 0 23.9 12c0-3.2-1.2-6.1-3.5-8.4z" />
  </svg>
);

export const LeafIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z" />
    <path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12" />
  </svg>
);

export const WalletIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M20 12V8H6a2 2 0 0 1 0-4h12v4" />
    <path d="M4 6v12a2 2 0 0 0 2 2h14v-4" />
    <path d="M18 12a2 2 0 0 0 0 4h4v-4z" />
  </svg>
);

export const ActivityIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="14" cy="4" r="2" />
    <path d="m6 22 3-6 3 2v4M9 16l2-6 4 2 3 3M11 10 8 9 5 12" />
  </svg>
);

export type ServiceIconName = "home" | "scalpel" | "woman" | "child" | "brain" | "cup" | "bed" | "spine" | "walk" | "joint" | "bone" | "pulse" | "cane" | "face" | "lungs" | "heart";
const SERVICE: Record<ServiceIconName, React.ReactNode> = {
  home: (<><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 9.8V20h13V9.8" /><circle cx="12" cy="12" r="1.6" /><path d="M9.5 18c0-1.7 1.1-3 2.5-3s2.5 1.3 2.5 3" /></>),
  scalpel: (<><path d="M4 20 16 8l3 3L9 21H4z" /><path d="m16 8 2-2a2 2 0 0 1 3 3l-2 2" /><path d="M8 16l2 2" /></>),
  woman: (<><circle cx="12" cy="8" r="5" /><path d="M12 13v8M9 18h6" /></>),
  child: (<><circle cx="12" cy="5.5" r="2.5" /><path d="M12 8v6M8 11l4-1.5 4 1.5M9.5 21l2.5-7 2.5 7" /></>),
  brain: (<><path d="M9.5 3A3 3 0 0 0 6.6 6.8 3 3 0 0 0 4.5 11a3 3 0 0 0 1.2 4.5A3.3 3.3 0 0 0 9.5 21V3z" /><path d="M14.5 3a3 3 0 0 1 2.9 3.8A3 3 0 0 1 19.5 11a3 3 0 0 1-1.2 4.5 3.3 3.3 0 0 1-3.8 5.5V3z" /></>),
  bed: (<><path d="M3 7v12M3 14h18v5M21 14v-2a3 3 0 0 0-3-3h-7v5" /><circle cx="7" cy="11" r="2" /></>),
  spine: (<><path d="M12 2v20" /><rect x="8.5" y="3" width="7" height="3.5" rx="1.5" /><rect x="8" y="8.5" width="8" height="3.5" rx="1.5" /><rect x="8" y="14" width="8" height="3.5" rx="1.5" /><path d="M9.5 20h5" /></>),
  walk: (<><circle cx="13" cy="4" r="2" /><path d="m9 21 2-6 3 2v4M11 15l1-6 3 2 3 1M12 9l-4 2-1 4" /></>),
  joint: (<><circle cx="12" cy="12" r="3" /><path d="M10 9.5 6 3M14 14.5l4 6.5M6 3h3M15 21h3" /></>),
  bone: (<><path d="M17 10c.7.7 2.3.5 3-.5a2.1 2.1 0 0 0-2.5-3 2.1 2.1 0 0 0-3-2.5c-1 .7-1.2 2.3-.5 3l-6 6c-.7-.7-2.3-.5-3 .5a2.1 2.1 0 0 0 2.5 3 2.1 2.1 0 0 0 3 2.5c1-.7 1.2-2.3.5-3z" /></>),
  pulse: (<><path d="M3 12h4l2-5 4 10 2-5h6" /></>),
  cane: (<><circle cx="10" cy="4" r="2" /><path d="M10 7v6l-2 8M10 13l3 8M7 10l3-1 3 2M17 11a2 2 0 0 0-2-2v12" /></>),
  face: (<><circle cx="12" cy="12" r="9" /><path d="M9 10h.01M15 10h.01M8.5 15c1 1 2.2 1.5 3.5 1.5" /></>),
  lungs: (<><path d="M12 3v8M12 11l-3 2M12 11l3 2" /><path d="M8.5 7C5 7 3 13 3 17c0 2 1 3 3 3 2.5 0 3.5-1.5 3.5-4V9a2 2 0 0 0-1-2zM15.5 7C19 7 21 13 21 17c0 2-1 3-3 3-2.5 0-3.5-1.5-3.5-4V9a2 2 0 0 1 1-2z" /></>),
  heart: (<><path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6a5 5 0 1 1 7.5 6.6z" /></>),
  cup: (<><path d="M6 9h12l-1.5 9.5a2 2 0 0 1-2 1.5h-5a2 2 0 0 1-2-1.5z" /><path d="M8 9a4 4 0 0 1 8 0" /><path d="M12 3v2" /></>),
};
export const ServiceIcon = ({ name, ...p }: P & { name: ServiceIconName }) => <svg {...base(p)}>{SERVICE[name]}</svg>;
