import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { officials, Official } from "@/data/federation";
import { CertificateModal, CertificateData } from "@/components/site/CertificateModal";
import { ShieldCheck, UserCheck, AlertTriangle, Scale, Award } from "lucide-react";

export const Route = createFileRoute("/officials")({
  head: () => ({
    meta: [
      { title: "Referees & Technical Officials — Rwanda Karate Federation" },
      {
        name: "description",
        content:
          "Official database of certified WKF and National referees, judges, and technical delegates presiding over tatamis across Rwanda.",
      },
    ],
  }),
  component: OfficialsPage,
});

function OfficialsPage() {
  const [certData, setCertData] = useState<CertificateData | null>(null);

  const handleViewCert = (off: Official) => {
    setCertData({
      certificateId: off.license,
      type: "Official Tatami Referee & Technical Official License",
      recipientName: off.name,
      achievement: off.category,
      issueDate: "2026-02-01",
      clubOrRole: "FERWAKA National Refereeing Commission",
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="Arbitration & Integrity"
        title="National Register of Referees & Technical Officials"
        description="Preserving impartiality, rules consistency, and competitor safety across all tatamis through WKF-standardized referee certification."
      />

      <Section>
        <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-muted/40 font-display uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Official Name</th>
                <th className="px-4 py-3">Category / Role</th>
                <th className="px-4 py-3">License Number</th>
                <th className="px-4 py-3">Experience</th>
                <th className="px-4 py-3">Certification Expiry</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Credentials</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {officials.map((o) => (
                <tr key={o.license} className="hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-display text-sm font-semibold text-foreground">{o.name}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary">
                      {o.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] text-foreground font-semibold">
                    {o.license}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{o.experience} Years Active</td>
                  <td className="px-4 py-3 font-mono text-muted-foreground">{o.expiry}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        o.status === "Active"
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                          : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                      }`}
                    >
                      {o.status === "Active" ? <UserCheck className="size-3" /> : <AlertTriangle className="size-3" />}
                      {o.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleViewCert(o)}
                      className="rounded-sm border border-input bg-background px-3 py-1 text-[11px] font-display uppercase tracking-wider text-foreground hover:bg-muted"
                    >
                      License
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
