import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { athletes, clubs, provinces, Athlete, Province } from "@/data/federation";
import { AthleteModal } from "@/components/site/AthleteModal";
import { CertificateModal, CertificateData } from "@/components/site/CertificateModal";
import { Search, Filter, Medal, Trophy, ArrowUpDown, Shield, UserPlus } from "lucide-react";

export const Route = createFileRoute("/athletes")({
  head: () => ({
    meta: [
      { title: "National Athlete Directory — Rwanda Karate Federation" },
      {
        name: "description",
        content:
          "Official directory of registered Rwandan karate athletes across all provinces. Search profiles, belt ranks, competition medals, and national ranking points.",
      },
    ],
  }),
  component: AthletesPage,
});

function AthletesPage() {
  const [search, setSearch] = useState("");
  const [selectedProvince, setSelectedProvince] = useState<string>("All");
  const [selectedGender, setSelectedGender] = useState<string>("All");
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>("All");
  const [selectedBelt, setSelectedBelt] = useState<string>("All");
  const [activeAthlete, setActiveAthlete] = useState<Athlete | null>(null);
  const [certData, setCertData] = useState<CertificateData | null>(null);

  const filteredAthletes = useMemo(() => {
    return athletes.filter((a) => {
      const matchSearch =
        a.name.toLowerCase().includes(search.toLowerCase()) ||
        a.club.toLowerCase().includes(search.toLowerCase()) ||
        a.id.toLowerCase().includes(search.toLowerCase());
      const matchProvince = selectedProvince === "All" || a.province === selectedProvince;
      const matchGender = selectedGender === "All" || a.gender === selectedGender;
      const matchDiscipline = selectedDiscipline === "All" || a.discipline.includes(selectedDiscipline);
      const matchBelt = selectedBelt === "All" || a.belt.includes(selectedBelt);
      return matchSearch && matchProvince && matchGender && matchDiscipline && matchBelt;
    });
  }, [search, selectedProvince, selectedGender, selectedDiscipline, selectedBelt]);

  const handleViewCert = (athlete: Athlete) => {
    setActiveAthlete(null);
    setCertData({
      certificateId: `RWF-CERT-GRD-2026-${athlete.id.slice(-4)}`,
      type: "National Belt Grading & Dan Certificate",
      recipientName: athlete.name,
      achievement: athlete.belt,
      issueDate: "2026-03-15",
      clubOrRole: `${athlete.club} (${athlete.province})`,
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="Athletes & Competitors"
        title="Official Rwanda Karate Athlete Directory"
        description="Explore profiles, rankings, competitive statistics, and federation belt accreditations for registered athletes nationwide."
      >
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to="/join"
            className="inline-flex items-center gap-2 rounded-sm bg-gold px-4 py-2 font-display text-xs font-bold uppercase tracking-widest text-gold-foreground hover:opacity-90"
          >
            <UserPlus className="size-4" /> Register New Athlete
          </Link>
          <Link
            to="/rankings"
            className="inline-flex items-center gap-2 rounded-sm border border-white/30 px-4 py-2 font-display text-xs font-bold uppercase tracking-widest text-white hover:bg-white/10"
          >
            <Trophy className="size-4 text-gold" /> View National Rankings
          </Link>
        </div>
      </PageHeader>

      <Section>
        {/* Search & Filter Toolbar */}
        <div className="rounded-lg border border-border bg-card p-4 shadow-sm mb-6 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Search Input */}
            <div className="relative lg:col-span-2">
              <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search athlete name, club, or ID..."
                className="w-full rounded-sm border border-input bg-background pl-9 pr-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              >
              </input>
            </div>

            {/* Province Filter */}
            <div>
              <select
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
                className="w-full rounded-sm border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="All">All Provinces</option>
                {provinces.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            {/* Gender Filter */}
            <div>
              <select
                value={selectedGender}
                onChange={(e) => setSelectedGender(e.target.value)}
                className="w-full rounded-sm border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="All">All Genders</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            {/* Belt Filter */}
            <div>
              <select
                value={selectedBelt}
                onChange={(e) => setSelectedBelt(e.target.value)}
                className="w-full rounded-sm border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="All">All Belt Ranks</option>
                <option value="Black">Black Belt (Dan)</option>
                <option value="Brown">Brown Belt</option>
                <option value="Blue">Blue Belt</option>
                <option value="Green">Green Belt</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border">
            <span>
              Showing <strong className="text-foreground">{filteredAthletes.length}</strong> registered athletes
            </span>
            {(search || selectedProvince !== "All" || selectedGender !== "All" || selectedBelt !== "All") && (
              <button
                onClick={() => {
                  setSearch("");
                  setSelectedProvince("All");
                  setSelectedGender("All");
                  setSelectedBelt("All");
                }}
                className="text-primary hover:underline font-medium"
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>

        {/* Athletes Table View */}
        <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-muted/40 font-display uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Athlete</th>
                <th className="px-4 py-3">Federation ID</th>
                <th className="px-4 py-3">Club / Dojo</th>
                <th className="px-4 py-3">Province</th>
                <th className="px-4 py-3">Discipline</th>
                <th className="px-4 py-3">Belt Grade</th>
                <th className="px-4 py-3 text-center">Medals (G/S/B)</th>
                <th className="px-4 py-3 text-right">Points</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredAthletes.map((a) => (
                <tr key={a.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-display text-sm font-semibold text-foreground">{a.name}</div>
                    <div className="text-[11px] text-muted-foreground">{a.ageCategory} · {a.gender}</div>
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] text-primary font-semibold">{a.id}</td>
                  <td className="px-4 py-3 text-foreground font-medium">{a.club}</td>
                  <td className="px-4 py-3 text-muted-foreground">{a.province}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                      {a.discipline}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-gold">{a.belt}</td>
                  <td className="px-4 py-3 text-center font-mono text-[11px]">
                    <span className="text-amber-500 font-bold">{a.gold}</span> /{" "}
                    <span className="text-slate-400 font-bold">{a.silver}</span> /{" "}
                    <span className="text-amber-700 font-bold">{a.bronze}</span>
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-bold text-foreground">{a.points}</td>
                  <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                    <button
                      onClick={() => setActiveAthlete(a)}
                      className="rounded-sm border border-input px-2.5 py-1 text-[11px] font-display uppercase tracking-wider text-foreground hover:bg-muted"
                    >
                      Profile
                    </button>
                    <button
                      onClick={() => handleViewCert(a)}
                      className="rounded-sm bg-gold/15 border border-gold/40 px-2.5 py-1 text-[11px] font-display uppercase tracking-wider text-gold-foreground hover:bg-gold/30"
                    >
                      Cert
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Modals */}
      <AthleteModal
        athlete={activeAthlete}
        onClose={() => setActiveAthlete(null)}
        onViewCertificate={handleViewCert}
      />

      <CertificateModal data={certData} onClose={() => setCertData(null)} />
    </>
  );
}
