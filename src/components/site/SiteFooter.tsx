import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-ink text-ink-foreground">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-sm bg-primary font-display text-lg font-bold text-primary-foreground">
              RK
            </span>
            <span className="font-display text-sm tracking-wide">
              Rwanda Karate
              <br />
              Federation
            </span>
          </div>
          <p className="mt-4 text-sm text-ink-muted">
            Developing athletes, strengthening clubs and promoting karate excellence across
            Rwanda and beyond.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm tracking-widest text-gold">Federation</h4>
          <ul className="mt-4 space-y-2 text-sm text-ink-muted">
            <li><Link to="/about" className="hover:text-ink-foreground">About us</Link></li>
            <li><Link to="/karate" className="hover:text-ink-foreground">Disciplines</Link></li>
            <li><Link to="/documents" className="hover:text-ink-foreground">Documents</Link></li>
            <li><Link to="/contact" className="hover:text-ink-foreground">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm tracking-widest text-gold">Community</h4>
          <ul className="mt-4 space-y-2 text-sm text-ink-muted">
            <li><Link to="/clubs" className="hover:text-ink-foreground">Club directory</Link></li>
            <li><Link to="/athletes" className="hover:text-ink-foreground">Athletes</Link></li>
            <li><Link to="/competitions" className="hover:text-ink-foreground">Competitions</Link></li>
            <li><Link to="/rankings" className="hover:text-ink-foreground">National rankings</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm tracking-widest text-gold">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-ink-muted">
            <li className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0" /> Amahoro Stadium Complex, Remera, Kigali</li>
            <li className="flex gap-2"><Phone className="mt-0.5 size-4 shrink-0" /> +250 788 000 100</li>
            <li className="flex gap-2"><Mail className="mt-0.5 size-4 shrink-0" /> info@karate.example.rw</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Rwanda Karate Federation. Demonstration platform with sample data.</p>
          <p>Discipline · Excellence · Respect · Sportsmanship · Unity</p>
        </div>
      </div>
    </footer>
  );
}
