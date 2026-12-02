-- Capstone projects for Getting started, Files, Databases, Robust programs and Searching & sorting: a three-part
-- build each. Wording, hints and tests are in src/content/gcse-*.json; every reference solution was run against its
-- exact test cases (Pyodide 0.26.4 for Python, sql.js for SQL). Idempotent.
insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, is_project) values
('gcse-getting-started-proj1a', 'gcse', 'getting-started', 'Trip card — Part A', 'See lesson content.', 2, 25, true),
('gcse-getting-started-proj1b', 'gcse', 'getting-started', 'Trip card — Part B', 'See lesson content.', 2, 30, true),
('gcse-getting-started-proj1c', 'gcse', 'getting-started', 'Trip card — Part C', 'See lesson content.', 3, 35, true),
('gcse-files-proj1a', 'gcse', 'files', 'Shopping basket — Part A', 'See lesson content.', 2, 30, true),
('gcse-files-proj1b', 'gcse', 'files', 'Shopping basket — Part B', 'See lesson content.', 3, 35, true),
('gcse-files-proj1c', 'gcse', 'files', 'Shopping basket — Part C', 'See lesson content.', 4, 40, true),
('gcse-databases-proj1a', 'gcse', 'databases', 'School office finder — Part A', 'See lesson content.', 2, 30, true),
('gcse-databases-proj1b', 'gcse', 'databases', 'School office finder — Part B', 'See lesson content.', 3, 35, true),
('gcse-databases-proj1c', 'gcse', 'databases', 'School office finder — Part C', 'See lesson content.', 4, 40, true),
('gcse-robust-programs-proj1a', 'gcse', 'robust-programs', 'Account sign-up checker — Part A', 'See lesson content.', 2, 30, true),
('gcse-robust-programs-proj1b', 'gcse', 'robust-programs', 'Account sign-up checker — Part B', 'See lesson content.', 3, 35, true),
('gcse-robust-programs-proj1c', 'gcse', 'robust-programs', 'Account sign-up checker — Part C', 'See lesson content.', 4, 40, true),
('gcse-searching-sorting-proj1a', 'gcse', 'searching-sorting', 'Score board — Part A', 'See lesson content.', 2, 30, true),
('gcse-searching-sorting-proj1b', 'gcse', 'searching-sorting', 'Score board — Part B', 'See lesson content.', 3, 35, true),
('gcse-searching-sorting-proj1c', 'gcse', 'searching-sorting', 'Score board — Part C', 'See lesson content.', 4, 40, true)
on conflict (slug) do nothing;
