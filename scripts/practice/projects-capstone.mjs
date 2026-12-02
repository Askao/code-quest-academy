// Capstone projects for the five GCSE topics that had none: Getting started, Files, Databases (SQL),
// Robust programs and Searching & sorting. Each is a three-part build (Part A, B, C): every part carries on from
// the code written for the one before, and its tests include the earlier parts' output.
// Build: node scripts/practice/build-projects.mjs scripts/practice/projects-capstone.mjs [--write]
const INTRO =
  "is built in three parts — each part builds directly on the code you write for the one before it, so keep what you've written rather than starting over.";
const CARRY = "Your code carries on from Part A — keep everything you already wrote and add to it.";
const CARRY_B = "Your code carries on from Part B — keep everything you already wrote and add to it.";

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

export const projects = [
  // ------------------------------------------------------------------ Getting started
  {
    topic: "getting-started",
    group: "gcse-getting-started-bigproj1",
    title: "Trip card",
    parts: [
      {
        part: "A", subtitle: "the name line", tier: 3, difficulty: 2, xp: 25,
        brief: `A school is printing a card for each pupil going on a trip. The card ${INTRO}\n\n**Part A.** Input a pupil's name. Print \`Trip card for \` followed by the name.\n\nExample: \`Sam\` prints \`Trip card for Sam\`.`,
        hints: ["Read the name with `input()` and store it in a variable.", "Join the text and the name with `+`: `print(\"Trip card for \" + name)`. Notice the space inside the quotes."],
        inputs: ["Sam", "Priya", "Kofi Mensah", "Ada"],
        solution: `name = input()
print("Trip card for " + name)`,
      },
      {
        part: "B", subtitle: "where to", tier: 3, difficulty: 2, xp: 30,
        brief: `**Part B.** ${CARRY} After the name, input the place the trip is going to. After your Part A line, print \`Going to: \` followed by the place.\n\nExample: \`Sam\` then \`Paris\` prints:\n\`Trip card for Sam\`\n\`Going to: Paris\``,
        hints: ["Add a second `input()` below the first one, and store it in a new variable.", "Add one more `print()` that joins `\"Going to: \"` and the place."],
        inputs: ["Sam\nParis", "Priya\nthe science museum", "Kofi Mensah\nYork", "Ada\nRome"],
        solution: `name = input()
place = input()
print("Trip card for " + name)
print("Going to: " + place)`,
      },
      {
        part: "C", subtitle: "days and a send-off", tier: 3, difficulty: 3, xp: 35,
        brief: `**Part C.** ${CARRY_B} After the place, input the number of days the trip lasts. Type it in as normal and treat it as text, so there is no need to convert it. After the lines you already print, print \`Days away: \` followed by the days. Finally print \`Have a great trip, \` followed by the name and then \`!\`.\n\nExample: \`Sam\`, \`Paris\` and \`3\` prints:\n\`Trip card for Sam\`\n\`Going to: Paris\`\n\`Days away: 3\`\n\`Have a great trip, Sam!\``,
        hints: ["A third `input()` gives you the days. Keep it as text: you only need to join it onto other text.", "The last line joins three pieces: `\"Have a great trip, \" + name + \"!\"`."],
        inputs: ["Sam\nParis\n3", "Priya\nthe science museum\n1", "Kofi Mensah\nYork\n5", "Ada\nRome\n10"],
        solution: `name = input()
place = input()
days = input()
print("Trip card for " + name)
print("Going to: " + place)
print("Days away: " + days)
print("Have a great trip, " + name + "!")`,
      },
    ],
  },
  // ------------------------------------------------------------------ Files
  {
    topic: "files",
    group: "gcse-files-bigproj1",
    title: "Shopping basket",
    parts: [
      {
        part: "A", subtitle: "save the basket", tier: 4, difficulty: 2, xp: 30,
        brief: `A shopping app saves each customer's basket to a file. The program ${INTRO}\n\n**Part A.** Input a whole number N (at least 1). Then input N item names, one per line. Write each item to a file called \`basket.txt\`, one item per line. Then open \`basket.txt\` again, read it back, and print \`Items saved: \` followed by how many lines the file has.\n\nExample: the items \`milk\`, \`eggs\`, \`bread\` prints \`Items saved: 3\`.`,
        hints: ["Open the file in write mode (`\"w\"`) and write each item with a newline after it: `file.write(item + \"\\n\")`. Close the file before you read it back.", "Open `basket.txt` again in read mode and use `readlines()`. The number of lines is `len(...)` of that list."],
        inputs: ["3\nmilk\neggs\nbread", "1\ntea", "4\napples\npears\nplums\ngrapes"],
        solution: `n = int(input())
file = open("basket.txt", "w")
for i in range(n):
    file.write(input() + "\\n")
file.close()
file = open("basket.txt", "r")
lines = file.readlines()
file.close()
print("Items saved: " + str(len(lines)))`,
      },
      {
        part: "B", subtitle: "show the basket", tier: 4, difficulty: 3, xp: 35,
        brief: `**Part B.** ${CARRY} After the \`Items saved\` line, print every item that is in the file, one per line, starting each line with \`- \` (a dash and a space). Remove the newline that is stored after each item before you print it.\n\nExample: the items \`milk\`, \`eggs\` prints:\n\`Items saved: 2\`\n\`- milk\`\n\`- eggs\``,
        hints: ["Each line from `readlines()` ends with a newline. `line.strip()` removes it.", "Loop through the lines you already read: `for line in lines:` and print `\"- \" + line.strip()`."],
        inputs: ["3\nmilk\neggs\nbread", "1\ntea", "4\napples\npears\nplums\ngrapes"],
        solution: `n = int(input())
file = open("basket.txt", "w")
for i in range(n):
    file.write(input() + "\\n")
file.close()
file = open("basket.txt", "r")
lines = file.readlines()
file.close()
print("Items saved: " + str(len(lines)))
for line in lines:
    print("- " + line.strip())`,
      },
      {
        part: "C", subtitle: "is it in the basket?", tier: 4, difficulty: 4, xp: 40,
        brief: `**Part C.** ${CARRY_B} After the N items, input one more name: the item to look for. After the list you already print, print \`Found\` if that item is in the file, or \`Not found\` if it is not. The match must be exact.\n\nExample: the items \`milk\`, \`eggs\` and a search for \`eggs\` ends with \`Found\`.`,
        hints: ["The item to look for is the next `input()` after the N items, so read it after the file loop.", "Check each line with `line.strip() == wanted`, or build a list of the stripped items and use `in`."],
        inputs: ["3\nmilk\neggs\nbread\neggs", "3\nmilk\neggs\nbread\ncheese", "1\ntea\nTea", "4\napples\npears\nplums\ngrapes\ngrapes"],
        solution: `n = int(input())
file = open("basket.txt", "w")
for i in range(n):
    file.write(input() + "\\n")
file.close()
wanted = input()
file = open("basket.txt", "r")
lines = file.readlines()
file.close()
print("Items saved: " + str(len(lines)))
found = False
for line in lines:
    print("- " + line.strip())
    if line.strip() == wanted:
        found = True
if found:
    print("Found")
else:
    print("Not found")`,
      },
    ],
  },
  // ------------------------------------------------------------------ Databases (SQL)
  {
    topic: "databases",
    group: "gcse-databases-bigproj1",
    title: "School office finder",
    sql: true,
    parts: [
      {
        part: "A", subtitle: "names and salaries", tier: 4, difficulty: 2, xp: 30,
        brief: `The school office wants to look things up in its \`staff\` table. This task ${INTRO}\n\n**Part A.** Write a query that selects the \`name\` and \`salary\` of every member of staff.`,
        hints: ["List the two columns after `SELECT`, separated by a comma.", "`SELECT name, salary FROM staff;`"],
        schema: STAFF,
        query: "SELECT name, salary FROM staff;",
      },
      {
        part: "B", subtitle: "only the IT department", tier: 4, difficulty: 3, xp: 35,
        brief: `**Part B.** ${CARRY.replace("code", "query")} Change it so that it only shows the staff who work in the \`IT\` department. It should still show the \`name\` and \`salary\` columns.`,
        hints: ["`WHERE` goes after the table name and filters the rows. Text is written in single quotes.", "`SELECT name, salary FROM staff WHERE department = 'IT';`"],
        schema: STAFF,
        query: "SELECT name, salary FROM staff WHERE department = 'IT';",
      },
      {
        part: "C", subtitle: "well paid, highest first", tier: 4, difficulty: 4, xp: 40,
        brief: `**Part C.** ${CARRY_B.replace("code", "query")} Change it again so that it only shows IT staff who earn more than 30000, with the highest salary first.`,
        hints: ["Join the two conditions with `AND`: one for the department, one for the salary.", "`ORDER BY salary DESC` goes last and puts the highest salary first."],
        schema: STAFF,
        query: "SELECT name, salary FROM staff WHERE department = 'IT' AND salary > 30000 ORDER BY salary DESC;",
      },
    ],
  },
  // ------------------------------------------------------------------ Robust programs
  {
    topic: "robust-programs",
    group: "gcse-robust-programs-bigproj1",
    title: "Account sign-up checker",
    parts: [
      {
        part: "A", subtitle: "check the username", tier: 4, difficulty: 2, xp: 30,
        brief: `A website checks every new account before it is created. The checker ${INTRO}\n\n**Part A.** Input a username. A username is valid if it has from 4 to 12 characters (including 4 and 12). Print \`Valid username\` or \`Invalid username\`.\n\nExample: \`sam\` prints \`Invalid username\`. \`samuel\` prints \`Valid username\`.`,
        hints: ["`len(username)` gives the number of characters. This is a length check.", "`if len(username) >= 4 and len(username) <= 12:` print `Valid username`, `else:` print `Invalid username`."],
        inputs: ["samuel", "sam", "abcd", "abcdefghijkl", "abcdefghijklm"],
        solution: `username = input()
if len(username) >= 4 and len(username) <= 12:
    print("Valid username")
else:
    print("Invalid username")`,
      },
      {
        part: "B", subtitle: "check the password", tier: 4, difficulty: 3, xp: 35,
        brief: `**Part B.** ${CARRY} After the username, input a password. A password is valid if it has at least 8 characters and at least one digit (0 to 9). After your username line, print \`Valid password\` or \`Invalid password\`.\n\nExample: \`samuel\` then \`password1\` prints:\n\`Valid username\`\n\`Valid password\``,
        hints: ["There are two things to check, so keep two True/False variables: one for the length and one for a digit.", "Loop over the characters and use `char.isdigit()` to look for a digit."],
        inputs: ["samuel\npassword1", "samuel\npassword", "samuel\npass1", "sam\nlongpassword9", "abcd\n12345678"],
        solution: `username = input()
password = input()
if len(username) >= 4 and len(username) <= 12:
    print("Valid username")
else:
    print("Invalid username")
has_digit = False
for char in password:
    if char.isdigit():
        has_digit = True
if len(password) >= 8 and has_digit:
    print("Valid password")
else:
    print("Invalid password")`,
      },
      {
        part: "C", subtitle: "keep asking until it is valid", tier: 4, difficulty: 4, xp: 40,
        brief: `**Part C.** ${CARRY_B} Make the checker robust: keep asking for the username until a valid one is entered. Each time one is not valid, print \`Try again\` and input another. When a valid one is entered, print \`Valid username\`. Do the same for the password: print \`Try again\` for each invalid one, then \`Valid password\`. The \`Invalid ...\` messages are no longer printed.\n\nWhen both are valid, print \`Account created for \` followed by the username.\n\nExample: the entries \`sam\`, \`samuel\`, \`pass\`, \`password1\` print:\n\`Try again\`\n\`Valid username\`\n\`Try again\`\n\`Valid password\`\n\`Account created for samuel\``,
        hints: ["Write two small functions, `valid_username(name)` and `valid_password(text)`, that return `True` or `False`. Then each loop is short.", "Read the first entry before the loop, then `while not valid_username(username):` print `Try again` and read another."],
        inputs: ["samuel\npassword1", "sam\nsamuel\npass\npassword1", "abcd\n12345678\nabcdefg1\nabcdefgh1", "toolongusername1\nbob\nlongername\nxy\nverysecret7"],
        solution: `def valid_username(name):
    return len(name) >= 4 and len(name) <= 12

def valid_password(text):
    has_digit = False
    for char in text:
        if char.isdigit():
            has_digit = True
    return len(text) >= 8 and has_digit

username = input()
while not valid_username(username):
    print("Try again")
    username = input()
print("Valid username")
password = input()
while not valid_password(password):
    print("Try again")
    password = input()
print("Valid password")
print("Account created for " + username)`,
      },
    ],
  },
  // ------------------------------------------------------------------ Searching & sorting
  {
    topic: "searching-sorting",
    group: "gcse-searching-sorting-bigproj1",
    title: "Score board",
    parts: [
      {
        part: "A", subtitle: "sort the scores", tier: 4, difficulty: 2, xp: 30,
        brief: `A school quiz shows its scores on a board. The board ${INTRO}\n\n**Part A.** Input a whole number N (at least 1). Then input N scores (whole numbers), one per line. Sort the scores from highest to lowest using a sorting algorithm you write yourself (such as a bubble sort). Do not use \`sort()\` or \`sorted()\`.\n\nPrint each score on its own line as \`<rank>. <score>\`. The rank starts at 1 and goes up by one for each line, even if two scores are the same.\n\nExample: the scores \`70\`, \`90\`, \`80\` print:\n\`1. 90\`\n\`2. 80\`\n\`3. 70\``,
        hints: ["Store the scores in a list. A bubble sort goes through the list again and again, swapping neighbours that are in the wrong order. For highest first, swap when the left one is smaller.", "Print with a loop over the positions: `print(str(i + 1) + \". \" + str(scores[i]))`."],
        inputs: ["3\n70\n90\n80", "1\n55", "5\n40\n90\n90\n10\n60", "4\n1\n2\n3\n4"],
        solution: `n = int(input())
scores = []
for i in range(n):
    scores.append(int(input()))
swapped = True
while swapped:
    swapped = False
    for i in range(len(scores) - 1):
        if scores[i] < scores[i + 1]:
            scores[i], scores[i + 1] = scores[i + 1], scores[i]
            swapped = True
for i in range(len(scores)):
    print(str(i + 1) + ". " + str(scores[i]))`,
      },
      {
        part: "B", subtitle: "look up a score", tier: 4, difficulty: 3, xp: 35,
        brief: `**Part B.** ${CARRY} After the N scores, input one more score to look up. After the board, use a linear search on your sorted list to find the first position of that score. Print \`Rank \` followed by its rank (the first position is rank 1), or print \`Not on the board\` if it is not there.\n\nExample: the scores \`70\`, \`90\`, \`80\` and a look-up of \`80\` ends with \`Rank 2\`.`,
        hints: ["The look-up score is the next `input()` after the N scores, so read it after you read the scores.", "Loop through the sorted list with `for i in range(len(scores))`. If `scores[i] == target`, the rank is `i + 1`. Stop at the first match."],
        inputs: ["3\n70\n90\n80\n80", "3\n70\n90\n80\n75", "5\n40\n90\n90\n10\n60\n90", "1\n55\n55"],
        solution: `n = int(input())
scores = []
for i in range(n):
    scores.append(int(input()))
target = int(input())
swapped = True
while swapped:
    swapped = False
    for i in range(len(scores) - 1):
        if scores[i] < scores[i + 1]:
            scores[i], scores[i + 1] = scores[i + 1], scores[i]
            swapped = True
for i in range(len(scores)):
    print(str(i + 1) + ". " + str(scores[i]))
rank = -1
for i in range(len(scores)):
    if scores[i] == target:
        rank = i + 1
        break
if rank == -1:
    print("Not on the board")
else:
    print("Rank " + str(rank))`,
      },
      {
        part: "C", subtitle: "players beaten", tier: 4, difficulty: 4, xp: 40,
        brief: `**Part C.** ${CARRY_B} After the rank line, print \`Players beaten: \` followed by how many scores on the board are lower than the score that was looked up. Count every lower score, even if the looked-up score is not on the board.\n\nExample: the scores \`70\`, \`90\`, \`80\` and a look-up of \`80\` ends with \`Rank 2\` and then \`Players beaten: 1\`.`,
        hints: ["Use a counter that starts at 0. Loop through the scores once more and add 1 for each score that is `< target`.", "This works on the sorted list or the original one. Print it after the rank line, whether the rank was found or not."],
        inputs: ["3\n70\n90\n80\n80", "3\n70\n90\n80\n75", "5\n40\n90\n90\n10\n60\n90", "1\n55\n55", "4\n20\n30\n40\n50\n100"],
        solution: `n = int(input())
scores = []
for i in range(n):
    scores.append(int(input()))
target = int(input())
swapped = True
while swapped:
    swapped = False
    for i in range(len(scores) - 1):
        if scores[i] < scores[i + 1]:
            scores[i], scores[i + 1] = scores[i + 1], scores[i]
            swapped = True
for i in range(len(scores)):
    print(str(i + 1) + ". " + str(scores[i]))
rank = -1
for i in range(len(scores)):
    if scores[i] == target:
        rank = i + 1
        break
if rank == -1:
    print("Not on the board")
else:
    print("Rank " + str(rank))
beaten = 0
for score in scores:
    if score < target:
        beaten = beaten + 1
print("Players beaten: " + str(beaten))`,
      },
    ],
  },
];
