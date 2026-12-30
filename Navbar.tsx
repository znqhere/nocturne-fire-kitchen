import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "./cn";

const links = [
  { label: "Home", href: "#top" },
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const dark = !scrolled && !open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled || open
            ? "border-b border-ink/10 bg-bone/95 backdrop-blur-md"
            : "border-b border-white/10 bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Wordmark */}
          <a
            href="#top"
            className={cn(
              "group flex items-baseline gap-3 transition-colors duration-300",
              dark ? "text-bone" : "text-ink",
            )}
            aria-label="Nocturne — back to top"
          >
            <span className="font-display text-[22px] font-medium tracking-[0.22em] sm:text-2xl">
              NOCTURNE
            </span>
            <span
              className={cn(
                "hidden font-mono text-[10px] tracking-[0.28em] uppercase sm:block",
                dark ? "text-bone/60" : "text-stone",
              )}
            >
              Fire Kitchen · CPH
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Primary">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "link-sweep text-[13px] font-medium tracking-[0.08em] uppercase transition-colors duration-300",
                  dark ? "text-bone/85 hover:text-bone" : "text-ink/80 hover:text-ink",
                )}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reservations"
              className={cn(
                "group inline-flex items-center gap-1.5 border px-5 py-2.5 text-[13px] font-semibold tracking-[0.08em] uppercase transition-all duration-300",
                dark
                  ? "border-bone/40 text-bone hover:border-ember hover:bg-ember hover:text-bone"
                  : "border-ink/25 text-ink hover:border-ember hover:bg-ember hover:text-bone",
              )}
            >
              Reserve
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center border transition-colors lg:hidden",
              dark ? "border-white/25 text-bone" : "border-ink/20 text-ink",
            )}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-ink pt-[72px] transition-all duration-500 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
      >
        <nav className="flex flex-1 flex-col justify-center px-8" aria-label="Mobile">
          <ul className="space-y-1">
            {links.map((link, i) => (
              <li
                key={link.href}
                className={cn(
                  "transition-all duration-500",
                  open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                )}
                style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
              >
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline gap-4 border-b border-white/10 py-4"
                >
                  <span className="font-mono text-xs text-ember">0{i + 1}</span>
                  <span className="font-display text-4xl font-light text-bone transition-colors group-hover:text-ember">
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div
            className={cn(
              "mt-10 transition-all duration-500",
              open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
            style={{ transitionDelay: open ? "480ms" : "0ms" }}
          >
            <a
              href="#reservations"
              onClick={() => setOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 bg-ember px-6 py-4 text-sm font-semibold tracking-[0.12em] text-bone uppercase transition-colors hover:bg-ember-deep"
            >
              Reserve a table
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="mt-6 text-center font-mono text-[11px] tracking-[0.2em] text-bone/50 uppercase">
              Refshalevej 167A · Copenhagen · Demo
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}
