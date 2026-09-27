import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { Lock, Mail, Shield, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign In — Rwanda Karate Federation Portal" },
      { name: "description", content: "Secure sign-in for federation administrators and club administrators." },
      { property: "og:title", content: "Sign In — Rwanda Karate Federation Portal" },
      { property: "og:description", content: "Secure sign-in for federation administrators and club administrators." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

const inputCls =
  "w-full rounded-sm border border-input bg-background pl-9 pr-3 py-2 text-sm text-foreground focus:ring-1 focus:ring-primary";

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setInfo(null);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) {
      setBusy(false);
      setError(error?.message ?? "Sign in failed");
      return;
    }
    const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", data.user.id);
    const list = (roles ?? []).map((r) => r.role as string);
    setBusy(false);
    navigate({ to: list.includes("superadmin") ? "/federation" : "/club" });
  };

  const handleForgot = async () => {
    setError(null);
    if (!email) return setError("Enter your email first, then click “Forgot password”.");
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) setError(error.message);
    else setInfo("Check your email for a link to reset your password.");
  };

  return (
    <>
      <PageHeader
        eyebrow="Portal Access"
        title="Federation & Club Portal"
        description="Federation administrators and club administrators sign in here to manage their activities."
      />
      <Section>
        <div className="mx-auto max-w-md rounded-lg border border-border bg-card p-6 md:p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="size-5 text-primary" />
            <h3 className="font-display text-xl font-bold uppercase tracking-wider">Sign In</h3>
          </div>
          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
              </div>
            </div>
            <div>
              <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
              </div>
            </div>
            <div className="text-right">
              <button type="button" onClick={handleForgot} className="text-primary hover:underline text-[11px]">
                Forgot password?
              </button>
            </div>
            {error && <p className="text-destructive text-xs">{error}</p>}
            {info && <p className="text-primary text-xs">{info}</p>}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-sm bg-primary py-2.5 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground hover:bg-primary/90 flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {busy ? "Signing in…" : "Sign In"} <ArrowRight className="size-3.5" />
            </button>
          </form>
          <p className="mt-6 pt-4 border-t border-border text-center text-xs text-muted-foreground">
            Club administrators receive an invitation email from the federation. New athlete?{" "}
            <Link to="/join" className="text-gold font-semibold hover:underline">Register here</Link>
          </p>
        </div>
      </Section>
    </>
  );
}
