-- Practice tasks for alevel data structures: rows so attempts, XP and skill tracking have something to point at.
-- Wording, hints and tests are in src/content/alevel-data-structures.json; every task's reference solution was run
-- against its exact test cases in Pyodide 0.26.4. Idempotent.
insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, practice_only) values
('alevel-data-structures-p-17', 'alevel', 'data structures', 'Where is it in the list?', 'See lesson content.', 2, 15, true)
on conflict (slug) do nothing;
