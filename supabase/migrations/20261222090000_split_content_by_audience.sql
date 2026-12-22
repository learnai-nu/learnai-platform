-- Split all content into two audiences: 'private' and 'work' (a row can be both).
--
-- Fail closed: new rows are 'work' until someone chooses otherwise, and work-only
-- rows are invisible to visitors while private.audience_settings.work_enabled is
-- false. It must stay false during the notice period (docs/notice-period.md).
begin;

create schema if not exists private;

create table if not exists private.audience_settings (
  id boolean primary key default true check (id),
  work_enabled boolean not null default false,
  updated_at timestamptz not null default now()
);
insert into private.audience_settings (id) values (true) on conflict (id) do nothing;
alter table private.audience_settings enable row level security;
revoke all on private.audience_settings from public, anon, authenticated;

create table if not exists private.notice_period_backup (
  id bigserial primary key,
  table_name text not null,
  row_id uuid not null,
  data jsonb not null,
  reason text not null,
  created_at timestamptz not null default now()
);
alter table private.notice_period_backup enable row level security;
revoke all on private.notice_period_backup from public, anon, authenticated;

do $$
declare t text;
begin
  foreach t in array array['content_items','use_cases','tools','resources','events','courses'] loop
    execute format('alter table public.%I add column if not exists audience text[] not null default array[''work'']::text[]', t);
    execute format('alter table public.%I drop constraint if exists %I', t, t || '_audience_check');
    execute format('alter table public.%I add constraint %I check (cardinality(audience) between 1 and 2 and audience <@ array[''private'',''work'']::text[])', t, t || '_audience_check');
  end loop;
end $$;

-- First tagging. Everything not listed keeps the default, 'work'.
update public.content_items set audience = array['private','work'] where status = 'published' and type in ('news','prompt');
update public.tools set audience = array['private','work'] where published;
update public.resources set audience = array['private','work'] where published;
update public.courses set audience = array['private'] where slug = 'ai-i-praksis-dit-foerste-kursus';

create or replace function private.audience_visible(row_audience text[])
returns boolean
language sql
stable
security definer
set search_path to 'pg_catalog', 'pg_temp'
as $$
  select 'private' = any(row_audience)
    or coalesce((select s.work_enabled from private.audience_settings s where s.id), false);
$$;
revoke all on function private.audience_visible(text[]) from public;
grant execute on function private.audience_visible(text[]) to anon, authenticated;

alter policy published_content_public_read on public.content_items
  using (status = 'published'::public.content_status and private.audience_visible(audience));
alter policy published_courses_public_read on public.courses
  using (status = 'published'::public.content_status and private.audience_visible(audience));
alter policy tools_public_read on public.tools using (published and private.audience_visible(audience));
alter policy use_cases_public_read on public.use_cases using (published and private.audience_visible(audience));
alter policy resources_public_read on public.resources using (published and private.audience_visible(audience));
alter policy events_public_read on public.events using (published and private.audience_visible(audience));

-- SECURITY DEFINER bypasses the courses policy, so the audience is checked here too.
create or replace function private.can_access_lesson(target_lesson_id uuid)
returns boolean
language sql
stable
security definer
set search_path to 'public', 'auth', 'pg_temp'
as $$
  select exists (
    select 1
    from public.lessons l
    join public.course_modules m on m.id = l.module_id
    join public.courses c on c.id = m.course_id
    where l.id = target_lesson_id
      and c.status = 'published'::public.content_status
      and private.audience_visible(c.audience)
      and (
        l.is_preview = true
        or c.price_dkk = 0
        or exists (
          select 1
          from public.enrollments e
          where e.course_id = c.id
            and e.user_id = auth.uid()
            and e.status in ('active'::public.enrollment_status, 'completed'::public.enrollment_status)
        )
      )
  );
$$;

commit;
