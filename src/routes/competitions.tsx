import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { competitions, Competition } from "@/data/federation";
import { RegistrationModal } from "@/components/site/RegistrationModal";
import { DrawModal } from "@/components/site/DrawModal";
import { Calendar, MapPin, Users, Swords, Trophy, DollarSign, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/competitions")({
  head: () => ({
    meta: [
      { title: "National Competitions & Tournaments — Rwanda Karate Federation" },
      {
        name: "description",
        content:
          "Official calendar of Rwanda national karate championships, youth tournaments, provincial qualifying cups, interactive tournament draw brackets, and live results.",
      },
    ],
  }),
  component: CompetitionsPage,
});

function CompetitionsPage() {
  const [selectedCompForReg, setSelectedCompForReg] = useState<Competition | null>(null);
  const [selectedCompForDraw, setSelectedCompForDraw] = useState<Competition | null>(null);
  const [filterType, setFilterType] = useState<string>("All");

  const filteredCompetitions = filterType === "All"
    ? competitions
    : competitions.filter((c) => c.status === filterType);

  return (
    <>
      <PageHeader
        eyebrow="National Championship Circuit"
        title="Official Karate Tournaments & Championships"
        description="View upcoming national championships, register athletes online, view interactive elimination brackets, and follow live tatami scoreboards."
      />

      <Section>
        {/* Status Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4 mb-8">
          <div className="flex gap-2">
            {["All", "Registration open", "Completed"].map((status) => (
              <button
                key={status}
                onClick={() => setFilterType(status)}
                className={`rounded-sm px-4 py-2 font-display text-xs uppercase tracking-wider transition-colors ${
                  filterType === status
                    ? "bg-primary text-primary-foreground font-bold"
                    : "border border-input bg-card text-muted-foreground hover:bg-muted"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <span className="text-xs text-muted-foreground">
            Showing <strong className="text-foreground">{filteredCompetitions.length}</strong> sanctioned events
          </span>
        </div>

        {/* Competitions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCompetitions.map((comp) => (
            <div
              key={comp.slug}
              className="flex flex-col justify-between rounded-lg border border-border bg-card p-6 shadow-sm hover:border-primary transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="font-display text-xs font-bold uppercase tracking-widest text-gold">
                    {comp.type}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      comp.status === "Registration open"
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {comp.status}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-foreground">{comp.name}</h3>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{comp.summary}</p>

                <div className="mt-4 grid grid-cols-2 gap-2 rounded border border-border bg-muted/30 p-3 text-xs">
                  <div className="flex items-center gap-1.5 text-foreground">
                    <Calendar className="size-3.5 text-primary" />
                    <span>{comp.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-foreground">
                    <MapPin className="size-3.5 text-gold" />
                    <span>{comp.venue}, {comp.city}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Swords className="size-3.5 text-primary" />
                    <span>{comp.disciplines}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-foreground font-semibold">
                    <DollarSign className="size-3.5 text-emerald-600" />
                    <span>Fee: {comp.fee}</span>
                  </div>
                  <div className="col-span-2 text-[11px] text-muted-foreground border-t border-border/50 pt-1.5">
                    Registration Deadline: <strong className="text-foreground">{comp.deadline}</strong> · Max: {comp.maxAthletes} athletes
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedCompForDraw(comp)}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-input px-3 py-2 font-display text-xs uppercase tracking-wider text-foreground hover:bg-muted"
                >
                  <Trophy className="size-3.5 text-gold" /> Tournament Draw & Tatami
                </button>

                {comp.status === "Registration open" ? (
                  <button
                    onClick={() => setSelectedCompForReg(comp)}
                    className="rounded-sm bg-gold px-4 py-2 font-display text-xs font-bold uppercase tracking-widest text-gold-foreground hover:opacity-90 transition-opacity"
                  >
                    Register Online →
                  </button>
                ) : (
                  <button
                    onClick={() => setSelectedCompForDraw(comp)}
                    className="rounded-sm bg-primary px-4 py-2 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground hover:bg-primary/90"
                  >
                    View Official Results
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Online Registration Modal */}
      {selectedCompForReg && (
        <RegistrationModal
          competition={selectedCompForReg}
          onClose={() => setSelectedCompForReg(null)}
        />
      )}

      {/* Interactive Draw & Live Tatami Modal */}
      {selectedCompForDraw && (
        <DrawModal
          competitionName={selectedCompForDraw.name}
          onClose={() => setSelectedCompForDraw(null)}
        />
      )}
    </>
  );
}
