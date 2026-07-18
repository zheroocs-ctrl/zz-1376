import { motion } from "motion/react";
import { Star, ChevronDown } from "lucide-react";
import { useLang } from "../hooks/use-lang";
import { T, RESTAURANT } from "../lib/content";

export function Hero() {
  const { t } = useLang();
  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      <img
        src="/images/hero-interior.png"
        alt="The Wave restaurant interior"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/60 to-ink" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-transparent to-transparent" />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex min-h-screen max-w-[1200px] flex-col justify-center px-6 pt-24"
      >
        <motion.div variants={item} className="mb-5 flex items-center gap-2">
          <span className="eyebrow">{t(T.hero.eyebrow)}</span>
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display text-[clamp(3.5rem,11vw,8rem)] font-semibold leading-[0.95] text-sand"
        >
          The Wave
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-lg font-light leading-relaxed text-sand/85"
        >
          {t(T.hero.subtitle)}
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
          <button
            onClick={() => go("reservation")}
            className="rounded-full bg-gold px-8 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-gold-bright"
          >
            {t(T.hero.ctaReserve)}
          </button>
          <button
            onClick={() => go("menu")}
            className="rounded-full border border-gold/60 px-8 py-3.5 text-sm font-medium text-gold transition-colors hover:bg-gold/10"
          >
            {t(T.hero.ctaMenu)}
          </button>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center gap-6 text-sm text-sand-dim"
        >
          <div className="flex items-center gap-2">
            <div className="flex text-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <span>
              {RESTAURANT.rating} · {RESTAURANT.reviewCount} {" "}
              {t({ ro: "recenzii Google", en: "Google reviews" })}
            </span>
          </div>
          <span className="hidden h-4 w-px bg-ink-3 sm:block" />
          <span>{t(T.hero.open)}</span>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-gold/60">
        <ChevronDown className="animate-bounce" size={26} />
      </div>
    </section>
  );
}
