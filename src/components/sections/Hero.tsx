"use client";

import { motion } from "motion/react";
import { Counter } from "@/components/animations/Counter";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-center container-x pt-32 pb-20 overflow-hidden">
      <div className="max-page relative z-10 w-full max-w-[1180px]">
        <motion.div
          className="eyebrow mb-9"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="pulse-dot" />
          Ajmal Khan Road · Karol Bagh · Delhi
        </motion.div>

        <h1 className="font-display font-normal text-ink leading-[0.94] tracking-[-0.025em] text-[clamp(50px,10vw,160px)]">
          {[
            ["The drape"],
            ["finds ", "you."],
            ["Not the ", "other way."],
          ].map((line, li) => (
            <span key={li} className="block overflow-hidden">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 + li * 0.12 }}
              >
                {line.map((seg, si) =>
                  si === 1 ? <em key={si} className="italic font-light text-wine">{seg}</em> : <span key={si}>{seg}</span>
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-9 max-w-[600px] text-ink-2 text-[19px] leading-relaxed"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
        >
          A small Karol Bagh boutique that takes the work seriously. Banarasi, Kanjivaram, Chiffon, Georgette, Chanderi. Hand-picked, hand-draped, photographed for you on WhatsApp before you fly in. Trousseaus and NRI deliveries our specialty.
        </motion.p>

        <motion.div
          className="mt-10 flex gap-3.5 flex-wrap"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.85 }}
        >
          <a href="#collection" className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-wine !text-white font-mono text-[12px] tracking-[0.22em] uppercase hover:bg-wine-2 hover:-translate-y-0.5 transition-all">
            See the collection
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="https://wa.me/919312225419" target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-line-2 text-ink hover:border-wine hover:bg-[rgba(110,28,47,0.06)] font-mono text-[12px] tracking-[0.22em] uppercase transition-colors">
            WhatsApp consultation
          </a>
        </motion.div>

        <motion.div
          className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-[720px] border-t border-line pt-8"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 1.0 }}
        >
          {[
            { n: 17, l: "years on Karol Bagh" },
            { n: 3200, l: "sarees in archive" },
            { n: 47, l: "countries shipped to" },
          ].map((m) => (
            <div key={m.l} className="flex flex-col gap-1.5">
              <Counter to={m.n} className="font-display text-[clamp(36px,4vw,56px)] font-normal text-ink tracking-[-0.02em]" />
              <span className="font-mono text-[11.5px] tracking-[0.22em] uppercase text-zari-2">{m.l}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
