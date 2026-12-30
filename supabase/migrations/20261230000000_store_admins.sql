-- Store administrators live in Postgres (never trusted from browser storage).
create table if not exists public.store_admins (
    email text primary key check (email = lower(email)),
    full_name text not null,
    role text not null default 'admin' check (role in ('owner', 'admin')),
    user_id uuid unique references auth.users(id) on delete set null,
    is_active boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- Register Jerrilyn Mensah as the store owner/admin in the database.
insert into public.store_admins (email, full_name, role, is_active)
values ('mensahjerrilyn@gmail.com', 'Jerrilyn Mensah', 'owner', true)
on conflict (email) do update
set full_name = excluded.full_name,
    role = excluded.role,
    is_active = true,
    updated_at = now();

-- Link existing auth.users row if Jerrilyn already has an account.
update public.store_admins sa
set user_id = u.id,
    updated_at = now()
from auth.users u
where lower(u.email) = sa.email
  and sa.user_id is distinct from u.id;

-- Deny all direct browser access; only the server-side service role can read/write.
alter table public.store_admins enable row level security;
revoke all on table public.store_admins from anon, authenticated;
grant all on table public.store_admins to service_role;

-- Server-side lookup helper for active store administrators.
create or replace function public.is_store_admin_email(p_email text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
    select exists (
        select 1
        from public.store_admins
        where email = lower(trim(coalesce(p_email, '')))
          and is_active = true
    );
$$;

revoke all on function public.is_store_admin_email(text)
    from public, anon, authenticated;
grant execute on function public.is_store_admin_email(text)
    to service_role;

-- Automatically tag auth.users app_metadata for verified store admins (BEFORE trigger: no FK write).
create or replace function public.sync_store_admin_app_metadata()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
    admin_row public.store_admins%rowtype;
begin
    if new.email is null then
        return new;
    end if;

    select * into admin_row
    from public.store_admins
    where email = lower(new.email)
      and is_active = true;

    if found and new.email_confirmed_at is not null then
        new.raw_app_meta_data := coalesce(new.raw_app_meta_data, '{}'::jsonb)
            || jsonb_build_object('admin', true, 'admin_role', admin_row.role);
    elsif found and new.email_confirmed_at is null then
        new.raw_app_meta_data := coalesce(new.raw_app_meta_data, '{}'::jsonb)
            - 'admin' - 'admin_role';
    end if;

    return new;
end;
$$;

revoke all on function public.sync_store_admin_app_metadata()
    from public, anon, authenticated;

drop trigger if exists trg_sync_store_admin_app_metadata on auth.users;
create trigger trg_sync_store_admin_app_metadata
    before insert or update of email, email_confirmed_at
    on auth.users
    for each row
    execute function public.sync_store_admin_app_metadata();

-- Automatically link auth.users.id -> public.store_admins.user_id (AFTER trigger: row exists for FK).
create or replace function public.link_store_admin_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    if new.email is null then
        return new;
    end if;

    update public.store_admins
    set user_id = new.id,
        updated_at = now()
    where email = lower(new.email)
      and is_active = true
      and user_id is distinct from new.id;

    return new;
end;
$$;

revoke all on function public.link_store_admin_user()
    from public, anon, authenticated;

drop trigger if exists trg_link_store_admin_user on auth.users;
create trigger trg_link_store_admin_user
    after insert or update of email, email_confirmed_at
    on auth.users
    for each row
    execute function public.link_store_admin_user();

-- Backfill raw_app_meta_data if Jerrilyn's auth account is already verified.
update auth.users u
set raw_app_meta_data = coalesce(u.raw_app_meta_data, '{}'::jsonb)
    || jsonb_build_object('admin', true, 'admin_role', sa.role)
from public.store_admins sa
where lower(u.email) = sa.email
  and sa.is_active = true
  and u.email_confirmed_at is not null
  and (
      coalesce((u.raw_app_meta_data->>'admin')::boolean, false) is distinct from true
      or u.raw_app_meta_data->>'admin_role' is distinct from sa.role
  );
