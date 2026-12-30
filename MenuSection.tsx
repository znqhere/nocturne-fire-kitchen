import { useMemo, useState } from "react";
import { Flame, Leaf } from "lucide-react";
import { menuItems, type MenuCategory } from "./content";
import Reveal from "./Reveal";
import { cn } from "./cn";

type Filter = MenuCategory | "all";

const filters: { id: Filter; label: string; note: string }[] = [
  { id: "all", label: "Full Menu", note: "Everything" },
  { id: "starters", label: "Starters", note: "To begin" },
  { id: "mains", label: "Mains", note: "From the hearth" },
  { id: "desserts", label: "Desserts", note: "To finish" },
  { id: "beverages", label: "Beverages", note: "Pours & spritz" },
];

export default function MenuSection() {
  const [active, setActive] = useState<Filter>("all");

  const visible = useMemo(
    () => (active === "all" ? menuItems : menuItems.filter((i) => i.category === active)),
    [active],
  );

  return (
    <section id="menu" className="bg-parchment">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36 xl:px-16">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/12 pb-8">
            <div>
              <p className="font-mono text-[11px] tracking-[0.3em] text-ember uppercase">
                02 — The Menu
              </p>
              <h2 className="mt-4 font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl">
                Seasonal, <span className="italic text-ember">by the fire.</span>
              </h2>
            </div>
            <div className="max-w-xs text-sm leading-relaxed text-ink/60">
              <p>
                The menu below is a representative example. It changes with the
                market — prices in DKK, service included.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Filter tabs */}
        <Reveal delay={100}>
          <div
            className="mt-10 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Menu categories"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active === f.id}
                onClick={() => setActive(f.id)}
                className={cn(
                  "group shrink-0 border px-5 py-3 text-left transition-all duration-300",
                  active === f.id
                    ? "border-ink bg-ink text-bone"
                    : "border-ink/20 bg-transparent text-ink hover:border-ink/50",
                )}
              >
                <span className="block text-[13px] font-semibold tracking-[0.1em] uppercase">
                  {f.label}
                </span>
                <span
                  className={cn(
                    "mt-0.5 block font-mono text-[10px] tracking-[0.16em] uppercase",
                    active === f.id ? "text-bone/60" : "text-stone",
                  )}
                >
                  {f.note}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* Menu list */}
        <div className="mt-12 grid gap-x-16 gap-y-2 lg:grid-cols-2" key={active}>
          {visible.map((item, idx) => (
            <article
              key={item.id}
              className="menu-item-in group border-b border-ink/10 py-6"
              style={{ animationDelay: `${idx * 45}ms` }}
            >
              <div className="flex items-baseline">
                <h3 className="font-display text-xl font-normal tracking-tight text-ink transition-colors group-hover:text-ember sm:text-2xl">
                  {item.name}
                </h3>
                <span className="leader" aria-hidden="true" />
                <p className="shrink-0 font-display text-lg text-ink/80 tabular-nums">
                  {item.price}
                  <span className="ml-1 font-mono text-[10px] tracking-[0.14em] text-stone uppercase">
                    DKK
                  </span>
                </p>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <p className="max-w-md text-sm leading-relaxed text-ink/60">
                  {item.description}
                </p>
              </div>
              {(item.signature || item.tags?.length) && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.signature && (
                    <span className="inline-flex items-center gap-1.5 bg-ember px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.14em] text-bone uppercase">
                      <Flame className="h-3 w-3" />
                      Signature
                    </span>
                  )}
                  {item.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 border border-ink/20 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-ink/70 uppercase"
                    >
                      {tag.toLowerCase().includes("vegetarian") || tag.toLowerCase().includes("vegan") ? (
                        <Leaf className="h-3 w-3" />
                      ) : null}
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Tasting menu note */}
        <Reveal delay={150}>
          <div className="mt-14 grid gap-8 border border-ink/15 bg-bone p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.28em] text-ember uppercase">
                The Nocturne Tasting
              </p>
              <h3 className="mt-3 font-display text-3xl leading-tight font-light tracking-tight sm:text-4xl">
                Seven courses from the hearth, <span className="italic">1,250 DKK.</span>
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/65">
                A fixed journey through the evening’s fire — vegetables, fish,
                meat and dessert, with optional wine pairing. Vegetarian tasting
                available with 24 hours’ notice. Please mention allergies when
                reserving.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <a
                href="#reservations"
                className="inline-flex items-center justify-center gap-2 border border-ink bg-ink px-7 py-4 text-[13px] font-semibold tracking-[0.12em] text-bone uppercase transition-colors duration-300 hover:bg-ember hover:border-ember"
              >
                Book the tasting
              </a>
              <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-stone uppercase">
                Wine pairing +650 DKK · Zero-proof +350 DKK
              </p>
            </div>
          </div>
        </Reveal>

        <p className="mt-8 text-center font-mono text-[11px] tracking-[0.16em] text-stone uppercase">
          Menu shown is illustrative for this demo · Allergies: please inform us when booking
        </p>
      </div>
    </section>
  );
}
