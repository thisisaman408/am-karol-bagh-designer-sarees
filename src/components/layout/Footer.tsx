import { SITE } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-line mt-12 pt-20 pb-8 container-x">
      <div className="max-page grid gap-16 md:grid-cols-[1fr_1.5fr] items-start">
        <div className="flex items-end gap-2.5">
          <span className="grid place-items-center w-11 h-11 rounded-full bg-wine !text-white font-script text-3xl leading-none pb-1">k</span>
          <div>
            <strong className="font-display text-[20px] tracking-tight text-ink block">{SITE.name}</strong>
            <small className="text-zari-2 text-[13px] block mt-1">{SITE.tagline}</small>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.22em] uppercase text-zari-2 mb-3.5">Boutique</h5>
            <p className="text-ink-2 text-[14.5px] leading-7">
              Karol Bagh<br />
              New Delhi 110005<br />
              India
            </p>
          </div>
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.22em] uppercase text-zari-2 mb-3.5">Visit / call</h5>
            <p className="text-ink-2 text-[14.5px] leading-7">
              <a href={`tel:${SITE.phoneHref}`} className="hover:text-wine">{SITE.phone}</a><br />
              <a href={`tel:${SITE.phoneLand}`} className="hover:text-wine">{SITE.phoneLand}</a><br />
              <a href={SITE.whatsapp} className="hover:text-wine" target="_blank" rel="noopener">WhatsApp</a>
            </p>
          </div>
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.22em] uppercase text-zari-2 mb-3.5">Hours</h5>
            <p className="text-ink-2 text-[14.5px] leading-7">{SITE.hours}</p>
          </div>
        </div>
      </div>
      <div className="max-page mt-12 pt-6 border-t border-line flex flex-wrap gap-3 justify-between font-mono text-[11px] tracking-[0.18em] uppercase text-zari-2">
        <span>© Karol Bagh Designer Sarees · New Delhi</span>
        <span>Site by AM Web Studio</span>
      </div>
    </footer>
  );
}
