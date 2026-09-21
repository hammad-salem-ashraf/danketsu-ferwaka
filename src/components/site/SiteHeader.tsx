import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/karate", label: "Karate" },
  { to: "/athletes", label: "Athletes" },
  { to: "/clubs", label: "Clubs" },
  { to: "/coaches", label: "Coaches" },
  { to: "/officials", label: "Officials" },
  { to: "/competitions", label: "Competitions" },
  { to: "/rankings", label: "Rankings" },
  { to: "/news", label: "News" },
  { to: "/media", label: "Media" },
  { to: "/documents", label: "Documents" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ink text-ink-foreground shadow-lg">
      <div className="border-b border-white/10">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="grid size-10 place-items-center rounded-sm bg-primary font-display text-lg font-bold text-primary-foreground">
              RK
            </span>
            <span className="leading-tight">
              <span className="block font-display text-base font-semibold tracking-wide">
                Rwanda Karate Federation
              </span>
              <span className="block text-[11px] tracking-[0.2em] text-ink-muted uppercase">
                Discipline · Excellence · Unity
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="hidden rounded-sm border border-white/25 px-4 py-2 font-display text-xs tracking-widest uppercase transition-colors hover:bg-white/10 sm:inline-flex"
            >
              Login
            </Link>
            <Link
              to="/join"
              className="hidden rounded-sm bg-gold px-4 py-2 font-display text-xs tracking-widest text-gold-foreground uppercase transition-opacity hover:opacity-90 sm:inline-flex"
            >
              Register
            </Link>
            <button
              type="button"
              aria-label="Toggle navigation"
              className="grid size-10 place-items-center rounded-sm border border-white/20 lg:hidden"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </div>

      <nav className="hidden border-b border-white/10 bg-ink lg:block">
        <div className="container-page flex flex-wrap items-center gap-1">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-gold border-gold" }}
              className="border-b-2 border-transparent px-3 py-3 font-display text-[13px] tracking-widest uppercase transition-colors hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      {open && (
        <nav className="border-b border-white/10 bg-ink lg:hidden">
          <div className="container-page grid grid-cols-2 gap-1 py-3">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-gold" }}
                className="py-2 font-display text-sm tracking-widest uppercase"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="py-2 font-display text-sm tracking-widest uppercase"
            >
              Login
            </Link>
            <Link
              to="/join"
              onClick={() => setOpen(false)}
              className="py-2 font-display text-sm tracking-widest text-gold uppercase"
            >
              Register
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
