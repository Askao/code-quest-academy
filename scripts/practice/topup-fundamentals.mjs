// Fundamentals: practice for lesson 1 (variables and vocabulary) and lesson 2 (data types), which had none or one.
// Casting is taught in lesson 3, so these tasks only store, update and print values and read no input (fixed: true).
// Run: node scripts/practice/build-from-solutions.mjs fundamentals scripts/practice/topup-fundamentals.mjs [--write]
export const tasks = [
  // ---- Lesson 1: Variables and assignment (part 2) ----
  {
    key: "21", lesson: 1, fixed: true, tier: 1, difficulty: 1, xp: 10, title: "Start at ten, then add five",
    brief: "Make a variable `score` and give it the starting value 10. Print `score`. Then update `score` by adding 5 to it, and print `score` again.\n\nThe output is two lines.",
    hints: ["Giving a variable its starting value is called initialising it: `score = 10`.", "To update it, use the variable on both sides: `score = score + 5`."],
    inputs: [""],
    solution: `score = 10
print(score)
score = score + 5
print(score)`,
  },
  {
    key: "22", lesson: 1, fixed: true, tier: 1, difficulty: 1, xp: 10, title: "Losing lives",
    brief: "A game starts with 3 lives. Make a variable `lives` with the value 3. Take 1 off `lives` and print it. Then take 1 off again and print it.\n\nThe output is two lines.",
    hints: ["Update a variable by working it out from its old value: `lives = lives - 1`.", "Print after each update. The two lines should be different numbers."],
    inputs: [""],
    solution: `lives = 3
lives = lives - 1
print(lives)
lives = lives - 1
print(lives)`,
  },
  {
    key: "23", lesson: 1, fixed: true, tier: 2, difficulty: 2, xp: 15, title: "Swap using a third variable",
    brief: "Make `a` with the value 1 and `b` with the value 2. Swap their values, so `a` ends up as 2 and `b` ends up as 1. Use a third variable `temp` to hold a value while you swap.\n\nThen print `a` on the first line and `b` on the second line.",
    hints: ["If you write `a = b` straight away, the old value of `a` is lost. Save it first: `temp = a`.", "Then `a = b`, then `b = temp`."],
    inputs: [""],
    solution: `a = 1
b = 2
temp = a
a = b
b = temp
print(a)
print(b)`,
  },
  {
    key: "24", lesson: 1, fixed: true, tier: 2, difficulty: 2, xp: 15, title: "Capital letters matter",
    brief: "Variable names are case-sensitive: `Total` and `total` are two different variables.\n\nMake `Total` with the value 5 and `total` with the value 7. Print `Total` on the first line, then `total` on the second line.",
    hints: ["Type the two names exactly, with and without the capital letter.", "Each one gets its own `=` line and its own `print()`."],
    inputs: [""],
    solution: `Total = 5
total = 7
print(Total)
print(total)`,
  },
  {
    key: "25", lesson: 1, fixed: true, tier: 2, difficulty: 2, xp: 15, title: "A running total",
    brief: "Make a variable `total` with the starting value 0. Add 4 to it, then add 6 to it, so each time you update `total` from its old value. Print `total` once, at the end.",
    hints: ["Start with `total = 0`.", "Update twice: `total = total + 4` then `total = total + 6`. The answer is the sum of both."],
    inputs: [""],
    solution: `total = 0
total = total + 4
total = total + 6
print(total)`,
  },
  // ---- Lesson 2: Data types ----
  {
    key: "26", lesson: 2, fixed: true, tier: 1, difficulty: 1, xp: 10, title: "One of each type",
    brief: "Make four variables, each holding the right data type:\n- `age` holding the whole number 15\n- `height` holding the decimal number 1.75\n- `name` holding the text `Ada`\n- `is_raining` holding the Boolean value `True`\n\nPrint them on four lines, in that order.",
    hints: ["Whole numbers and decimals have no quotes. Text has quotes. A Boolean is `True` or `False`, with a capital first letter and no quotes.", "`age = 15`, `height = 1.75`, `name = \"Ada\"`, `is_raining = True`."],
    inputs: [""],
    solution: `age = 15
height = 1.75
name = "Ada"
is_raining = True
print(age)
print(height)
print(name)
print(is_raining)`,
  },
  {
    key: "27", lesson: 2, fixed: true, tier: 1, difficulty: 1, xp: 10, title: "A price and a quantity",
    brief: "A shop sells pens. Make `price` hold the decimal number 1.5, and `quantity` hold the whole number 12. Print `price` on the first line and `quantity` on the second line.",
    hints: ["A price can have pence, so it is a float: `price = 1.5`.", "A count of items is a whole number, so it is an integer: `quantity = 12`."],
    inputs: [""],
    solution: `price = 1.5
quantity = 12
print(price)
print(quantity)`,
  },
  {
    key: "28", lesson: 2, fixed: true, tier: 2, difficulty: 2, xp: 15, title: "A single character",
    brief: "Python has no separate character type. A single letter is just a string of length 1, so it goes in quotes.\n\nMake a variable `grade` holding the letter `B`, and a variable `passed` holding the Boolean value `True`. Print `grade` on the first line and `passed` on the second line.",
    hints: ["`grade = \"B\"` has quotes because it is text.", "`passed = True` has no quotes because it is a Boolean."],
    inputs: [""],
    solution: `grade = "B"
passed = True
print(grade)
print(passed)`,
  },
  {
    key: "29", lesson: 2, fixed: true, tier: 2, difficulty: 2, xp: 15, title: "The number or the text?",
    brief: "Make `a` hold the whole number 7 (no quotes) and `b` hold the text `7` (in quotes). Make `c` hold `a + a` and `d` hold `b + b`. Print `c` on the first line and `d` on the second.\n\nNotice how `+` works differently on numbers and on text.",
    hints: ["`a = 7` is a number. `b = \"7\"` is text.", "Adding two numbers gives their sum. Adding two pieces of text joins them together."],
    inputs: [""],
    solution: `a = 7
b = "7"
c = a + a
d = b + b
print(c)
print(d)`,
  },
];
