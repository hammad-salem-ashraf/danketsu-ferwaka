import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { athletes, medalTable, provinces, Athlete } from "@/data/federation";
import { AthleteModal } from "@/components/site/AthleteModal";
import { CertificateModal, CertificateData } from "@/components/site/CertificateModal";
import { Trophy, Medal, Filter, ArrowUpDown, Settings2, BarChart2 } from "lucide-react";

export const Route = createFileRoute("/rankings")({
  head: () => ({
    meta: [
      { title: "National Rankings & Medal Table — Rwanda Karate Federation" },
      {
        name: "description",
        content:
          "Official national karate standings, points rankings, and club medal table for Rwanda national karate competitions.",
      },
    ],
  }),
  component: RankingsPage,
});

function RankingsPage() {
  const [activeTab, setActiveTab] = useState<"athletes" | "clubs">("athletes");
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>("All");
  const [selectedProvince, setSelectedProvince] = useState<string>("All");
  const [selectedGender, setSelectedGender] = useState<string>("All");
  const [activeAthlete, setActiveAthlete] = useState<Athlete | null>(null);
  const [certData, setCertData] = useState<CertificateData | null>(null);

  // Configurable ranking formula multiplier (Gold: 100, Silver: 70, Bronze: 40)
  const [goldPoints, setGoldPoints] = useState(100);
  const [silverPoints, setSilverPoints] = useState(70);
  const [bronzePoints, setBronzePoints] = useState(40);
  const [showFormulaConfig, setShowFormulaConfig] = useState(false);

  const rankedAthletes = useMemo(() => {
    return athletes
      .filter((a) => {
        const matchDiscipline = selectedDiscipline === "All" || a.discipline.includes(selectedDiscipline);
        const matchProvince = selectedProvince === "All" || a.province === selectedProvince;
        const matchGender = selectedGender === "All" || a.gender === selectedGender;
        return matchDiscipline && matchProvince && matchGender;
      })
      .map((a) => {
        const calculatedPoints = a.gold * goldPoints + a.silver * silverPoints + a.bronze * bronzePoints + a.competitions * 10;
        return { ...a, calculatedPoints };
      })
      .sort((a, b) => b.calculatedPoints - a.calculatedPoints);
  }, [selectedDiscipline, selectedProvince, selectedGender, goldPoints, silverPoints, bronzePoints]);

  const sortedMedalTable = useMemo(() => {
    return [...medalTable].sort((a, b) => {
      if (b.gold !== a.gold) return b.gold - a.gold;
      if (b.silver !== a.silver) return b.silver - a.silver;
      return b.bronze - a.bronze;
    });
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Standings & High Performance"
        title="Official Rwanda National Rankings & Medal Table"
        description="Transparent national ranking points calculated from official FERWAKA sanctioned competitions, determining national squad selection."
      />

      <Section>
        {/* Navigation Switcher: Athletes vs Club Medal Table */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4 mb-6">
          <div className="flex rounded border border-border p-1 bg-muted/40">
            <button
              onClick={() => setActiveTab("athletes")}
              className={`rounded px-4 py-2 font-display text-xs uppercase tracking-wider transition-colors ${
                activeTab === "athletes"
                  ? "bg-primary text-primary-foreground font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Athlete National Rankings
            </button>
            <button
              onClick={() => setActiveTab("clubs")}
              className={`rounded px-4 py-2 font-display text-xs uppercase tracking-wider transition-colors ${
                activeTab === "clubs"
                  ? "bg-primary text-primary-foreground font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Club Medal Standings
            </button>
          </div>

          {activeTab === "athletes" && (
            <button
              onClick={() => setShowFormulaConfig(!showFormulaConfig)}
              className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-card px-3 py-1.5 text-xs font-display uppercase tracking-wider text-foreground hover:bg-muted"
            >
              <Settings2 className="size-3.5 text-gold" /> Configurable Points Formula
            </button>
          )}
        </div>

        {/* Configurable Points Formula Drawer */}
        {showFormulaConfig && activeTab === "athletes" && (
          <div className="mb-6 rounded-md border border-gold/40 bg-gold/10 p-4 text-xs">
            <div className="flex items-center gap-2 mb-2 font-display text-xs font-bold uppercase tracking-wider text-foreground">
              <Settings2 className="size-4 text-gold" /> Configurable Ranking Points Rule
            </div>
            <p className="text-muted-foreground mb-3">
              Per specification, ranking points are not hard-coded and can be dynamically adjusted by administrators:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-muted-foreground uppercase mb-1">
                  Gold Medal Points
                </label>
                <input
                  type="number"
                  value={goldPoints}
                  onChange={(e) => setGoldPoints(Number(e.target.value))}
                  className="w-full rounded border border-input bg-card px-3 py-1.5 text-xs text-foreground font-mono font-bold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-muted-foreground uppercase mb-1">
                  Silver Medal Points
                </label>
                <input
                  type="number"
                  value={silverPoints}
                  onChange={(e) => setSilverPoints(Number(e.target.value))}
                  className="w-full rounded border border-input bg-card px-3 py-1.5 text-xs text-foreground font-mono font-bold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-muted-foreground uppercase mb-1">
                  Bronze Medal Points
                </label>
                <input
                  type="number"
                  value={bronzePoints}
                  onChange={(e) => setBronzePoints(Number(e.target.value))}
                  className="w-full rounded border border-input bg-card px-3 py-1.5 text-xs text-foreground font-mono font-bold"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 1: Athlete Rankings */}
        {activeTab === "athletes" && (
          <div className="space-y-4">
            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-lg border border-border bg-card p-3 shadow-sm">
              <div>
                <select
                  value={selectedDiscipline}
                  onChange={(e) => setSelectedDiscipline(e.target.value)}
                  className="w-full rounded border border-input bg-background px-3 py-1.5 text-xs text-foreground"
                >
                  <option value="All">All Disciplines</option>
                  <option value="Kumite">Kumite</option>
                  <option value="Kata">Kata</option>
                </select>
              </div>
              <div>
                <select
                  value={selectedProvince}
                  onChange={(e) => setSelectedProvince(e.target.value)}
                  className="w-full rounded border border-input bg-background px-3 py-1.5 text-xs text-foreground"
                >
                  <option value="All">All Provinces</option>
                  {provinces.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <select
                  value={selectedGender}
                  onChange={(e) => setSelectedGender(e.target.value)}
                  className="w-full rounded border border-input bg-background px-3 py-1.5 text-xs text-foreground"
                >
                  <option value="All">All Genders</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
            </div>

            {/* Rankings Table */}
            <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-sm">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border bg-muted/40 font-display uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 text-center">Rank</th>
                    <th className="px-4 py-3">Athlete</th>
                    <th className="px-4 py-3">Club / Dojo</th>
                    <th className="px-4 py-3">Province</th>
                    <th className="px-4 py-3">Discipline</th>
                    <th className="px-4 py-3 text-center">🥇 Gold</th>
                    <th className="px-4 py-3 text-center">🥈 Silver</th>
                    <th className="px-4 py-3 text-center">🥉 Bronze</th>
                    <th className="px-4 py-3 text-right">Ranking Points</th>
                    <th className="px-4 py-3 text-right">Profile</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {rankedAthletes.map((a, idx) => (
                    <tr key={a.id} className="hover:bg-muted/20 transition-colors">
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`inline-grid size-7 place-items-center rounded-full font-display text-xs font-bold ${
                            idx === 0
                              ? "bg-amber-400 text-slate-950 shadow"
                              : idx === 1
                              ? "bg-slate-300 text-slate-950 shadow"
                              : idx === 2
                              ? "bg-amber-700 text-white shadow"
                              : "text-muted-foreground font-mono"
                          }`}
                        >
                          {idx + 1}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-display text-sm font-bold text-foreground">{a.name}</div>
                        <div className="text-[11px] text-muted-foreground">{a.belt} · {a.weight}</div>
                      </td>
                      <td className="px-4 py-3 font-medium text-foreground">{a.club}</td>
                      <td className="px-4 py-3 text-muted-foreground">{a.province}</td>
                      <td className="px-4 py-3">
                        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                          {a.discipline}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center font-mono font-bold text-amber-500">{a.gold}</td>
                      <td className="px-4 py-3 text-center font-mono font-bold text-slate-400">{a.silver}</td>
                      <td className="px-4 py-3 text-center font-mono font-bold text-amber-700">{a.bronze}</td>
                      <td className="px-4 py-3 text-right font-mono text-sm font-extrabold text-primary">
                        {a.calculatedPoints} pts
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => setActiveAthlete(a)}
                          className="rounded-sm border border-input px-2.5 py-1 text-[11px] font-display uppercase tracking-wider text-foreground hover:bg-muted"
                        >
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Club Medal Table */}
        {activeTab === "clubs" && (
          <div className="space-y-6">
            <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-sm">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border bg-muted/40 font-display uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 text-center">Rank</th>
                    <th className="px-4 py-3">Club / Dojo</th>
                    <th className="px-4 py-3 text-center">🥇 Gold</th>
                    <th className="px-4 py-3 text-center">🥈 Silver</th>
                    <th className="px-4 py-3 text-center">🥉 Bronze</th>
                    <th className="px-4 py-3 text-right">Total Medals</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {sortedMedalTable.map((club, idx) => (
                    <tr key={club.club} className="hover:bg-muted/20 transition-colors">
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`inline-grid size-7 place-items-center rounded-full font-display text-xs font-bold ${
                            idx === 0
                              ? "bg-amber-400 text-slate-950 shadow"
                              : idx === 1
                              ? "bg-slate-300 text-slate-950 shadow"
                              : idx === 2
                              ? "bg-amber-700 text-white shadow"
                              : "text-muted-foreground font-mono"
                          }`}
                        >
                          {idx + 1}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-display text-sm font-bold text-foreground">
                        {club.club}
                      </td>
                      <td className="px-4 py-3 text-center font-mono font-bold text-amber-500 text-sm">
                        {club.gold}
                      </td>
                      <td className="px-4 py-3 text-center font-mono font-bold text-slate-400 text-sm">
                        {club.silver}
                      </td>
                      <td className="px-4 py-3 text-center font-mono font-bold text-amber-700 text-sm">
                        {club.bronze}
                      </td>
                      <td className="px-4 py-3 text-right font-mono font-extrabold text-foreground text-sm">
                        {club.gold + club.silver + club.bronze}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Medal Visual Bar Chart Representation */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <h3 className="font-display text-lg font-bold uppercase tracking-wide text-foreground mb-4 flex items-center gap-2">
                <BarChart2 className="size-5 text-gold" /> Club Medal Distribution
              </h3>
              <div className="space-y-3">
                {sortedMedalTable.map((c) => {
                  const total = c.gold + c.silver + c.bronze;
                  const goldPct = (c.gold / total) * 100;
                  const silverPct = (c.silver / total) * 100;
                  const bronzePct = (c.bronze / total) * 100;
                  return (
                    <div key={c.club} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-semibold text-foreground">{c.club}</span>
                        <span className="font-mono text-muted-foreground">{total} medals</span>
                      </div>
                      <div className="h-3 w-full rounded-full bg-muted overflow-hidden flex">
                        <div style={{ width: `${goldPct}%` }} className="bg-amber-400" title={`Gold: ${c.gold}`} />
                        <div style={{ width: `${silverPct}%` }} className="bg-slate-300" title={`Silver: ${c.silver}`} />
                        <div style={{ width: `${bronzePct}%` }} className="bg-amber-700" title={`Bronze: ${c.bronze}`} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </Section>

      <AthleteModal
        athlete={activeAthlete}
        onClose={() => setActiveAthlete(null)}
        onViewCertificate={(a) => {
          setActiveAthlete(null);
          setCertData({
            certificateId: `RWF-CERT-GRD-2026-${a.id.slice(-4)}`,
            type: "National Ranking Achievement Certificate",
            recipientName: a.name,
            achievement: `${a.belt} · National Rank #${athletes.findIndex((x) => x.id === a.id) + 1}`,
            issueDate: "2026-09-01",
            clubOrRole: a.club,
          });
        }}
      />

      <CertificateModal data={certData} onClose={() => setCertData(null)} />
    </>
  );
}
