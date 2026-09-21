import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { clubs, provinces, Club } from "@/data/federation";
import { ClubModal } from "@/components/site/ClubModal";
import { Search, MapPin, Users, Calendar, Shield, Phone, Mail, Clock } from "lucide-react";

export const Route = createFileRoute("/clubs")({
  head: () => ({
    meta: [
      { title: "Affiliated Karate Clubs & Dojos — Rwanda Karate Federation" },
      {
        name: "description",
        content:
          "Official directory of licensed karate dojos and clubs across Kigali City, Northern, Southern, Eastern, and Western provinces of Rwanda.",
      },
    ],
  }),
  component: ClubsPage,
});

function ClubsPage() {
  const [search, setSearch] = useState("");
  const [selectedProvince, setSelectedProvince] = useState<string>("All");
  const [activeClub, setActiveClub] = useState<Club | null>(null);

  const filteredClubs = useMemo(() => {
    return clubs.filter((c) => {
      const matchSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.city.toLowerCase().includes(search.toLowerCase()) ||
        c.district.toLowerCase().includes(search.toLowerCase()) ||
        c.headCoach.toLowerCase().includes(search.toLowerCase());
      const matchProvince = selectedProvince === "All" || c.province === selectedProvince;
      return matchSearch && matchProvince;
    });
  }, [search, selectedProvince]);

  return (
    <>
      <PageHeader
        eyebrow="Dojo Network"
        title="Official Rwanda Karate Club Directory"
        description="Connect with accredited dojos across Rwanda's five provinces providing certified instruction in kata, kumite, self-defense, and youth athletic development."
      />

      <Section>
        {/* Search & Province Filter */}
        <div className="rounded-lg border border-border bg-card p-4 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[280px]">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search club name, district, or coach..."
                className="w-full rounded-sm border border-input bg-background pl-9 pr-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <select
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="rounded-sm border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="All">All Provinces (5)</option>
              {provinces.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="text-xs text-muted-foreground">
            Showing <strong className="text-foreground">{filteredClubs.length}</strong> accredited clubs
          </div>
        </div>

        {/* Club Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClubs.map((club) => (
            <div
              key={club.slug}
              className="group flex flex-col justify-between rounded-lg border border-border bg-card p-5 shadow-sm hover:border-primary transition-all hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="grid size-12 place-items-center rounded-sm bg-primary font-display text-base font-bold text-primary-foreground">
                    {club.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </div>
                  <span className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                    Affiliated
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {club.name}
                </h3>
                <p className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                  <MapPin className="size-3.5 text-gold shrink-0" />
                  {club.district}, {club.province}
                </p>

                <p className="text-xs text-muted-foreground line-clamp-2 mt-3 leading-relaxed">
                  {club.description}
                </p>

                <div className="my-4 grid grid-cols-2 gap-2 rounded border border-border bg-muted/30 p-2.5 text-xs">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Athletes</span>
                    <p className="font-display text-sm font-bold text-primary">{club.athletes} Members</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Est. Year</span>
                    <p className="font-display text-sm font-bold text-foreground">{club.founded}</p>
                  </div>
                  <div className="col-span-2 pt-1 border-t border-border/50">
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Head Coach</span>
                    <p className="font-semibold text-foreground truncate">{club.headCoach}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-border flex items-center justify-between gap-2">
                <button
                  onClick={() => setActiveClub(club)}
                  className="rounded-sm border border-input px-3 py-1.5 font-display text-xs uppercase tracking-wider text-foreground hover:bg-muted"
                >
                  View Details
                </button>
                <a
                  href={`mailto:${club.email}`}
                  className="rounded-sm bg-primary px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
                >
                  Contact Club
                </a>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <ClubModal club={activeClub} onClose={() => setActiveClub(null)} />
    </>
  );
}
