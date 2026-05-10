import { Reveal } from "@/components/animations/Reveal";
import { SITE } from "@/lib/utils";

export function Visit() {
  return (
    <section id="visit" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page grid gap-20 lg:grid-cols-[1.2fr_1fr] items-start">
        <div>
          <Reveal><div className="eyebrow mb-4">05 / visit the boutique</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display font-normal text-[clamp(36px,5.4vw,76px)] leading-[1.04] tracking-[-0.01em] text-ink">
              Walk the rack. <em className="italic text-wine">Drape three.</em> Decide.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-ink-2 max-w-[520px]">
              We work by appointment for trousseau and bridal — that way we can have the right pieces on the mannequin and chai on the table when you arrive. Walk-ins welcomed for everything else.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <ul className="mt-9 grid gap-5 list-none">
              {[
                ["Boutique", SITE.address],
                ["Hours", SITE.hours],
                ["WhatsApp", <a key="w" href={SITE.whatsapp} target="_blank" rel="noopener" className="hover:text-wine">{SITE.phone}</a>],
                ["Landline", <a key="l" href={`tel:${SITE.phoneLand}`} className="hover:text-wine">{SITE.phoneLand}</a>],
                ["Email", <a key="e" href={`mailto:${SITE.email}`} className="hover:text-wine">{SITE.email}</a>],
              ].map(([k, v], i) => (
                <li key={i} className="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-4 border-t border-line pt-4 text-[15.5px] text-ink-2">
                  <strong className="font-mono text-[11px] tracking-[0.24em] uppercase text-zari-2 font-normal">{k}</strong>
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal variant="scaleIn">
          <aside className="border border-line-2 p-12 rounded-md relative bg-bg-2/50 backdrop-blur-sm">
            <div className="font-script text-wine text-[68px] leading-none text-center -rotate-3 mb-6">karol bagh</div>
            <p className="font-display italic text-[22px] text-ink leading-snug mb-4">
              &ldquo;A saree is not a costume. It's a way of standing. We don't sell sarees — we help you stand right.&rdquo;
            </p>
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-zari-2">— Renu di, head consultant since 2008</p>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
