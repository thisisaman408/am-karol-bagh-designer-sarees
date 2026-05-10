"use client";

import { Reveal } from "@/components/animations/Reveal";

const occasions = [
  { name: "Bridal", price: "₹40k – ₹2L+", body: "Heavy Banarasi, double-warp Kanjivaram, hand-embroidered designer reception sarees. We hold them for you for up to 30 days while you decide." },
  { name: "Mother of the bride", price: "₹15k – ₹60k", body: "Tussar silk, soft Banarasi, Kanjivaram with restrained zari, fine Chanderi — drapes that hold the room without competing with the bride." },
  { name: "Sangeet & cocktail", price: "₹8k – ₹30k", body: "Modern designer drapes in Chiffon and Georgette with thread-work, sequins, mirror-work. Pre-stitched options available." },
  { name: "Daily & festive", price: "₹2k – ₹8k", body: "Pure cotton, soft Chanderi, printed crepe, light Banarasi. The sarees you reach for at Karva Chauth, Diwali, family gatherings." },
  { name: "Trousseau", price: "Curated", body: "Six to twelve sarees, mixed fabrics and colours, packaged in a hand-block-printed trunk. We assemble against your wedding-week timeline." },
  { name: "NRI fly-by", price: "Concierge", body: "Land Friday, fly Sunday? Send us your size, your event date and three reference looks. We'll have eight options ready when you walk in." },
];

export function Occasions() {
  return (
    <section id="occasions" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page">
        <div className="mb-16 max-w-[980px]">
          <Reveal><div className="eyebrow mb-4">02 / by occasion</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display font-normal text-[clamp(36px,5.4vw,76px)] leading-[1.04] tracking-[-0.01em] text-ink">
              We dress you for the <em className="italic text-wine">moment.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-ink-2 text-[17px] max-w-[640px]">Tell us what you're attending. We'll narrow 3,200 sarees down to the eight you should look at, and have them pre-draped on a mannequin when you arrive.</p>
          </Reveal>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-line border-y border-line list-none">
          {occasions.map((o, i) => (
            <Reveal key={o.name} delay={(i % 3) * 0.06}>
              <li className="bg-bg p-12 h-full transition-colors duration-500 hover:bg-bg-2">
                <div className="font-mono text-[11px] tracking-[0.24em] uppercase text-zari-2 mb-2">{o.price}</div>
                <h3 className="font-display font-medium text-[30px] text-ink mb-4">{o.name}</h3>
                <p className="text-ink-2 text-[15.5px] leading-relaxed">{o.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
