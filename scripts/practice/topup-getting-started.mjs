// Getting started: practice for lessons 1 (print), 2 (variables) and 3 (input), which had none or too few.
// Lessons 1 and 2 read no input, so each task has one fixed answer (fixed: true).
// Run: node scripts/practice/build-from-solutions.mjs getting-started scripts/practice/topup-getting-started.mjs [--write]
export const tasks = [
  // ---- Lesson 1: Using the IDE & print() ----
  {
    key: "21", lesson: 1, fixed: true, tier: 1, difficulty: 1, xp: 10, title: "Say it twice",
    brief: "Print the text `Python is fun!` on two lines. Use two `print()` lines, so the same text appears twice, one under the other.",
    hints: ["Each `print()` makes one new line of output.", "Text goes inside quotes: `print(\"Python is fun!\")`. Write that line twice."],
    inputs: [""],
    solution: `print("Python is fun!")
print("Python is fun!")`,
  },
  {
    key: "22", lesson: 1, fixed: true, tier: 1, difficulty: 1, xp: 10, title: "About me",
    brief: "Print two lines:\n`My name is Sam`\n`I am 15`\n\nUse one `print()` for each line.",
    hints: ["Text needs quotes. A number on its own does not, but here the whole line is text, so keep it all inside the quotes.", "`print(\"My name is Sam\")` then `print(\"I am 15\")`."],
    inputs: [""],
    solution: `print("My name is Sam")
print("I am 15")`,
  },
  {
    key: "23", lesson: 1, fixed: true, tier: 2, difficulty: 2, xp: 15, title: "A word and two numbers",
    brief: "Print three lines. The first is the word `Level` (as text). The second is the number `3`. The third is the number `250`.\n\nPrint the numbers without quotes.",
    hints: ["Numbers do not need quotes: `print(3)`.", "Three lines means three `print()` lines: one for the word, then one for each number."],
    inputs: [""],
    solution: `print("Level")
print(3)
print(250)`,
  },
  {
    key: "24", lesson: 1, fixed: true, tier: 2, difficulty: 2, xp: 15, title: "Three steps of stars",
    brief: "Print this shape, using three `print()` lines:\n`*`\n`**`\n`***`",
    hints: ["Each line is just text, so it goes inside quotes: `print(\"*\")`.", "The second line has two stars, `\"**\"`, and the third has three."],
    inputs: [""],
    solution: `print("*")
print("**")
print("***")`,
  },
  {
    key: "25", lesson: 1, fixed: true, tier: 2, difficulty: 2, xp: 15, title: "A short menu",
    brief: "Print this menu, one item per line:\n`Menu`\n`Pizza`\n`Chips`\n`Salad`\n\nUse four `print()` lines. Check that every word and capital letter is exactly as shown.",
    hints: ["Python is strict about spelling and capital letters, so copy each word carefully.", "Four lines of output means four `print()` lines, each with its text inside quotes."],
    inputs: [""],
    solution: `print("Menu")
print("Pizza")
print("Chips")
print("Salad")`,
  },
  // ---- Lesson 2: Variables - storing a value ----
  {
    key: "26", lesson: 2, fixed: true, tier: 1, difficulty: 1, xp: 10, title: "Store a pet's name",
    brief: "Make a variable called `pet` and store the text `Rex` in it. Then print `pet`.",
    hints: ["Make a variable with `=`: `pet = \"Rex\"`.", "To show what is stored, print the variable name with no quotes: `print(pet)`."],
    inputs: [""],
    solution: `pet = "Rex"
print(pet)`,
  },
  {
    key: "27", lesson: 2, fixed: true, tier: 1, difficulty: 1, xp: 10, title: "Store the lives",
    brief: "Make a variable called `lives` and store the number `3` in it. Then print `lives`.",
    hints: ["A number does not need quotes: `lives = 3`.", "`print(lives)` shows the number stored in the variable."],
    inputs: [""],
    solution: `lives = 3
print(lives)`,
  },
  {
    key: "28", lesson: 2, fixed: true, tier: 2, difficulty: 2, xp: 15, title: "Move up a level",
    brief: "Make a variable called `level` and store the number `1` in it. Then store the number `2` in `level` (this replaces the old value). Print `level`.\n\nThe program should print only the final value.",
    hints: ["Storing a new value in a variable replaces the old one: `level = 2`.", "Only one `print(level)` is needed, at the end."],
    inputs: [""],
    solution: `level = 1
level = 2
print(level)`,
  },
  {
    key: "29", lesson: 2, fixed: true, tier: 2, difficulty: 2, xp: 15, title: "A city and a country",
    brief: "Make two variables: `city` holding the text `Paris` and `country` holding the text `France`.\n\nPrint `city` on the first line and `country` on the second line.",
    hints: ["Two variables means two `=` lines, then two `print()` lines.", "Print the variable names without quotes. With quotes, Python would print the word itself."],
    inputs: [""],
    solution: `city = "Paris"
country = "France"
print(city)
print(country)`,
  },
  {
    key: "30", lesson: 2, fixed: true, tier: 2, difficulty: 2, xp: 15, title: "Copy a variable",
    brief: "Make a variable called `first` holding the text `red`. Make a second variable called `second` and store the value of `first` in it (write `second = first`).\n\nPrint `second`.",
    hints: ["On the right of `=` you can put another variable's name, without quotes: `second = first`.", "Then `print(second)` shows the same text that was in `first`."],
    inputs: [""],
    solution: `first = "red"
second = first
print(second)`,
  },
  // ---- Lesson 3: Getting input from the user ----
  {
    key: "31", lesson: 3, tier: 1, difficulty: 1, xp: 10, title: "Ask two questions",
    brief: "Input a pet's name. Then input that pet's favourite food. Print the name on the first line, then the food on the second line.\n\nFor example, `Rex` and `bones` prints:\n`Rex`\n`bones`",
    hints: ["Store each answer in its own variable: `name = input()` then `food = input()`.", "Then `print(name)` and `print(food)`."],
    inputs: ["Rex\nbones", "Tom\nfish", "Goldie\nflakes", "Polly\nseeds"],
    solution: `name = input()
food = input()
print(name)
print(food)`,
  },
  {
    key: "32", lesson: 3, tier: 1, difficulty: 1, xp: 10, title: "Swap the answers",
    brief: "Input two words, one per line. Print the second word first, then the first word on the next line.\n\nFor example, `up` then `down` prints:\n`down`\n`up`",
    hints: ["Store each word in a variable. You need both before you print.", "Print the second variable first, then the first variable."],
    inputs: ["up\ndown", "left\nright", "cat\ndog", "one\ntwo"],
    solution: `first = input()
second = input()
print(second)
print(first)`,
  },
  {
    key: "33", lesson: 3, tier: 2, difficulty: 2, xp: 15, title: "Three answers back",
    brief: "Input a colour, then an animal, then a fruit, one per line. Print them back on three lines, in the order entered.\n\nFor example, `red`, `fox`, `plum` prints:\n`red`\n`fox`\n`plum`",
    hints: ["Make three variables, one per `input()`.", "Print each variable on its own line."],
    inputs: ["red\nfox\nplum", "blue\nwhale\nkiwi", "green\nfrog\npear", "pink\npig\nfig"],
    solution: `colour = input()
animal = input()
fruit = input()
print(colour)
print(animal)
print(fruit)`,
  },
  {
    key: "34", lesson: 3, tier: 2, difficulty: 2, xp: 15, title: "Ask, then answer",
    brief: "Print the question `What is your name?`. Then input a name. Then print the name on the next line.\n\nFor example, if the name entered is `Ada`, the output is:\n`What is your name?`\n`Ada`",
    hints: ["First `print(\"What is your name?\")`, then `name = input()`.", "Finish with `print(name)`."],
    inputs: ["Ada", "Sam", "Priya", "Kofi"],
    solution: `print("What is your name?")
name = input()
print(name)`,
  },
];
