"use client";

import { useState } from "react";
import { wa } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

const sizes = [
  { size: "15ml", price: 650, was: 750 },
  { size: "30ml", price: 1350 },
];

const pill = "rounded-full border px-5 py-2.5 text-sm font-semibold transition";

export default function OrderBox() {
  const [i, setI] = useState(0);
  const [qty, setQty] = useState(1);
  const s = sizes[i];
  const total = (s.price * qty).toLocaleString("en-PK");
  return (
    <div className="mt-6">
      <p className="font-heading text-3xl font-extrabold text-navy-900">
        Rs {total}
        {"was" in s && s.was && qty === 1 && <s className="ml-3 text-lg font-semibold text-slate-400">Rs {s.was}</s>}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-2" role="group" aria-label="Bottle size and quantity">
        {sizes.map((x, k) => (
          <button
            key={x.size}
            type="button"
            aria-pressed={k === i}
            onClick={() => setI(k)}
            className={`${pill} ${k === i ? "border-brand bg-brand-50 text-brand" : "border-navy-100 text-navy-900 hover:border-navy-700"}`}
          >
            {x.size}
          </button>
        ))}
        <span className="ml-2 inline-flex items-center rounded-full border border-navy-100">
          <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity" className="size-10 text-lg font-bold text-navy-900">
            −
          </button>
          <span className="w-8 text-center font-semibold" aria-live="polite">
            {qty}
          </span>
          <button type="button" onClick={() => setQty(qty + 1)} aria-label="Increase quantity" className="size-10 text-lg font-bold text-navy-900">
            +
          </button>
        </span>
      </div>
      <a
        target="_blank"
        rel="noopener"
        href={wa(`Hello, I would like to order Soothex Pain Relief Oil: ${qty} × ${s.size} (Rs ${total}).`)}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-wa px-7 py-4 font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
      >
        <WhatsAppIcon className="size-5" />
        Order on WhatsApp
      </a>
      <p className="mt-3 text-sm text-slate-600">Cash on delivery across Rawalpindi &amp; Islamabad. We confirm the order on WhatsApp.</p>
    </div>
  );
}
