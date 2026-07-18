import { useState } from "react";
import { useLang } from "../hooks/use-lang";
import { T, MENU } from "../lib/content";
import { Reveal, WaveDivider } from "./reveal";

type Cat = "starters" | "mains" | "desserts";

const catImages: Record<Cat, string> = {
  starters: "/images/dish-pasta.png",
  mains: "/images/dish-seafood.png",
  desserts: "/images/dish-dessert.png",
};

export function MenuSection() {
  const { t } = useLang();
  const [cat, setCat] = useState<Cat>("mains");
  const cats: Cat[] = ["starters", "mains", "desserts"];

  return (
    <section id="menu" className="relative border-y border-ink-3 bg-ink-2/40 py-28 md:py-36">
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal className="text-center">
          <span className="eyebrow">{t(T.menu.eyebrow)}</span>
          <h2 className="mt-4 font-display text-4xl font-semibold text-sand md:text-5xl">
            {t(T.menu.title)}
          </h2>
          <div className="mt-5 flex justify-center">
            <WaveDivider />
          </div>
        </Reveal>

        <div className="mt-10 grid gap-12 md:mt-14 md:grid-cols-[1fr_0.8fr] md:items-start">
          <div>
            <Reveal>
              <div className="mb-8 flex flex-wrap gap-3">
                {cats.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCat(c)}
                    className={`rounded-full border px-5 py-2 text-sm transition-colors ${
                      cat === c
                        ? "border-gold bg-gold text-ink"
                        : "border-ink-3 text-sand-dim hover:border-gold/50 hover:text-sand"
                    }`}
                  >
                    {t(T.menu.categories[c])}
                  </button>
                ))}
              </div>
            </Reveal>

            <div className="space-y-6">
              {MENU[cat].map((item, i) => (
                <Reveal key={t(item.name)} delay={i * 0.06}>
                  <div className="group flex items-baseline gap-3">
                    <div className="flex-1">
                      <div className="flex items-baseline gap-3">
                        <h3 className="font-display text-xl font-medium text-sand transition-colors group-hover:text-gold">
                          {t(item.name)}
                        </h3>
                        <span className="h-px flex-1 translate-y-[-2px] border-b border-dotted border-ink-3" />
                        <span className="font-display text-lg text-gold">{item.price}</span>
                      </div>
                      <p className="mt-1 text-sm font-light text-sand-dim">{t(item.desc)}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <p className="mt-10 text-xs italic leading-relaxed text-sand-dim">
                {t(T.menu.note)}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="hidden md:block">
            <div className="sticky top-28 overflow-hidden rounded-sm">
              <img
                src={catImages[cat]}
                alt={t(T.menu.categories[cat])}
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
