import { ArrowDown, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-bone">
      <div className="mx-auto grid max-w-[1440px] lg:min-h-[100svh] lg:grid-cols-12">
        {/* Copy */}
        <div className="relative z-10 flex flex-col justify-center px-5 pt-32 pb-14 sm:px-8 lg:col-span-5 lg:px-12 lg:pt-36 lg:pb-20 xl:px-16">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.3em] text-ember uppercase">
              <span className="inline-block h-px w-10 bg-ember" aria-hidden="true" />
              Fire Kitchen — Copenhagen
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-7 font-display text-[52px] leading-[0.98] font-light tracking-tight sm:text-7xl xl:text-[88px]">
              Fire is our
              <span className="block italic font-normal text-ember">language.</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-7 max-w-md text-[15px] leading-relaxed text-bone/70 sm:text-base">
              NOCTURNE is a small dining room built around a single open hearth.
              Seasonal Nordic ingredients, cooked over oak and ember, served
              under low light. Twenty-eight seats. One fire. No shortcuts.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#reservations"
                className="group inline-flex items-center justify-center gap-2 bg-ember px-7 py-4 text-[13px] font-semibold tracking-[0.12em] text-bone uppercase transition-colors duration-300 hover:bg-ember-deep"
              >
                Reserve a table
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 border border-bone/30 px-7 py-4 text-[13px] font-semibold tracking-[0.12em] text-bone uppercase transition-colors duration-300 hover:border-bone hover:bg-bone hover:text-ink"
              >
                View the menu
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-7">
              <div>
                <dt className="font-mono text-[10px] tracking-[0.22em] text-bone/45 uppercase">Est.</dt>
                <dd className="mt-1.5 font-display text-xl">2019</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.22em] text-bone/45 uppercase">Seats</dt>
                <dd className="mt-1.5 font-display text-xl">28</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.22em] text-bone/45 uppercase">Hearth</dt>
                <dd className="mt-1.5 font-display text-xl">Oak &amp; ember</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        {/* Imagery */}
        <div className="relative lg:col-span-7">
          <div className="relative h-[420px] sm:h-[520px] lg:h-full lg:min-h-[100svh]">
            <img
              src="https://images.pexels.com/photos/39268201/pexels-photo-39268201.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
              alt="The Nocturne dining room with warm ambient lighting and elegantly set tables"
              className="img-warm absolute inset-0 h-full w-full object-cover"
              loading="eager"
            />
            {/* Subtle left blend into ink */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-ink via-ink/20 to-transparent lg:via-transparent"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/70 to-transparent lg:hidden"
              aria-hidden="true"
            />

            {/* Overlapping detail image */}
            <figure className="absolute bottom-8 left-5 hidden w-52 border border-white/20 bg-ink p-2 shadow-2xl sm:block lg:left-10 lg:w-60">
              <img
                src="https://images.pexels.com/photos/36073021/pexels-photo-36073021.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Chef cooking beside the open fire at night"
                className="img-warm aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <figcaption className="px-1 pt-2 pb-1 font-mono text-[10px] tracking-[0.18em] text-bone/60 uppercase">
                The hearth, 21:47
              </figcaption>
            </figure>

            {/* Vertical label */}
            <p className="vertical-label absolute top-24 right-5 hidden font-mono text-[10px] tracking-[0.34em] text-bone/70 uppercase lg:block">
              Cooked by fire — Guided by season
            </p>

            {/* Scroll cue */}
            <a
              href="#story"
              className="group absolute right-5 bottom-8 hidden items-center gap-3 font-mono text-[10px] tracking-[0.28em] text-bone/70 uppercase transition-colors hover:text-bone lg:flex"
              aria-label="Scroll to our story"
            >
              Scroll
              <span className="flex h-10 w-10 items-center justify-center border border-bone/30 transition-colors group-hover:border-ember group-hover:bg-ember">
                <ArrowDown className="h-4 w-4 animate-bounce" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom info bar */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <p className="px-5 py-4 font-mono text-[11px] tracking-[0.18em] text-bone/60 uppercase sm:px-8 lg:px-12">
            Tue – Sat · From 17:30
          </p>
          <p className="px-5 py-4 font-mono text-[11px] tracking-[0.18em] text-bone/60 uppercase sm:px-8 lg:px-12">
            Refshalevej 167A, Copenhagen
          </p>
          <p className="px-5 py-4 font-mono text-[11px] tracking-[0.18em] text-bone/60 uppercase sm:px-8 lg:px-12">
            Tasting menu · À la carte
          </p>
        </div>
      </div>
    </section>
  );
}
