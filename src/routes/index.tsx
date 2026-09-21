import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, MapPin, Medal, Trophy, Users } from "lucide-react";
import heroImg from "@/assets/hero-kumite.jpg";
import kataImg from "@/assets/kata.jpg";
import youthImg from "@/assets/youth.jpg";
import medalsImg from "@/assets/medals.jpg";
import { Section } from "@/components/site/Section";
import {
  athletes,
  clubs,
  competitions,
  disciplines,
  news,
  results,
  stats,
} from "@/data/federation";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rwanda Karate Federation — National Karate Home" },
      {
        name: "description",
        content:
          "Official home of the Rwanda Karate Federation: national competitions, club directory, athlete rankings, grading and karate news.",
      },
      { property: "og:title", content: "Rwanda Karate Federation — National Karate Home" },
      {
        property: "og:description",
        content:
          "Developing athletes, strengthening clubs and promoting karate excellence across Rwanda and beyond.",
      },
    ],
  }),
  component: Index,
});

const dateFmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

function Index() {
  const upcoming = competitions.filter((c) => c.status !== "Completed").slice(0, 3);
  const topAthletes = [...athletes].sort((a, b) => b.points - a.points);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img
          src={heroImg}
          alt="Karate athlete performing a kumite kick"
          width={1920}
          height={1088}
          className="absolute inset-0 size-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="container-page relative py-24 md:py-32">
          <p className="eyebrow">Rwanda Karate Federation</p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-tight font-bold md:text-6xl">
            Building Rwanda's next generation of karate champions
          </h1>
          <p className="mt-6 max-w-xl text-base text-ink-muted md:text-lg">
            Developing athletes, strengthening clubs and promoting karate excellence across
            Rwanda and beyond.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/join"
              className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3 font-display text-sm tracking-widest text-gold-foreground uppercase transition-opacity hover:opacity-90"
            >
              Join karate <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/competitions"
              className="inline-flex items-center gap-2 rounded-sm border border-white/30 px-6 py-3 font-display text-sm tracking-widest uppercase transition-colors hover:bg-white/10"
            >
              Upcoming competitions
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="border-b border-border bg-card">
        <div className="container-page grid grid-cols-2 divide-border md:grid-cols-4 md:divide-x">
          {stats.map((s) => (
            <div key={s.label} className="px-2 py-8 text-center">
              <p className="font-display text-4xl font-bold text-primary">
                {s.value}
                {s.suffix}
              </p>
              <p className="mt-1 text-xs tracking-widest text-muted-foreground uppercase">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* About */}
      <Section eyebrow="Who we are" title="The national home of karate in Rwanda">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
            <p>
              The Rwanda Karate Federation governs the practice and competition of karate
              nationwide. We affiliate clubs, license coaches and officials, run the national
              competition calendar and select the athletes who represent Rwanda abroad.
            </p>
            <p>
              Our work spans grassroots school programmes, provincial development, technical
              education for coaches and referees, belt grading standards and sports integrity.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 font-display text-sm tracking-widest text-primary uppercase"
            >
              More about the federation <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Users, title: "Clubs & members", text: "Affiliation, membership and club support nationwide." },
              { icon: Trophy, title: "Competitions", text: "Provincial, national and international events each season." },
              { icon: Medal, title: "Rankings & grading", text: "Transparent ranking points and belt examinations." },
              { icon: CalendarDays, title: "Education", text: "Coach and referee courses throughout the year." },
            ].map((c) => (
              <div key={c.title} className="surface-card p-5">
                <c.icon className="size-6 text-primary" />
                <h3 className="mt-3 text-sm font-semibold">{c.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground normal-case">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Disciplines */}
      <div className="bg-secondary">
        <Section
          eyebrow="Disciplines"
          title="Karate for every age and ability"
          description="From children's classes to elite senior kumite, the federation oversees eight competition streams."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {disciplines.slice(0, 4).map((d, i) => (
              <article key={d.slug} className="surface-card overflow-hidden">
                <img
                  src={[kataImg, youthImg, medalsImg, kataImg][i]}
                  alt={d.name}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-40 w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="text-sm font-semibold">{d.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground normal-case">{d.summary}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <Link
              to="/karate"
              className="inline-flex items-center gap-2 font-display text-sm tracking-widest text-primary uppercase"
            >
              All disciplines <ArrowRight className="size-4" />
            </Link>
          </div>
        </Section>
      </div>

      {/* Competitions */}
      <Section eyebrow="Calendar" title="Upcoming competitions">
        <div className="grid gap-4 md:grid-cols-3">
          {upcoming.map((c) => (
            <article key={c.slug} className="surface-card flex flex-col p-6">
              <span className="w-fit rounded-sm bg-primary/10 px-2 py-1 font-display text-[11px] tracking-widest text-primary uppercase">
                {c.type}
              </span>
              <h3 className="mt-4 text-base font-semibold">{c.name}</h3>
              <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <CalendarDays className="size-4" /> {dateFmt(c.date)}
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="size-4" /> {c.venue}, {c.city}
              </p>
              <Link
                to="/competitions"
                className="mt-5 inline-flex items-center gap-2 font-display text-xs tracking-widest text-primary uppercase"
              >
                Details & registration <ArrowRight className="size-4" />
              </Link>
            </article>
          ))}
        </div>
      </Section>

      {/* Results + rankings */}
      <div className="bg-ink text-ink-foreground">
        <div className="container-page grid gap-12 py-16 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Latest results</p>
            <h2 className="mt-2 text-2xl font-bold">Recent podiums</h2>
            <ul className="mt-6 divide-y divide-white/10">
              {results.map((r) => (
                <li key={r.category} className="py-4">
                  <p className="font-display text-sm tracking-wide text-gold">{r.category}</p>
                  <p className="mt-1 text-xs text-ink-muted">{r.competition}</p>
                  <p className="mt-2 text-sm">
                    🥇 {r.gold} · 🥈 {r.silver} · 🥉 {r.bronze}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">National rankings</p>
            <h2 className="mt-2 text-2xl font-bold">Top ranked athletes</h2>
            <table className="mt-6 w-full text-sm">
              <thead>
                <tr className="text-left text-xs tracking-widest text-ink-muted uppercase">
                  <th className="py-2">#</th>
                  <th className="py-2">Athlete</th>
                  <th className="py-2">Club</th>
                  <th className="py-2 text-right">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {topAthletes.slice(0, 6).map((a, i) => (
                  <tr key={a.id}>
                    <td className="py-3 font-display text-gold">{i + 1}</td>
                    <td className="py-3">{a.name}</td>
                    <td className="py-3 text-ink-muted">{a.club}</td>
                    <td className="py-3 text-right font-semibold">{a.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Link
              to="/rankings"
              className="mt-6 inline-flex items-center gap-2 font-display text-sm tracking-widest text-gold uppercase"
            >
              Full rankings <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Featured athletes */}
      <Section eyebrow="Athletes" title="Featured national athletes">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topAthletes.slice(0, 4).map((a) => (
            <Link
              key={a.id}
              to="/athletes"
              className="surface-card p-6 hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="font-display text-xs tracking-widest text-muted-foreground">
                {a.id}
              </p>
              <h3 className="mt-2 text-base font-semibold">{a.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground normal-case">
                {a.club} · {a.discipline}
              </p>
              <p className="mt-4 font-display text-2xl font-bold text-primary">{a.points}</p>
              <p className="text-xs tracking-widest text-muted-foreground uppercase">
                ranking points
              </p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Clubs */}
      <div className="bg-secondary">
        <Section eyebrow="Clubs" title="Affiliated clubs across the country">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {clubs.slice(0, 4).map((c) => (
              <div key={c.slug} className="surface-card p-5">
                <h3 className="text-sm font-semibold">{c.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground normal-case">
                  {c.district}, {c.province}
                </p>
                <p className="mt-3 text-xs tracking-widest text-muted-foreground uppercase">
                  {c.athletes} athletes
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link
              to="/clubs"
              className="inline-flex items-center gap-2 font-display text-sm tracking-widest text-primary uppercase"
            >
              Browse the club directory <ArrowRight className="size-4" />
            </Link>
          </div>
        </Section>
      </div>

      {/* News */}
      <Section eyebrow="Newsroom" title="Latest news">
        <div className="grid gap-6 md:grid-cols-3">
          {news.slice(0, 3).map((n) => (
            <article key={n.slug} className="surface-card overflow-hidden">
              <div className="p-6">
                <p className="eyebrow">{n.category}</p>
                <h3 className="mt-2 text-base font-semibold">{n.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground normal-case">{n.excerpt}</p>
                <Link
                  to="/news/$slug"
                  params={{ slug: n.slug }}
                  className="mt-4 inline-flex items-center gap-2 font-display text-xs tracking-widest text-primary uppercase"
                >
                  Read article <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Gallery strip */}
      <div className="container-page grid grid-cols-2 gap-3 md:grid-cols-4">
        {[kataImg, youthImg, medalsImg, heroImg].map((src, i) => (
          <img
            key={i}
            src={src}
            alt="Karate in Rwanda"
            loading="lazy"
            className="h-44 w-full rounded-sm object-cover"
          />
        ))}
      </div>

      {/* CTA */}
      <Section>
        <div className="grid gap-6 rounded-sm bg-primary p-10 text-primary-foreground md:grid-cols-[2fr_1fr] md:items-center">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Start your karate journey</h2>
            <p className="mt-3 max-w-xl text-sm normal-case opacity-90">
              Register as an athlete, affiliate your club or apply for coach and referee
              certification with the federation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link
              to="/join"
              className="rounded-sm bg-gold px-6 py-3 font-display text-sm tracking-widest text-gold-foreground uppercase"
            >
              Register now
            </Link>
            <Link
              to="/contact"
              className="rounded-sm border border-white/40 px-6 py-3 font-display text-sm tracking-widest uppercase"
            >
              Contact us
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
