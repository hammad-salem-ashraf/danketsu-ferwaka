import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { beltLevels } from "@/data/federation";
import { CertificateModal, CertificateData } from "@/components/site/CertificateModal";
import { Award, Shield, CheckCircle2, Calendar, MapPin, Printer, Search } from "lucide-react";

export const Route = createFileRoute("/grading")({
  head: () => ({
    meta: [
      { title: "National Belt Grading & Dan Examinations — FERWAKA" },
      {
        name: "description",
        content:
          "Official belt examination schedule, syllabus criteria from 9th Kyu to 8th Dan, and instant verifiable certificate generator.",
      },
    ],
  }),
  component: GradingPage,
});

interface GradingRecord {
  id: string;
  athleteName: string;
  club: string;
  examDate: string;
  venue: string;
  previousBelt: string;
  awardedBelt: string;
  examiner: string;
  result: "Passed" | "Pending" | "Failed";
  certificateId: string;
}

const sampleGradings: GradingRecord[] = [
  {
    id: "GRD-101",
    athleteName: "Eric Mugabo",
    club: "Kigali Shotokan Dojo",
    examDate: "2026-03-15",
    venue: "BK Arena",
    previousBelt: "Black 1st Dan",
    awardedBelt: "Black 2nd Dan (Nidan)",
    examiner: "Sensei Theoneste Kayitare (7th Dan)",
    result: "Passed",
    certificateId: "RWF-CERT-DAN-2026-0001",
  },
  {
    id: "GRD-102",
    athleteName: "Diane Uwimana",
    club: "Amahoro Karate Club",
    examDate: "2026-03-15",
    venue: "BK Arena",
    previousBelt: "Brown Belt (1st Kyu)",
    awardedBelt: "Black 1st Dan (Shodan)",
    examiner: "Sensei Jean Bosco Habimana (6th Dan)",
    result: "Passed",
    certificateId: "RWF-CERT-DAN-2026-0002",
  },
  {
    id: "GRD-103",
    athleteName: "Olivier Nkurunziza",
    club: "Musanze Karate Academy",
    examDate: "2026-05-10",
    venue: "Musanze Dojo",
    previousBelt: "Purple Belt (3rd Kyu)",
    awardedBelt: "Brown Belt (2nd Kyu)",
    examiner: "Sensei Alphonse Nsengimana (4th Dan)",
    result: "Passed",
    certificateId: "RWF-CERT-KYU-2026-0045",
  },
  {
    id: "GRD-104",
    athleteName: "Aline Mutesi",
    club: "Rubavu Seibukan",
    examDate: "2026-06-20",
    venue: "Rubavu Sports Centre",
    previousBelt: "Green Belt (6th Kyu)",
    awardedBelt: "Blue Belt (5th Kyu)",
    examiner: "Sensei Solange Ingabire (3rd Dan)",
    result: "Passed",
    certificateId: "RWF-CERT-KYU-2026-0088",
  },
  {
    id: "GRD-105",
    athleteName: "Gloria Byiringiro",
    club: "Nyamagabe Dojo",
    examDate: "2026-07-12",
    venue: "Nyamagabe Dojo",
    previousBelt: "Orange Belt (7th Kyu)",
    awardedBelt: "Green Belt (6th Kyu)",
    examiner: "Sensei Immaculee Mukamana (3rd Dan)",
    result: "Passed",
    certificateId: "RWF-CERT-KYU-2026-0112",
  },
];

function GradingPage() {
  const [certData, setCertData] = useState<CertificateData | null>(null);
  const [search, setSearch] = useState("");

  const filteredGradings = sampleGradings.filter(
    (g) =>
      g.athleteName.toLowerCase().includes(search.toLowerCase()) ||
      g.club.toLowerCase().includes(search.toLowerCase()) ||
      g.awardedBelt.toLowerCase().includes(search.toLowerCase())
  );

  const viewCert = (g: GradingRecord) => {
    setCertData({
      certificateId: g.certificateId,
      type: "Official National Belt Grading & Dan Certificate",
      recipientName: g.athleteName,
      achievement: g.awardedBelt,
      issueDate: g.examDate,
      clubOrRole: `${g.club} · Examiner: ${g.examiner}`,
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="Progression & Dan Ranks"
        title="Belt Grading Examinations & Verifiable Certificates"
        description="Standardized Kyu and Dan examinations held under the auspices of the FERWAKA National Technical Board. Every certified grade is issued with a verifiable national certificate."
      />

      {/* Belt Hierarchy Overview */}
      <Section title="Standard Kyu & Dan Belt Progression" eyebrow="The Path to Mastery">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 text-center">
          {[
            { name: "White Belt", rank: "9th Kyu", color: "bg-white text-slate-900 border-slate-300" },
            { name: "Yellow Belt", rank: "8th Kyu", color: "bg-yellow-300 text-slate-950 border-yellow-400" },
            { name: "Orange Belt", rank: "7th Kyu", color: "bg-orange-400 text-white border-orange-500" },
            { name: "Green Belt", rank: "6th Kyu", color: "bg-emerald-600 text-white border-emerald-700" },
            { name: "Blue Belt", rank: "5th-4th Kyu", color: "bg-blue-600 text-white border-blue-700" },
            { name: "Purple Belt", rank: "3rd Kyu", color: "bg-purple-600 text-white border-purple-700" },
            { name: "Brown Belt", rank: "2nd-1st Kyu", color: "bg-amber-800 text-white border-amber-900" },
            { name: "Black Belt", rank: "1st-8th Dan", color: "bg-slate-950 text-gold border-gold" },
          ].map((b) => (
            <div key={b.name} className="rounded-md border border-border bg-card p-3 shadow-sm flex flex-col justify-between">
              <div className={`mx-auto mb-2 h-4 w-12 rounded-sm border ${b.color}`} />
              <p className="font-display text-xs font-bold uppercase tracking-wider text-foreground">{b.name}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{b.rank}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Examinations & Certificate Records */}
      <Section className="bg-muted/30 border-t border-border" title="Official Belt Examination Records" eyebrow="Certified Results">
        <div className="rounded-lg border border-border bg-card p-4 shadow-sm mb-6 flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search candidate name, club, or belt..."
              className="w-full rounded-sm border border-input bg-background pl-9 pr-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <span className="text-xs text-muted-foreground">
            {filteredGradings.length} examination records found
          </span>
        </div>

        <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-muted/40 font-display uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Candidate</th>
                <th className="px-4 py-3">Club</th>
                <th className="px-4 py-3">Exam Date & Venue</th>
                <th className="px-4 py-3">Previous Belt</th>
                <th className="px-4 py-3">Awarded Belt</th>
                <th className="px-4 py-3">Chief Examiner</th>
                <th className="px-4 py-3">Result</th>
                <th className="px-4 py-3 text-right">Official Certificate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredGradings.map((g) => (
                <tr key={g.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-display text-sm font-bold text-foreground">{g.athleteName}</div>
                    <div className="font-mono text-[10px] text-muted-foreground">{g.certificateId}</div>
                  </td>
                  <td className="px-4 py-3 text-foreground font-medium">{g.club}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    <div>{g.examDate}</div>
                    <div className="text-[10px]">{g.venue}</div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{g.previousBelt}</td>
                  <td className="px-4 py-3 font-semibold text-gold">{g.awardedBelt}</td>
                  <td className="px-4 py-3 text-muted-foreground">{g.examiner}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                      <CheckCircle2 className="size-3" /> {g.result}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => viewCert(g)}
                      className="inline-flex items-center gap-1 rounded-sm bg-primary px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
                    >
                      <Printer className="size-3.5" /> View / Print
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <CertificateModal data={certData} onClose={() => setCertData(null)} />
    </>
  );
}
