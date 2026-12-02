-- Which course a student says they are studying: 'gcse', 'alevel' or 'both'. It only decides what the
-- dashboard and Practise show first; it does not unlock or lock any content (GCSE is open to everyone, and
-- A level still appears for anyone in an A level class or who has done A level tasks). Like weekly_reports,
-- students may change only this one extra column on their own profile.
alter table public.profiles add column if not exists course text check (course in ('gcse', 'alevel', 'both'));

-- Every account that exists today starts on GCSE, and so does every new one. The account page lets a
-- student switch to A level or both.
alter table public.profiles alter column course set default 'gcse';
update public.profiles set course = 'gcse' where course is null;

grant update (course) on public.profiles to authenticated;

notify pgrst, 'reload schema';
