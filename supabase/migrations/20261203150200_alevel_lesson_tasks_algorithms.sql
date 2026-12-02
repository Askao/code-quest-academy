-- Lesson tasks for alevel algorithms: rows so attempts, XP and skill tracking have something to point at.
-- Wording, hints and tests are in src/content/alevel-algorithms.json; every task's reference solution was run
-- against its exact test cases in Pyodide 0.26.4. Idempotent.
insert into public.challenges (slug, track, topic, title, brief, difficulty, xp) values
('alevel-algorithms-t1-01', 'alevel', 'algorithms', 'How many halvings?', 'See lesson content.', 1, 10),
('alevel-algorithms-t1-02', 'alevel', 'algorithms', 'Which is quicker?', 'See lesson content.', 2, 15),
('alevel-algorithms-t1-03', 'alevel', 'algorithms', 'Checking for a repeat', 'See lesson content.', 3, 20),
('alevel-algorithms-t1-stretch', 'alevel', 'algorithms', 'When the quadratic loses', 'See lesson content.', 5, 40),
('alevel-algorithms-t2-01', 'alevel', 'algorithms', 'Every place it appears', 'See lesson content.', 2, 15),
('alevel-algorithms-t2-02', 'alevel', 'algorithms', 'Searching a word list', 'See lesson content.', 3, 20),
('alevel-algorithms-t2-03', 'alevel', 'algorithms', 'Where does it belong?', 'See lesson content.', 4, 25),
('alevel-algorithms-t2-stretch', 'alevel', 'algorithms', 'How many copies?', 'See lesson content.', 5, 40),
('alevel-algorithms-t3-01', 'alevel', 'algorithms', 'Biggest first', 'See lesson content.', 2, 15),
('alevel-algorithms-t3-02', 'alevel', 'algorithms', 'How many passes?', 'See lesson content.', 3, 20),
('alevel-algorithms-t3-03', 'alevel', 'algorithms', 'A stable mark list', 'See lesson content.', 4, 25),
('alevel-algorithms-t3-stretch', 'alevel', 'algorithms', 'One quick sort partition', 'See lesson content.', 5, 40),
('alevel-algorithms-t4-01', 'alevel', 'algorithms', 'How many can you reach?', 'See lesson content.', 2, 15),
('alevel-algorithms-t4-02', 'alevel', 'algorithms', 'Exactly this far away', 'See lesson content.', 4, 25),
('alevel-algorithms-t4-03', 'alevel', 'algorithms', 'The closest other node', 'See lesson content.', 5, 30),
('alevel-algorithms-t4-stretch', 'alevel', 'algorithms', 'Is there a cycle?', 'See lesson content.', 5, 40)
on conflict (slug) do nothing;
