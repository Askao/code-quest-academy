// Databases lesson 1 (Querying a table with SELECT): three tasks that only select columns, no WHERE or ORDER BY.
// Run: node scripts/build-sql-practice.mjs databases scripts/practice/topup-databases.mjs [--write]
const STUDENTS = `-- Sample database: a students table
CREATE TABLE students (id INTEGER, name TEXT, year INTEGER, house TEXT);
INSERT INTO students VALUES
  (1, 'Ada', 10, 'Turing'),
  (2, 'Grace', 11, 'Lovelace'),
  (3, 'Alan', 10, 'Hopper'),
  (4, 'Margaret', 9, 'Hopper'),
  (5, 'Tim', 11, 'Lovelace'),
  (6, 'Rosa', 9, 'Turing'),
  (7, 'Kwame', 10, 'Turing');

-- Write your query below this line:
`;

const STAFF = `-- Sample database: a school office staff table
CREATE TABLE staff (id INTEGER, name TEXT, department TEXT, salary INTEGER);
INSERT INTO staff VALUES
  (1, 'Priya Shah', 'IT', 34000),
  (2, 'Tom Reid', 'Admin', 24000),
  (3, 'Freya Marsh', 'IT', 41000),
  (4, 'Jayden Price', 'Admin', 26000),
  (5, 'Noor Ahmed', 'Science', 38000),
  (6, 'Lily Byrne', 'IT', 29000);

-- Write your query below this line:
`;

export const tasks = [
  {
    key: "11", lesson: 1, tier: 1, difficulty: 1, xp: 10, title: "All the staff",
    brief: "Below is a table called `staff`. Write a query that selects every column, for every member of staff.",
    hints: ["`SELECT *` means every column. The star is a short way of writing them all.", "`SELECT * FROM staff;`"],
    schema: STAFF,
    query: "SELECT * FROM staff;",
  },
  {
    key: "12", lesson: 1, tier: 1, difficulty: 1, xp: 10, title: "Just the student names",
    brief: "Below is a table called `students`. Write a query that selects only the `name` column, for every student.",
    hints: ["To choose one column, write its name after `SELECT` instead of `*`.", "`SELECT name FROM students;`"],
    schema: STUDENTS,
    query: "SELECT name FROM students;",
  },
  {
    key: "13", lesson: 1, tier: 2, difficulty: 2, xp: 15, title: "House, then name",
    brief: "Using the `students` table, write a query that selects the `house` column and then the `name` column, for every student. The `house` must come first in the results.",
    hints: ["List more than one column by separating the names with commas, such as `SELECT a, b FROM ...`.", "The results show the columns in the order you write them: `SELECT house, name FROM students;`"],
    schema: STUDENTS,
    query: "SELECT house, name FROM students;",
  },
];
