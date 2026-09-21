import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect, useMemo } from "react";
import {
  LayoutDashboard,
  Users,
  Building2,
  Award,
  Swords,
  Trophy,
  Shield,
  FileCheck,
  CreditCard,
  FileText,
  Bell,
  Settings,
  History,
  Download,
  Printer,
  Plus,
  Trash2,
  Edit,
  CheckCircle2,
  AlertTriangle,
  Search,
  LogOut,
  UserCheck,
  BarChart3,
  Calendar,
  Layers,
} from "lucide-react";
import { athletes, clubs, coaches, officials, competitions, beltLevels, Athlete } from "@/data/federation";
import { CertificateModal, CertificateData } from "@/components/site/CertificateModal";
import { DrawModal } from "@/components/site/DrawModal";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Federation Management System & Admin Dashboard — FERWAKA" },
      {
        name: "description",
        content:
          "Central administration and club management dashboard for Rwanda Karate Federation operations, athlete registries, tournaments, and finance.",
      },
    ],
  }),
  component: AdminDashboardPage,
});

type Tab =
  | "overview"
  | "athletes"
  | "clubs"
  | "competitions"
  | "grading"
  | "payments"
  | "audit"
  | "reports"
  | "settings";

function AdminDashboardPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [currentRole, setCurrentRole] = useState<string>("SUPER_ADMIN");
  const [userEmail, setUserEmail] = useState<string>("admin@ferwaka.rw");

  // State stores for CRUD operations
  const [athleteList, setAthleteList] = useState<Athlete[]>(athletes);
  const [searchQuery, setSearchQuery] = useState("");
  const [certModalData, setCertModalData] = useState<CertificateData | null>(null);
  const [drawModalComp, setDrawModalComp] = useState<string | null>(null);

  // New Athlete form modal state
  const [showAddAthlete, setShowAddAthlete] = useState(false);
  const [newAthleteForm, setNewAthleteForm] = useState({
    name: "",
    gender: "Male" as "Male" | "Female",
    club: clubs[0].name,
    discipline: "Kumite" as "Kumite" | "Kata" | "Kumite & Kata",
    belt: "Black 1st Dan",
    weight: "-75 kg",
    province: "Kigali City",
  });

  // Audit logs state
  const [auditLogs, setAuditLogs] = useState([
    { id: "LOG-01", user: "Super Admin", action: "SYSTEM_LOGIN", module: "Auth", date: "2026-09-21 16:10", status: "Success", ip: "197.243.22.1" },
    { id: "LOG-02", user: "Club Admin (Shotokan)", action: "REGISTER_ATHLETE", module: "Athletes", date: "2026-09-21 15:42", status: "Success", ip: "197.243.22.14" },
    { id: "LOG-03", user: "Technical Commission", action: "ISSUE_CERTIFICATE", module: "Grading", date: "2026-09-21 14:15", status: "Success", ip: "197.243.22.8" },
    { id: "LOG-04", user: "Finance Officer", action: "VERIFY_PAYMENT", module: "Invoices", date: "2026-09-21 11:20", status: "Success", ip: "197.243.22.3" },
    { id: "LOG-05", user: "Super Admin", action: "UPDATE_CONFIG", module: "Settings", date: "2026-09-20 09:12", status: "Success", ip: "197.243.22.1" },
  ]);

  // Payment records
  const [payments, setPayments] = useState([
    { txId: "TX-MTN-99812", user: "Eric Mugabo", purpose: "National Championship Entry", amount: "15,000 RWF", method: "MTN MoMo", date: "2026-09-21", status: "Successful" },
    { txId: "TX-AIR-44211", user: "Amahoro Karate Club", purpose: "Annual Club Affiliation", amount: "50,000 RWF", method: "Airtel Money", date: "2026-09-20", status: "Successful" },
    { txId: "TX-BNK-10294", user: "Diane Uwimana", purpose: "1st Dan Black Belt Examination", amount: "25,000 RWF", method: "BK Bank Transfer", date: "2026-09-18", status: "Successful" },
    { txId: "TX-CRD-88421", user: "Olivier Nkurunziza", purpose: "Kigali Open Tournament", amount: "10,000 RWF", method: "Visa Card", date: "2026-09-15", status: "Successful" },
  ]);

  useEffect(() => {
    const storedRole = localStorage.getItem("ferwaka_active_role");
    const storedEmail = localStorage.getItem("ferwaka_user_email");
    if (storedRole) setCurrentRole(storedRole);
    if (storedEmail) setUserEmail(storedEmail);
  }, []);

  const handleRoleSwitch = (newRole: string) => {
    setCurrentRole(newRole);
    localStorage.setItem("ferwaka_active_role", newRole);
    addAudit("ROLE_SWITCHED", "Auth", `Role shifted to ${newRole}`);
  };

  const addAudit = (action: string, module: string, details: string) => {
    setAuditLogs((prev) => [
      {
        id: `LOG-0${prev.length + 1}`,
        user: currentRole,
        action,
        module,
        date: new Date().toISOString().replace("T", " ").substring(0, 16),
        status: "Success",
        ip: "197.243.22.1",
      },
      ...prev,
    ]);
  };

  const handleAddAthlete = (e: React.FormEvent) => {
    e.preventDefault();
    const newAthlete: Athlete = {
      id: `RWF-KRT-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      slug: newAthleteForm.name.toLowerCase().replace(/\s+/g, "-"),
      name: newAthleteForm.name,
      gender: newAthleteForm.gender,
      born: 2004,
      province: newAthleteForm.province as any,
      club: newAthleteForm.club,
      coach: clubs.find((c) => c.name === newAthleteForm.club)?.headCoach || "Sensei Habimana",
      discipline: newAthleteForm.discipline,
      weight: newAthleteForm.weight,
      ageCategory: "Senior",
      belt: newAthleteForm.belt,
      points: 100,
      gold: 0,
      silver: 0,
      bronze: 0,
      competitions: 0,
    };
    setAthleteList([newAthlete, ...athleteList]);
    setShowAddAthlete(false);
    addAudit("CREATE_ATHLETE", "Athletes", `Added athlete ${newAthlete.name} (${newAthlete.id})`);
  };

  const handleDeleteAthlete = (id: string, name: string) => {
    if (confirm(`Confirm deletion of athlete record: ${name}?`)) {
      setAthleteList(athleteList.filter((a) => a.id !== id));
      addAudit("DELETE_ATHLETE", "Athletes", `Removed athlete ${name} (${id})`);
    }
  };

  const exportReport = (format: "csv" | "print") => {
    if (format === "print") {
      window.print();
    } else {
      const csv =
        "ID,Name,Club,Province,Discipline,Belt,Points\n" +
        athleteList.map((a) => `${a.id},"${a.name}","${a.club}","${a.province}",${a.discipline},"${a.belt}",${a.points}`).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", "ferwaka_athletes_report.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const filteredAthletes = athleteList.filter(
    (a) =>
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.club.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-muted/20 text-foreground">
      {/* Dark Sidebar */}
      <aside className="no-print w-64 shrink-0 border-r border-white/10 bg-ink text-ink-foreground flex flex-col justify-between">
        <div>
          {/* Logo & Portal Header */}
          <div className="h-16 flex items-center gap-3 px-5 border-b border-white/10">
            <span className="grid size-9 place-items-center rounded-sm bg-primary font-display text-base font-bold text-white">
              RK
            </span>
            <div>
              <span className="font-display text-sm font-bold tracking-wider text-white block">
                FERWAKA Admin
              </span>
              <span className="text-[10px] text-gold font-mono uppercase font-semibold">
                {currentRole}
              </span>
            </div>
          </div>

          {/* Quick Role Switcher Dropdown */}
          <div className="p-3 border-b border-white/10 bg-black/20">
            <label className="block text-[10px] uppercase font-bold text-ink-muted mb-1">
              Active Stakeholder Role:
            </label>
            <select
              value={currentRole}
              onChange={(e) => handleRoleSwitch(e.target.value)}
              className="w-full rounded bg-white/10 border border-white/20 px-2 py-1 text-xs text-white font-semibold"
            >
              <option value="SUPER_ADMIN" className="bg-ink text-white">Super Administrator</option>
              <option value="CLUB_ADMIN" className="bg-ink text-white">Club Administrator</option>
              <option value="ATHLETE" className="bg-ink text-white">Athlete Portal</option>
              <option value="COACH" className="bg-ink text-white">Coach Portal</option>
              <option value="REFEREE" className="bg-ink text-white">Referee Official</option>
              <option value="FINANCE_OFFICER" className="bg-ink text-white">Finance Officer</option>
            </select>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1 text-xs font-display uppercase tracking-wider">
            {[
              { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
              { id: "athletes", label: "Athletes Registry", icon: Users },
              { id: "clubs", label: "Clubs & Dojos", icon: Building2 },
              { id: "competitions", label: "Competitions & Draws", icon: Swords },
              { id: "grading", label: "Belt Grading & Dan", icon: Award },
              { id: "payments", label: "Payments & Invoices", icon: CreditCard },
              { id: "reports", label: "Reporting Center", icon: FileText },
              { id: "audit", label: "Audit Logs", icon: History },
              { id: "settings", label: "System Settings", icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as Tab)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-sm transition-colors text-left ${
                    activeTab === item.id
                      ? "bg-primary text-white font-bold"
                      : "text-ink-muted hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="size-4 shrink-0 text-gold" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Info & Public Site link */}
        <div className="p-4 border-t border-white/10 space-y-2">
          <div className="text-[11px] text-ink-muted truncate">Logged in as {userEmail}</div>
          <Link
            to="/"
            className="flex items-center gap-2 text-xs font-display uppercase tracking-wider text-gold hover:text-gold/80"
          >
            ← Back to Public Website
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Header Bar */}
        <header className="no-print h-16 border-b border-border bg-card px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="font-display text-xl font-bold uppercase tracking-wider text-foreground">
              {activeTab === "overview" && "Federation Operational Dashboard"}
              {activeTab === "athletes" && "National Athlete Registry & Licensing"}
              {activeTab === "clubs" && "Affiliated Club Administration"}
              {activeTab === "competitions" && "Tournaments, Brackets & Live Results"}
              {activeTab === "grading" && "Belt Examination & Dan Certificates"}
              {activeTab === "payments" && "Treasury, Mobile Money & Billing"}
              {activeTab === "reports" && "Statistical Reports & Analytics Export"}
              {activeTab === "audit" && "Administrative Audit Logs"}
              {activeTab === "settings" && "System & Ranking Configuration"}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-3 py-1 text-xs font-bold uppercase">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" /> Live System
            </span>
            <button
              onClick={() => {
                localStorage.removeItem("ferwaka_active_role");
                navigate({ to: "/login" });
              }}
              className="rounded p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
              title="Logout"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        </header>

        {/* Dashboard Body Content */}
        <div className="p-6 md:p-8 space-y-6">
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Metric KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-semibold text-muted-foreground uppercase">
                      Registered Athletes
                    </span>
                    <Users className="size-4 text-primary" />
                  </div>
                  <p className="font-display text-3xl font-bold text-foreground mt-2">
                    {athleteList.length}
                  </p>
                  <p className="text-[11px] text-emerald-600 mt-1 font-semibold">
                    ↑ 14% growth in 2026
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-semibold text-muted-foreground uppercase">
                      Affiliated Clubs
                    </span>
                    <Building2 className="size-4 text-gold" />
                  </div>
                  <p className="font-display text-3xl font-bold text-foreground mt-2">
                    {clubs.length}
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-1">Across 5 provinces</p>
                </div>

                <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-semibold text-muted-foreground uppercase">
                      Annual Tournaments
                    </span>
                    <Swords className="size-4 text-primary" />
                  </div>
                  <p className="font-display text-3xl font-bold text-foreground mt-2">
                    {competitions.length}
                  </p>
                  <p className="text-[11px] text-primary mt-1 font-semibold">BK Arena Flagship</p>
                </div>

                <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-semibold text-muted-foreground uppercase">
                      Annual Billing Revenue
                    </span>
                    <CreditCard className="size-4 text-emerald-600" />
                  </div>
                  <p className="font-display text-3xl font-bold text-foreground mt-2">
                    18.5M <span className="text-xs font-sans text-muted-foreground">RWF</span>
                  </p>
                  <p className="text-[11px] text-emerald-600 mt-1 font-semibold">
                    Mobile Money & Bank
                  </p>
                </div>
              </div>

              {/* Geographic & Membership Charts Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                  <h3 className="font-display text-base font-bold uppercase tracking-wider text-foreground mb-4 flex items-center gap-2">
                    <BarChart3 className="size-4 text-primary" /> Athletes by Province Distribution
                  </h3>
                  <div className="space-y-3">
                    {[
                      { prov: "Kigali City", count: 202, pct: 40 },
                      { prov: "Northern Province", count: 96, pct: 19 },
                      { prov: "Southern Province", count: 88, pct: 17 },
                      { prov: "Western Province", count: 68, pct: 14 },
                      { prov: "Eastern Province", count: 52, pct: 10 },
                    ].map((item) => (
                      <div key={item.prov} className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="font-semibold text-foreground">{item.prov}</span>
                          <span className="font-mono text-muted-foreground">{item.count} athletes ({item.pct}%)</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                          <div style={{ width: `${item.pct}%` }} className="h-full bg-primary" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                  <h3 className="font-display text-base font-bold uppercase tracking-wider text-foreground mb-4 flex items-center gap-2">
                    <Trophy className="size-4 text-gold" /> Club Performance Standings
                  </h3>
                  <div className="space-y-3 text-xs">
                    {clubs.slice(0, 5).map((club, idx) => (
                      <div key={club.slug} className="flex items-center justify-between border-b border-border/50 pb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-display font-bold text-muted-foreground">#{idx + 1}</span>
                          <div>
                            <p className="font-semibold text-foreground">{club.name}</p>
                            <p className="text-[10px] text-muted-foreground">{club.district}, {club.province}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-mono font-bold text-primary">{club.athletes} Athletes</p>
                          <span className="text-[10px] text-emerald-600 font-semibold">Active</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Actions Panel */}
              <div className="rounded-lg border border-border bg-card p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="font-display text-base font-bold text-foreground">Administrative Operations</h4>
                  <p className="text-xs text-muted-foreground">Direct access to core administrative functions</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      setActiveTab("athletes");
                      setShowAddAthlete(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-sm bg-primary px-3.5 py-2 font-display text-xs font-bold uppercase tracking-wider text-white hover:bg-primary/90"
                  >
                    <Plus className="size-4" /> Add Athlete
                  </button>
                  <button
                    onClick={() => setActiveTab("competitions")}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-input px-3.5 py-2 font-display text-xs uppercase tracking-wider text-foreground hover:bg-muted"
                  >
                    <Swords className="size-4 text-gold" /> Manage Draws
                  </button>
                  <button
                    onClick={() => exportReport("csv")}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-input px-3.5 py-2 font-display text-xs uppercase tracking-wider text-foreground hover:bg-muted"
                  >
                    <Download className="size-4" /> Export CSV
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ATHLETES REGISTRY */}
          {activeTab === "athletes" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name, club or ID..."
                    className="w-full rounded-sm border border-input bg-card pl-9 pr-3 py-2 text-xs text-foreground"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => exportReport("csv")}
                    className="inline-flex items-center gap-1 rounded-sm border border-input bg-card px-3 py-2 text-xs font-display uppercase tracking-wider text-foreground hover:bg-muted"
                  >
                    <Download className="size-3.5" /> Export
                  </button>
                  <button
                    onClick={() => setShowAddAthlete(true)}
                    className="inline-flex items-center gap-1 rounded-sm bg-primary px-4 py-2 text-xs font-display font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
                  >
                    <Plus className="size-4" /> Add New Athlete
                  </button>
                </div>
              </div>

              {/* Athletes Table */}
              <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-border bg-muted/40 font-display uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3">ID</th>
                      <th className="px-4 py-3">Athlete Name</th>
                      <th className="px-4 py-3">Club</th>
                      <th className="px-4 py-3">Province</th>
                      <th className="px-4 py-3">Discipline</th>
                      <th className="px-4 py-3">Belt Rank</th>
                      <th className="px-4 py-3 text-right">Points</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredAthletes.map((a) => (
                      <tr key={a.id} className="hover:bg-muted/20">
                        <td className="px-4 py-3 font-mono font-semibold text-primary">{a.id}</td>
                        <td className="px-4 py-3 font-semibold text-foreground">{a.name}</td>
                        <td className="px-4 py-3">{a.club}</td>
                        <td className="px-4 py-3 text-muted-foreground">{a.province}</td>
                        <td className="px-4 py-3">{a.discipline}</td>
                        <td className="px-4 py-3 font-semibold text-gold">{a.belt}</td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-foreground">{a.points}</td>
                        <td className="px-4 py-3 text-right space-x-2">
                          <button
                            onClick={() => {
                              setCertModalData({
                                certificateId: `RWF-CERT-DAN-${a.id.slice(-4)}`,
                                type: "Official National Karate License & Dan Grade",
                                recipientName: a.name,
                                achievement: a.belt,
                                issueDate: "2026-03-01",
                                clubOrRole: a.club,
                              });
                            }}
                            className="rounded p-1 text-gold hover:bg-muted"
                            title="Print Certificate"
                          >
                            <Award className="size-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteAthlete(a.id, a.name)}
                            className="rounded p-1 text-red-500 hover:bg-muted"
                            title="Delete Athlete"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: CLUBS */}
          {activeTab === "clubs" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {clubs.map((c) => (
                <div key={c.slug} className="rounded-lg border border-border bg-card p-4 text-xs space-y-2">
                  <div className="flex justify-between items-start">
                    <h4 className="font-display text-base font-bold text-foreground">{c.name}</h4>
                    <span className="rounded bg-primary/10 text-primary px-2 py-0.5 text-[10px] font-bold">
                      {c.province}
                    </span>
                  </div>
                  <p className="text-muted-foreground">{c.description}</p>
                  <div className="pt-2 border-t border-border flex justify-between font-mono">
                    <span>Athletes: <strong>{c.athletes}</strong></span>
                    <span>Coach: <strong>{c.headCoach}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: COMPETITIONS & DRAWS */}
          {activeTab === "competitions" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {competitions.map((comp) => (
                  <div key={comp.slug} className="rounded-lg border border-border bg-card p-5 text-xs space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-bold text-gold uppercase">{comp.type}</span>
                        <h4 className="font-display text-lg font-bold text-foreground">{comp.name}</h4>
                      </div>
                      <span className="rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10px] font-bold">
                        {comp.status}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{comp.summary}</p>
                    <div className="flex justify-between items-center pt-2 border-t border-border">
                      <span className="font-mono text-foreground font-semibold">{comp.fee}</span>
                      <button
                        onClick={() => setDrawModalComp(comp.name)}
                        className="inline-flex items-center gap-1 rounded bg-primary px-3 py-1 text-white font-display uppercase tracking-wider font-bold"
                      >
                        <Swords className="size-3.5" /> Launch Elimination Draw
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: BELT GRADING */}
          {activeTab === "grading" && (
            <div className="space-y-4">
              <div className="rounded-lg border border-border bg-card p-6 shadow-sm space-y-4">
                <h3 className="font-display text-lg font-bold uppercase tracking-wider text-foreground">
                  Issue Official Verified Dan Certificate
                </h3>
                <p className="text-xs text-muted-foreground">
                  Select an athlete to immediately generate and preview an official federation certificate with QR verification:
                </p>
                <div className="flex flex-wrap gap-2">
                  {athleteList.slice(0, 6).map((a) => (
                    <button
                      key={a.id}
                      onClick={() => {
                        setCertModalData({
                          certificateId: `RWF-CERT-DAN-2026-${a.id.slice(-4)}`,
                          type: "National Dan Grade Examination Certificate",
                          recipientName: a.name,
                          achievement: a.belt,
                          issueDate: "2026-03-21",
                          clubOrRole: `${a.club} · ${a.province}`,
                        });
                      }}
                      className="rounded border border-border bg-muted/40 px-3 py-2 text-xs font-semibold text-foreground hover:border-gold hover:bg-gold/10 transition-colors"
                    >
                      📜 {a.name} ({a.belt})
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: PAYMENTS & INVOICES */}
          {activeTab === "payments" && (
            <div className="space-y-4">
              <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-border bg-muted/40 font-display uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3">Transaction ID</th>
                      <th className="px-4 py-3">Payer / Member</th>
                      <th className="px-4 py-3">Purpose</th>
                      <th className="px-4 py-3">Amount</th>
                      <th className="px-4 py-3">Method</th>
                      <th className="px-4 py-3">Date</th>
                      <th className="px-4 py-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {payments.map((p) => (
                      <tr key={p.txId} className="hover:bg-muted/20">
                        <td className="px-4 py-3 font-mono font-semibold text-primary">{p.txId}</td>
                        <td className="px-4 py-3 font-semibold text-foreground">{p.user}</td>
                        <td className="px-4 py-3">{p.purpose}</td>
                        <td className="px-4 py-3 font-mono font-bold text-foreground">{p.amount}</td>
                        <td className="px-4 py-3">{p.method}</td>
                        <td className="px-4 py-3 text-muted-foreground">{p.date}</td>
                        <td className="px-4 py-3 text-right">
                          <span className="rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10px] font-bold uppercase">
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 7: REPORTS */}
          {activeTab === "reports" && (
            <div className="space-y-6">
              <div className="rounded-lg border border-border bg-card p-6 shadow-sm space-y-4">
                <h3 className="font-display text-lg font-bold uppercase tracking-wider text-foreground">
                  Federation Reports & Statutory Documentation
                </h3>
                <p className="text-xs text-muted-foreground">
                  Generate official rosters and statistical summaries for the Ministry of Sports and Olympic Committee:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="rounded border border-border p-4 space-y-2">
                    <h4 className="font-display text-sm font-bold text-foreground">Athlete Master Roster</h4>
                    <p className="text-muted-foreground">All {athleteList.length} registered karatekas across 5 provinces.</p>
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => exportReport("csv")}
                        className="rounded bg-primary px-3 py-1 text-white font-bold text-[11px]"
                      >
                        Export CSV
                      </button>
                      <button
                        onClick={() => exportReport("print")}
                        className="rounded border border-input px-3 py-1 text-[11px]"
                      >
                        Print PDF
                      </button>
                    </div>
                  </div>

                  <div className="rounded border border-border p-4 space-y-2">
                    <h4 className="font-display text-sm font-bold text-foreground">Club Affiliation Audit</h4>
                    <p className="text-muted-foreground">8 dojos certified with compliant coaching credentials.</p>
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => exportReport("csv")}
                        className="rounded bg-primary px-3 py-1 text-white font-bold text-[11px]"
                      >
                        Export CSV
                      </button>
                      <button
                        onClick={() => exportReport("print")}
                        className="rounded border border-input px-3 py-1 text-[11px]"
                      >
                        Print PDF
                      </button>
                    </div>
                  </div>

                  <div className="rounded border border-border p-4 space-y-2">
                    <h4 className="font-display text-sm font-bold text-foreground">Financial & Billing Report</h4>
                    <p className="text-muted-foreground">Total revenue reconciliations and Mobile Money entries.</p>
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => exportReport("csv")}
                        className="rounded bg-primary px-3 py-1 text-white font-bold text-[11px]"
                      >
                        Export CSV
                      </button>
                      <button
                        onClick={() => exportReport("print")}
                        className="rounded border border-input px-3 py-1 text-[11px]"
                      >
                        Print PDF
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: AUDIT LOGS */}
          {activeTab === "audit" && (
            <div className="space-y-4">
              <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-border bg-muted/40 font-display uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3">Log ID</th>
                      <th className="px-4 py-3">User / Stakeholder</th>
                      <th className="px-4 py-3">Action</th>
                      <th className="px-4 py-3">Module</th>
                      <th className="px-4 py-3">Timestamp</th>
                      <th className="px-4 py-3">IP Address</th>
                      <th className="px-4 py-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {auditLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-muted/20">
                        <td className="px-4 py-3 font-mono font-semibold text-primary">{log.id}</td>
                        <td className="px-4 py-3 font-semibold text-foreground">{log.user}</td>
                        <td className="px-4 py-3 font-mono text-foreground font-medium">{log.action}</td>
                        <td className="px-4 py-3">{log.module}</td>
                        <td className="px-4 py-3 font-mono text-muted-foreground">{log.date}</td>
                        <td className="px-4 py-3 font-mono text-muted-foreground">{log.ip}</td>
                        <td className="px-4 py-3 text-right">
                          <span className="rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10px] font-bold uppercase">
                            {log.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 9: SETTINGS */}
          {activeTab === "settings" && (
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm space-y-4 text-xs">
              <h3 className="font-display text-lg font-bold uppercase tracking-wider text-foreground">
                Federation Configuration & National Points Formula
              </h3>
              <p className="text-muted-foreground">
                Configure global national federation parameters, ranking calculation weights, and registration fees:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
                <div>
                  <label className="block font-semibold text-muted-foreground uppercase mb-1">
                    Organization Official Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Rwanda Karate Federation (FERWAKA)"
                    className="w-full rounded border border-input bg-background px-3 py-2 text-xs text-foreground"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-muted-foreground uppercase mb-1">
                    Federation Acronym
                  </label>
                  <input
                    type="text"
                    defaultValue="FERWAKA"
                    className="w-full rounded border border-input bg-background px-3 py-2 text-xs text-foreground"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-muted-foreground uppercase mb-1">
                    Annual Club Affiliation Fee (RWF)
                  </label>
                  <input
                    type="text"
                    defaultValue="50,000"
                    className="w-full rounded border border-input bg-background px-3 py-2 text-xs text-foreground font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-muted-foreground uppercase mb-1">
                    Annual Athlete Affiliation Fee (RWF)
                  </label>
                  <input
                    type="text"
                    defaultValue="12,000"
                    className="w-full rounded border border-input bg-background px-3 py-2 text-xs text-foreground font-mono"
                  />
                </div>
              </div>
              <button
                onClick={() => {
                  alert("Federation settings saved and propagated across database.");
                  addAudit("UPDATE_CONFIG", "Settings", "Saved global federation parameters");
                }}
                className="rounded-sm bg-primary px-5 py-2 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground hover:bg-primary/90"
              >
                Save Settings
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Add Athlete Modal */}
      {showAddAthlete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-lg bg-card border border-border p-6 shadow-2xl space-y-4 text-xs">
            <h3 className="font-display text-lg font-bold text-foreground uppercase">
              Add Athlete to Registry
            </h3>
            <form onSubmit={handleAddAthlete} className="space-y-3">
              <div>
                <label className="block font-semibold text-muted-foreground uppercase mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jean Pierre Nkurunziza"
                  value={newAthleteForm.name}
                  onChange={(e) => setNewAthleteForm({ ...newAthleteForm, name: e.target.value })}
                  className="w-full rounded border border-input bg-background px-3 py-1.5 text-xs text-foreground"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-muted-foreground uppercase mb-1">Club *</label>
                  <select
                    value={newAthleteForm.club}
                    onChange={(e) => setNewAthleteForm({ ...newAthleteForm, club: e.target.value })}
                    className="w-full rounded border border-input bg-background px-3 py-1.5 text-xs text-foreground"
                  >
                    {clubs.map((c) => (
                      <option key={c.slug} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-muted-foreground uppercase mb-1">Province *</label>
                  <select
                    value={newAthleteForm.province}
                    onChange={(e) => setNewAthleteForm({ ...newAthleteForm, province: e.target.value })}
                    className="w-full rounded border border-input bg-background px-3 py-1.5 text-xs text-foreground"
                  >
                    {["Kigali City", "Northern Province", "Southern Province", "Eastern Province", "Western Province"].map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-muted-foreground uppercase mb-1">Belt Grade *</label>
                  <select
                    value={newAthleteForm.belt}
                    onChange={(e) => setNewAthleteForm({ ...newAthleteForm, belt: e.target.value })}
                    className="w-full rounded border border-input bg-background px-3 py-1.5 text-xs text-foreground"
                  >
                    {beltLevels.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-muted-foreground uppercase mb-1">Discipline *</label>
                  <select
                    value={newAthleteForm.discipline}
                    onChange={(e) => setNewAthleteForm({ ...newAthleteForm, discipline: e.target.value as any })}
                    className="w-full rounded border border-input bg-background px-3 py-1.5 text-xs text-foreground"
                  >
                    <option>Kumite</option>
                    <option>Kata</option>
                    <option>Kumite & Kata</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-border">
                <button
                  type="button"
                  onClick={() => setShowAddAthlete(false)}
                  className="rounded border border-input px-4 py-1.5 font-display text-xs uppercase text-foreground hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded bg-primary px-4 py-1.5 font-display text-xs font-bold uppercase text-white"
                >
                  Save Athlete
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Certificate Modal */}
      <CertificateModal data={certModalData} onClose={() => setCertModalData(null)} />

      {/* Tournament Draw Modal */}
      {drawModalComp && (
        <DrawModal competitionName={drawModalComp} onClose={() => setDrawModalComp(null)} />
      )}
    </div>
  );
}
