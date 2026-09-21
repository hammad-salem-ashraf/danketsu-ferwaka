import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { Shield, Target, Compass, Award, Users, CheckCircle2, ChevronRight } from "lucide-react";
import youthImg from "@/assets/youth.jpg";
import kataImg from "@/assets/kata.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Rwanda Karate Federation (FERWAKA)" },
      {
        name: "description",
        content:
          "Official profile of the Rwanda Karate Federation: mission, vision, national governance, affiliations, and strategic objectives for Rwandan martial arts.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const objectives = [
    "Broaden karate grassroots participation across all 30 districts and 5 provinces of Rwanda.",
    "Cultivate a sustainable high-performance pathway feeding national teams for African and World championships.",
    "Standardize coaching and refereeing credentials in full compliance with World Karate Federation (WKF) norms.",
    "Embed school-based youth karate programs fostering self-defense, respect, and academic discipline.",
    "Uphold sports integrity through stringent anti-doping and safeguarding protocols.",
  ];

  const leaders = [
    { name: "Theoneste Kayitare", role: "Federation President", bio: "WKF certified international referee and sports administrator with 20+ years devoted to Rwandan athletics." },
    { name: "Claudine Uwase", role: "Vice President — Technical & Development", bio: "Former national kata champion leading grassroots expansion and women in sports programs." },
    { name: "Jean Bosco Habimana", role: "National Technical Director", bio: "International master coach overseeing the national senior and cadet squads." },
    { name: "Dr. Yvonne Kamikazi", role: "Chief Medical Commission", bio: "Sports medicine specialist advising on athlete welfare, conditioning, and tatami safety." },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Who We Are"
        title="Governing and Promoting Karate Excellence Across Rwanda"
        description="The Rwanda Karate Federation (FERWAKA) is the official national governing body recognized by the Ministry of Sports and the Rwanda National Olympic and Sports Committee (RNOSC)."
      />

      {/* Mission & Vision */}
      <Section className="bg-card border-b border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="rounded-md border border-border bg-background p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <Target className="size-6 text-primary" />
                <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-foreground">
                  Our Mission
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                To foster, regulate, and elevate karate as a transformative discipline throughout Rwanda,
                empowering athletes from grassroots dojos to international podiums while instilling core values of
                honor, courage, and integrity.
              </p>
            </div>

            <div className="rounded-md border border-border bg-background p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <Compass className="size-6 text-gold" />
                <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-foreground">
                  Our Vision
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                To stand as one of Africa's leading national martial arts federations, celebrated for athlete
                excellence, institutional transparency, and widespread community participation in youth karate.
              </p>
            </div>
          </div>

          <div className="relative rounded-lg overflow-hidden border border-border shadow-lg">
            <img
              src={youthImg}
              alt="Youth athletes bowing at karate dojo"
              className="w-full h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent p-6 flex flex-col justify-end">
              <span className="font-display text-xs font-bold uppercase tracking-widest text-gold">
                Grassroots Inclusivity
              </span>
              <p className="text-white font-display text-lg font-semibold mt-1">
                Active programs across schools and community centres in all five Rwandan provinces.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Core Values */}
      <Section title="Our Foundational Values" eyebrow="The Karate Spirit">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center">
          {[
            { title: "Discipline", desc: "Rigorous daily training and mental resilience." },
            { title: "Excellence", desc: "Pursuing mastery in kata and kumite precision." },
            { title: "Respect", desc: "Honoring instructors, opponents, and judges." },
            { title: "Sportsmanship", desc: "Gracious in victory, dignified in defeat." },
            { title: "Unity", desc: "One karate family across all clubs and regions." },
            { title: "Championship", desc: "Inspiring national pride on world tatamis." },
          ].map((v) => (
            <div key={v.title} className="rounded-sm border border-border bg-card p-4 hover:border-primary transition-colors">
              <Award className="size-6 text-gold mx-auto mb-2" />
              <h3 className="font-display text-base font-bold uppercase tracking-wider text-foreground">
                {v.title}
              </h3>
              <p className="text-[11px] text-muted-foreground mt-1 leading-snug">{v.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Strategic Objectives */}
      <Section className="bg-muted/30 border-y border-border" title="Strategic Objectives 2026–2030" eyebrow="Roadmap to Gold">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-3">
            {objectives.map((obj, i) => (
              <div key={i} className="flex items-start gap-3 rounded-md bg-card p-4 border border-border">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 font-mono text-xs font-bold text-primary">
                  {i + 1}
                </span>
                <p className="text-xs leading-relaxed text-foreground font-medium">{obj}</p>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <h3 className="font-display text-xl font-bold uppercase tracking-wide text-foreground mb-3">
              International Affiliations
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              FERWAKA is in full standing with continental and global regulatory sports entities:
            </p>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2 text-foreground font-semibold">
                <CheckCircle2 className="size-4 text-emerald-600" /> World Karate Federation (WKF)
              </li>
              <li className="flex items-center gap-2 text-foreground font-semibold">
                <CheckCircle2 className="size-4 text-emerald-600" /> Union of African Karate Federations (UFAK)
              </li>
              <li className="flex items-center gap-2 text-foreground font-semibold">
                <CheckCircle2 className="size-4 text-emerald-600" /> Rwanda National Olympic & Sports Committee (RNOSC)
              </li>
              <li className="flex items-center gap-2 text-foreground font-semibold">
                <CheckCircle2 className="size-4 text-emerald-600" /> Ministry of Sports, Republic of Rwanda
              </li>
            </ul>
            <div className="mt-6 pt-4 border-t border-border">
              <Link
                to="/join"
                className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-widest text-primary hover:text-primary/80"
              >
                Join our affiliated club network <ChevronRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Leadership Board */}
      <Section title="Executive Leadership" eyebrow="Federation Governance">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {leaders.map((l) => (
            <div key={l.name} className="rounded-md border border-border bg-card p-5 shadow-sm hover:border-gold transition-colors">
              <div className="grid size-12 place-items-center rounded-full bg-ink text-gold font-display text-base font-bold mb-3">
                {l.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
              </div>
              <h3 className="font-display text-lg font-bold text-foreground">{l.name}</h3>
              <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">{l.role}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{l.bio}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
