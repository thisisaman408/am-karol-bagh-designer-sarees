"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/animations/Reveal";

// Real saree photography from Pexels (verified IDs)
const images = [
  { src: "https://images.pexels.com/photos/27575174/pexels-photo-27575174.jpeg", pos: "top-0 left-0 w-[68%] h-[58%]", z: "z-20" },
  { src: "https://images.pexels.com/photos/29172782/pexels-photo-29172782.jpeg", pos: "bottom-0 right-0 w-[58%] h-[52%]", z: "z-10" },
  { src: "https://images.pexels.com/photos/8387170/pexels-photo-8387170.jpeg", pos: "bottom-[20%] left-[28%] w-[36%] h-[28%]", z: "z-30" },
];

export function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 50]);
  const y3 = useTransform(scrollYProgress, [0, 1], [-12, 28]);
  const ys = [y1, y2, y3];

  return (
    <section id="story" ref={ref} className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page grid gap-20 lg:grid-cols-[1fr_1.05fr] items-start">
        <div>
          <Reveal><div className="eyebrow mb-4">01 / story</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display font-normal text-[clamp(36px,5.4vw,76px)] leading-[1.04] tracking-[-0.01em] text-ink">
              A small shop. <em className="italic text-wine">A long memory.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="font-display italic text-[clamp(20px,1.7vw,26px)] mt-9 leading-snug text-ink-2 mb-7">
              Karol Bagh has been the saree market for North Indian families for sixty years. Mothers brought daughters here in the 1970s. Those daughters bring their own daughters now.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="text-ink-2 mb-4 max-w-[480px]">
              We&rsquo;ve been on this street since 2008. We are not the largest shop and we don&rsquo;t try to be. What we do is keep three or four hundred sarees curated tightly — every single one of which we&rsquo;d let our own mother walk into a wedding wearing.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="text-ink-2 max-w-[480px]">
              We work with weavers in Banaras, Kanjivaram, Sanganer and Bhagalpur. We photograph every saree the day it arrives. If you can&rsquo;t fly down, we WhatsApp you the drape video and ship it to your sister in Toronto.
            </p>
          </Reveal>
          <Reveal delay={0.36}>
            <a href="#collection" className="inline-flex items-center gap-2.5 mt-5 font-mono text-[12px] tracking-[0.22em] uppercase text-wine border-b border-wine/30 pb-1 hover:text-zari-2 hover:border-zari transition-colors group">
              See the current collection <span className="transition-transform group-hover:translate-x-1.5">→</span>
            </a>
          </Reveal>
        </div>

        <figure className="relative aspect-[4/5]">
          {images.map((img, i) => (
            <motion.div key={img.src} className={`absolute rounded overflow-hidden ${img.pos} ${img.z}`} style={{ y: ys[i], boxShadow: "0 30px 80px rgba(110, 28, 47, 0.18), 0 0 0 1px rgba(181, 136, 56, 0.18)" }}>
              <img src={img.src} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" style={{ filter: "contrast(1.05) saturate(1.05) brightness(1.02)" }} />
            </motion.div>
          ))}
          <figcaption className="absolute -bottom-9 left-0 font-mono text-[11px] tracking-[0.18em] uppercase text-zari-2">Boutique floor · Ajmal Khan Road, Karol Bagh</figcaption>
        </figure>
      </div>
    </section>
  );
}
