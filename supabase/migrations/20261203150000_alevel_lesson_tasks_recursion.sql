-- Lesson tasks for alevel recursion: rows so attempts, XP and skill tracking have something to point at.
-- Wording, hints and tests are in src/content/alevel-recursion.json; every task's reference solution was run
-- against its exact test cases in Pyodide 0.26.4. Idempotent.
insert into public.challenges (slug, track, topic, title, brief, difficulty, xp) values
('alevel-recursion-t1-01', 'alevel', 'recursion', 'Count down, then lift off', 'See lesson content.', 1, 10),
('alevel-recursion-t1-02', 'alevel', 'recursion', 'Count the digits', 'See lesson content.', 2, 15),
('alevel-recursion-t1-03', 'alevel', 'recursion', 'Sum of the odd numbers', 'See lesson content.', 3, 20),
('alevel-recursion-t1-stretch', 'alevel', 'recursion', 'Watch the call stack', 'See lesson content.', 5, 40),
('alevel-recursion-t2-01', 'alevel', 'recursion', 'Product of the digits', 'See lesson content.', 2, 15),
('alevel-recursion-t2-02', 'alevel', 'recursion', 'Count the vowels', 'See lesson content.', 3, 20),
('alevel-recursion-t2-03', 'alevel', 'recursion', 'Repeat a string', 'See lesson content.', 3, 20),
('alevel-recursion-t2-stretch', 'alevel', 'recursion', 'A palindrome sentence', 'See lesson content.', 5, 40),
('alevel-recursion-t3-01', 'alevel', 'recursion', 'Fibonacci with a loop', 'See lesson content.', 2, 15),
('alevel-recursion-t3-02', 'alevel', 'recursion', 'Memoised Fibonacci', 'See lesson content.', 3, 20),
('alevel-recursion-t3-03', 'alevel', 'recursion', 'Power by squaring', 'See lesson content.', 4, 25),
('alevel-recursion-t3-stretch', 'alevel', 'recursion', 'Routes through a big grid', 'See lesson content.', 5, 40)
on conflict (slug) do nothing;
