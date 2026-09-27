import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Set Your Password — Rwanda Karate Federation" },
      { name: "description", content: "Set a password to activate your club administrator account." },
      { property: "og:title", content: "Set Your Password — Rwanda Karate Federation" },
      { property: "og:description", content: "Set a password to activate your club administrator account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      if (s) setReady(true);
    });
    supabase.auth.getSession().then(({ data }) => data.session && setReady(true));
    return () => sub.subscription.unsubscribe();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setBusy(false);
      return setError(error.message);
    }
    const { data: u } = await supabase.auth.getUser();
    const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", u.user?.id ?? "");
    const list = (roles ?? []).map((r) => r.role as string);
    navigate({ to: list.includes("superadmin") ? "/federation" : "/club" });
  };

  const cls = "w-full rounded-sm border border-input bg-background px-3 py-2 text-sm";
  return (
    <>
      <PageHeader eyebrow="Account Setup" title="Set Your Password" description="Choose a password to access your portal." />
      <Section>
        <div className="mx-auto max-w-md rounded-lg border border-border bg-card p-6 shadow-sm">
          {!ready ? (
            <p className="text-sm text-muted-foreground">
              Verifying your link… If nothing happens, open the link from your email again or request a new one from the sign-in page.
            </p>
          ) : (
            <form onSubmit={submit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold uppercase tracking-wider text-muted-foreground mb-1">New password</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className={cls} />
              </div>
              <div>
                <label className="block font-semibold uppercase tracking-wider text-muted-foreground mb-1">Confirm password</label>
                <input type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} className={cls} />
              </div>
              {error && <p className="text-destructive">{error}</p>}
              <button disabled={busy} className="w-full rounded-sm bg-primary py-2.5 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground disabled:opacity-60">
                {busy ? "Saving…" : "Save password & continue"}
              </button>
            </form>
          )}
        </div>
      </Section>
    </>
  );
}
