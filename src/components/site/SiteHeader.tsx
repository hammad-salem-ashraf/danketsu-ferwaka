import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Globe, Shield } from "lucide-react";
import { useI18n, Language } from "@/lib/i18n";

const nav = [
  { to: "/", labelKey: "nav.home", defaultLabel: "Home" },
  { to: "/about", labelKey: "nav.about", defaultLabel: "About" },
  { to: "/karate", labelKey: "nav.karate", defaultLabel: "Karate" },
  { to: "/athletes", labelKey: "nav.athletes", defaultLabel: "Athletes" },
  { to: "/clubs", labelKey: "nav.clubs", defaultLabel: "Clubs" },
  { to: "/coaches", labelKey: "nav.coaches", defaultLabel: "Coaches" },
  { to: "/officials", labelKey: "nav.officials", defaultLabel: "Officials" },
  { to: "/competitions", labelKey: "nav.competitions", defaultLabel: "Competitions" },
  { to: "/rankings", labelKey: "nav.rankings", defaultLabel: "Rankings" },
  { to: "/grading", labelKey: "nav.grading", defaultLabel: "Grading" },
  { to: "/news", labelKey: "nav.news", defaultLabel: "News" },
  { to: "/media", labelKey: "nav.media", defaultLabel: "Media" },
  { to: "/documents", labelKey: "nav.documents", defaultLabel: "Documents" },
  { to: "/contact", labelKey: "nav.contact", defaultLabel: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useI18n();

  return (
    <header className="sticky top-0 z-50 bg-ink text-ink-foreground shadow-lg">
      <div className="border-b border-white/10">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="grid size-10 place-items-center rounded-sm bg-primary font-display text-lg font-bold text-primary-foreground shadow-sm">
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
            {/* Language Switcher Selector */}
            <div className="flex items-center rounded-sm border border-white/20 bg-white/5 p-0.5 text-xs font-display">
              <Globe className="size-3.5 mx-1.5 text-gold" />
              {(["en", "fr", "rw"] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-2 py-1 rounded-sm uppercase tracking-wider transition-colors ${
                    lang === l ? "bg-primary text-white font-bold" : "text-white/70 hover:text-white"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Portal & Dashboard Quick Links */}
            <Link
              to="/federation"
              className="hidden lg:inline-flex items-center gap-1.5 rounded-sm border border-gold/40 bg-gold/10 px-3 py-1.5 font-display text-xs tracking-widest uppercase text-gold hover:bg-gold/20 transition-colors"
            >
              <Shield className="size-3.5" /> Portal
            </Link>

            <Link
              to="/login"
              className="hidden rounded-sm border border-white/25 px-3 py-1.5 font-display text-xs tracking-widest uppercase transition-colors hover:bg-white/10 sm:inline-flex"
            >
              {t("nav.login", "Login")}
            </Link>
            <Link
              to="/join"
              className="hidden rounded-sm bg-gold px-3.5 py-1.5 font-display text-xs tracking-widest text-gold-foreground uppercase transition-opacity hover:opacity-90 sm:inline-flex"
            >
              {t("nav.register", "Register")}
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

      <nav className="hidden border-b border-white/10 bg-ink lg:block overflow-x-auto">
        <div className="container-page flex items-center gap-1 whitespace-nowrap">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-gold border-gold" }}
              className="border-b-2 border-transparent px-2.5 py-2.5 font-display text-[12px] tracking-widest uppercase transition-colors hover:text-gold"
            >
              {t(item.labelKey, item.defaultLabel)}
            </Link>
          ))}
        </div>
      </nav>

      {open && (
        <nav className="border-b border-white/10 bg-ink lg:hidden max-h-[80vh] overflow-y-auto">
          <div className="container-page grid grid-cols-2 gap-2 py-4">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-gold font-bold" }}
                className="py-1.5 font-display text-sm tracking-widest uppercase"
              >
                {t(item.labelKey, item.defaultLabel)}
              </Link>
            ))}
            <div className="col-span-2 pt-2 border-t border-white/10 flex gap-2">
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="flex-1 text-center rounded-sm border border-white/25 py-2 font-display text-xs tracking-widest uppercase"
              >
                {t("nav.login", "Login")}
              </Link>
              <Link
                to="/join"
                onClick={() => setOpen(false)}
                className="flex-1 text-center rounded-sm bg-gold py-2 font-display text-xs tracking-widest text-gold-foreground uppercase font-semibold"
              >
                {t("nav.register", "Register")}
              </Link>
            </div>
            <Link
              to="/federation"
              onClick={() => setOpen(false)}
              className="col-span-2 text-center rounded-sm border border-gold/40 bg-gold/10 py-2 font-display text-xs tracking-widest uppercase text-gold"
            >
              Go to Management Dashboard
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
