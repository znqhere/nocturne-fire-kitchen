import { ArrowUp } from "lucide-react";
import { openingHours } from "./content";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const nav = [
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Signature Dishes", href: "#signatures" },
  { label: "Gallery", href: "#gallery" },
  { label: "Experience", href: "#experience" },
  { label: "Reservations", href: "#reservations" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { label: "Instagram (demo link)", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "Facebook (demo link)", href: "https://facebook.com", Icon: FacebookIcon },
  { label: "Twitter / X (demo link)", href: "https://x.com", Icon: XIcon },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-bone">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-8 sm:px-8 lg:px-12 xl:px-16">
        {/* Top row */}
        <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-3xl font-medium tracking-[0.22em]">NOCTURNE</p>
            <p className="mt-2 font-mono text-[10px] tracking-[0.28em] text-bone/50 uppercase">
              Fire Kitchen · Copenhagen · Est. 2019
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-bone/60">
              Cooked by fire. Guided by season. A small dining room on
              Refshaleøen serving modern Nordic wood-fire cooking.
            </p>
            <div className="mt-7 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center border border-white/20 text-bone/80 transition-colors duration-300 hover:border-ember hover:bg-ember hover:text-bone"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav className="lg:col-span-3" aria-label="Footer">
            <p className="font-mono text-[11px] tracking-[0.24em] text-ember uppercase">Explore</p>
            <ul className="mt-5 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-sweep text-sm text-bone/75 transition-colors hover:text-bone"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className="font-mono text-[11px] tracking-[0.24em] text-ember uppercase">Hours</p>
            <ul className="mt-5 space-y-2.5 text-sm text-bone/75">
              {openingHours.map((h) => (
                <li key={h.days}>
                  <span className="block text-bone/50">{h.days}</span>
                  <span className="tabular-nums">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-[11px] tracking-[0.24em] text-ember uppercase">Contact</p>
            <address className="mt-5 space-y-2.5 text-sm leading-relaxed text-bone/75 not-italic">
              <p>
                Refshalevej 167A
                <span className="block">1432 Copenhagen K</span>
              </p>
              <p>
                <a href="tel:+4532540000" className="transition-colors hover:text-bone">
                  +45 32 54 00 00
                </a>
              </p>
              <p>
                <a href="mailto:table@nocturne-demo.dk" className="transition-colors hover:text-bone">
                  table@nocturne-demo.dk
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col items-center justify-between gap-5 pt-7 sm:flex-row">
          <p className="text-center font-mono text-[11px] tracking-[0.14em] text-bone/45 uppercase sm:text-left">
            © {new Date().getFullYear()} Nocturne — Fictional demo restaurant. All details illustrative.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-bone/60 uppercase transition-colors hover:text-bone"
            aria-label="Back to top"
          >
            Back to top
            <span className="flex h-9 w-9 items-center justify-center border border-white/20 transition-colors group-hover:border-ember group-hover:bg-ember">
              <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>

        <p className="mt-6 border-t border-white/8 pt-5 text-center font-mono text-[10px] leading-relaxed tracking-[0.12em] text-bone/35 uppercase sm:text-left">
          Demo website · Fictional restaurant, address, phone &amp; email · Photography via Pexels
        </p>
      </div>
    </footer>
  );
}
