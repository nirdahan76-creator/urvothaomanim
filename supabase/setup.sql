-- =====================================================================
--  אזור העדכון לעסקים – הגדרת Supabase (מריצים פעם אחת ב-SQL Editor)
--  אף טבלה לא פתוחה ישירות לציבור (RLS בלי מדיניות). הכול עובר דרך פונקציות:
--   • לעסק:   biz_for_token, start_request, submit_request  (עם הקוד האישי שלו)
--   • לכולם:  pending_count  (רק מספר, בלי תוכן)
--   • לעורך:  admin_*  (עם הסיסמה של העורך, שנשמרת כאן רק כ-hash)
--  תמונות: דלי biz-photos, ציבורי לקריאה; העלאה רק לתיקייה של בקשה פתוחה מהשעה האחרונה.
-- =====================================================================

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.biz_tokens (
  token text primary key,
  biz_id text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create index if not exists biz_tokens_biz on public.biz_tokens (biz_id) where active;

create table if not exists public.biz_requests (
  id uuid primary key default gen_random_uuid(),
  biz_id text not null,
  token text not null references public.biz_tokens(token),
  status text not null default 'draft' check (status in ('draft','pending','approved','rejected')),
  payload jsonb,
  created_at timestamptz not null default now(),
  submitted_at timestamptz,
  resolved_at timestamptz,
  admin_note text
);
create index if not exists biz_requests_status on public.biz_requests (status, submitted_at);

create table if not exists public.app_admin (
  id int primary key default 1 check (id = 1),
  secret_hash text not null
);

alter table public.biz_tokens   enable row level security;
alter table public.biz_requests enable row level security;
alter table public.app_admin    enable row level security;
revoke all on public.biz_tokens, public.biz_requests, public.app_admin from anon, authenticated;

-- ---------- עזר ----------
create or replace function public._is_admin(s text) returns boolean
language sql stable security definer set search_path = public, extensions as $$
  select exists (select 1 from app_admin where secret_hash = extensions.crypt(coalesce(s, ''), secret_hash));
$$;
revoke all on function public._is_admin(text) from public, anon, authenticated;

-- ---------- לעסק ----------
create or replace function public.biz_for_token(t text) returns text
language sql stable security definer set search_path = public as $$
  select biz_id from biz_tokens where token = t and active;
$$;

create or replace function public.start_request(t text) returns uuid
language plpgsql security definer set search_path = public as $$
declare b text; n int; r uuid;
begin
  select biz_id into b from biz_tokens where token = t and active;
  if b is null then raise exception 'bad_token'; end if;
  select count(*) into n from biz_requests where token = t and created_at > now() - interval '1 day';
  if n >= 20 then raise exception 'too_many'; end if;
  insert into biz_requests (biz_id, token) values (b, t) returning id into r;
  return r;
end $$;

create or replace function public.submit_request(t text, req uuid, p jsonb) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if length(p::text) > 20000 then raise exception 'too_big'; end if;
  update biz_requests set payload = p, status = 'pending', submitted_at = now()
    where id = req and token = t and status = 'draft'
      and exists (select 1 from biz_tokens where token = t and active);
  if not found then raise exception 'bad_request'; end if;
  -- בקשה חדשה מחליפה בקשה קודמת של אותו עסק שעוד לא טופלה
  update biz_requests set status = 'rejected', resolved_at = now(), admin_note = 'הוחלפה בבקשה חדשה'
    where biz_id = (select biz_id from biz_requests where id = req) and status = 'pending' and id <> req;
  return true;
end $$;

-- ---------- לכולם ----------
create or replace function public.pending_count() returns int
language sql stable security definer set search_path = public as $$
  select count(*)::int from biz_requests where status = 'pending';
$$;

-- ---------- לעורך ----------
create or replace function public.admin_check(s text) returns boolean
language sql stable security definer set search_path = public as $$ select _is_admin(s); $$;

create or replace function public.admin_list(s text) returns setof biz_requests
language plpgsql stable security definer set search_path = public as $$
begin
  if not _is_admin(s) then raise exception 'not_admin'; end if;
  return query select * from biz_requests where status = 'pending' order by submitted_at;
end $$;

create or replace function public.admin_resolve(s text, req uuid, st text, note text default null) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if not _is_admin(s) then raise exception 'not_admin'; end if;
  if st not in ('approved','rejected') then raise exception 'bad_status'; end if;
  update biz_requests set status = st, resolved_at = now(), admin_note = note where id = req and status = 'pending';
  return found;
end $$;

-- קישורים: מחזיר את הקוד הפעיל של כל עסק ברשימה (ויוצר אם אין). renew = לבטל את הישן ולתת חדש.
create or replace function public.admin_tokens(s text, ids text[], renew boolean default false)
returns table (biz_id text, token text)
language plpgsql security definer set search_path = public, extensions as $$
declare i text;
begin
  if not _is_admin(s) then raise exception 'not_admin'; end if;
  foreach i in array ids loop
    if renew then update biz_tokens set active = false where biz_tokens.biz_id = i and active; end if;
    if not exists (select 1 from biz_tokens t where t.biz_id = i and t.active) then
      insert into biz_tokens (token, biz_id)
        values (translate(encode(extensions.gen_random_bytes(12), 'base64'), '+/=', 'xy'), i);
    end if;
  end loop;
  return query select t.biz_id, t.token from biz_tokens t where t.active and t.biz_id = any(ids);
end $$;

revoke all on function public.admin_list(text), public.admin_resolve(text, uuid, text, text),
  public.admin_tokens(text, text[], boolean) from public;
grant execute on function public.biz_for_token(text), public.start_request(text), public.submit_request(text, uuid, jsonb),
  public.pending_count(), public.admin_check(text), public.admin_list(text),
  public.admin_resolve(text, uuid, text, text), public.admin_tokens(text, text[], boolean) to anon, authenticated;

-- ---------- תמונות ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('biz-photos', 'biz-photos', true, 3145728, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create or replace function public._open_request(folder text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from biz_requests
    where id::text = folder and status = 'draft' and created_at > now() - interval '1 hour');
$$;
grant execute on function public._open_request(text) to anon, authenticated;

drop policy if exists "biz photos upload to open request" on storage.objects;
create policy "biz photos upload to open request" on storage.objects
  for insert to anon, authenticated
  with check (bucket_id = 'biz-photos' and public._open_request((storage.foldername(name))[1]));

-- ---------- סיסמת העורך (מריצים בנפרד, עם הסיסמה שלכם) ----------
-- insert into public.app_admin (id, secret_hash) values (1, extensions.crypt('הסיסמה', extensions.gen_salt('bf')))
--   on conflict (id) do update set secret_hash = excluded.secret_hash;
