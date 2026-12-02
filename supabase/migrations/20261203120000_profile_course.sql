-- Which course a student says they are studying: 'gcse', 'alevel' or 'both'. Optional (null until they
-- choose on the account page). It only decides what the dashboard and Practise show first; it does not
-- unlock or lock any content. Like weekly_reports, students may change only this one extra column on
-- their own profile.
alter table public.profiles add column if not exists course text check (course in ('gcse', 'alevel', 'both'));
grant update (course) on public.profiles to authenticated;

notify pgrst, 'reload schema';
