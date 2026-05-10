"use client";

import { Reveal } from "@/components/animations/Reveal";

const services = [
  { num: "01", title: "WhatsApp consultation", body: "Send us the event date, dress code, your size, your reference photos. Within 24 hours you get a personalised lookbook of 6–10 sarees with full drape videos and lighting tests." },
  { num: "02", title: "Hold &amp; reserve", body: "Like a saree but flying down next month? We hold up to four pieces for you for 30 days, no deposit, no commitment. The trousseau ones we hold for 60." },
  { num: "03", title: "DHL / FedEx worldwide", body: "Door-to-door insured shipping to USA, UK, Canada, UAE, Australia, Singapore, New Zealand. Customs paperwork pre-filled. 5–7 business days from Delhi." },
  { num: "04", title: "Fly-in fitting", body: "Land Friday, fitting Saturday, alterations Sunday morning, fly Sunday evening. We coordinate with our pre-vetted tailor for blouse-stitching and saree fall." },
];

export function NRI() {
  return (
    <section id="nri" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page">
        <div className="mb-16">
          <Reveal><div className="eyebrow mb-4">04 / for nris</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display font-normal text-[clamp(36px,5.4vw,76px)] leading-[1.04] tracking-[-0.01em] text-ink">
              We dress brides &amp; sisters <em className="italic text-wine">across seven time zones.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-ink-2 text-[17px] max-w-[640px]">Most of our wedding-week customers fly in from London, Toronto, New Jersey, Dubai or Singapore. We've built our whole working day around your timezone gap.</p>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.num} variant={i % 2 === 0 ? "slideRight" : "slideLeft"}>
              <div className="border border-line p-12 hover:border-wine hover:-translate-y-1 transition-all duration-500 bg-bg/60 backdrop-blur-sm">
                <div className="font-mono text-[12px] tracking-[0.32em] text-zari-2 mb-6">{s.num}</div>
                <h3 className="font-display font-medium text-[28px] text-ink mb-4" dangerouslySetInnerHTML={{ __html: s.title }} />
                <p className="text-ink-2 text-[15.5px] leading-relaxed" dangerouslySetInnerHTML={{ __html: s.body }} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
