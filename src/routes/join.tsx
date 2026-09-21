import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { clubs, provinces, beltLevels } from "@/data/federation";
import { CertificateModal, CertificateData } from "@/components/site/CertificateModal";
import { UserPlus, CheckCircle2, Shield, Printer, Upload, FileText } from "lucide-react";

export const Route = createFileRoute("/join")({
  head: () => ({
    meta: [
      { title: "National Athlete Registration — FERWAKA" },
      {
        name: "description",
        content:
          "Register officially as an accredited karateka under the Rwanda Karate Federation. Receive your permanent digital Athlete ID and national license.",
      },
    ],
  }),
  component: JoinRegistrationPage,
});

function JoinRegistrationPage() {
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [certData, setCertData] = useState<CertificateData | null>(null);

  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    dob: "2002-05-14",
    gender: "Male",
    nationalId: "1 2002 8 0012345 0 12",
    phone: "+250 788 000 000",
    email: "",
    province: "Kigali City",
    district: "Gasabo",
    club: clubs[0]?.name || "Kigali Shotokan Dojo",
    coach: clubs[0]?.headCoach || "Sensei Emmanuel Habimana",
    emergencyName: "",
    emergencyPhone: "",
    medicalNotes: "No known cardiovascular issues; fully cleared for sparring.",
    discipline: "Kumite",
    weightCategory: "-75 kg",
    beltLevel: "Brown Belt (1st Kyu)",
    agreed: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const generatedId = `RWF-KRT-2026-${randomNum}`;
    setSubmittedId(generatedId);
  };

  const generateLicenseCert = () => {
    if (!submittedId) return;
    setCertData({
      certificateId: submittedId,
      type: "Official Athlete Affiliation & Sports License",
      recipientName: `${formData.firstName} ${formData.lastName}`.trim(),
      achievement: `${formData.beltLevel} (${formData.discipline} Specialist)`,
      issueDate: new Date().toISOString().split("T")[0] || "2026-03-21",
      clubOrRole: `${formData.club} · ${formData.province}`,
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="National Accreditation"
        title="Official Athlete Affiliation & Registration"
        description="Join Rwanda's regulated sports registry. Registered karatekas are eligible for national selection, grading examinations, ranking points, and sports medical insurance."
      />

      <Section>
        <div className="mx-auto max-w-3xl">
          {submittedId ? (
            <div className="rounded-lg border border-emerald-500/40 bg-card p-8 text-center shadow-xl space-y-4">
              <div className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="size-10" />
              </div>
              <span className="font-display text-xs uppercase tracking-widest text-emerald-600 font-bold">
                Application Successfully Registered
              </span>
              <h2 className="font-display text-3xl font-extrabold text-foreground">
                Welcome to FERWAKA
              </h2>
              <p className="text-xs text-muted-foreground max-w-md mx-auto leading-relaxed">
                Your athlete profile has been registered on the national database. Please retain your unique
                Federation Identification Code for all competition and grading entries.
              </p>

              <div className="mx-auto my-6 max-w-sm rounded-md border border-primary/30 bg-primary/5 p-4 text-center">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                  Assigned National Athlete ID
                </p>
                <p className="font-mono text-2xl font-black text-primary mt-1">{submittedId}</p>
                <p className="text-[11px] text-muted-foreground mt-1">
                  {formData.firstName} {formData.lastName} · {formData.club}
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  onClick={generateLicenseCert}
                  className="inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-2.5 font-display text-xs font-bold uppercase tracking-widest text-gold-foreground hover:opacity-90"
                >
                  <Shield className="size-4" /> View / Print Official License
                </button>
                <Link
                  to="/athletes"
                  className="rounded-sm border border-input px-5 py-2.5 font-display text-xs uppercase tracking-widest text-foreground hover:bg-muted"
                >
                  Browse Athlete Directory
                </Link>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-lg border border-border bg-card p-6 md:p-8 shadow-sm space-y-6 text-xs"
            >
              <div>
                <h3 className="font-display text-lg font-bold uppercase tracking-wider text-foreground">
                  1. Personal Information
                </h3>
                <p className="text-muted-foreground mt-0.5">As it appears on your National ID or Passport.</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
                  <div>
                    <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Patrick"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      Middle Name
                    </label>
                    <input
                      type="text"
                      placeholder="Optional"
                      value={formData.middleName}
                      onChange={(e) => setFormData({ ...formData, middleName: e.target.value })}
                      className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mugisha"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
                  <div>
                    <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.dob}
                      onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                      className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      Gender *
                    </label>
                    <select
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground"
                    >
                      <option>Male</option>
                      <option>Female</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      National ID / Passport *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.nationalId}
                      onChange={(e) => setFormData({ ...formData, nationalId: e.target.value })}
                      className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <h3 className="font-display text-lg font-bold uppercase tracking-wider text-foreground">
                  2. Contact & Regional Residence
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                  <div>
                    <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+250 788 000 000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="athlete@example.rw"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      Province of Residence *
                    </label>
                    <select
                      value={formData.province}
                      onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                      className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground"
                    >
                      {provinces.map((p) => (
                        <option key={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      District *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.district}
                      onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                      className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <h3 className="font-display text-lg font-bold uppercase tracking-wider text-foreground">
                  3. Karate Affiliation & Grade
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                  <div>
                    <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      Affiliated Club / Dojo *
                    </label>
                    <select
                      value={formData.club}
                      onChange={(e) => {
                        const cl = clubs.find((c) => c.name === e.target.value);
                        setFormData({
                          ...formData,
                          club: e.target.value,
                          coach: cl ? cl.headCoach : formData.coach,
                        });
                      }}
                      className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground"
                    >
                      {clubs.map((c) => (
                        <option key={c.slug} value={c.name}>
                          {c.name} ({c.province})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      Head Coach
                    </label>
                    <input
                      type="text"
                      value={formData.coach}
                      onChange={(e) => setFormData({ ...formData, coach: e.target.value })}
                      className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      Primary Discipline *
                    </label>
                    <select
                      value={formData.discipline}
                      onChange={(e) => setFormData({ ...formData, discipline: e.target.value })}
                      className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground"
                    >
                      <option>Kumite</option>
                      <option>Kata</option>
                      <option>Kumite & Kata</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      Current Belt Grade *
                    </label>
                    <select
                      value={formData.beltLevel}
                      onChange={(e) => setFormData({ ...formData, beltLevel: e.target.value })}
                      className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground"
                    >
                      {beltLevels.map((b) => (
                        <option key={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <h3 className="font-display text-lg font-bold uppercase tracking-wider text-foreground">
                  4. Medical Clearance & Consent
                </h3>
                <div className="mt-2 space-y-2">
                  <label className="block font-semibold text-muted-foreground uppercase tracking-wider">
                    Medical Declaration / Allergies
                  </label>
                  <textarea
                    rows={2}
                    value={formData.medicalNotes}
                    onChange={(e) => setFormData({ ...formData, medicalNotes: e.target.value })}
                    className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground"
                  />
                </div>

                <div className="mt-3 rounded border border-dashed border-border p-3 flex items-center gap-3 bg-muted/20">
                  <Upload className="size-5 text-primary shrink-0" />
                  <div className="flex-1 text-[11px] text-muted-foreground">
                    <span className="font-semibold text-foreground">Document Upload Simulation:</span> ID Card photo, passport picture, and club verification letter.
                  </div>
                  <span className="rounded bg-primary/10 px-2 py-1 text-[10px] font-bold text-primary">
                    Attached (3)
                  </span>
                </div>

                <label className="mt-4 flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.agreed}
                    onChange={(e) => setFormData({ ...formData, agreed: e.target.checked })}
                    className="mt-0.5 rounded border-border text-primary focus:ring-0"
                  />
                  <span className="text-[11px] text-muted-foreground">
                    I solemnly pledge to honor the moral code of Karate-Do (Dojo Kun), maintain sports integrity, submit to official anti-doping testing, and abide by the disciplinary regulations of the Rwanda Karate Federation.
                  </span>
                </label>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-sm bg-primary px-8 py-3 font-display text-sm font-bold uppercase tracking-widest text-primary-foreground hover:bg-primary/90 transition-opacity"
                >
                  <UserPlus className="size-4" /> Submit Application & Issue Athlete ID
                </button>
              </div>
            </form>
          )}
        </div>
      </Section>

      <CertificateModal data={certData} onClose={() => setCertData(null)} />
    </>
  );
}
