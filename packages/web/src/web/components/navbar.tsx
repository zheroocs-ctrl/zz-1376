import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLang } from "../hooks/use-lang";
import { T, RESTAURANT } from "../lib/content";

const links = [
  { id: "menu", label: T.nav.menu },
  { id: "about", label: T.nav.about },
  { id: "gallery", label: T.nav.gallery },
  { id: "reviews", label: T.nav.reviews },
  { id: "contact", label: T.nav.contact },
];

export function Navbar() {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink/85 backdrop-blur-md border-b border-ink-3 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6">
        <button onClick={() => go("top")} className="flex flex-col leading-none">
          <span className="font-display text-2xl font-semibold tracking-wide text-sand">
            The Wave
          </span>
          <span className="text-[0.6rem] uppercase tracking-[0.3em] text-gold">
            Craiova
          </span>
        </button>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="text-sm font-light text-sand/80 transition-colors hover:text-gold"
            >
              {t(l.label)}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-full border border-ink-3 text-xs">
            {(["ro", "en"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`rounded-full px-3 py-1 uppercase tracking-wider transition-colors ${
                  lang === l ? "bg-gold text-ink" : "text-sand-dim hover:text-sand"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <a
            href={`tel:${RESTAURANT.phone.replace(/\s/g, "")}`}
            onClick={(e) => {
              e.preventDefault();
              go("reservation");
            }}
            className="hidden rounded-full bg-gold px-5 py-2 text-sm font-medium text-ink transition-colors hover:bg-gold-bright sm:block"
          >
            {t(T.nav.reserve)}
          </a>
          <button
            className="lg:hidden text-sand"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-ink-3 bg-ink/95 backdrop-blur-md lg:hidden">
          <nav className="mx-auto flex max-w-[1200px] flex-col gap-1 px-6 py-4">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="py-2 text-left text-base text-sand/85 hover:text-gold"
              >
                {t(l.label)}
              </button>
            ))}
            <button
              onClick={() => go("reservation")}
              className="mt-2 rounded-full bg-gold px-5 py-2.5 text-center text-sm font-medium text-ink"
            >
              {t(T.nav.reserve)}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
