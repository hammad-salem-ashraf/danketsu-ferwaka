import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Building2, Users, Award, Trophy, LogOut, Plus, Trash2, Save } from "lucide-react";

export const Route = createFileRoute("/_authenticated/club")({
  head: () => ({
    meta: [
      { title: "Club Management Dashboard — FERWAKA" },
      {
        name: "description",
        content:
          "Club administrators manage their dojo profile, athletes, coaches, and competition entries.",
      },
    ],
  }),
  component: ClubDashboard,
});

type Club = {
  id: string;
  slug: string;
  name: string;
  province: string;
  district: string | null;
  city: string | null;
  head_coach: string | null;
  email: string | null;
  phone: string | null;
  founded: number | null;
  schedule: string | null;
  description: string | null;
};

type Tab = "profile" | "athletes" | "coaches" | "entries";

const input =
  "w-full rounded-sm border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary";
const label = "block font-display text-[11px] uppercase tracking-wider text-muted-foreground mb-1";
const btn =
  "inline-flex items-center gap-1.5 rounded-sm bg-primary px-3.5 py-2 font-display text-xs font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary/90 disabled:opacity-50";

function ClubDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [club, setClub] = useState<Club | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("profile");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("clubs")
      .select("*")
      .eq("admin_user_id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        setClub((data as Club) ?? null);
        setLoading(false);
      });
  }, [user]);

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/login", replace: true });
  };

  if (loading) {
    return (
      <Section>
        <p className="text-sm text-muted-foreground">Loading your club…</p>
      </Section>
    );
  }

  if (!club) {
    return (
      <>
        <PageHeader
          eyebrow="Club Portal"
          title="No club is linked to your account yet"
          description="Ask the federation office to finish registering your club and link it to this email address."
        />
        <Section>
          <button onClick={signOut} className={btn}>
            <LogOut className="size-4" /> Sign out
          </button>
        </Section>
      </>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="Club Portal"
        title={club.name}
        description="Manage your dojo profile, athlete roster, coaching staff, and competition entries."
      />

      <Section>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div className="flex flex-wrap gap-2">
            {([
              ["profile", "Club Profile", Building2],
              ["athletes", "Athletes", Users],
              ["coaches", "Coaches", Award],
              ["entries", "Competition Entries", Trophy],
            ] as const).map(([key, title, Icon]) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 font-display text-xs uppercase tracking-wider transition-colors ${
                  tab === key
                    ? "bg-primary text-primary-foreground font-bold"
                    : "border border-input bg-card text-muted-foreground hover:bg-muted"
                }`}
              >
                <Icon className="size-3.5" /> {title}
              </button>
            ))}
          </div>
          <button
            onClick={signOut}
            className="inline-flex items-center gap-1.5 rounded-sm border border-input px-3 py-1.5 font-display text-xs uppercase tracking-wider text-muted-foreground hover:bg-muted"
          >
            <LogOut className="size-3.5" /> Sign out
          </button>
        </div>

        {message && (
          <p className="mb-4 rounded-sm border border-border bg-muted/40 px-3 py-2 text-xs text-foreground">
            {message}
          </p>
        )}

        {tab === "profile" && <ClubProfile club={club} onSaved={setClub} notify={setMessage} />}
        {tab === "athletes" && <RosterAthletes clubId={club.id} notify={setMessage} />}
        {tab === "coaches" && <RosterCoaches clubId={club.id} notify={setMessage} />}
        {tab === "entries" && <RosterEntries clubId={club.id} notify={setMessage} />}
      </Section>
    </>
  );
}

function ClubProfile({
  club,
  onSaved,
  notify,
}: {
  club: Club;
  onSaved: (c: Club) => void;
  notify: (m: string) => void;
}) {
  const [form, setForm] = useState<Club>(club);
  const [saving, setSaving] = useState(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const { data, error } = await supabase
      .from("clubs")
      .update({
        name: form.name,
        province: form.province,
        district: form.district,
        city: form.city,
        head_coach: form.head_coach,
        email: form.email,
        phone: form.phone,
        founded: form.founded,
        schedule: form.schedule,
        description: form.description,
      })
      .eq("id", club.id)
      .select()
      .single();
    setSaving(false);
    if (error) return notify(error.message);
    onSaved(data as Club);
    notify("Club profile saved.");
  };

  const set = (k: keyof Club) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  return (
    <form onSubmit={save} className="grid gap-4 md:grid-cols-2 max-w-4xl">
      <div>
        <span className={label}>Club name</span>
        <input className={input} value={form.name} onChange={set("name")} />
      </div>
      <div>
        <span className={label}>Head coach</span>
        <input className={input} value={form.head_coach ?? ""} onChange={set("head_coach")} />
      </div>
      <div>
        <span className={label}>Province</span>
        <input className={input} value={form.province} onChange={set("province")} />
      </div>
      <div>
        <span className={label}>District</span>
        <input className={input} value={form.district ?? ""} onChange={set("district")} />
      </div>
      <div>
        <span className={label}>City / Town</span>
        <input className={input} value={form.city ?? ""} onChange={set("city")} />
      </div>
      <div>
        <span className={label}>Founded</span>
        <input
          className={input}
          value={form.founded ?? ""}
          onChange={(e) => setForm({ ...form, founded: Number(e.target.value) || null })}
        />
      </div>
      <div>
        <span className={label}>Email</span>
        <input className={input} value={form.email ?? ""} onChange={set("email")} />
      </div>
      <div>
        <span className={label}>Phone</span>
        <input className={input} value={form.phone ?? ""} onChange={set("phone")} />
      </div>
      <div className="md:col-span-2">
        <span className={label}>Training schedule</span>
        <input className={input} value={form.schedule ?? ""} onChange={set("schedule")} />
      </div>
      <div className="md:col-span-2">
        <span className={label}>Description</span>
        <textarea
          className={`${input} min-h-24`}
          value={form.description ?? ""}
          onChange={set("description")}
        />
      </div>
      <div className="md:col-span-2">
        <button className={btn} disabled={saving}>
          <Save className="size-4" /> {saving ? "Saving…" : "Save changes"}
        </button>
      </div>
    </form>
  );
}

type Row = Record<string, string | number | null> & { id: string };

function useRoster(table: "club_athletes" | "club_coaches" | "club_entries", clubId: string) {
  const [rows, setRows] = useState<Row[]>([]);

  const load = () =>
    supabase
      .from(table)
      .select("*")
      .eq("club_id", clubId)
      .order("created_at", { ascending: false })
      .then(({ data }) => setRows((data ?? []) as Row[]));

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clubId, table]);

  return { rows, reload: load };
}

function RosterTable({
  columns,
  rows,
  onDelete,
}: {
  columns: { key: string; title: string }[];
  rows: Row[];
  onDelete: (id: string) => void;
}) {
  if (!rows.length)
    return <p className="text-sm text-muted-foreground">Nothing recorded yet.</p>;
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card">
      <table className="w-full text-left text-xs">
        <thead className="border-b border-border bg-muted/40 font-display uppercase tracking-wider text-muted-foreground">
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="px-4 py-3">
                {c.title}
              </th>
            ))}
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((r) => (
            <tr key={r.id} className="hover:bg-muted/20">
              {columns.map((c) => (
                <td key={c.key} className="px-4 py-3 text-foreground">
                  {r[c.key] ?? "—"}
                </td>
              ))}
              <td className="px-4 py-3 text-right">
                <button
                  onClick={() => onDelete(r.id)}
                  className="rounded-sm border border-input px-2 py-1 text-muted-foreground hover:text-destructive"
                  aria-label="Remove"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RosterAthletes({ clubId, notify }: { clubId: string; notify: (m: string) => void }) {
  const { rows, reload } = useRoster("club_athletes", clubId);
  const [form, setForm] = useState({
    full_name: "",
    gender: "",
    birth_year: "",
    belt: "",
    discipline: "",
    license_id: "",
  });

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("club_athletes").insert({
      club_id: clubId,
      full_name: form.full_name,
      gender: form.gender || null,
      birth_year: Number(form.birth_year) || null,
      belt: form.belt || null,
      discipline: form.discipline || null,
      license_id: form.license_id || null,
    });
    if (error) return notify(error.message);
    setForm({ full_name: "", gender: "", birth_year: "", belt: "", discipline: "", license_id: "" });
    reload();
    notify("Athlete added.");
  };

  const remove = async (id: string) => {
    await supabase.from("club_athletes").delete().eq("id", id);
    reload();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={add} className="grid gap-3 md:grid-cols-3">
        <input className={input} placeholder="Full name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required />
        <input className={input} placeholder="Gender" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} />
        <input className={input} placeholder="Birth year" value={form.birth_year} onChange={(e) => setForm({ ...form, birth_year: e.target.value })} />
        <input className={input} placeholder="Belt" value={form.belt} onChange={(e) => setForm({ ...form, belt: e.target.value })} />
        <input className={input} placeholder="Discipline" value={form.discipline} onChange={(e) => setForm({ ...form, discipline: e.target.value })} />
        <input className={input} placeholder="Licence number" value={form.license_id} onChange={(e) => setForm({ ...form, license_id: e.target.value })} />
        <div className="md:col-span-3">
          <button className={btn}>
            <Plus className="size-4" /> Add athlete
          </button>
        </div>
      </form>
      <RosterTable
        rows={rows}
        onDelete={remove}
        columns={[
          { key: "full_name", title: "Name" },
          { key: "gender", title: "Gender" },
          { key: "birth_year", title: "Birth year" },
          { key: "belt", title: "Belt" },
          { key: "discipline", title: "Discipline" },
          { key: "license_id", title: "Licence" },
        ]}
      />
    </div>
  );
}

function RosterCoaches({ clubId, notify }: { clubId: string; notify: (m: string) => void }) {
  const { rows, reload } = useRoster("club_coaches", clubId);
  const [form, setForm] = useState({ full_name: "", level: "", specialization: "", email: "", phone: "" });

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("club_coaches").insert({
      club_id: clubId,
      full_name: form.full_name,
      level: form.level || null,
      specialization: form.specialization || null,
      email: form.email || null,
      phone: form.phone || null,
    });
    if (error) return notify(error.message);
    setForm({ full_name: "", level: "", specialization: "", email: "", phone: "" });
    reload();
    notify("Coach added.");
  };

  const remove = async (id: string) => {
    await supabase.from("club_coaches").delete().eq("id", id);
    reload();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={add} className="grid gap-3 md:grid-cols-3">
        <input className={input} placeholder="Full name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required />
        <input className={input} placeholder="Level" value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} />
        <input className={input} placeholder="Specialization" value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} />
        <input className={input} placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className={input} placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <div className="md:col-span-3">
          <button className={btn}>
            <Plus className="size-4" /> Add coach
          </button>
        </div>
      </form>
      <RosterTable
        rows={rows}
        onDelete={remove}
        columns={[
          { key: "full_name", title: "Name" },
          { key: "level", title: "Level" },
          { key: "specialization", title: "Specialization" },
          { key: "email", title: "Email" },
          { key: "phone", title: "Phone" },
        ]}
      />
    </div>
  );
}

function RosterEntries({ clubId, notify }: { clubId: string; notify: (m: string) => void }) {
  const { rows, reload } = useRoster("club_entries", clubId);
  const [form, setForm] = useState({ competition: "", athlete_name: "", category: "", notes: "" });

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("club_entries").insert({
      club_id: clubId,
      competition: form.competition,
      athlete_name: form.athlete_name,
      category: form.category || null,
      notes: form.notes || null,
    });
    if (error) return notify(error.message);
    setForm({ competition: "", athlete_name: "", category: "", notes: "" });
    reload();
    notify("Entry submitted.");
  };

  const remove = async (id: string) => {
    await supabase.from("club_entries").delete().eq("id", id);
    reload();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={add} className="grid gap-3 md:grid-cols-2">
        <input className={input} placeholder="Competition" value={form.competition} onChange={(e) => setForm({ ...form, competition: e.target.value })} required />
        <input className={input} placeholder="Athlete name" value={form.athlete_name} onChange={(e) => setForm({ ...form, athlete_name: e.target.value })} required />
        <input className={input} placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input className={input} placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <div className="md:col-span-2">
          <button className={btn}>
            <Plus className="size-4" /> Submit entry
          </button>
        </div>
      </form>
      <RosterTable
        rows={rows}
        onDelete={remove}
        columns={[
          { key: "competition", title: "Competition" },
          { key: "athlete_name", title: "Athlete" },
          { key: "category", title: "Category" },
          { key: "status", title: "Status" },
        ]}
      />
    </div>
  );
}
