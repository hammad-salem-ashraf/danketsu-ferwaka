import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

type ClubInput = {
  name: string;
  slug: string;
  province: string;
  district?: string;
  city?: string;
  headCoach?: string;
  email?: string;
  phone?: string;
  founded?: number;
  schedule?: string;
  description?: string;
  adminEmail: string;
  adminFullName: string;
  adminPhone?: string;
  redirectTo: string;
};

/** Grants the superadmin role to the caller when no superadmin exists yet. */
export const claimSuperadmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { count, error: countError } = await supabaseAdmin
      .from("user_roles")
      .select("id", { count: "exact", head: true })
      .eq("role", "superadmin");
    if (countError) throw new Error(countError.message);
    if ((count ?? 0) > 0) return { claimed: false as const };

    const { error } = await supabaseAdmin
      .from("user_roles")
      .insert({ user_id: context.userId, role: "superadmin" });
    if (error) throw new Error(error.message);
    return { claimed: true as const };
  });

/** Returns the caller's roles and the club they administer, if any. */
export const getMyAccess = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const [{ data: roles }, { data: club }, { data: profile }] = await Promise.all([
      supabase.from("user_roles").select("role").eq("user_id", userId),
      supabase.from("clubs").select("*").eq("admin_user_id", userId).maybeSingle(),
      supabase.from("profiles").select("*").eq("id", userId).maybeSingle(),
    ]);
    return {
      roles: (roles ?? []).map((r) => r.role as string),
      club: club ?? null,
      profile: profile ?? null,
    };
  });

/**
 * Superadmin registers a club and invites its administrator by email.
 * The invited person receives a link to set a password and sign in.
 */
export const registerClubWithAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: ClubInput) => {
    if (!input.name?.trim()) throw new Error("Club name is required");
    if (!input.slug?.trim()) throw new Error("Club identifier is required");
    if (!input.adminEmail?.trim()) throw new Error("Club admin email is required");
    if (!input.adminFullName?.trim()) throw new Error("Club admin name is required");
    return input;
  })
  .handler(async ({ data, context }) => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "superadmin",
    });
    if (roleError) throw new Error(roleError.message);
    if (!isAdmin) throw new Error("Only a federation superadmin can register clubs.");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // Invite (or find) the club administrator account.
    let adminUserId: string | null = null;
    const invite = await supabaseAdmin.auth.admin.inviteUserByEmail(data.adminEmail, {
      redirectTo: data.redirectTo,
      data: { full_name: data.adminFullName, phone: data.adminPhone ?? null },
    });

    if (invite.error) {
      // Already registered: reuse the existing account.
      const { data: list } = await supabaseAdmin.auth.admin.listUsers();
      const existing = list?.users?.find(
        (u) => u.email?.toLowerCase() === data.adminEmail.toLowerCase(),
      );
      if (!existing) throw new Error(invite.error.message);
      adminUserId = existing.id;
    } else {
      adminUserId = invite.data.user?.id ?? null;
    }
    if (!adminUserId) throw new Error("Could not create the club administrator account.");

    await supabaseAdmin.from("profiles").upsert({
      id: adminUserId,
      email: data.adminEmail,
      full_name: data.adminFullName,
      phone: data.adminPhone ?? null,
    });

    await supabaseAdmin
      .from("user_roles")
      .upsert({ user_id: adminUserId, role: "club_admin" }, { onConflict: "user_id,role" });

    const { data: club, error: clubError } = await supabaseAdmin
      .from("clubs")
      .upsert(
        {
          slug: data.slug,
          name: data.name,
          province: data.province,
          district: data.district ?? null,
          city: data.city ?? null,
          head_coach: data.headCoach ?? null,
          email: data.email ?? null,
          phone: data.phone ?? null,
          founded: data.founded ?? null,
          schedule: data.schedule ?? null,
          description: data.description ?? null,
          admin_user_id: adminUserId,
          admin_email: data.adminEmail,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "slug" },
      )
      .select()
      .single();
    if (clubError) throw new Error(clubError.message);

    return { club, invited: !invite.error };
  });

/** Re-sends the invitation email to a club's administrator. */
export const resendClubAdminInvite = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { clubId: string; redirectTo: string }) => input)
  .handler(async ({ data, context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "superadmin",
    });
    if (!isAdmin) throw new Error("Only a federation superadmin can resend invitations.");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: club, error } = await supabaseAdmin
      .from("clubs")
      .select("admin_email")
      .eq("id", data.clubId)
      .single();
    if (error || !club?.admin_email) throw new Error("This club has no administrator email.");

    const { error: inviteError } = await supabaseAdmin.auth.admin.inviteUserByEmail(
      club.admin_email,
      { redirectTo: data.redirectTo },
    );
    if (inviteError) throw new Error(inviteError.message);
    return { ok: true };
  });
