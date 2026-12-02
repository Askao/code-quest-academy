-- Lesson tasks for alevel data structures: rows so attempts, XP and skill tracking have something to point at.
-- Wording, hints and tests are in src/content/alevel-data-structures.json; every task's reference solution was run
-- against its exact test cases in Pyodide 0.26.4. Idempotent.
insert into public.challenges (slug, track, topic, title, brief, difficulty, xp) values
('alevel-data-structures-t1-01', 'alevel', 'data structures', 'A stack with a limit', 'See lesson content.', 3, 20),
('alevel-data-structures-t1-02', 'alevel', 'data structures', 'How deeply nested?', 'See lesson content.', 3, 20),
('alevel-data-structures-t1-03', 'alevel', 'data structures', 'Taking turns', 'See lesson content.', 4, 25),
('alevel-data-structures-t1-stretch', 'alevel', 'data structures', 'The next bigger number', 'See lesson content.', 5, 40),
('alevel-data-structures-t2-01', 'alevel', 'data structures', 'Along the diagonals', 'See lesson content.', 2, 15),
('alevel-data-structures-t2-02', 'alevel', 'data structures', 'Words by first letter', 'See lesson content.', 3, 20),
('alevel-data-structures-t2-03', 'alevel', 'data structures', 'Counting collisions', 'See lesson content.', 4, 25),
('alevel-data-structures-t2-stretch', 'alevel', 'data structures', 'Top of every subject', 'See lesson content.', 5, 40),
('alevel-data-structures-t3-01', 'alevel', 'data structures', 'Add to the front', 'See lesson content.', 2, 15),
('alevel-data-structures-t3-02', 'alevel', 'data structures', 'The middle node', 'See lesson content.', 4, 25),
('alevel-data-structures-t3-03', 'alevel', 'data structures', 'Reverse the chain', 'See lesson content.', 4, 25),
('alevel-data-structures-t3-stretch', 'alevel', 'data structures', 'Merge two sorted chains', 'See lesson content.', 5, 40),
('alevel-data-structures-t4-01', 'alevel', 'data structures', 'An adjacency matrix', 'See lesson content.', 3, 20),
('alevel-data-structures-t4-02', 'alevel', 'data structures', 'Smallest and largest in a tree', 'See lesson content.', 3, 20),
('alevel-data-structures-t4-03', 'alevel', 'data structures', 'Steps to find a value', 'See lesson content.', 4, 25),
('alevel-data-structures-t4-stretch', 'alevel', 'data structures', 'Delete from a tree', 'See lesson content.', 5, 40)
on conflict (slug) do nothing;
