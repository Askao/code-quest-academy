-- Extra practice tasks so every lesson has at least 5: Getting started (lessons 1-3), Fundamentals (1-2), Selection (2, 4),
-- Iteration (4-5), Combining techniques (3), Databases (1), Searching & sorting (1, 2, 5) and Robust programs (3, 5).
-- Wording, hints and tests are in src/content/gcse-*.json; every reference solution was run against its exact test cases
-- (Pyodide 0.26.4 for Python tasks, sql.js for SQL). Idempotent.

insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, practice_only) values
('gcse-getting-started-p-21', 'gcse', 'getting-started', 'Say it twice', 'See lesson content.', 1, 10, true),
('gcse-getting-started-p-22', 'gcse', 'getting-started', 'About me', 'See lesson content.', 1, 10, true),
('gcse-getting-started-p-23', 'gcse', 'getting-started', 'A word and two numbers', 'See lesson content.', 2, 15, true),
('gcse-getting-started-p-24', 'gcse', 'getting-started', 'Three steps of stars', 'See lesson content.', 2, 15, true),
('gcse-getting-started-p-25', 'gcse', 'getting-started', 'A short menu', 'See lesson content.', 2, 15, true),
('gcse-getting-started-p-26', 'gcse', 'getting-started', 'Store a pet''s name', 'See lesson content.', 1, 10, true),
('gcse-getting-started-p-27', 'gcse', 'getting-started', 'Store the lives', 'See lesson content.', 1, 10, true),
('gcse-getting-started-p-28', 'gcse', 'getting-started', 'Move up a level', 'See lesson content.', 2, 15, true),
('gcse-getting-started-p-29', 'gcse', 'getting-started', 'A city and a country', 'See lesson content.', 2, 15, true),
('gcse-getting-started-p-30', 'gcse', 'getting-started', 'Copy a variable', 'See lesson content.', 2, 15, true),
('gcse-getting-started-p-31', 'gcse', 'getting-started', 'Ask two questions', 'See lesson content.', 1, 10, true),
('gcse-getting-started-p-32', 'gcse', 'getting-started', 'Swap the answers', 'See lesson content.', 1, 10, true),
('gcse-getting-started-p-33', 'gcse', 'getting-started', 'Three answers back', 'See lesson content.', 2, 15, true),
('gcse-getting-started-p-34', 'gcse', 'getting-started', 'Ask, then answer', 'See lesson content.', 2, 15, true)
on conflict (slug) do nothing;

insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, practice_only) values
('gcse-fundamentals-p-21', 'gcse', 'fundamentals', 'Start at ten, then add five', 'See lesson content.', 1, 10, true),
('gcse-fundamentals-p-22', 'gcse', 'fundamentals', 'Losing lives', 'See lesson content.', 1, 10, true),
('gcse-fundamentals-p-23', 'gcse', 'fundamentals', 'Swap using a third variable', 'See lesson content.', 2, 15, true),
('gcse-fundamentals-p-24', 'gcse', 'fundamentals', 'Capital letters matter', 'See lesson content.', 2, 15, true),
('gcse-fundamentals-p-25', 'gcse', 'fundamentals', 'A running total', 'See lesson content.', 2, 15, true),
('gcse-fundamentals-p-26', 'gcse', 'fundamentals', 'One of each type', 'See lesson content.', 1, 10, true),
('gcse-fundamentals-p-27', 'gcse', 'fundamentals', 'A price and a quantity', 'See lesson content.', 1, 10, true),
('gcse-fundamentals-p-28', 'gcse', 'fundamentals', 'A single character', 'See lesson content.', 2, 15, true),
('gcse-fundamentals-p-29', 'gcse', 'fundamentals', 'The number or the text?', 'See lesson content.', 2, 15, true)
on conflict (slug) do nothing;

insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, practice_only) values
('gcse-selection-p-21', 'gcse', 'selection', 'Is it hot?', 'See lesson content.', 1, 10, true),
('gcse-selection-p-22', 'gcse', 'selection', 'Tall enough to ride', 'See lesson content.', 1, 10, true),
('gcse-selection-p-23', 'gcse', 'selection', 'Exact change', 'See lesson content.', 2, 15, true),
('gcse-selection-p-24', 'gcse', 'selection', 'Gym membership fee', 'See lesson content.', 4, 30, true),
('gcse-selection-p-25', 'gcse', 'selection', 'Water usage', 'See lesson content.', 4, 30, true),
('gcse-selection-p-26', 'gcse', 'selection', 'Lunch deal', 'See lesson content.', 4, 30, true)
on conflict (slug) do nothing;

insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, practice_only) values
('gcse-iteration-p-21', 'gcse', 'iteration', 'Words until quit', 'See lesson content.', 2, 15, true),
('gcse-iteration-p-22', 'gcse', 'iteration', 'Ask for a valid age', 'See lesson content.', 3, 20, true),
('gcse-iteration-p-23', 'gcse', 'iteration', 'Months to save', 'See lesson content.', 3, 20, true),
('gcse-iteration-p-24', 'gcse', 'iteration', 'Highest and lowest until -1', 'See lesson content.', 4, 30, true),
('gcse-iteration-p-25', 'gcse', 'iteration', 'Passes and fails', 'See lesson content.', 4, 30, true),
('gcse-iteration-p-26', 'gcse', 'iteration', 'How many rises?', 'See lesson content.', 4, 30, true),
('gcse-iteration-p-27', 'gcse', 'iteration', 'Total of the even numbers', 'See lesson content.', 4, 30, true)
on conflict (slug) do nothing;

insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, practice_only) values
('gcse-combining-techniques-p-14', 'gcse', 'combining-techniques', 'Bus fares', 'See lesson content.', 4, 30, true),
('gcse-combining-techniques-p-15', 'gcse', 'combining-techniques', 'Warm days', 'See lesson content.', 4, 30, true)
on conflict (slug) do nothing;

insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, practice_only) values
('gcse-searching-sorting-p-23', 'gcse', 'searching-sorting', 'The first even number', 'See lesson content.', 2, 15, true),
('gcse-searching-sorting-p-24', 'gcse', 'searching-sorting', 'Which target is quicker to find?', 'See lesson content.', 3, 20, true),
('gcse-searching-sorting-p-25', 'gcse', 'searching-sorting', 'How many rounds of splitting?', 'See lesson content.', 2, 15, true),
('gcse-searching-sorting-p-26', 'gcse', 'searching-sorting', 'Merge two short lists', 'See lesson content.', 3, 20, true),
('gcse-searching-sorting-p-27', 'gcse', 'searching-sorting', 'Count the comparisons in a merge', 'See lesson content.', 3, 20, true),
('gcse-searching-sorting-p-28', 'gcse', 'searching-sorting', 'Sort each half', 'See lesson content.', 3, 20, true),
('gcse-searching-sorting-p-29', 'gcse', 'searching-sorting', 'Merge sort a list', 'See lesson content.', 4, 30, true)
on conflict (slug) do nothing;

insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, practice_only) values
('gcse-robust-programs-p-29', 'gcse', 'robust-programs', 'A function with a clear name', 'See lesson content.', 2, 15, true),
('gcse-robust-programs-p-30', 'gcse', 'robust-programs', 'Use a named constant', 'See lesson content.', 3, 20, true),
('gcse-robust-programs-p-31', 'gcse', 'robust-programs', 'Reuse the same check', 'See lesson content.', 3, 20, true),
('gcse-robust-programs-p-32', 'gcse', 'robust-programs', 'What should the program do?', 'See lesson content.', 3, 20, true),
('gcse-robust-programs-p-33', 'gcse', 'robust-programs', 'Did the test pass?', 'See lesson content.', 3, 20, true),
('gcse-robust-programs-p-34', 'gcse', 'robust-programs', 'Is the test plan complete?', 'See lesson content.', 4, 30, true)
on conflict (slug) do nothing;

insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, practice_only) values
('gcse-databases-p-11', 'gcse', 'databases', 'All the staff', 'See lesson content.', 1, 10, true),
('gcse-databases-p-12', 'gcse', 'databases', 'Just the student names', 'See lesson content.', 1, 10, true),
('gcse-databases-p-13', 'gcse', 'databases', 'House, then name', 'See lesson content.', 2, 15, true)
on conflict (slug) do nothing;
