import { MapPin, Phone, Mail, Clock, ExternalLink, Instagram, Facebook } from "lucide-react";
import { useLang } from "../hooks/use-lang";
import { T, RESTAURANT } from "../lib/content";
import { Reveal, WaveDivider } from "./reveal";

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  RESTAURANT.mapsQuery,
)}`;
const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  RESTAURANT.mapsQuery,
)}&output=embed`;

export function Contact() {
  const { t } = useLang();

  const rows = [
    { icon: MapPin, label: t(T.contact.address), value: RESTAURANT.address, href: mapsUrl },
    { icon: Phone, label: t(T.contact.phone), value: RESTAURANT.phone, href: `tel:${RESTAURANT.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: t(T.contact.email), value: RESTAURANT.email, href: `mailto:${RESTAURANT.email}` },
    { icon: Clock, label: t(T.contact.hours), value: t(T.contact.hoursValue), href: undefined },
  ];

  return (
    <section id="contact" className="relative border-t border-ink-3 py-28 md:py-36">
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal className="text-center">
          <span className="eyebrow">{t(T.contact.eyebrow)}</span>
          <h2 className="mt-4 font-display text-4xl font-semibold text-sand md:text-5xl">
            {t(T.contact.title)}
          </h2>
          <div className="mt-5 flex justify-center">
            <WaveDivider />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <Reveal>
            <div className="space-y-5">
              {rows.map((r) => {
                const Inner = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
                      <r.icon size={18} />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-wider text-sand-dim">
                        {r.label}
                      </span>
                      <span className="text-base text-sand">{r.value}</span>
                    </span>
                  </>
                );
                return r.href ? (
                  <a
                    key={r.label}
                    href={r.href}
                    target={r.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="flex items-center gap-4 transition-colors hover:text-gold"
                  >
                    {Inner}
                  </a>
                ) : (
                  <div key={r.label} className="flex items-center gap-4">
                    {Inner}
                  </div>
                );
              })}
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold/60 px-6 py-3 text-sm text-gold transition-colors hover:bg-gold/10"
            >
              {t(T.contact.directions)} <ExternalLink size={15} />
            </a>

            <div className="mt-8 flex gap-3">
              <a
                href={RESTAURANT.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-3 text-sand-dim transition-colors hover:border-gold/50 hover:text-gold"
              >
                <Instagram size={18} />
              </a>
              <a
                href={RESTAURANT.facebook}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-3 text-sand-dim transition-colors hover:border-gold/50 hover:text-gold"
              >
                <Facebook size={18} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="h-full min-h-[340px] overflow-hidden rounded-sm border border-ink-3">
              <iframe
                title="The Wave map"
                src={mapEmbed}
                className="h-full min-h-[340px] w-full grayscale-[0.3]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-ink-3 bg-ink py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-4 px-6 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-display text-2xl font-semibold text-sand">The Wave</p>
          <p className="mt-1 text-sm font-light text-sand-dim">{t(T.footer.tagline)}</p>
        </div>
        <p className="text-xs text-sand-dim">
          © {new Date().getFullYear()} The Wave · {t(T.footer.rights)}
        </p>
      </div>
    </footer>
  );
}
