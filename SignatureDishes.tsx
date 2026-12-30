import { ArrowUpRight } from "lucide-react";
import { signatureDishes } from "./content";
import Reveal from "./Reveal";
import { cn } from "./cn";

export default function SignatureDishes() {
  return (
    <section id="signatures" className="bg-ink text-bone">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36 xl:px-16">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/12 pb-8">
            <div>
              <p className="font-mono text-[11px] tracking-[0.3em] text-ember uppercase">
                03 — Signature Dishes
              </p>
              <h2 className="mt-4 font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl">
                Four plates that <span className="italic text-ember">define us.</span>
              </h2>
            </div>
            <a
              href="#menu"
              className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-bone/70 uppercase transition-colors hover:text-bone"
            >
              Full menu
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>

        <div className="mt-6">
          {signatureDishes.map((dish, i) => {
            const reversed = i % 2 === 1;
            return (
              <Reveal key={dish.id} delay={80}>
                <article
                  className={cn(
                    "grid items-center gap-8 border-b border-white/10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16",
                    i === signatureDishes.length - 1 && "border-b-0",
                  )}
                >
                  {/* Image */}
                  <div className={cn("lg:col-span-6", reversed && "lg:order-2")}>
                    <figure className="group relative overflow-hidden">
                      <img
                        src={dish.image}
                        alt={dish.alt}
                        className="img-warm aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                      <span
                        className="absolute top-4 left-4 bg-ink/85 px-3 py-1.5 font-mono text-[11px] tracking-[0.2em] text-bone backdrop-blur-sm"
                        aria-hidden="true"
                      >
                        {dish.number}
                      </span>
                    </figure>
                  </div>

                  {/* Copy */}
                  <div className={cn("lg:col-span-6", reversed && "lg:order-1")}>
                    <p className="font-mono text-[11px] tracking-[0.26em] text-ember uppercase">
                      {dish.subtitle}
                    </p>
                    <h3 className="mt-4 font-display text-3xl leading-[1.08] font-light tracking-tight sm:text-4xl lg:text-[44px]">
                      {dish.name}
                    </h3>
                    <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-bone/65">
                      {dish.description}
                    </p>
                    <div className="mt-7 flex items-center gap-5">
                      <p className="font-display text-2xl">{dish.price}</p>
                      <span className="h-px flex-1 bg-white/15" aria-hidden="true" />
                      <a
                        href="#reservations"
                        className="group inline-flex items-center gap-2 border border-bone/30 px-5 py-3 text-[12px] font-semibold tracking-[0.12em] uppercase transition-colors duration-300 hover:border-ember hover:bg-ember"
                      >
                        Taste it
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
