"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/animations/Reveal";

export function Contact() {
  const [form, setForm] = useState({ name: "", event: "", email: "", message: "" });

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = `Hi Karol Bagh Sarees — ${form.name ? `I'm ${form.name}. ` : ""}${form.event ? `Event: ${form.event}. ` : ""}${form.message || "I'd like a consultation."}${form.email ? ` (${form.email})` : ""}`;
    window.location.href = `https://wa.me/919312225419?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page max-w-[920px] mx-auto">
        <Reveal><div className="eyebrow mb-4">06 / book a consultation</div></Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display font-normal text-[clamp(36px,5.4vw,76px)] leading-[1.04] tracking-[-0.01em] text-ink">
            Tell us about the event.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-6 mb-12 text-ink-2 text-[18px] max-w-[640px]">
            Date, dress code, where it's happening, who you're walking in with. Three sentences is enough — we take it from there.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-mono text-[11px] tracking-[0.22em] uppercase text-zari-2">Your name</label>
              <input id="name" type="text" autoComplete="name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="bg-transparent border-0 border-b border-line-2 py-3 text-ink text-[17px] outline-none focus:border-wine transition-colors" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="event" className="font-mono text-[11px] tracking-[0.22em] uppercase text-zari-2">Occasion</label>
              <input id="event" type="text" placeholder="My sister's reception · 14 Feb" required value={form.event} onChange={(e) => setForm((f) => ({ ...f, event: e.target.value }))} className="bg-transparent border-0 border-b border-line-2 py-3 text-ink text-[17px] outline-none focus:border-wine transition-colors" />
            </div>
            <div className="md:col-span-2 flex flex-col gap-2">
              <label htmlFor="email" className="font-mono text-[11px] tracking-[0.22em] uppercase text-zari-2">Email or phone</label>
              <input id="email" type="text" autoComplete="email" required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className="bg-transparent border-0 border-b border-line-2 py-3 text-ink text-[17px] outline-none focus:border-wine transition-colors" />
            </div>
            <div className="md:col-span-2 flex flex-col gap-2">
              <label htmlFor="message" className="font-mono text-[11px] tracking-[0.22em] uppercase text-zari-2">What you have in mind</label>
              <textarea id="message" rows={4} placeholder="Looking for an emerald or maroon Banarasi for my sister's mehendi, ₹30k–50k range…" value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} className="bg-transparent border-0 border-b border-line-2 py-3 text-ink text-[17px] outline-none resize-y focus:border-wine transition-colors" />
            </div>
            <button type="submit" className="md:col-span-2 mt-3 justify-self-start inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-wine !text-white font-mono text-[12px] tracking-[0.22em] uppercase hover:bg-wine-2 hover:-translate-y-0.5 transition-all">
              Send via WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
