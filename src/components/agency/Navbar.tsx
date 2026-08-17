import { useState, useEffect, useCallback, useRef } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "How we work", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<string>("");
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Highlight the section currently under the header line
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const headerH = window.innerWidth >= 640 ? 80 : 64;
      const line = headerH + 8;
      let current = "";
      for (const l of navLinks) {
        const el = document.querySelector(l.href) as HTMLElement | null;
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top - line <= 2 && rect.bottom > line) current = l.href;
      }
      // near page bottom, always highlight the last section
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 8) {
        current = navLinks[navLinks.length - 1]!.href;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onScroll);
    // sections grow/shrink as scroll-reveals finish — recompute on layout change
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  // Escape to close + close when resizing up to desktop
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onResize = () => {
      if (window.innerWidth >= 768) close();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [isOpen, close]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || isOpen
          ? "border-b border-border/50 bg-background/80 shadow-[0_1px_24px_-12px_hsl(var(--foreground)/0.4)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      {/* Reading progress — decorative, mirrors document scroll */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-primary/40 via-primary to-primary/40 transition-opacity duration-300"
        style={{ transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
      />

      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-6"
      >
        <a
          href="#"
          onClick={close}
          className="-ml-1 flex items-center gap-2 rounded-lg px-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          <span className="font-heading text-xl font-bold uppercase tracking-tighter text-foreground">
            Aether<span className="text-primary">.</span>AI
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.label}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
                  isActive
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <span className="mx-2 h-6 w-px bg-border/70" aria-hidden="true" />
          <ThemeToggle />
          <a
            href="#contact"
            className="ml-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-[0_14px_30px_-14px_var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            Start a project
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-md border border-border/70 bg-background/60 text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu: absolutely positioned overlay — no layout shift,
          GPU-only opacity/transform animation, reduced-motion aware */}
      <div
        id="mobile-menu"
        ref={panelRef}
        inert={!isOpen ? true : undefined}
        className={`absolute inset-x-0 top-full origin-top will-change-[opacity,transform] transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none md:hidden ${
          isOpen
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-2 scale-[0.98] opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="max-h-[70vh] overflow-y-auto overscroll-contain rounded-b-lg border-b border-border/50 bg-background px-4 pb-5 pt-3 shadow-[0_16px_40px_-24px_hsl(var(--foreground)/0.5)]">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={close}
                    tabIndex={isOpen ? 0 : -1}
                    className={`flex min-h-12 items-center rounded-md px-4 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-secondary text-foreground"
                        : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#contact"
            onClick={close}
            tabIndex={isOpen ? 0 : -1}
            className="mt-3 flex min-h-12 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Start a project
          </a>
        </div>
      </div>
    </header>
  );
}
