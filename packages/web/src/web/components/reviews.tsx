import { Star, Quote } from "lucide-react";
import { useLang } from "../hooks/use-lang";
import { T, REVIEWS } from "../lib/content";
import { Reveal, WaveDivider } from "./reveal";

export function Reviews() {
  const { t } = useLang();

  return (
    <section id="reviews" className="relative border-y border-ink-3 bg-ink-2/40 py-28 md:py-36">
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal className="text-center">
          <span className="eyebrow">{t(T.reviews.eyebrow)}</span>
          <h2 className="mt-4 font-display text-4xl font-semibold text-sand md:text-5xl">
            {t(T.reviews.title)}
          </h2>
          <div className="mt-5 flex justify-center">
            <WaveDivider />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1}>
              <div className="relative h-full rounded-sm border border-ink-3 bg-ink p-8">
                <Quote className="mb-4 text-gold/50" size={28} />
                <p className="text-base font-light leading-relaxed text-sand/85">
                  “{t(r.text)}”
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-ink-3 pt-5">
                  <span className="font-display text-lg text-sand">{r.name}</span>
                  <div className="flex text-gold">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={14} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
