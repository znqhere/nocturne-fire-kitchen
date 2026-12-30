import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import { cn } from "./cn";

const principles = [
  {
    id: "hearth",
    title: "The Hearth",
    summary: "One fire, every dish",
    body: "Everything passes through oak embers — vegetables buried, fish kissed, bread baked on the stone edge. There is no gas, no induction. The fire decides the pace of the evening, and the kitchen follows it.",
  },
  {
    id: "season",
    title: "The Season",
    summary: "The market writes the menu",
    body: "We buy from twelve small Danish farms and day boats, often within hours of service. The menu is rewritten daily. If the asparagus is late, the asparagus waits. What arrives determines what we cook.",
  },
  {
    id: "room",
    title: "The Room",
    summary: "Low light, long evenings",
    body: "Dark timber, linen, candlelight and the glow of the hearth. Twenty-eight seats, two seatings, no music louder than conversation. The room is designed to slow you down — and to keep the focus on the plate.",
  },
  {
    id: "service",
    title: "The Service",
    summary: "Quiet, precise, human",
    body: "A small team, trained in the kitchen as well as the room. Dishes are explained briefly and without theatre. Water is refilled before you ask. The goal is invisibility — you should remember the food, not the choreography.",
  },
];

export default function Experience() {
  const [openId, setOpenId] = useState<string>("hearth");

  return (
    <section id="experience" className="bg-parchment">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36 xl:px-16">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Sticky image */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="font-mono text-[11px] tracking-[0.3em] text-ember uppercase">
                  05 — The Experience
                </p>
                <h2 className="mt-4 font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl">
                  What makes an evening <span className="italic text-ember">at Nocturne.</span>
                </h2>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/65">
                  Four principles shape every service. Select each one to read
                  how it works in practice.
                </p>
              </Reveal>
              <Reveal delay={140}>
                <figure className="mt-10">
                  <div className="overflow-hidden">
                    <img
                      src="https://images.pexels.com/photos/24433378/pexels-photo-24433378.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                      alt="Romantically set dinner table with wine glasses in the dining room"
                      className="img-warm aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="mt-3 font-mono text-[10px] tracking-[0.18em] text-stone uppercase">
                    Table for two · The quiet end of the room
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>

          {/* Accordion principles */}
          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <div className="border-t border-ink/15">
                {principles.map((p, i) => {
                  const open = openId === p.id;
                  return (
                    <div key={p.id} className="border-b border-ink/15">
                      <button
                        type="button"
                        onClick={() => setOpenId(open ? "" : p.id)}
                        aria-expanded={open}
                        aria-controls={`panel-${p.id}`}
                        className="group flex w-full items-center gap-5 py-7 text-left sm:gap-8"
                      >
                        <span
                          className={cn(
                            "font-mono text-sm transition-colors duration-300",
                            open ? "text-ember" : "text-stone",
                          )}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1">
                          <span
                            className={cn(
                              "block font-display text-3xl font-light tracking-tight transition-colors duration-300 sm:text-4xl",
                              open ? "text-ember" : "text-ink group-hover:text-ember",
                            )}
                          >
                            {p.title}
                          </span>
                          <span className="mt-1 block font-mono text-[11px] tracking-[0.18em] text-stone uppercase">
                            {p.summary}
                          </span>
                        </span>
                        <span
                          className={cn(
                            "flex h-11 w-11 shrink-0 items-center justify-center border transition-all duration-300",
                            open
                              ? "rotate-45 border-ember bg-ember text-bone"
                              : "border-ink/25 text-ink group-hover:border-ink",
                          )}
                          aria-hidden="true"
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>
                      <div
                        id={`panel-${p.id}`}
                        className={cn(
                          "grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <div className="overflow-hidden">
                          <p className="max-w-xl pb-8 pl-12 text-[15px] leading-relaxed text-ink/70 sm:pl-16">
                            {p.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-10 flex flex-col gap-4 border border-ink/15 bg-bone p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <p className="font-display text-xl leading-snug font-light">
                  Private hire &amp; chef’s counter — <span className="italic text-ember">by enquiry.</span>
                </p>
                <a
                  href="#contact"
                  className="inline-flex shrink-0 items-center justify-center border border-ink px-6 py-3.5 text-[12px] font-semibold tracking-[0.12em] uppercase transition-colors duration-300 hover:bg-ink hover:text-bone"
                >
                  Get in touch
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
