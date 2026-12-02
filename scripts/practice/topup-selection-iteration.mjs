// Selection and Iteration top-ups. This file exports both topics' tasks; run it twice with the topic name:
//   node scripts/practice/build-from-solutions.mjs selection scripts/practice/topup-selection.mjs
// (topup-selection.mjs and topup-iteration.mjs re-export the right list from here.)
export const selection = [
  // ---- Lesson 2: if, else and comparisons - more practice ----
  {
    key: "21", lesson: 2, tier: 1, difficulty: 1, xp: 10, title: "Is it hot?",
    brief: "Input the temperature in degrees (a whole number). Print `Hot` if it is over 25. Otherwise print `Not hot`.\n\nFor example, `30` prints `Hot`. `25` prints `Not hot`, because 25 is not over 25.",
    hints: ["The test is `temperature > 25`. Use `>`, not `>=`.", "`if temperature > 25:` print `Hot`, `else:` print `Not hot`."],
    inputs: ["30", "25", "26", "10", "-3"],
    solution: `temperature = int(input())
if temperature > 25:
    print("Hot")
else:
    print("Not hot")`,
  },
  {
    key: "22", lesson: 2, tier: 1, difficulty: 1, xp: 10, title: "Tall enough to ride",
    brief: "A ride needs you to be at least 120 cm tall. Input a height in cm (a whole number). Print `Can ride` if the height is 120 or more. Otherwise print `Too short`.\n\nFor example, `120` prints `Can ride`. `119` prints `Too short`.",
    hints: ["\"At least 120\" means 120 or more, so use `>=`.", "`if height >= 120:` print `Can ride`, `else:` print `Too short`."],
    inputs: ["120", "119", "150", "90", "121"],
    solution: `height = int(input())
if height >= 120:
    print("Can ride")
else:
    print("Too short")`,
  },
  {
    key: "23", lesson: 2, tier: 2, difficulty: 2, xp: 15, title: "Exact change",
    brief: "Input the cost of an item in pence, then the amount paid in pence (both whole numbers), one per line.\n\nPrint `Exact` if the two numbers are equal. Otherwise print `Not exact`.\n\nFor example, `250` and `250` prints `Exact`.",
    hints: ["To test whether two values are equal, use `==` (two equals signs).", "`if cost == paid:` print `Exact`, `else:` print `Not exact`."],
    inputs: ["250\n250", "250\n300", "99\n100", "0\n0", "500\n499"],
    solution: `cost = int(input())
paid = int(input())
if cost == paid:
    print("Exact")
else:
    print("Not exact")`,
  },
  // ---- Lesson 4: Exam-style selection problems ----
  {
    key: "24", lesson: 4, tier: 4, difficulty: 4, xp: 30, title: "Gym membership fee",
    brief: "A gym charges a monthly fee by age:\n- under 18: £10\n- 18 to 64: £30, or £20 if the member is a student\n- 65 or over: £15\n\nInput the age (a whole number), then whether the member is a student (`yes` or `no`), one per line.\n\nPrint `Fee: £` followed by the fee, for example `Fee: £30`.",
    hints: ["Work out the age band first. Only the 18 to 64 band depends on the student answer.", "Inside the 18 to 64 branch, use a second `if` on the student answer. The other two bands do not need it."],
    inputs: ["12\nno", "17\nyes", "18\nno", "18\nyes", "64\nyes", "64\nno", "65\nno"],
    solution: `age = int(input())
student = input()
if age < 18:
    fee = 10
elif age < 65:
    if student == "yes":
        fee = 20
    else:
        fee = 30
else:
    fee = 15
print("Fee: £" + str(fee))`,
  },
  {
    key: "25", lesson: 4, tier: 4, difficulty: 4, xp: 30, title: "Water usage",
    brief: "A water company puts each house into a band by the litres used:\n- up to 100 litres (including 100): `Low`\n- 101 to 300 litres: `Medium`\n- over 300 litres: `High`\n\nInput the litres used (a whole number). Print the band.\n\nIf the litres used are over 500, also print `Check for leaks` on a second line.\n\nExample: `600` prints:\n`High`\n`Check for leaks`",
    hints: ["Decide the band with `if`, `elif` and `else`. Then use a separate `if` for the leak warning, because it applies on top of the band.", "The leak check is `if litres > 500:`. It is not part of the band chain."],
    inputs: ["100", "101", "300", "301", "500", "501", "50"],
    solution: `litres = int(input())
if litres <= 100:
    print("Low")
elif litres <= 300:
    print("Medium")
else:
    print("High")
if litres > 500:
    print("Check for leaks")`,
  },
  {
    key: "26", lesson: 4, tier: 4, difficulty: 4, xp: 30, title: "Lunch deal",
    brief: "A cafe sells lunch items. The price of each item depends on how many are bought:\n- 1 or 2 items: £4 each\n- 3 or more items: £3 each\n\nA voucher takes £2 off the whole total.\n\nInput the number of items (a whole number, at least 1), then whether the customer has a voucher (`yes` or `no`), one per line.\n\nPrint `Total: £` followed by the total, for example `Total: £7`.",
    hints: ["Work out the price per item first from the number of items. Then multiply, then take off the voucher.", "Apply the voucher last: `if voucher == \"yes\": total = total - 2`."],
    inputs: ["1\nno", "2\nyes", "3\nno", "3\nyes", "5\nno"],
    solution: `items = int(input())
voucher = input()
if items <= 2:
    price = 4
else:
    price = 3
total = items * price
if voucher == "yes":
    total = total - 2
print("Total: £" + str(total))`,
  },
];

export const iteration = [
  // ---- Lesson 4: Condition-controlled loops - more practice ----
  {
    key: "21", lesson: 4, tier: 2, difficulty: 2, xp: 15, title: "Words until quit",
    brief: "Input words, one per line, until the word `quit` is entered. The word `quit` is not counted.\n\nPrint how many words were entered before `quit`.\n\nExample: `a`, `b`, `quit` prints `2`.",
    hints: ["Use a `while` loop. Read the first word before the loop, then read the next word at the end of each pass.", "Add 1 to a counter only for words that are not `quit`."],
    inputs: ["a\nb\nquit", "quit", "one\nquit", "x\ny\nz\nw\nquit", "hello\nquit"],
    solution: `count = 0
word = input()
while word != "quit":
    count = count + 1
    word = input()
print(count)`,
  },
  {
    key: "22", lesson: 4, tier: 3, difficulty: 3, xp: 20, title: "Ask for a valid age",
    brief: "An age is valid if it is from 1 to 120 (including 1 and 120).\n\nInput ages, one per line. Each time an age is not valid, print `Try again` and input another one. As soon as an age is valid, print `Age: ` followed by that age, then stop.\n\nExample: `0`, `130`, `18` prints:\n`Try again`\n`Try again`\n`Age: 18`",
    hints: ["Read the first age before the loop. The loop runs while the age is not valid, so it needs an `or`: `age < 1 or age > 120`.", "Inside the loop, print `Try again` and read another age. After the loop, print the valid age."],
    inputs: ["25", "0\n130\n18", "121\n1", "-5\n40", "120"],
    solution: `age = int(input())
while age < 1 or age > 120:
    print("Try again")
    age = int(input())
print("Age: " + str(age))`,
  },
  {
    key: "23", lesson: 4, tier: 3, difficulty: 3, xp: 20, title: "Months to save",
    brief: "You want to save up a target amount. Each month you save the same amount.\n\nInput the target (a whole number), then the amount saved each month (a whole number, at least 1), one per line.\n\nCount how many whole months it takes until the total saved is at least the target. Print `Months: ` followed by the count.\n\nExample: a target of `100` and `30` a month prints `Months: 4`, because 30, 60, 90, 120.",
    hints: ["Use a `while` loop that keeps going while `saved < target`. Add the monthly amount to `saved` and add 1 to `months` each time.", "Start with `saved = 0` and `months = 0`."],
    inputs: ["100\n30", "50\n50", "10\n3", "1000\n250", "7\n1"],
    solution: `target = int(input())
monthly = int(input())
saved = 0
months = 0
while saved < target:
    saved = saved + monthly
    months = months + 1
print("Months: " + str(months))`,
  },
  // ---- Lesson 5: Exam-style iteration problems ----
  {
    key: "24", lesson: 5, tier: 4, difficulty: 4, xp: 30, title: "Highest and lowest until -1",
    brief: "Input whole numbers, one per line, until the number -1 is entered. The -1 is not one of the numbers. At least one number is entered before the -1.\n\nPrint two lines: `Highest: ` followed by the biggest number, and `Lowest: ` followed by the smallest number.\n\nExample: `5`, `9`, `2`, `-1` prints:\n`Highest: 9`\n`Lowest: 2`",
    hints: ["Read the first number before the loop and use it as both `highest` and `lowest` to start with.", "In the loop, compare each new number with `highest` and `lowest` and update them if needed. Read the next number at the end of the loop."],
    inputs: ["5\n9\n2\n-1", "7\n-1", "3\n3\n3\n-1", "10\n4\n8\n1\n-1"],
    solution: `number = int(input())
highest = number
lowest = number
while number != -1:
    if number > highest:
        highest = number
    if number < lowest:
        lowest = number
    number = int(input())
print("Highest: " + str(highest))
print("Lowest: " + str(lowest))`,
  },
  {
    key: "25", lesson: 5, tier: 4, difficulty: 4, xp: 30, title: "Passes and fails",
    brief: "A mark of 40 or more is a pass. Anything lower is a fail.\n\nInput a whole number N (at least 1). Then input N marks, one per line.\n\nPrint two lines: `Passes: ` followed by how many passed, and `Fails: ` followed by how many failed.\n\nExample: the marks `50`, `30`, `40`, `39` prints:\n`Passes: 2`\n`Fails: 2`",
    hints: ["You know how many marks there are, so use a `for` loop with `range(n)`.", "Keep two counters, `passes` and `fails`, both starting at 0. In the loop, add 1 to one of them for each mark."],
    inputs: ["4\n50\n30\n40\n39", "1\n100", "3\n10\n20\n30", "5\n40\n41\n42\n43\n44"],
    solution: `n = int(input())
passes = 0
fails = 0
for i in range(n):
    mark = int(input())
    if mark >= 40:
        passes = passes + 1
    else:
        fails = fails + 1
print("Passes: " + str(passes))
print("Fails: " + str(fails))`,
  },
  {
    key: "26", lesson: 5, tier: 4, difficulty: 4, xp: 30, title: "How many rises?",
    brief: "Input a whole number N (at least 1). Then input N whole numbers, one per line.\n\nCount how many of the numbers are bigger than the number just before them. The first number has nothing before it, so it is never counted.\n\nPrint the count.\n\nExample: `1`, `3`, `2`, `5`, `4` prints `2`, because 3 is bigger than 1, and 5 is bigger than 2.",
    hints: ["Keep the previous number in a variable. Read the first number before the loop, then loop for the other N - 1 numbers.", "In each pass: read the next number, compare it with `previous`, add 1 if it is bigger, then set `previous` to the new number."],
    inputs: ["5\n1\n3\n2\n5\n4", "1\n7", "4\n1\n2\n3\n4", "3\n9\n8\n7", "6\n1\n1\n2\n2\n3\n3"],
    solution: `n = int(input())
previous = int(input())
rises = 0
for i in range(n - 1):
    number = int(input())
    if number > previous:
        rises = rises + 1
    previous = number
print(rises)`,
  },
  {
    key: "27", lesson: 5, tier: 4, difficulty: 4, xp: 30, title: "Total of the even numbers",
    brief: "Input whole numbers, one per line, until the number 0 is entered. The 0 is not counted.\n\nAdd up only the even numbers. Print the total. If there are no even numbers, print `0`.\n\nExample: `2`, `3`, `4`, `0` prints `6`.",
    hints: ["Use a `while` loop that stops when the number is 0. A number is even if `number % 2 == 0`.", "Read the first number before the loop, and read the next one at the end of each pass."],
    inputs: ["2\n3\n4\n0", "0", "5\n7\n0", "10\n20\n30\n0", "1\n2\n0"],
    solution: `total = 0
number = int(input())
while number != 0:
    if number % 2 == 0:
        total = total + number
    number = int(input())
print(total)`,
  },
];
