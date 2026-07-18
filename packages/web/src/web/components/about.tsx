import { useLang } from "../hooks/use-lang";
import { T, RESTAURANT } from "../lib/content";
import { Reveal, WaveDivider } from "./reveal";

export function About() {
  const { t } = useLang();

  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 md:grid-cols-2">
        <Reveal className="relative">
          <div className="relative">
            <img
              src="/images/chef.png"
              alt={t(T.about.chefName)}
              className="w-full rounded-sm object-cover shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-4 border border-gold/40 bg-ink/90 px-6 py-4 backdrop-blur md:-right-8">
              <p className="font-display text-xl text-sand">{t(T.about.chefName)}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-gold">
                {t(T.about.chefRole)}
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow">{t(T.about.eyebrow)}</span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-sand md:text-5xl">
              {t(T.about.title)}
            </h2>
            <div className="my-6 flex">
              <WaveDivider />
            </div>
            <p className="text-base font-light leading-relaxed text-sand/80">
              {t(T.about.body1)}
            </p>
            <p className="mt-4 text-base font-light leading-relaxed text-sand/80">
              {t(T.about.body2)}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-ink-3 pt-8">
              <Stat big={RESTAURANT.reviewCount} label={t(T.about.stat1)} />
              <Stat big="RO·GR·IT" label={t(T.about.stat2)} />
              <Stat big="Live" label={t(T.about.stat3)} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Stat({ big, label }: { big: string; label: string }) {
  return (
    <div>
      <p className="font-display text-2xl font-semibold text-gold md:text-3xl">{big}</p>
      <p className="mt-1 text-xs leading-snug text-sand-dim">{label}</p>
    </div>
  );
}
