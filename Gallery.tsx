import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryImages } from "./content";
import Reveal from "./Reveal";
import { cn } from "./cn";

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: 1 | -1) => {
      setLightbox((cur) =>
        cur === null ? cur : (cur + dir + galleryImages.length) % galleryImages.length,
      );
    },
    [],
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, step]);

  return (
    <section id="gallery" className="bg-bone">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36 xl:px-16">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/12 pb-8">
            <div>
              <p className="font-mono text-[11px] tracking-[0.3em] text-ember uppercase">
                04 — Gallery
              </p>
              <h2 className="mt-4 font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl">
                The room, <span className="italic text-ember">the fire, the plate.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-ink/60">
              Interiors, hearth and close-ups from the kitchen. Select any image
              to view it larger.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {galleryImages.map((img, i) => (
            <Reveal key={img.src} delay={i * 60} className={cn("h-full", img.span)}>
              <button
                type="button"
                onClick={() => setLightbox(i)}
                className="group relative block h-full w-full overflow-hidden text-left focus-visible:ring-2 focus-visible:ring-ember focus-visible:outline-none"
                aria-label={`View larger: ${img.caption}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="img-warm h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  loading="lazy"
                />
                <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/35" aria-hidden="true" />
                <span className="absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-between p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-bone uppercase">
                    {img.caption}
                  </span>
                  <Expand className="h-4 w-4 text-bone" aria-hidden="true" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center font-mono text-[11px] tracking-[0.16em] text-stone uppercase">
          Photography: Pexels contributors · Demo imagery
        </p>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="animate-fade-in fixed inset-0 z-[80] flex flex-col bg-ink/97 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={close}
        >
          <div
            className="flex items-center justify-between px-5 py-4 sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-mono text-[11px] tracking-[0.22em] text-bone/60 uppercase">
              {String(lightbox + 1).padStart(2, "0")} / {String(galleryImages.length).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Close image viewer"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/25 text-bone transition-colors hover:border-ember hover:bg-ember"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-20"
            onClick={(e) => e.stopPropagation()}
          >
            <figure className="animate-scale-in max-h-full" key={lightbox}>
              <img
                src={galleryImages[lightbox].src}
                alt={galleryImages[lightbox].alt}
                className="img-warm max-h-[72vh] w-auto max-w-full object-contain"
              />
              <figcaption className="mt-4 text-center">
                <span className="font-display text-lg text-bone italic">
                  {galleryImages[lightbox].caption}
                </span>
                <span className="mt-1 block font-mono text-[10px] tracking-[0.18em] text-bone/50 uppercase">
                  {galleryImages[lightbox].alt}
                </span>
              </figcaption>
            </figure>

            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="absolute top-1/2 left-3 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/25 text-bone transition-colors hover:border-ember hover:bg-ember sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className="absolute top-1/2 right-3 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/25 text-bone transition-colors hover:border-ember hover:bg-ember sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Thumbnails */}
          <div
            className="flex justify-center gap-2 overflow-x-auto px-4 pb-6"
            onClick={(e) => e.stopPropagation()}
          >
            {galleryImages.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setLightbox(i)}
                aria-label={`Go to image ${i + 1}: ${img.caption}`}
                aria-current={i === lightbox}
                className={cn(
                  "h-14 w-20 shrink-0 overflow-hidden border-2 transition-all duration-300",
                  i === lightbox ? "border-ember opacity-100" : "border-transparent opacity-50 hover:opacity-90",
                )}
              >
                <img src={img.src} alt="" className="h-full w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
