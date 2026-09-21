import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { disciplines } from "@/data/federation";
import { Swords, Shield, Info, ArrowRight, X } from "lucide-react";
import heroImg from "@/assets/hero-kumite.jpg";
import kataImg from "@/assets/kata.jpg";
import youthImg from "@/assets/youth.jpg";

export const Route = createFileRoute("/karate")({
  head: () => ({
    meta: [
      { title: "Karate Disciplines & Categories — Rwanda Karate Federation" },
      {
        name: "description",
        content:
          "Explore the official Olympic and traditional karate disciplines governed by FERWAKA: Kumite, Kata, Youth, Cadet, Junior, Senior, and Para-Karate.",
      },
    ],
  }),
  component: KarateDisciplinesPage,
});

function KarateDisciplinesPage() {
  const [selectedDiscipline, setSelectedDiscipline] = useState<(typeof disciplines)[0] | null>(null);

  const getImageForDiscipline = (slug: string) => {
    if (slug === "kumite" || slug === "senior-karate" || slug === "cadet-karate") return heroImg;
    if (slug === "kata" || slug === "traditional-karate") return kataImg;
    return youthImg;
  };

  return (
    <>
      <PageHeader
        eyebrow="Disciplines & Pathways"
        title="Official Karate Disciplines Recognized in Rwanda"
        description="From formal kata demonstration to Olympic-style kumite sparring, discover the standardized rulesets and age divisions governed by FERWAKA."
      />

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {disciplines.map((d) => (
            <div
              key={d.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-md border border-border bg-card shadow-sm hover:border-primary transition-all hover:shadow-md"
            >
              <div className="relative h-48 overflow-hidden bg-ink">
                <img
                  src={getImageForDiscipline(d.slug)}
                  alt={d.name}
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-105 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                <span className="absolute bottom-3 left-3 font-display text-lg font-bold uppercase tracking-wider text-white">
                  {d.name}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground leading-relaxed">{d.summary}</p>
                  <div className="rounded bg-muted/40 p-2.5 text-[11px] space-y-1">
                    <p className="text-foreground">
                      <span className="font-semibold text-primary">Rules:</span> {d.rules}
                    </p>
                    <p className="text-foreground">
                      <span className="font-semibold text-gold">Categories:</span> {d.categories}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border flex justify-between items-center">
                  <button
                    onClick={() => setSelectedDiscipline(d)}
                    className="inline-flex items-center gap-1 font-display text-xs uppercase tracking-widest text-primary hover:text-primary/80 font-bold"
                  >
                    Learn More <Info className="size-3.5" />
                  </button>
                  <Link
                    to="/competitions"
                    className="font-display text-[11px] uppercase tracking-wider text-muted-foreground hover:text-foreground"
                  >
                    View Events →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Discipline Detail Modal */}
      {selectedDiscipline && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-lg bg-card border border-border p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-border pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Swords className="size-5 text-primary" />
                <h3 className="font-display text-xl font-bold uppercase tracking-wider text-foreground">
                  {selectedDiscipline.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedDiscipline(null)}
                className="rounded-sm p-1.5 text-muted-foreground hover:bg-muted"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <p className="text-sm text-foreground font-medium leading-relaxed">
                {selectedDiscipline.summary}
              </p>

              <div className="rounded border border-border bg-muted/30 p-3 space-y-2">
                <div>
                  <span className="font-display uppercase tracking-wider font-bold text-primary">
                    Competition Rules & Judging
                  </span>
                  <p className="text-muted-foreground mt-0.5">{selectedDiscipline.rules}</p>
                </div>
                <div className="border-t border-border pt-2">
                  <span className="font-display uppercase tracking-wider font-bold text-gold">
                    Eligible Divisions
                  </span>
                  <p className="text-muted-foreground mt-0.5">{selectedDiscipline.categories}</p>
                </div>
              </div>

              <div className="rounded border border-border bg-card p-3">
                <span className="font-display uppercase tracking-wider font-bold text-foreground">
                  Equipment Requirements
                </span>
                <p className="text-muted-foreground mt-1">
                  WKF-approved white gi, red/blue belts (aka/ao), hand protectors, shin/instep guards, and mouthguard.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2 border-t border-border pt-4">
              <Link
                to="/competitions"
                onClick={() => setSelectedDiscipline(null)}
                className="rounded-sm bg-primary px-4 py-2 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground hover:bg-primary/90"
              >
                Find Competitions
              </Link>
              <button
                onClick={() => setSelectedDiscipline(null)}
                className="rounded-sm border border-input px-4 py-2 text-xs font-display uppercase tracking-widest text-foreground hover:bg-muted"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
