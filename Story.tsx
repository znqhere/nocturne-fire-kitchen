import Reveal from "./Reveal";

export default function Story() {
  return (
    <section id="story" className="bg-bone">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36 xl:px-16">
        {/* Section header */}
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/12 pb-8">
            <div>
              <p className="font-mono text-[11px] tracking-[0.3em] text-ember uppercase">
                01 — Our Story
              </p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl">
                A dining room built
                <span className="italic text-ember"> around one fire.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-ink/60">
              Founded in 2019 in a former boathouse on Refshaleøen. Fictional
              restaurant, real philosophy.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          {/* Editorial copy */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-display text-xl leading-relaxed font-light text-ink/90 sm:text-2xl">
                <span className="float-left mr-3 font-display text-7xl leading-[0.8] font-medium text-ember">
                  W
                </span>
                e started NOCTURNE with a question: what happens when you remove
                everything from a kitchen except fire, season and patience?
              </p>
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-ink/70">
                <p>
                  Every dish begins with the hearth. Vegetables are buried in
                  embers. Fish is kissed by oak smoke. Bread bakes on the
                  hearth edge. Nothing is rushed, nothing is hidden — the fire
                  is the menu.
                </p>
                <p>
                  Our ingredients come from small Danish farms and day boats
                  within a few hours of the kitchen. The menu changes with the
                  market, not the calendar. What you eat tonight depends on
                  what arrived this morning.
                </p>
                <p>
                  The room is deliberately quiet: dark timber, linen, candlelight.
                  Twenty-eight seats, two seatings, one long evening. We cook
                  slowly so you can eat slowly.
                </p>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <blockquote className="mt-10 border-l-2 border-ember pl-6">
                <p className="font-display text-2xl leading-snug font-light italic text-ink/90">
                  “We don’t chase novelty. We chase the moment a vegetable,
                  cooked in fire, becomes unforgettable.”
                </p>
                <footer className="mt-4 font-mono text-[11px] tracking-[0.22em] text-stone uppercase">
                  — Elias Brandt, Chef &amp; Founder (fictional)
                </footer>
              </blockquote>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-10 flex items-center gap-8 border-t border-ink/12 pt-8">
                <div>
                  <p className="font-display text-4xl font-light">28</p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-stone uppercase">
                    Seats nightly
                  </p>
                </div>
                <div className="h-10 w-px bg-ink/15" aria-hidden="true" />
                <div>
                  <p className="font-display text-4xl font-light">12</p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-stone uppercase">
                    Farms &amp; boats
                  </p>
                </div>
                <div className="h-10 w-px bg-ink/15" aria-hidden="true" />
                <div>
                  <p className="font-display text-4xl font-light">1</p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-stone uppercase">
                    Open hearth
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Imagery collage */}
          <div className="relative lg:col-span-7">
            <div className="grid grid-cols-12 gap-4 sm:gap-6">
              <Reveal className="col-span-12 sm:col-span-7">
                <figure>
                  <div className="overflow-hidden">
                    <img
                      src="https://images.pexels.com/photos/5779781/pexels-photo-5779781.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                      alt="Chef grilling over open flames in the kitchen"
                      className="img-warm aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.03] sm:aspect-[3/4]"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between font-mono text-[10px] tracking-[0.18em] text-stone uppercase">
                    <span>Over oak embers</span>
                    <span>Fig. 01</span>
                  </figcaption>
                </figure>
              </Reveal>

              <div className="col-span-12 flex flex-col gap-4 sm:col-span-5 sm:gap-6">
                <Reveal delay={140}>
                  <figure>
                    <div className="overflow-hidden">
                      <img
                        src="https://images.pexels.com/photos/4253315/pexels-photo-4253315.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                        alt="Chef plating a dish with precision in the kitchen"
                        className="img-warm aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="mt-3 flex items-baseline justify-between font-mono text-[10px] tracking-[0.18em] text-stone uppercase">
                      <span>Plating, by hand</span>
                      <span>Fig. 02</span>
                    </figcaption>
                  </figure>
                </Reveal>
                <Reveal delay={240}>
                  <figure>
                    <div className="overflow-hidden">
                      <img
                        src="https://images.pexels.com/photos/8856555/pexels-photo-8856555.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                        alt="Wine glasses lined up on a dining table"
                        className="img-warm aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="mt-3 flex items-baseline justify-between font-mono text-[10px] tracking-[0.18em] text-stone uppercase">
                      <span>Before service</span>
                      <span>Fig. 03</span>
                    </figcaption>
                  </figure>
                </Reveal>
              </div>
            </div>

            <Reveal delay={200}>
              <p className="mt-8 max-w-md text-sm leading-relaxed text-ink/60 lg:ml-auto lg:text-right">
                The kitchen is open to the room. Watch your food meet the fire
                before it meets your table — that transparency is the whole
                idea.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
