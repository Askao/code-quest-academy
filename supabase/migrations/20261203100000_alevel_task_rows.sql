-- A level task rows: practice tasks (practice_only) and homework tasks (homework_only) for Recursion, Object-oriented,
-- Algorithms and Data structures. Wording, hints and tests are in src/content/alevel-*.json; every task's reference
-- solution was run against its exact test cases in Pyodide 0.26.4 (scripts/practice/alevel-*.mjs). Idempotent.

insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, practice_only) values
('alevel-recursion-p-01', 'alevel', 'recursion', 'Count down', 'See lesson content.', 1, 10, true),
('alevel-recursion-p-02', 'alevel', 'recursion', 'Factorial', 'See lesson content.', 1, 10, true),
('alevel-recursion-p-03', 'alevel', 'recursion', 'Sum to n', 'See lesson content.', 1, 10, true),
('alevel-recursion-p-04', 'alevel', 'recursion', 'Power without **', 'See lesson content.', 2, 15, true),
('alevel-recursion-p-05', 'alevel', 'recursion', 'Fibonacci', 'See lesson content.', 2, 15, true),
('alevel-recursion-p-06', 'alevel', 'recursion', 'Sum of the digits', 'See lesson content.', 2, 15, true),
('alevel-recursion-p-07', 'alevel', 'recursion', 'Reverse a word', 'See lesson content.', 2, 15, true),
('alevel-recursion-p-08', 'alevel', 'recursion', 'Palindrome check', 'See lesson content.', 2, 15, true),
('alevel-recursion-p-09', 'alevel', 'recursion', 'Greatest common divisor', 'See lesson content.', 3, 20, true),
('alevel-recursion-p-10', 'alevel', 'recursion', 'Denary to binary', 'See lesson content.', 3, 20, true),
('alevel-recursion-p-11', 'alevel', 'recursion', 'Count a character', 'See lesson content.', 3, 20, true),
('alevel-recursion-p-12', 'alevel', 'recursion', 'Sum of a list', 'See lesson content.', 3, 20, true),
('alevel-recursion-p-13', 'alevel', 'recursion', 'Tower of Hanoi: how many moves?', 'See lesson content.', 3, 20, true),
('alevel-recursion-p-14', 'alevel', 'recursion', 'Tower of Hanoi: list the moves', 'See lesson content.', 4, 30, true),
('alevel-recursion-p-15', 'alevel', 'recursion', 'Recursive binary search', 'See lesson content.', 4, 30, true),
('alevel-recursion-p-16', 'alevel', 'recursion', 'Paths through a grid', 'See lesson content.', 4, 30, true),
('alevel-recursion-p-s1', 'alevel', 'recursion', 'All the arrangements', 'See lesson content.', 5, 40, true),
('alevel-recursion-p-s2', 'alevel', 'recursion', 'Subsets that add up', 'See lesson content.', 5, 40, true),
('alevel-recursion-p-s3', 'alevel', 'recursion', 'Matching brackets', 'See lesson content.', 5, 40, true)
on conflict (slug) do nothing;

insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, practice_only) values
('alevel-oop-p-01', 'alevel', 'oop', 'A Student class', 'See lesson content.', 1, 10, true),
('alevel-oop-p-02', 'alevel', 'oop', 'A method that calculates', 'See lesson content.', 1, 10, true),
('alevel-oop-p-03', 'alevel', 'oop', 'A counter object', 'See lesson content.', 1, 10, true),
('alevel-oop-p-04', 'alevel', 'oop', 'Bank account', 'See lesson content.', 2, 15, true),
('alevel-oop-p-05', 'alevel', 'oop', 'Printing an object with __str__', 'See lesson content.', 2, 15, true),
('alevel-oop-p-06', 'alevel', 'oop', 'Protecting an attribute', 'See lesson content.', 2, 15, true),
('alevel-oop-p-07', 'alevel', 'oop', 'Counting every object made', 'See lesson content.', 2, 15, true),
('alevel-oop-p-08', 'alevel', 'oop', 'Animals that speak', 'See lesson content.', 3, 20, true),
('alevel-oop-p-09', 'alevel', 'oop', 'Shapes and polymorphism', 'See lesson content.', 3, 20, true),
('alevel-oop-p-10', 'alevel', 'oop', 'Calling the parent with super()', 'See lesson content.', 3, 20, true),
('alevel-oop-p-11', 'alevel', 'oop', 'A Stack class', 'See lesson content.', 3, 20, true),
('alevel-oop-p-12', 'alevel', 'oop', 'A Queue class', 'See lesson content.', 3, 20, true),
('alevel-oop-p-13', 'alevel', 'oop', 'Objects that hold other objects', 'See lesson content.', 3, 20, true),
('alevel-oop-p-14', 'alevel', 'oop', 'Comparing points', 'See lesson content.', 4, 30, true),
('alevel-oop-p-15', 'alevel', 'oop', 'Employees and managers', 'See lesson content.', 4, 30, true),
('alevel-oop-p-16', 'alevel', 'oop', 'Class methods and static methods', 'See lesson content.', 4, 30, true),
('alevel-oop-p-s1', 'alevel', 'oop', 'Adding vectors with operators', 'See lesson content.', 5, 40, true),
('alevel-oop-p-s2', 'alevel', 'oop', 'Sorting your own objects', 'See lesson content.', 5, 40, true),
('alevel-oop-p-s3', 'alevel', 'oop', 'A safe inventory', 'See lesson content.', 5, 40, true)
on conflict (slug) do nothing;

insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, practice_only) values
('alevel-algorithms-p-01', 'alevel', 'algorithms', 'Linear search', 'See lesson content.', 1, 10, true),
('alevel-algorithms-p-02', 'alevel', 'algorithms', 'Binary search', 'See lesson content.', 1, 10, true),
('alevel-algorithms-p-03', 'alevel', 'algorithms', 'Bubble sort', 'See lesson content.', 2, 15, true),
('alevel-algorithms-p-04', 'alevel', 'algorithms', 'Count the swaps', 'See lesson content.', 2, 15, true),
('alevel-algorithms-p-05', 'alevel', 'algorithms', 'Insertion sort', 'See lesson content.', 2, 15, true),
('alevel-algorithms-p-06', 'alevel', 'algorithms', 'Selection sort', 'See lesson content.', 2, 15, true),
('alevel-algorithms-p-07', 'alevel', 'algorithms', 'Tracing a bubble sort', 'See lesson content.', 3, 20, true),
('alevel-algorithms-p-08', 'alevel', 'algorithms', 'Merging two sorted lists', 'See lesson content.', 3, 20, true),
('alevel-algorithms-p-09', 'alevel', 'algorithms', 'Merge sort', 'See lesson content.', 3, 20, true),
('alevel-algorithms-p-10', 'alevel', 'algorithms', 'Quick sort', 'See lesson content.', 3, 20, true),
('alevel-algorithms-p-11', 'alevel', 'algorithms', 'How many looks does a binary search take?', 'See lesson content.', 3, 20, true),
('alevel-algorithms-p-12', 'alevel', 'algorithms', 'Two numbers that add up', 'See lesson content.', 3, 20, true),
('alevel-algorithms-p-13', 'alevel', 'algorithms', 'Dijkstra''s shortest path', 'See lesson content.', 4, 30, true),
('alevel-algorithms-p-14', 'alevel', 'algorithms', 'Breadth-first search', 'See lesson content.', 4, 30, true),
('alevel-algorithms-p-15', 'alevel', 'algorithms', 'Depth-first search order', 'See lesson content.', 4, 30, true),
('alevel-algorithms-p-16', 'alevel', 'algorithms', 'Sieve of Eratosthenes', 'See lesson content.', 4, 30, true),
('alevel-algorithms-p-s1', 'alevel', 'algorithms', 'Counting inversions with merge sort', 'See lesson content.', 5, 40, true),
('alevel-algorithms-p-s2', 'alevel', 'algorithms', 'Shortest way through a maze', 'See lesson content.', 5, 40, true),
('alevel-algorithms-p-s3', 'alevel', 'algorithms', 'The k-th smallest number', 'See lesson content.', 5, 40, true)
on conflict (slug) do nothing;

insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, practice_only) values
('alevel-data-structures-p-01', 'alevel', 'data structures', 'Reverse a word with a stack', 'See lesson content.', 1, 10, true),
('alevel-data-structures-p-02', 'alevel', 'data structures', 'A queue at the counter', 'See lesson content.', 1, 10, true),
('alevel-data-structures-p-03', 'alevel', 'data structures', 'Counting words with a dictionary', 'See lesson content.', 1, 10, true),
('alevel-data-structures-p-04', 'alevel', 'data structures', 'Balanced brackets', 'See lesson content.', 2, 15, true),
('alevel-data-structures-p-05', 'alevel', 'data structures', 'Reverse Polish notation', 'See lesson content.', 2, 15, true),
('alevel-data-structures-p-06', 'alevel', 'data structures', 'A circular queue', 'See lesson content.', 2, 15, true),
('alevel-data-structures-p-07', 'alevel', 'data structures', 'Records as tuples', 'See lesson content.', 2, 15, true),
('alevel-data-structures-p-08', 'alevel', 'data structures', 'Transpose a 2D array', 'See lesson content.', 2, 15, true),
('alevel-data-structures-p-09', 'alevel', 'data structures', 'Build a linked list', 'See lesson content.', 3, 20, true),
('alevel-data-structures-p-10', 'alevel', 'data structures', 'Delete from a linked list', 'See lesson content.', 3, 20, true),
('alevel-data-structures-p-11', 'alevel', 'data structures', 'A hash table with chaining', 'See lesson content.', 3, 20, true),
('alevel-data-structures-p-12', 'alevel', 'data structures', 'Binary search tree: in-order', 'See lesson content.', 3, 20, true),
('alevel-data-structures-p-13', 'alevel', 'data structures', 'How tall is the tree?', 'See lesson content.', 3, 20, true),
('alevel-data-structures-p-14', 'alevel', 'data structures', 'A graph as an adjacency list', 'See lesson content.', 3, 20, true),
('alevel-data-structures-p-15', 'alevel', 'data structures', 'Three ways to walk a tree', 'See lesson content.', 4, 30, true),
('alevel-data-structures-p-16', 'alevel', 'data structures', 'A priority queue', 'See lesson content.', 4, 30, true),
('alevel-data-structures-p-s1', 'alevel', 'data structures', 'Infix to postfix', 'See lesson content.', 5, 40, true),
('alevel-data-structures-p-s2', 'alevel', 'data structures', 'Does the list loop back?', 'See lesson content.', 5, 40, true),
('alevel-data-structures-p-s3', 'alevel', 'data structures', 'Counting separate groups', 'See lesson content.', 5, 40, true)
on conflict (slug) do nothing;

insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, homework_only) values
('alevel-recursion-hw-01', 'alevel', 'recursion', 'Count up', 'See lesson content.', 1, 10, true),
('alevel-recursion-hw-02', 'alevel', 'recursion', 'Repeat a word', 'See lesson content.', 1, 10, true),
('alevel-recursion-hw-03', 'alevel', 'recursion', 'Length of a string', 'See lesson content.', 2, 15, true),
('alevel-recursion-hw-04', 'alevel', 'recursion', 'Largest in a list', 'See lesson content.', 2, 15, true),
('alevel-recursion-hw-05', 'alevel', 'recursion', 'Sum of squares', 'See lesson content.', 2, 15, true),
('alevel-recursion-hw-06', 'alevel', 'recursion', 'Is it a power of two?', 'See lesson content.', 2, 15, true),
('alevel-recursion-hw-07', 'alevel', 'recursion', 'One letter at a time', 'See lesson content.', 2, 15, true),
('alevel-recursion-hw-08', 'alevel', 'recursion', 'Biggest digit', 'See lesson content.', 3, 20, true),
('alevel-recursion-hw-09', 'alevel', 'recursion', 'Counting the calls', 'See lesson content.', 3, 20, true),
('alevel-recursion-hw-10', 'alevel', 'recursion', 'Steps to reach 1', 'See lesson content.', 3, 20, true)
on conflict (slug) do nothing;

insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, homework_only) values
('alevel-oop-hw-01', 'alevel', 'oop', 'A Pet class', 'See lesson content.', 1, 10, true),
('alevel-oop-hw-02', 'alevel', 'oop', 'A Circle class', 'See lesson content.', 1, 10, true),
('alevel-oop-hw-03', 'alevel', 'oop', 'A light switch', 'See lesson content.', 1, 10, true),
('alevel-oop-hw-04', 'alevel', 'oop', 'Temperature converter class', 'See lesson content.', 2, 15, true),
('alevel-oop-hw-05', 'alevel', 'oop', 'A default value', 'See lesson content.', 2, 15, true),
('alevel-oop-hw-06', 'alevel', 'oop', 'People and pupils', 'See lesson content.', 2, 15, true),
('alevel-oop-hw-07', 'alevel', 'oop', 'A locked box', 'See lesson content.', 2, 15, true),
('alevel-oop-hw-08', 'alevel', 'oop', 'Pupils in the same school', 'See lesson content.', 3, 20, true),
('alevel-oop-hw-09', 'alevel', 'oop', 'Best player', 'See lesson content.', 3, 20, true),
('alevel-oop-hw-10', 'alevel', 'oop', 'A clock that rolls over', 'See lesson content.', 3, 20, true)
on conflict (slug) do nothing;

insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, homework_only) values
('alevel-algorithms-hw-01', 'alevel', 'algorithms', 'Smallest number and where it is', 'See lesson content.', 1, 10, true),
('alevel-algorithms-hw-02', 'alevel', 'algorithms', 'How many times?', 'See lesson content.', 1, 10, true),
('alevel-algorithms-hw-03', 'alevel', 'algorithms', 'Is the list in order?', 'See lesson content.', 1, 10, true),
('alevel-algorithms-hw-04', 'alevel', 'algorithms', 'One pass of a bubble sort', 'See lesson content.', 2, 15, true),
('alevel-algorithms-hw-05', 'alevel', 'algorithms', 'Where does it go?', 'See lesson content.', 2, 15, true),
('alevel-algorithms-hw-06', 'alevel', 'algorithms', 'Following a binary search', 'See lesson content.', 2, 15, true),
('alevel-algorithms-hw-07', 'alevel', 'algorithms', 'First step of a selection sort', 'See lesson content.', 2, 15, true),
('alevel-algorithms-hw-08', 'alevel', 'algorithms', 'Splitting a list in half', 'See lesson content.', 2, 15, true),
('alevel-algorithms-hw-09', 'alevel', 'algorithms', 'How many items did the search check?', 'See lesson content.', 3, 20, true),
('alevel-algorithms-hw-10', 'alevel', 'algorithms', 'Remove the repeats', 'See lesson content.', 3, 20, true)
on conflict (slug) do nothing;

insert into public.challenges (slug, track, topic, title, brief, difficulty, xp, homework_only) values
('alevel-data-structures-hw-01', 'alevel', 'data structures', 'Push and pop', 'See lesson content.', 1, 10, true),
('alevel-data-structures-hw-02', 'alevel', 'data structures', 'Who is first in the queue?', 'See lesson content.', 1, 10, true),
('alevel-data-structures-hw-03', 'alevel', 'data structures', 'A phone book', 'See lesson content.', 1, 10, true),
('alevel-data-structures-hw-04', 'alevel', 'data structures', 'Undo in a text editor', 'See lesson content.', 2, 15, true),
('alevel-data-structures-hw-05', 'alevel', 'data structures', 'Row totals', 'See lesson content.', 2, 15, true),
('alevel-data-structures-hw-06', 'alevel', 'data structures', 'League table', 'See lesson content.', 2, 15, true),
('alevel-data-structures-hw-07', 'alevel', 'data structures', 'How long is the linked list?', 'See lesson content.', 2, 15, true),
('alevel-data-structures-hw-08', 'alevel', 'data structures', 'Records with tuple unpacking', 'See lesson content.', 3, 20, true),
('alevel-data-structures-hw-09', 'alevel', 'data structures', 'Is it in the tree?', 'See lesson content.', 3, 20, true),
('alevel-data-structures-hw-10', 'alevel', 'data structures', 'The busiest node', 'See lesson content.', 3, 20, true)
on conflict (slug) do nothing;
