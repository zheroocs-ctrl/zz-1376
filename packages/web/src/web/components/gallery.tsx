import { useLang } from "../hooks/use-lang";
import { T } from "../lib/content";
import { Reveal, WaveDivider } from "./reveal";

const images = [
  { src: "/images/gallery-table.png", span: "md:col-span-2 md:row-span-2" },
  { src: "/images/dish-seafood.png", span: "" },
  { src: "/images/gallery-bar.png", span: "" },
  { src: "/images/gallery-terrace.png", span: "md:col-span-2" },
  { src: "/images/dish-dessert.png", span: "" },
  { src: "/images/dish-pasta.png", span: "" },
];

export function Gallery() {
  const { t } = useLang();

  return (
    <section id="gallery" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal className="text-center">
          <span className="eyebrow">{t(T.gallery.eyebrow)}</span>
          <h2 className="mt-4 font-display text-4xl font-semibold text-sand md:text-5xl">
            {t(T.gallery.title)}
          </h2>
          <div className="mt-5 flex justify-center">
            <WaveDivider />
          </div>
        </Reveal>

        <div className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {images.map((img, i) => (
            <Reveal
              key={img.src}
              delay={i * 0.05}
              className={`group overflow-hidden rounded-sm ${img.span}`}
            >
              <img
                src={img.src}
                alt=""
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
