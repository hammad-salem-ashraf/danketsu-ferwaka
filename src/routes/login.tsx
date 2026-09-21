import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { Lock, Mail, Shield, UserCheck, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Federation Single Sign-On Portal — FERWAKA" },
      {
        name: "description",
        content:
          "Secure login portal for athletes, club administrators, coaches, referees, finance officers, and federation executives.",
      },
    ],
  }),
  component: LoginPage,
});

export type UserRole =
  | "SUPER_ADMIN"
  | "FEDERATION_ADMIN"
  | "CLUB_ADMIN"
  | "ATHLETE"
  | "COACH"
  | "REFEREE"
  | "FINANCE_OFFICER";

const demoAccounts: { role: UserRole; title: string; email: string; desc: string }[] = [
  { role: "SUPER_ADMIN", title: "Super Administrator", email: "admin@ferwaka.rw", desc: "Full federation governance, settings, user roles, and audit trails." },
  { role: "CLUB_ADMIN", title: "Club Administrator", email: "kigali.shotokan@ferwaka.rw", desc: "Manage Kigali Shotokan dojo athletes, entries, and membership billing." },
  { role: "ATHLETE", title: "National Athlete", email: "eric.mugabo@athletes.rw", desc: "Personal profile, competition medals, belt certificates, and rankings." },
  { role: "COACH", title: "Certified Coach", email: "habimana@coaches.rw", desc: "National coach roster, training schedules, and examination logs." },
  { role: "REFEREE", title: "WKF / National Referee", email: "kayitare@referees.rw", desc: "Assigned tatami schedule, official bout scoring, and jury rules." },
  { role: "FINANCE_OFFICER", title: "Finance & Treasury", email: "finance@ferwaka.rw", desc: "Payment reconciliations, Mobile Money receipts, and budget reports." },
];

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@ferwaka.rw");
  const [password, setPassword] = useState("••••••••••••");
  const [selectedRole, setSelectedRole] = useState<UserRole>("SUPER_ADMIN");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("ferwaka_active_role", selectedRole);
    localStorage.setItem("ferwaka_user_email", email);
    navigate({ to: "/admin" });
  };

  const selectDemoRole = (account: typeof demoAccounts[0]) => {
    setSelectedRole(account.role);
    setEmail(account.email);
    localStorage.setItem("ferwaka_active_role", account.role);
    localStorage.setItem("ferwaka_user_email", account.email);
    navigate({ to: "/admin" });
  };

  return (
    <>
      <PageHeader
        eyebrow="Authentication & Portal Access"
        title="Federation Sports Management Portal"
        description="Role-based access for club managers, competitive athletes, tatami officials, and executive leadership."
      />

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Credentials Box */}
          <div className="lg:col-span-5 rounded-lg border border-border bg-card p-6 md:p-8 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="size-5 text-primary" />
              <h3 className="font-display text-xl font-bold uppercase tracking-wider text-foreground">
                Sign In to Account
              </h3>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                  Federation Email / ID
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                  <input
                    type="text"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-sm border border-input bg-background pl-9 pr-3 py-2 text-sm text-foreground focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-sm border border-input bg-background pl-9 pr-3 py-2 text-sm text-foreground focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                  Active Access Role
                </label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                  className="w-full rounded-sm border border-input bg-background px-3 py-2 text-xs text-foreground font-semibold"
                >
                  <option value="SUPER_ADMIN">Super Administrator</option>
                  <option value="CLUB_ADMIN">Club Administrator</option>
                  <option value="ATHLETE">Registered Athlete</option>
                  <option value="COACH">Certified Coach</option>
                  <option value="REFEREE">Referee / Official</option>
                  <option value="FINANCE_OFFICER">Finance Officer</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded border-border text-primary" />
                  <span className="text-muted-foreground text-[11px]">Remember session</span>
                </label>
                <span className="text-primary hover:underline text-[11px] cursor-pointer">
                  Forgot password?
                </span>
              </div>

              <button
                type="submit"
                className="w-full rounded-sm bg-primary py-2.5 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground hover:bg-primary/90 transition-opacity flex items-center justify-center gap-2 mt-2"
              >
                Sign In to Portal <ArrowRight className="size-3.5" />
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-border text-center text-xs text-muted-foreground">
              New athlete or club leader?{" "}
              <Link to="/join" className="text-gold font-semibold hover:underline">
                Register officially here
              </Link>
            </div>
          </div>

          {/* Role-Based Access Control Demo Fast-Switcher */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-lg border border-gold/40 bg-gold/5 p-4">
              <span className="font-display text-xs font-bold uppercase tracking-widest text-gold">
                Role-Based Access Control (RBAC)
              </span>
              <h4 className="font-display text-lg font-bold text-foreground mt-0.5">
                Instant Demo Role Switcher
              </h4>
              <p className="text-xs text-muted-foreground mt-1">
                Click any profile below to instantly log in as that specific stakeholder and preview tailored permissions and dashboard views:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {demoAccounts.map((acc) => (
                <div
                  key={acc.role}
                  onClick={() => selectDemoRole(acc)}
                  className="cursor-pointer rounded-lg border border-border bg-card p-4 shadow-sm hover:border-primary hover:bg-muted/20 transition-all text-xs"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-display text-sm font-bold text-foreground">
                      {acc.title}
                    </span>
                    <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-primary/10 text-primary font-bold">
                      {acc.role}
                    </span>
                  </div>
                  <p className="font-mono text-[10px] text-muted-foreground mb-2">{acc.email}</p>
                  <p className="text-muted-foreground text-[11px] leading-relaxed line-clamp-2">
                    {acc.desc}
                  </p>
                  <div className="mt-3 pt-2 border-t border-border/50 text-right">
                    <span className="font-display text-[10px] uppercase tracking-wider text-primary font-bold">
                      Launch Portal →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
