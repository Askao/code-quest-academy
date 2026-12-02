-- Lesson tasks for alevel oop: rows so attempts, XP and skill tracking have something to point at.
-- Wording, hints and tests are in src/content/alevel-oop.json; every task's reference solution was run
-- against its exact test cases in Pyodide 0.26.4. Idempotent.
insert into public.challenges (slug, track, topic, title, brief, difficulty, xp) values
('alevel-oop-t1-01', 'alevel', 'oop', 'A Phone class', 'See lesson content.', 1, 10),
('alevel-oop-t1-02', 'alevel', 'oop', 'Charge the phone', 'See lesson content.', 2, 15),
('alevel-oop-t1-03', 'alevel', 'oop', 'The longest book', 'See lesson content.', 3, 20),
('alevel-oop-t1-stretch', 'alevel', 'oop', 'Playing cards', 'See lesson content.', 5, 40),
('alevel-oop-t2-01', 'alevel', 'oop', 'A private score', 'See lesson content.', 2, 15),
('alevel-oop-t2-02', 'alevel', 'oop', 'A safe thermostat', 'See lesson content.', 3, 20),
('alevel-oop-t2-03', 'alevel', 'oop', 'A locker with a code', 'See lesson content.', 3, 20),
('alevel-oop-t2-stretch', 'alevel', 'oop', 'An account with a history', 'See lesson content.', 5, 40),
('alevel-oop-t3-01', 'alevel', 'oop', 'Vehicles and bikes', 'See lesson content.', 1, 10),
('alevel-oop-t3-02', 'alevel', 'oop', 'Staff and teachers', 'See lesson content.', 3, 20),
('alevel-oop-t3-03', 'alevel', 'oop', 'Rectangles and squares', 'See lesson content.', 3, 20),
('alevel-oop-t3-stretch', 'alevel', 'oop', 'Three levels of inheritance', 'See lesson content.', 5, 40),
('alevel-oop-t4-01', 'alevel', 'oop', 'Payment fees', 'See lesson content.', 2, 15),
('alevel-oop-t4-02', 'alevel', 'oop', 'A garage of cars', 'See lesson content.', 3, 20),
('alevel-oop-t4-03', 'alevel', 'oop', 'An abstract shape', 'See lesson content.', 4, 25),
('alevel-oop-t4-stretch', 'alevel', 'oop', 'A library with loan periods', 'See lesson content.', 5, 40)
on conflict (slug) do nothing;
