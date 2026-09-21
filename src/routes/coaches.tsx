import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { coaches, Coach } from "@/data/federation";
import { CertificateModal, CertificateData } from "@/components/site/CertificateModal";
import { Award, ShieldCheck, Mail, Calendar, UserCheck, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/coaches")({
  head: () => ({
    meta: [
      { title: "Certified Coaches — Rwanda Karate Federation" },
      {
        name: "description",
        content:
          "Official national register of certified coaches, technical mentors, and national team trainers licensed by FERWAKA.",
      },
    ],
  }),
  component: CoachesPage,
});

function CoachesPage() {
  const [selectedLevel, setSelectedLevel] = useState<string>("All");
  const [certData, setCertData] = useState<CertificateData | null>(null);

  const filteredCoaches = selectedLevel === "All"
    ? coaches
    : coaches.filter((c) => c.level === selectedLevel);

  const handleViewCert = (coach: Coach) => {
    setCertData({
      certificateId: `RWF-COA-LIC-2026-${Math.floor(100 + Math.random() * 900)}`,
      type: "Official Coach Accreditation & Technical License",
      recipientName: coach.name,
      achievement: `${coach.level} Certified Karate Coach (${coach.specialization})`,
      issueDate: "2026-01-10",
      clubOrRole: coach.club,
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="Technical Staff"
        title="National Register of Certified Karate Coaches"
        description="FERWAKA standardizes coaching methodologies through rigorous Level 1 to International Dan certifications, ensuring athlete safety, biomechanical precision, and ethical mentorship."
      />

      <Section>
        {/* Level Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {["All", "International", "National", "Level 3", "Level 2", "Level 1"].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`rounded-sm px-3 py-1.5 font-display text-xs uppercase tracking-wider transition-colors ${
                  selectedLevel === lvl
                    ? "bg-primary text-primary-foreground font-bold"
                    : "border border-input bg-card text-muted-foreground hover:bg-muted"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="text-xs text-muted-foreground">
            Total Certified: <strong className="text-foreground">{filteredCoaches.length} coaches</strong>
          </div>
        </div>

        {/* Coaches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCoaches.map((coach) => (
            <div
              key={coach.name}
              className="flex flex-col justify-between rounded-lg border border-border bg-card p-5 shadow-sm hover:border-gold transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="grid size-12 place-items-center rounded-full bg-ink text-gold font-display text-base font-bold shadow-sm">
                    {coach.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      coach.status === "Active"
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                        : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                    }`}
                  >
                    {coach.status === "Active" ? <UserCheck className="size-3" /> : <AlertTriangle className="size-3" />}
                    {coach.status}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-foreground">{coach.name}</h3>
                <p className="text-xs text-primary font-semibold mt-0.5">{coach.club}</p>

                <div className="mt-4 space-y-2 rounded border border-border bg-muted/30 p-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Qualification Level:</span>
                    <span className="font-bold text-foreground">{coach.level}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Specialization:</span>
                    <span className="font-semibold text-gold">{coach.specialization}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Coaching Experience:</span>
                    <span className="font-medium text-foreground">{coach.experience} Years</span>
                  </div>
                  <div className="flex justify-between border-t border-border/50 pt-1.5">
                    <span className="text-muted-foreground">License Expiry:</span>
                    <span className="font-mono text-muted-foreground">{coach.certificationExpiry}</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-border flex items-center justify-between gap-2">
                <a
                  href={`mailto:${coach.email}`}
                  className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
                >
                  <Mail className="size-3.5" /> Contact
                </a>
                <button
                  onClick={() => handleViewCert(coach)}
                  className="rounded-sm bg-primary px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
                >
                  View License
                </button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <CertificateModal data={certData} onClose={() => setCertData(null)} />
    </>
  );
}
