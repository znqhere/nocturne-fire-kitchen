import { Mail, MapPin, Phone } from "lucide-react";
import { openingHours } from "./content";
import Reveal from "./Reveal";

export default function Location() {
  return (
    <section id="contact" className="bg-parchment">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36 xl:px-16">
        <Reveal>
          <div className="border-b border-ink/12 pb-8">
            <p className="font-mono text-[11px] tracking-[0.3em] text-ember uppercase">
              07 — Find Us
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl">
              On the harbour, <span className="italic text-ember">in the quiet.</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Stylised demo map */}
          <Reveal className="lg:col-span-7">
            <div className="relative overflow-hidden border border-ink/15 bg-bone">
              <div className="relative aspect-[16/10] w-full">
                {/* Abstract harbour map */}
                <svg
                  viewBox="0 0 800 500"
                  className="absolute inset-0 h-full w-full"
                  role="img"
                  aria-label="Stylised demo map showing the fictional restaurant location on Refshaleøen, Copenhagen"
                >
                  <rect width="800" height="500" fill="#E9E1D1" />
                  {/* Water */}
                  <path d="M0 340 C 150 320, 260 360, 420 340 S 700 300, 800 330 L 800 500 L 0 500 Z" fill="#C9D2C9" />
                  <path d="M0 340 C 150 320, 260 360, 420 340 S 700 300, 800 330" fill="none" stroke="#8A8175" strokeWidth="1.5" strokeDasharray="6 6" />
                  {/* Land mass */}
                  <path d="M0 0 L 800 0 L 800 330 C 700 300, 580 340, 420 340 C 260 360, 150 320, 0 340 Z" fill="#F2EDE3" />
                  {/* Streets */}
                  <g stroke="#DDD2BD" strokeWidth="14" strokeLinecap="round">
                    <line x1="80" y1="60" x2="720" y2="60" />
                    <line x1="80" y1="150" x2="720" y2="150" />
                    <line x1="80" y1="240" x2="720" y2="240" />
                    <line x1="180" y1="0" x2="180" y2="330" />
                    <line x1="420" y1="0" x2="420" y2="340" />
                    <line x1="620" y1="0" x2="620" y2="320" />
                  </g>
                  <g stroke="#8A8175" strokeWidth="1" strokeDasharray="4 5">
                    <line x1="80" y1="60" x2="720" y2="60" />
                    <line x1="80" y1="150" x2="720" y2="150" />
                    <line x1="80" y1="240" x2="720" y2="240" />
                    <line x1="180" y1="0" x2="180" y2="330" />
                    <line x1="420" y1="0" x2="420" y2="340" />
                    <line x1="620" y1="0" x2="620" y2="320" />
                  </g>
                  {/* Harbour label */}
                  <text x="400" y="430" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="13" letterSpacing="4" fill="#5A5348">
                    COPENHAGEN HARBOUR
                  </text>
                  <text x="300" y="200" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="3" fill="#8A8175">
                    REFSHALEØEN
                  </text>
                  {/* Pin */}
                  <g transform="translate(420,240)">
                    <circle r="34" fill="#C05A2E" opacity="0.18" />
                    <circle r="20" fill="#C05A2E" opacity="0.25" />
                    <path d="M0 8 C -10 -4, -10 -18, 0 -18 C 10 -18, 10 -4, 0 8 Z" fill="#C05A2E" />
                    <circle cy="-10" r="4" fill="#F2EDE3" />
                  </g>
                </svg>

                <div className="absolute top-4 left-4 bg-ink px-3 py-2 font-mono text-[10px] tracking-[0.2em] text-bone uppercase">
                  Demo map — not to scale
                </div>
                <div className="absolute right-4 bottom-4 max-w-[240px] bg-bone/95 p-4 shadow-lg backdrop-blur-sm">
                  <p className="flex items-start gap-2 text-sm font-medium">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
                    Refshalevej 167A
                    <br />
                  </p>
                  <p className="mt-1 pl-6 text-sm text-ink/65">
                    1432 Copenhagen K
                    <span className="mt-1 block font-mono text-[10px] tracking-[0.14em] text-stone uppercase">
                      Fictional demo address
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact details */}
          <div className="lg:col-span-5">
            <Reveal delay={100}>
              <div className="space-y-8">
                <div>
                  <h3 className="font-mono text-[11px] tracking-[0.24em] text-ember uppercase">
                    Address
                  </h3>
                  <address className="mt-3 font-display text-2xl leading-snug font-light not-italic">
                    Refshalevej 167A
                    <span className="block text-ink/60">1432 Copenhagen K, Denmark</span>
                  </address>
                  <p className="mt-2 text-sm text-ink/60">
                    Five minutes from Kongens Nytorv by harbour bus. Bicycle
                    parking at the door.
                  </p>
                </div>

                <div className="border-t border-ink/12 pt-7">
                  <h3 className="font-mono text-[11px] tracking-[0.24em] text-ember uppercase">
                    Opening hours
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {openingHours.map((h) => (
                      <li key={h.days} className="flex items-baseline justify-between gap-4 text-[15px]">
                        <span className="text-ink/70">{h.days}</span>
                        <span className="leader" aria-hidden="true" />
                        <span className="font-medium tabular-nums">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-ink/12 pt-7">
                  <h3 className="font-mono text-[11px] tracking-[0.24em] text-ember uppercase">
                    Contact
                  </h3>
                  <ul className="mt-4 space-y-3 text-[15px]">
                    <li>
                      <a
                        href="tel:+4532540000"
                        className="group inline-flex items-center gap-3 text-ink/80 transition-colors hover:text-ember"
                      >
                        <Phone className="h-4 w-4 text-ember" aria-hidden="true" />
                        +45 32 54 00 00
                        <span className="font-mono text-[10px] tracking-[0.14em] text-stone uppercase">(demo)</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="mailto:table@nocturne-demo.dk"
                        className="group inline-flex items-center gap-3 text-ink/80 transition-colors hover:text-ember"
                      >
                        <Mail className="h-4 w-4 text-ember" aria-hidden="true" />
                        table@nocturne-demo.dk
                        <span className="font-mono text-[10px] tracking-[0.14em] text-stone uppercase">(demo)</span>
                      </a>
                    </li>
                  </ul>
                  <a
                    href="#reservations"
                    className="mt-7 inline-flex items-center justify-center bg-ink px-7 py-4 text-[13px] font-semibold tracking-[0.12em] text-bone uppercase transition-colors duration-300 hover:bg-ember"
                  >
                    Reserve a table
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
