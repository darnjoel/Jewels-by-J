-- Live Client Cam videos stored in Postgres.
-- Public can read videos; only verified admins (via store-api service_role) can add or remove them.
create table if not exists public.client_videos (
    id text primary key,
    title text not null,
    tag text not null default 'Client Cam',
    video_url text not null,
    sort_order integer not null default 100,
    created_at timestamptz not null default now()
);

alter table public.client_videos enable row level security;

revoke all on table public.client_videos from anon, authenticated;
grant select on table public.client_videos to anon, authenticated;
grant all on table public.client_videos to service_role;

drop policy if exists "Public can read client videos" on public.client_videos;
create policy "Public can read client videos"
    on public.client_videos
    for select
    to anon, authenticated
    using (true);

-- Seed the 16 default Client Cam videos.
insert into public.client_videos (id, title, tag, video_url, sort_order)
values
    ('v1', 'Butterfly Gold Charm Bracelet', 'Charm Bracelet', 'videos/bf bracelet.MP4', 1),
    ('v2', 'Custom Signature Nameplate Drop', 'Nameplate Necklace', 'videos/five.MP4', 2),
    ('v3', 'Heirloom Presentation Keepsake Box', 'Unboxing Moments', 'videos/gift1.MP4', 3),
    ('v4', 'Luxury Ring Box Opening', 'Engagement Moment', 'videos/gift2.MP4', 4),
    ('v5', 'Duo Tone Calligraphy Script', 'Custom Jewelry', 'videos/gift3.MOV', 5),
    ('v6', 'Gold Vermeil Layering Chain', 'Layering Set', 'videos/gift4.MP4', 6),
    ('v7', 'Empress Monogram Necklace', 'Custom Monogram', 'videos/her eyes.MOV', 7),
    ('v8', 'Founder''s Studio Polish', 'Behind the Scenes', 'videos/missj.MOV', 8),
    ('v9', 'Twin Butterfly Wrist Stack', 'Client Wrist Cam', 'videos/one.MP4', 9),
    ('v10', 'Sterling Silver Cuban ID Bracelet', 'Silver Collection', 'videos/six.MP4', 10),
    ('v11', 'Royal Crown Cuban Nameplate', 'Custom Crafting', 'videos/three.MP4', 11),
    ('v12', 'Dainty Initial Shimmer Chain', 'Minimalist Luxe', 'videos/two.MP4', 12),
    ('v13', 'Client Unboxing Reaction', 'Client Experience', 'videos/vid1.MP4', 13),
    ('v14', 'Artisan Quality Inspection', 'Quality Check', 'videos/vid2.MOV', 14),
    ('v15', 'Gold Figaro Initial Bracelet', 'Custom Figaro', 'videos/asante.MOV', 15),
    ('v16', 'Full Collection Studio Showcase', 'Seasonal Drop', 'videos/four.MOV', 16)
on conflict (id) do nothing;

-- Optional helper & public Storage bucket so admins can upload video files directly from the dashboard.
create or replace function public.is_current_user_store_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
    select exists (
        select 1
        from public.store_admins
        where user_id = auth.uid()
          and is_active = true
    );
$$;

revoke all on function public.is_current_user_store_admin() from public, anon;
grant execute on function public.is_current_user_store_admin() to authenticated, service_role;

insert into storage.buckets (id, name, public)
values ('client-videos', 'client-videos', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can view client videos bucket" on storage.objects;
create policy "Public can view client videos bucket"
    on storage.objects
    for select
    to anon, authenticated
    using (bucket_id = 'client-videos');

drop policy if exists "Admins can upload client videos" on storage.objects;
create policy "Admins can upload client videos"
    on storage.objects
    for insert
    to authenticated
    with check (bucket_id = 'client-videos' and public.is_current_user_store_admin());

drop policy if exists "Admins can delete client videos" on storage.objects;
create policy "Admins can delete client videos"
    on storage.objects
    for delete
    to authenticated
    using (bucket_id = 'client-videos' and public.is_current_user_store_admin());
