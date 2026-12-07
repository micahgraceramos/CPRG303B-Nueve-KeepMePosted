create table if not exists public.tasks (
    id uuid primary key default gen_random_uuid (),
    user_id uuid not null default auth.uid () references auth.users (id) on delete cascade,
    title text not null check (
        char_length(title) between 1 and 60
    ),
    description text not null default '' check (
        char_length(description) <= 300
    ),
    course text not null,
    type text not null default 'task' check (
        type in (
            'task',
            'assignment',
            'quiz',
            'exam'
        )
    ),
    due_date date not null,
    due_time time,
    reminder text not null default 'none' check (
        reminder in (
            '1 hour',
            '2 days',
            '1 week',
            'none'
        )
    ),
    completed boolean not null default false,
    photo_path text,
    created_at timestamptz not null default now()
);

create index if not exists tasks_user_due_idx on public.tasks (user_id, due_date);

alter table public.tasks enable row level security;

-- New Supabase projects don't give signed-in users access to new tables,
-- so we grant it here. RLS (below) still limits each student to their own rows.
grant
select,
insert
,
update,
delete on public.tasks to authenticated;

create policy "Students can read their own tasks" on public.tasks for
select to authenticated using (
        (
            select auth.uid ()
        ) = user_id
    );

create policy "Students can add their own tasks" on public.tasks for
insert
    to authenticated
with
    check (
        (
            select auth.uid ()
        ) = user_id
    );

create policy "Students can change their own tasks" on public.tasks for
update to authenticated using (
    (
        select auth.uid ()
    ) = user_id
)
with
    check (
        (
            select auth.uid ()
        ) = user_id
    );

create policy "Students can delete their own tasks" on public.tasks for delete to authenticated using (
    (
        select auth.uid ()
    ) = user_id
);

insert into
    storage.buckets (id, name, public)
values (
        'task-photos',
        'task-photos',
        false
    ) on conflict (id) do nothing;

create policy "Students can view their own photos"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'task-photos'
         and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Students can upload into their own folder"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'task-photos'
              and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Students can replace their own photos"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'task-photos'
         and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Students can remove their own photos"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'task-photos'
         and (storage.foldername(name))[1] = (select auth.uid())::text);