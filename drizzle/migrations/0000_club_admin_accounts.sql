-- Roles ---------------------------------------------------------------
create type public.app_role as enum ('superadmin', 'club_admin');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  phone text,
  photo_url text,
  created_at timestamptz not null default now()
);
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

-- Clubs ---------------------------------------------------------------
create table public.clubs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  province text not null default 'Kigali City',
  district text,
  city text,
  head_coach text,
  email text,
  phone text,
  founded integer,
  schedule text,
  description text,
  logo_url text,
  status text not null default 'Active',
  admin_user_id uuid references auth.users(id) on delete set null,
  admin_email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.clubs to anon;
grant select, insert, update, delete on public.clubs to authenticated;
grant all on public.clubs to service_role;
alter table public.clubs enable row level security;

create or replace function public.is_club_admin(_user_id uuid, _club_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.clubs where id = _club_id and admin_user_id = _user_id)
$$;

create table public.club_athletes (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  full_name text not null,
  gender text,
  birth_year integer,
  belt text,
  discipline text,
  license_id text,
  status text not null default 'Active',
  created_at timestamptz not null default now()
);
grant select on public.club_athletes to anon;
grant select, insert, update, delete on public.club_athletes to authenticated;
grant all on public.club_athletes to service_role;
alter table public.club_athletes enable row level security;

create table public.club_coaches (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  full_name text not null,
  level text,
  specialization text,
  email text,
  phone text,
  status text not null default 'Active',
  created_at timestamptz not null default now()
);
grant select on public.club_coaches to anon;
grant select, insert, update, delete on public.club_coaches to authenticated;
grant all on public.club_coaches to service_role;
alter table public.club_coaches enable row level security;

create table public.club_entries (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  competition text not null,
  athlete_name text not null,
  category text,
  notes text,
  status text not null default 'Submitted',
  created_at timestamptz not null default now()
);
grant select on public.club_entries to anon;
grant select, insert, update, delete on public.club_entries to authenticated;
grant all on public.club_entries to service_role;
alter table public.club_entries enable row level security;

-- Policies ------------------------------------------------------------
create policy "own profile read" on public.profiles for select to authenticated
  using (id = auth.uid() or public.has_role(auth.uid(), 'superadmin'));
create policy "own profile insert" on public.profiles for insert to authenticated
  with check (id = auth.uid());
create policy "own profile update" on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

create policy "roles read" on public.user_roles for select to authenticated
  using (user_id = auth.uid() or public.has_role(auth.uid(), 'superadmin'));

create policy "clubs public read" on public.clubs for select to anon, authenticated using (true);
create policy "clubs superadmin write" on public.clubs for all to authenticated
  using (public.has_role(auth.uid(), 'superadmin'))
  with check (public.has_role(auth.uid(), 'superadmin'));
create policy "clubs admin update own" on public.clubs for update to authenticated
  using (admin_user_id = auth.uid()) with check (admin_user_id = auth.uid());

create policy "athletes public read" on public.club_athletes for select to anon, authenticated using (true);
create policy "athletes manage" on public.club_athletes for all to authenticated
  using (public.has_role(auth.uid(), 'superadmin') or public.is_club_admin(auth.uid(), club_id))
  with check (public.has_role(auth.uid(), 'superadmin') or public.is_club_admin(auth.uid(), club_id));

create policy "coaches public read" on public.club_coaches for select to anon, authenticated using (true);
create policy "coaches manage" on public.club_coaches for all to authenticated
  using (public.has_role(auth.uid(), 'superadmin') or public.is_club_admin(auth.uid(), club_id))
  with check (public.has_role(auth.uid(), 'superadmin') or public.is_club_admin(auth.uid(), club_id));

create policy "entries public read" on public.club_entries for select to anon, authenticated using (true);
create policy "entries manage" on public.club_entries for all to authenticated
  using (public.has_role(auth.uid(), 'superadmin') or public.is_club_admin(auth.uid(), club_id))
  with check (public.has_role(auth.uid(), 'superadmin') or public.is_club_admin(auth.uid(), club_id));

-- Profile auto-creation ------------------------------------------------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, phone)
  values (new.id, new.email,
          new.raw_user_meta_data ->> 'full_name',
          new.raw_user_meta_data ->> 'phone')
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
