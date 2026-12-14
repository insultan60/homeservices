"use client";

import { useState } from "react";
import { SERVICES, wa } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

const field =
  "mt-1.5 w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-[15px] text-navy-900 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15";

/** No server needed: the form composes a WhatsApp message to the clinic. */
export default function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "", service: SERVICES[0].name, where: "Home visit", area: "", message: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Home Physiotherapy,\nName: ${f.name}\nPhone: ${f.phone}\nService: ${f.service}\nWhere: ${f.where}${f.area ? ` (${f.area})` : ""}\n${f.message}`;
    window.open(wa(text), "_blank", "noopener");
  };
  return (
    <form onSubmit={submit} className="rounded-3xl border border-navy-100 bg-white p-6 shadow-[0_24px_60px_-30px_rgba(6,38,58,0.35)] sm:p-8">
      <h2 className="text-2xl font-extrabold text-navy-900">Book a home visit</h2>
      <p className="mt-2 text-sm text-slate-600">Fill this in and WhatsApp opens with your details ready to send.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-navy-800">
          Your name
          <input required value={f.name} onChange={set("name")} autoComplete="name" className={field} />
        </label>
        <label className="text-sm font-semibold text-navy-800">
          Phone
          <input required type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" placeholder="03xx xxxxxxx" className={field} />
        </label>
        <label className="text-sm font-semibold text-navy-800">
          Service
          <select value={f.service} onChange={set("service")} className={field}>
            {SERVICES.map((s) => (
              <option key={s.slug}>{s.name}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </label>
        <label className="text-sm font-semibold text-navy-800">
          Where
          <select value={f.where} onChange={set("where")} className={field}>
            <option>Home visit</option>
            <option>At the clinic</option>
          </select>
        </label>
      </div>
      <label className="mt-4 block text-sm font-semibold text-navy-800">
        Area / sector
        <input value={f.area} onChange={set("area")} placeholder="e.g. Bahria Town, G-11, Saddar" className={field} />
      </label>
      <label className="mt-4 block text-sm font-semibold text-navy-800">
        Tell us about your condition
        <textarea rows={4} value={f.message} onChange={set("message")} className={field} />
      </label>
      <button type="submit" className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-wa px-6 py-4 font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:brightness-110">
        <WhatsAppIcon className="size-5" />
        Send on WhatsApp
      </button>
    </form>
  );
}
