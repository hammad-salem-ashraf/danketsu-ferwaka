import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { supabase } from "@/integrations/supabase/client";
import {
  claimSuperadmin,
  getMyAccess,
  registerClubWithAdmin,
  resendClubAdminInvite,
} from "@/lib/clubAdmin.functions";
import { provinces } from "@/data/federation";

export const Route = createFileRoute("/_authenticated/federation")({
  head: () => ({
    meta: [
      { title: "Federation Admin — Club Registration" },
      { name: "description", content: "Register clubs and invite their administrators." },
    ],
  }),
  component: FederationPage,
});

const empty = {
  name: "", slug: "", province: "Kigali City", district: "", city: "", headCoach: "",
  email: "", phone: "", founded: "", schedule: "", description: "",
  adminEmail: "", adminFullName: "", adminPhone: "",
};

function FederationPage() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const access = useServerFn(getMyAccess);
  const claim = useServerFn(claimSuperadmin);
  const register = useServerFn(registerClubWithAdmin);
  const resend = useServerFn(resendClubAdminInvite);
  const [form, setForm] = useState(empty);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const me = useQuery({ queryKey: ["my-access"], queryFn: () => access() });
  const isSuper = me.data?.roles.includes("superadmin");
  const clubs = useQuery({
    queryKey: ["all-clubs"],
    enabled: !!isSuper,
    queryFn: async () => {
      const { data, error } = await supabase.from("clubs").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({
      ...f,
      [k]: e.target.value,
      ...(k === "name" ? { slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") } : {}),
    }));

  const signOut = async () => {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/login", replace: true });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setErr(null); setMsg(null);
    try {
      const res = await register({
        data: (() => {
          const { founded, ...rest } = form;
          const payload: Parameters<typeof registerClubWithAdmin>[0]["data"] = {
            ...rest,
            redirectTo: `${window.location.origin}/reset-password`,
          };
          if (founded) payload.founded = Number(founded);
          return payload;
        })(),
        _unused: undefined,
        },
      });
      setMsg(res.invited
        ? `Club registered. An invitation was emailed to ${form.adminEmail}.`
        : `Club registered and linked to the existing account ${form.adminEmail}. They can sign in now.`);
      setForm(empty);
      clubs.refetch();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong");
    }
    setBusy(false);
  };

  if (me.isLoading) return <Section><p>Loading…</p></Section>;

  if (!isSuper) {
    return (
      <Section>
        <div className="mx-auto max-w-lg rounded-lg border border-border bg-card p-6 space-y-3 text-sm">
          <h3 className="font-display text-lg">Federation admin access required</h3>
          <p className="text-muted-foreground">If no federation administrator exists yet, you can claim the role with this account.</p>
          {err && <p className="text-destructive">{err}</p>}
          <div className="flex gap-2">
            <button
              className="rounded-sm bg-primary px-4 py-2 text-primary-foreground text-xs font-bold uppercase"
              onClick={async () => {
                const r = await claim();
                if (r.claimed) me.refetch();
                else setErr("A federation administrator already exists.");
              }}
            >Claim federation admin</button>
            {me.data?.club && (
              <button className="rounded-sm border px-4 py-2 text-xs" onClick={() => navigate({ to: "/club" })}>Go to my club</button>
            )}
            <button className="rounded-sm border px-4 py-2 text-xs" onClick={signOut}>Sign out</button>
          </div>
        </div>
      </Section>
    );
  }

  const cls = "w-full rounded-sm border border-input bg-background px-3 py-2 text-sm";
  const field = (label: string, k: keyof typeof empty, type = "text", required = false) => (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">{label}{required && " *"}</label>
      <input type={type} required={required} value={form[k]} onChange={set(k)} className={cls} />
    </div>
  );

  return (
    <>
      <PageHeader eyebrow="Federation Admin" title="Clubs & Administrators" description="Register a club and invite its administrator. They receive an email to set a password and manage the club." />
      <Section>
        <div className="flex justify-end mb-4">
          <button onClick={signOut} className="rounded-sm border px-3 py-1.5 text-xs">Sign out</button>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          <form onSubmit={submit} className="rounded-lg border border-border bg-card p-6 space-y-3">
            <h3 className="font-display text-lg">Register a club</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {field("Club name", "name", "text", true)}
              {field("Identifier", "slug", "text", true)}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">Province</label>
                <select value={form.province} onChange={set("province")} className={cls}>
                  {provinces.map((p) => <option key={p}>{p}</option>)}
                </select>
              </div>
              {field("District", "district")}
              {field("City", "city")}
              {field("Head coach", "headCoach")}
              {field("Club email", "email", "email")}
              {field("Club phone", "phone")}
              {field("Founded (year)", "founded", "number")}
              {field("Training schedule", "schedule")}
            </div>
            <textarea placeholder="Description" value={form.description} onChange={set("description")} className={cls} rows={3} />
            <h4 className="font-display text-sm pt-2">Club administrator</h4>
            <div className="grid gap-3 sm:grid-cols-2">
              {field("Full name", "adminFullName", "text", true)}
              {field("Email", "adminEmail", "email", true)}
              {field("Phone", "adminPhone")}
            </div>
            {err && <p className="text-destructive text-sm">{err}</p>}
            {msg && <p className="text-primary text-sm">{msg}</p>}
            <button disabled={busy} className="rounded-sm bg-primary px-4 py-2.5 text-primary-foreground text-xs font-bold uppercase tracking-widest disabled:opacity-60">
              {busy ? "Registering…" : "Register club & send invite"}
            </button>
          </form>

          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="font-display text-lg mb-3">Registered clubs ({clubs.data?.length ?? 0})</h3>
            <div className="divide-y divide-border text-sm">
              {(clubs.data ?? []).map((c) => (
                <div key={c.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.province} · Admin: {c.admin_email ?? "—"}</p>
                  </div>
                  {c.admin_email && (
                    <button
                      className="rounded-sm border px-2 py-1 text-xs"
                      onClick={async () => {
                        try {
                          await resend({ data: { clubId: c.id, redirectTo: `${window.location.origin}/reset-password` } });
                          setMsg(`Invitation re-sent to ${c.admin_email}.`);
                        } catch (e) {
                          setErr(e instanceof Error ? e.message : "Could not resend");
                        }
                      }}
                    >Resend invite</button>
                  )}
                </div>
              ))}
              {clubs.data?.length === 0 && <p className="text-muted-foreground py-3">No clubs yet.</p>}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
