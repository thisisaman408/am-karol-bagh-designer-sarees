"use client";

import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";

interface Product { name: string; desc: string; img: string; meta: [string, string, string]; weave: string; }

// Real saree photography from Pexels (verified IDs)
const products: Product[] = [
  { name: "Banarasi Katan Silk", desc: "Pure Banarasi katan silk with hand-woven gold zari pallu and floral booti. From a four-loom workshop in Banaras we've worked with for nine years.", img: "https://images.pexels.com/photos/28943572/pexels-photo-28943572.jpeg", weave: "banarasi", meta: ["pure katan silk", "5.5m + blouse piece", "₹38,000"] },
  { name: "Kanjivaram Reception", desc: "Double-warp Kanjivaram in deep maroon and gold. Hand-woven in a Tamil Nadu cooperative. Heirloom-grade — gets better with each wear.", img: "https://images.pexels.com/photos/29172782/pexels-photo-29172782.jpeg", weave: "kanjivaram", meta: ["double-warp silk", "5.5m + blouse", "₹62,000"] },
  { name: "Chanderi for the day", desc: "Hand-loom Chanderi cotton-silk in lavender with silver buti. Featherlight, drape like a dream, wear from morning to evening.", img: "https://images.pexels.com/photos/27575174/pexels-photo-27575174.jpeg", weave: "chanderi", meta: ["cotton-silk", "5.5m", "₹6,800"] },
  { name: "Georgette Designer", desc: "Hand-embroidered Georgette in dusty rose with thread-work florals and crystal accents. Pairs with a contrast-blouse for cocktail.", img: "https://images.pexels.com/photos/8387170/pexels-photo-8387170.jpeg", weave: "georgette", meta: ["pure Georgette", "5.5m + custom blouse", "₹14,500"] },
  { name: "Tussar Silk", desc: "Bhagalpur Tussar in raw natural with hand-painted Madhubani border. Mother-of-the-bride favourite — restrained, photographs beautifully.", img: "https://images.pexels.com/photos/12041495/pexels-photo-12041495.jpeg", weave: "tussar", meta: ["pure Tussar silk", "5.5m + blouse", "₹19,000"] },
  { name: "Chiffon Sangeet", desc: "Pre-draped Chiffon saree-gown in deep emerald with sequin-embroidered yoke. Easy to wear all night, no pleat-anxiety.", img: "https://images.pexels.com/photos/12041413/pexels-photo-12041413.jpeg", weave: "chiffon", meta: ["Chiffon · pre-draped", "size XS to XL", "₹11,400"] },
  { name: "Patola — Rajkot", desc: "Single-ikat Patola from Rajkot in rust and indigo. Geometric motifs, sharply woven. A statement saree for someone who knows.", img: "https://images.pexels.com/photos/33433391/pexels-photo-33433391.jpeg", weave: "patola", meta: ["pure silk Patola", "5.5m + blouse", "₹24,000"] },
  { name: "Bridal Lehenga Set", desc: "Hand-embroidered velvet lehenga with raw-silk choli and net dupatta. Hand-bead, gota-patti and zardozi by Lucknow karigar.", img: "https://images.pexels.com/photos/33433392/pexels-photo-33433392.jpeg", weave: "bridal", meta: ["velvet · raw silk · net", "size XS to XXL", "₹1,12,000"] },
  { name: "Trousseau Edit", desc: "Eight-saree trousseau across Banarasi, Kanjivaram, Tussar, Chanderi, Georgette and Chiffon — packaged in a hand-block-printed trunk.", img: "https://images.pexels.com/photos/8388034/pexels-photo-8388034.jpeg", weave: "set of 8", meta: ["mixed weaves", "8-piece curated", "from ₹2,40,000"] },
];

function ProductCard({ p, i }: { p: Product; i: number }) {
  return (
    <Reveal delay={(i % 3) * 0.07}>
      <article className="group flex flex-col cursor-pointer">
        <div className="relative aspect-[4/5] overflow-hidden rounded mb-5 bg-bg-2">
          <Image src={p.img} alt={p.name} fill sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" style={{ filter: "contrast(1.05) saturate(1.05)" }} />
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-bg/90 backdrop-blur text-[10px] font-mono uppercase tracking-[0.18em] text-wine">{p.weave}</div>
        </div>
        <h3 className="font-display font-medium text-[26px] text-ink mb-2">{p.name}</h3>
        <p className="text-ink-2 text-[14.5px] leading-relaxed mb-4">{p.desc}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.16em] uppercase text-zari-2 border-t border-line pt-3.5">
          <span>{p.meta[0]}</span>
          <span>{p.meta[1]}</span>
          <span className="text-wine">{p.meta[2]}</span>
        </div>
      </article>
    </Reveal>
  );
}

export function Collection() {
  return (
    <section id="collection" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page">
        <div className="mb-16 max-w-[980px]">
          <Reveal><div className="eyebrow mb-4">03 / current collection</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display font-normal text-[clamp(36px,5.4vw,76px)] leading-[1.04] tracking-[-0.01em] text-ink">
              The drapes <em className="italic text-wine">on the rack right now.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-ink-2 text-[17px] max-w-[640px]">Pieces rotate weekly. WhatsApp us for the full updated catalogue. We can hold up to four sarees for you for a week, no deposit.</p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {products.map((p, i) => <ProductCard key={p.name} p={p} i={i} />)}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-16 flex flex-wrap gap-3">
            <a href="https://wa.me/919312225419?text=Hi%20Karol%20Bagh%20Sarees%20%E2%80%94%20please%20send%20the%20current%20catalogue%20on%20WhatsApp.%20Thanks." target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-wine !text-white font-mono text-[12px] tracking-[0.22em] uppercase hover:bg-wine-2 hover:-translate-y-0.5 transition-all">
              WhatsApp the full catalogue
            </a>
            <a href="#contact" className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-line-2 text-ink hover:border-wine hover:bg-[rgba(110,28,47,0.06)] font-mono text-[12px] tracking-[0.22em] uppercase transition-colors">
              Or write to us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
