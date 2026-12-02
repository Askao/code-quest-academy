// A level "Recursion": 3 lessons with notes, a worked example, a quick check and lesson tasks.
// Build: TRACK=alevel node scripts/practice/build-lessons.mjs recursion scripts/practice/alevel-lessons-recursion.mjs [--write]
export const lessons = [
  {
    title: "What is recursion?",
    summary: "A subprogram that calls itself, and the base case that stops it.",
    notes: `**Recursion** is when a subprogram calls itself to solve a smaller version of the same problem.

Every recursive subprogram needs two parts:

- a **base case**: an input so small that the answer is known straight away, so no further call is made
- a **recursive case**: the subprogram calls itself with an input that is **closer to the base case**

\`\`\`python
def countdown(n):
    if n == 0:          # base case: stop here
        return
    print(n)
    countdown(n - 1)    # recursive case: a smaller problem
\`\`\`

---

**How it works: the call stack.** Each time a subprogram is called, the computer stores a **stack frame**: the parameters, the local variables and the place to return to. The frames are kept on the **call stack**.

For \`factorial(3)\`, where \`factorial(n)\` is \`n * factorial(n - 1)\` and \`factorial(0)\` is 1:

| Call | Waiting to do | Returns |
| --- | --- | --- |
| factorial(3) | 3 * factorial(2) | 6 |
| factorial(2) | 2 * factorial(1) | 2 |
| factorial(1) | 1 * factorial(0) | 1 |
| factorial(0) | nothing: base case | 1 |

The calls go **down** until the base case is reached. Then the answers come back **up**, one frame at a time. This is called **unwinding** the stack.

---

**What can go wrong.** If there is no base case, or the recursive call does not get closer to it, the subprogram never stops. The call stack fills up and the program fails with a **stack overflow** (in Python, a \`RecursionError\`; the limit is about 1000 calls).

An exam answer should name both parts: the **base case** (what stops it) and the **recursive case** (how the problem gets smaller).`,
    worked_example: `def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

number = int(input())
print(factorial(number))`,
    worked_example_note: "Step through it. The base case is `n == 0`. Each call waits for the call below it, so the multiplications only happen as the answers come back up.",
    worked_example_demo_input: ["4"],
  },
  {
    title: "Recursion on numbers and text",
    summary: "Making a number or a string smaller at each call, and what happens before and after the call.",
    notes: `To make a **number** smaller, use arithmetic. To make **text** or a **list** smaller, take away its first item.

| What you are working on | Smaller version | Base case |
| --- | --- | --- |
| a whole number \`n\` | \`n - 1\` or \`n // 10\` (drop the last digit) | \`n == 0\` or \`n < 10\` |
| a string \`text\` | \`text[1:]\` (everything after the first letter) | \`text == ""\` |
| a list \`items\` | \`items[1:]\` | \`len(items) == 0\` |

\`\`\`python
def digit_sum(n):
    if n == 0:
        return 0
    return n % 10 + digit_sum(n // 10)    # last digit + the rest

def reverse(text):
    if text == "":
        return ""
    return reverse(text[1:]) + text[0]    # reverse the rest, then the first letter
\`\`\`

---

**Before or after the call?** Where a statement sits, relative to the recursive call, changes the order of the output.

\`\`\`python
def down(n):
    if n == 0:
        return
    print(n)        # before the call: prints on the way down
    down(n - 1)

def up(n):
    if n == 0:
        return
    up(n - 1)
    print(n)        # after the call: prints on the way back up
\`\`\`

\`down(3)\` prints 3, 2, 1. \`up(3)\` prints 1, 2, 3, because the \`print\` waits until the deeper calls have finished.

---

**Returning a value.** When a subprogram returns a value, the recursive case usually combines the value that comes back with something from the current call: \`n % 10 + digit_sum(n // 10)\`. Trace small examples on paper first.`,
    worked_example: `def down(n):
    if n == 0:
        return
    print(n)
    down(n - 1)

def up(n):
    if n == 0:
        return
    up(n - 1)
    print(n)

number = int(input())
down(number)
up(number)`,
    worked_example_note: "Compare the two functions. The only difference is where `print(n)` is, before or after the recursive call, and it reverses the order of the output.",
    worked_example_demo_input: ["3"],
  },
  {
    title: "Recursion or iteration?",
    summary: "Comparing recursion with loops, and why some recursive solutions are too slow.",
    notes: `Anything written with recursion can be written with a loop (**iteration**), and the other way round. An exam question often asks you to compare them.

| | Recursion | Iteration |
| --- | --- | --- |
| Code | often shorter and closer to the problem | usually longer, with a loop and variables |
| Memory | each call adds a stack frame, so deep recursion can cause a **stack overflow** | uses a fixed amount of memory |
| Speed | the calls themselves take time | usually faster |
| Best for | trees, graphs, **divide and conquer** (merge sort, binary search), backtracking | simple repeated tasks |

---

**A slow recursive function.** This version of Fibonacci calls itself twice each time:

\`\`\`python
def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)
\`\`\`

\`fib(5)\` works out \`fib(3)\` twice, \`fib(2)\` three times and so on. The number of calls roughly doubles each time \`n\` goes up by 1, so \`fib(40)\` is very slow.

---

**Memoisation** fixes this. Store each answer in a dictionary the first time you work it out, and look it up next time instead of working it out again:

\`\`\`python
memo = {}
def fib(n):
    if n <= 1:
        return n
    if n not in memo:
        memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]
\`\`\`

Now each value is worked out only once, so the work grows in step with \`n\`.

---

**Choosing.** Use recursion when the problem is naturally made of smaller copies of itself (a folder inside a folder, a tree, halving a list). Use a loop when the problem is just "do this again", or when the depth could be very large.`,
    worked_example: `calls = 0

def fib(n):
    global calls
    calls = calls + 1
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)

number = int(input())
print("fib(" + str(number) + ") is " + str(fib(number)))
print("Calls made: " + str(calls))`,
    worked_example_note: "A counter records how many times `fib` is called. For `fib(5)` it is called 15 times. Try a bigger number in the IDE and watch the count grow.",
    worked_example_demo_input: ["5"],
  },
];

export const quiz = [
  // Lesson 1
  {
    lesson: 1, question: "What stops a recursive subprogram from calling itself for ever?",
    options: ["A base case that returns without making another call", "A loop inside the subprogram", "A global variable", "A print statement"],
    answer: "A base case that returns without making another call",
    explanation: "The base case is the input small enough to answer directly. Each recursive call must move closer to it.",
  },
  {
    lesson: 1, question: "What is stored on the call stack each time a recursive subprogram is called?",
    options: ["A stack frame: the parameters, local variables and return address", "Only the final answer", "A copy of the whole program", "Every answer found so far"],
    answer: "A stack frame: the parameters, local variables and return address",
    explanation: "Each call gets its own frame. They are removed one at a time as the calls return.",
  },
  {
    lesson: 1, question: "What happens if a recursive subprogram has no base case?",
    options: ["It keeps calling itself until the stack overflows", "It returns 0", "It runs once and stops", "Python skips the recursion"],
    answer: "It keeps calling itself until the stack overflows",
    explanation: "Nothing ever stops the calls, so the call stack fills up. Python reports a RecursionError.",
  },
  // Lesson 2
  {
    lesson: 2, question: "What does `up(3)` print, if `up(n)` returns when `n` is 0 and otherwise calls `up(n - 1)` and then prints `n`?",
    options: ["1, 2, 3", "3, 2, 1", "3, 2, 1, 0", "1, 2, 3, 0"],
    answer: "1, 2, 3",
    explanation: "The print is after the recursive call, so it waits. The deepest call, with n = 1, prints first, then 2, then 3.",
  },
  {
    lesson: 2, question: "Which call makes the whole number 4172 smaller in a recursive digit-sum subprogram?",
    options: ["f(n // 10)", "f(n * 10)", "f(n)", "f(n + 1)"],
    answer: "f(n // 10)",
    explanation: "Whole-number division by 10 drops the last digit, so 4172 becomes 417. It gets closer to the base case.",
  },
  {
    lesson: 2, question: "To reverse a string recursively, the recursive case returns:",
    options: ["the reverse of the rest of the string, then the first character", "the first character, then the reverse of the rest", "the string joined to itself", "the last character only"],
    answer: "the reverse of the rest of the string, then the first character",
    explanation: "The first character has to end up last, so it is added after the reversed rest.",
  },
  // Lesson 3
  {
    lesson: 3, question: "Which is a disadvantage of recursion compared with iteration?",
    options: ["Each call uses stack memory, so very deep recursion can overflow the stack", "It can never return a value", "It cannot be traced on paper", "It needs more variables in the main program"],
    answer: "Each call uses stack memory, so very deep recursion can overflow the stack",
    explanation: "A loop uses a fixed amount of memory. Recursion adds a frame for every call that is still waiting.",
  },
  {
    lesson: 3, question: "Why is the simple recursive Fibonacci subprogram slow for large numbers?",
    options: ["It works out the same values again and again", "It uses a loop inside", "It always runs for ever", "It sorts the numbers first"],
    answer: "It works out the same values again and again",
    explanation: "Each call makes two more calls, and many of them repeat earlier work. Memoisation stores the answers to avoid this.",
  },
  {
    lesson: 3, question: "Which problem suits recursion most naturally?",
    options: ["Visiting every item in a tree", "Adding two numbers", "Printing a fixed message", "Swapping two variables"],
    answer: "Visiting every item in a tree",
    explanation: "A tree is made of smaller trees, so a subprogram that handles one node and then calls itself on the children fits it exactly.",
  },
];

export const tasks = [
  // ---------------------------------------------------------------- Lesson 1
  {
    lesson: 1, key: "01", tier: 1, difficulty: 1, xp: 10, title: "Count down, then lift off",
    brief: "Write a recursive function `countdown(n)` that prints the numbers from `n` down to 1, one per line. When it reaches 0 (the base case), it prints `Lift off!` and stops.\n\nInput a whole number N (at least 1) and call `countdown(N)`.\n\nExample: N = 3 prints:\n`3`\n`2`\n`1`\n`Lift off!`",
    hints: ["The base case is `n == 0`. In the base case, print `Lift off!` instead of a number.", "In the recursive case, print `n` and then call `countdown(n - 1)`."],
    inputs: ["3", "1", "5", "8"],
    solution: `def countdown(n):
    if n == 0:
        print("Lift off!")
        return
    print(n)
    countdown(n - 1)

countdown(int(input()))`,
  },
  {
    lesson: 1, key: "02", tier: 2, difficulty: 2, xp: 15, title: "Count the digits",
    brief: "Write a recursive function `digits(n)` that returns how many digits a whole number has. Do not use `len()` or `str()`.\n\n- If `n` is less than 10, it has 1 digit (the base case).\n- Otherwise, it has 1 more digit than `n // 10`.\n\nInput a whole number N (0 or more). Print `digits(N)`.\n\nExample: `4172` prints `4`.",
    hints: ["The base case is `n < 10`, which returns 1.", "The recursive case is `1 + digits(n // 10)`. Dividing by 10 drops one digit."],
    inputs: ["4172", "7", "0", "100", "999999"],
    solution: `def digits(n):
    if n < 10:
        return 1
    return 1 + digits(n // 10)

print(digits(int(input())))`,
  },
  {
    lesson: 1, key: "03", tier: 3, difficulty: 3, xp: 20, title: "Sum of the odd numbers",
    brief: "Write a recursive function `odd_sum(n)` that returns the sum of the odd numbers from 1 up to `n`.\n\n- If `n` is 0 or less, the answer is 0 (the base case).\n- If `n` is odd, the answer is `n` plus `odd_sum(n - 2)`.\n- If `n` is even, the answer is `odd_sum(n - 1)`.\n\nInput a whole number N (0 or more). Print `odd_sum(N)`.\n\nExample: `7` prints `16`, because 1 + 3 + 5 + 7 = 16.",
    hints: ["Check the base case first: `if n <= 0: return 0`.", "An odd number has `n % 2 == 1`. For an even number, just move down by 1 so that the next call is odd."],
    inputs: ["7", "0", "1", "10", "20"],
    solution: `def odd_sum(n):
    if n <= 0:
        return 0
    if n % 2 == 1:
        return n + odd_sum(n - 2)
    return odd_sum(n - 1)

print(odd_sum(int(input())))`,
  },
  {
    lesson: 1, key: "stretch", tier: 4, difficulty: 5, xp: 40, title: "Watch the call stack",
    brief: "Write a recursive `factorial(n)` that shows its own calls.\n\nOn entering `factorial(n)`, print `factorial(<n>) called`. If `n` is 0, return 1. Otherwise work out the answer from the recursive call. Just before returning, print `factorial(<n>) returns <answer>`.\n\nInput a whole number N (0 or more) and call `factorial(N)`. Do not print anything else.\n\nExample: N = 2 prints:\n`factorial(2) called`\n`factorial(1) called`\n`factorial(0) called`\n`factorial(0) returns 1`\n`factorial(1) returns 1`\n`factorial(2) returns 2`",
    hints: ["Print the `called` line as the very first thing in the function, before the base-case check.", "Store the answer in a variable (`result = n * factorial(n - 1)`), print the `returns` line, then `return result`. Do the same in the base case."],
    inputs: ["2", "0", "1", "3", "4"],
    solution: `def factorial(n):
    print("factorial(" + str(n) + ") called")
    if n == 0:
        result = 1
    else:
        result = n * factorial(n - 1)
    print("factorial(" + str(n) + ") returns " + str(result))
    return result

factorial(int(input()))`,
  },
  // ---------------------------------------------------------------- Lesson 2
  {
    lesson: 2, key: "01", tier: 1, difficulty: 2, xp: 15, title: "Product of the digits",
    brief: "Write a recursive function `digit_product(n)` that returns the digits of a whole number multiplied together.\n\n- If `n` is less than 10, the answer is `n` (the base case).\n- Otherwise, it is the last digit (`n % 10`) times `digit_product(n // 10)`.\n\nInput a whole number N (0 or more). Print `digit_product(N)`.\n\nExample: `234` prints `24`, because 2 × 3 × 4 = 24.",
    hints: ["The base case is `n < 10`, which returns `n`.", "The recursive case is `n % 10 * digit_product(n // 10)`."],
    inputs: ["234", "7", "0", "105", "999"],
    solution: `def digit_product(n):
    if n < 10:
        return n
    return n % 10 * digit_product(n // 10)

print(digit_product(int(input())))`,
  },
  {
    lesson: 2, key: "02", tier: 2, difficulty: 3, xp: 20, title: "Count the vowels",
    brief: "Write a recursive function `count_vowels(text)` that returns how many of the letters `a`, `e`, `i`, `o`, `u` are in a lower case word. Do not use a loop.\n\n- For the empty string, the answer is 0 (the base case).\n- Otherwise, look at the first letter, then count in the rest of the text.\n\nInput a word in lower case. Print `count_vowels(word)`.\n\nExample: `recursion` prints `4`.",
    hints: ["The base case is `text == \"\"`, which returns 0.", "The first letter adds 1 if it is in `\"aeiou\"`, otherwise 0. Add `count_vowels(text[1:])` to it."],
    inputs: ["recursion", "rhythm", "a", "queue", "banana"],
    solution: `def count_vowels(text):
    if text == "":
        return 0
    first = 1 if text[0] in "aeiou" else 0
    return first + count_vowels(text[1:])

print(count_vowels(input()))`,
  },
  {
    lesson: 2, key: "03", tier: 3, difficulty: 3, xp: 20, title: "Repeat a string",
    brief: "Write a recursive function `repeat(text, times)` that returns `text` joined to itself `times` times. Do not use `*` on a string or a loop.\n\n- If `times` is 0, the answer is an empty string (the base case).\n- Otherwise, it is `text` followed by `repeat(text, times - 1)`.\n\nInput a word, then a whole number (0 or more), one per line. Print `repeat(word, times)`.\n\nExample: `ab` and `3` prints `ababab`. If `times` is 0, the program prints an empty line.",
    hints: ["The base case is `times == 0`, which returns `\"\"`.", "The recursive case is `text + repeat(text, times - 1)`."],
    inputs: ["ab\n3", "hi\n1", "xyz\n2", "a\n5", "go\n4"],
    solution: `def repeat(text, times):
    if times == 0:
        return ""
    return text + repeat(text, times - 1)

word = input()
times = int(input())
print(repeat(word, times))`,
  },
  {
    lesson: 2, key: "stretch", tier: 4, difficulty: 5, xp: 40, title: "A palindrome sentence",
    brief: "A palindrome sentence reads the same forwards and backwards when you ignore spaces and capital letters. For example, `A man a plan a canal Panama`.\n\nInput a sentence (letters and spaces only). Remove the spaces and change every letter to lower case. Then use a recursive function `is_palindrome(text)` to check it:\n- A text with 0 or 1 letters is a palindrome (the base case).\n- If the first and last letters differ, it is not.\n- Otherwise, check the letters in the middle.\n\nPrint `Palindrome` or `Not a palindrome`.",
    hints: ["Tidy the text first: `text = sentence.replace(\" \", \"\").lower()`.", "The recursive case compares `text[0]` with `text[-1]`, then calls `is_palindrome(text[1:-1])`."],
    inputs: ["A man a plan a canal Panama", "Hello there", "Was it a car or a cat I saw", "No", "Step on no pets"],
    solution: `def is_palindrome(text):
    if len(text) <= 1:
        return True
    if text[0] != text[-1]:
        return False
    return is_palindrome(text[1:-1])

sentence = input()
text = sentence.replace(" ", "").lower()
print("Palindrome" if is_palindrome(text) else "Not a palindrome")`,
  },
  // ---------------------------------------------------------------- Lesson 3
  {
    lesson: 3, key: "01", tier: 2, difficulty: 2, xp: 15, title: "Fibonacci with a loop",
    brief: "The recursive Fibonacci function is slow for large numbers. Write the same function with a loop instead of recursion.\n\n`fib(0)` is 0 and `fib(1)` is 1. After that, each number is the sum of the two before it.\n\nInput a whole number N (from 0 to 90). Print `fib(N)`. Do not use recursion.\n\nExample: `10` prints `55`.",
    hints: ["Keep the last two values in two variables, `a = 0` and `b = 1`.", "Repeat N times: `a, b = b, a + b`. After the loop, `a` is `fib(N)`."],
    inputs: ["10", "0", "1", "50", "90"],
    solution: `n = int(input())
a = 0
b = 1
for i in range(n):
    a, b = b, a + b
print(a)`,
  },
  {
    lesson: 3, key: "02", tier: 3, difficulty: 3, xp: 20, title: "Memoised Fibonacci",
    brief: "Write a recursive `fib(n)` that is fast, by remembering answers it has already worked out (memoisation).\n\nKeep a dictionary `memo`. Before working `fib(n)` out, look in `memo`. After working it out, store it. `fib(0)` is 0 and `fib(1)` is 1.\n\nInput a whole number N (from 0 to 300). Print `fib(N)`.\n\nWithout memoisation, a recursive `fib(40)` takes far too long. With it, `fib(300)` is instant.\n\nExample: `50` prints `12586269025`.",
    hints: ["Start with `memo = {}` outside the function. In the function, return the stored value if `n in memo`.", "The recursive case is `memo[n] = fib(n - 1) + fib(n - 2)`, then `return memo[n]`. Keep the base cases for 0 and 1."],
    inputs: ["50", "0", "1", "100", "300"],
    solution: `memo = {}

def fib(n):
    if n <= 1:
        return n
    if n not in memo:
        memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]

print(fib(int(input())))`,
  },
  {
    lesson: 3, key: "03", tier: 3, difficulty: 4, xp: 25, title: "Power by squaring",
    brief: "To work out `base` to the power `exponent`, you do not need `exponent` multiplications. A smarter recursive way halves the exponent each time:\n- If `exponent` is 0, the answer is 1 (the base case).\n- Work out `half`, the power for `exponent // 2`.\n- If `exponent` is even, the answer is `half * half`. If it is odd, it is `base * half * half`.\n\nWrite a recursive function `power(base, exponent)` this way. Keep a counter of how many times `power` is called (including the first call).\n\nInput the base, then the exponent (whole numbers, 0 or more), one per line. Print the answer on the first line and `Calls: <count>` on the second.\n\nExample: `2` and `10` prints:\n`1024`\n`Calls: 5`",
    hints: ["Use a global counter: `calls = 0` outside the function, and `global calls` then `calls = calls + 1` at the start of `power`.", "Call `power(base, exponent // 2)` once only and store the result in `half`. Calling it twice would double the work."],
    inputs: ["2\n10", "3\n0", "5\n1", "7\n20", "2\n100"],
    solution: `calls = 0

def power(base, exponent):
    global calls
    calls = calls + 1
    if exponent == 0:
        return 1
    half = power(base, exponent // 2)
    if exponent % 2 == 0:
        return half * half
    return base * half * half

base = int(input())
exponent = int(input())
print(power(base, exponent))
print("Calls: " + str(calls))`,
  },
  {
    lesson: 3, key: "stretch", tier: 4, difficulty: 5, xp: 40, title: "Routes through a big grid",
    brief: "A robot starts in the top-left square of a grid with `rows` rows and `cols` columns. It can only move one square right or one square down, and wants to reach the bottom-right square.\n\nThe number of routes is 1 if `rows` is 1 or `cols` is 1. Otherwise it is `paths(rows - 1, cols)` plus `paths(rows, cols - 1)`.\n\nThe plain recursive version is far too slow for a big grid. Use memoisation, so each pair of values is only worked out once.\n\nInput `rows`, then `cols` (each from 1 to 30), one per line. Print the number of routes.\n\nExample: `3` and `3` prints `6`.",
    hints: ["Make a dictionary `memo`. Use the pair `(rows, cols)` as the key: `memo[(rows, cols)]`.", "Check `memo` first. If the pair is not there, work it out with the two recursive calls, store it, then return it."],
    inputs: ["3\n3", "1\n9", "10\n10", "20\n20", "30\n30"],
    solution: `memo = {}

def paths(rows, cols):
    if rows == 1 or cols == 1:
        return 1
    if (rows, cols) not in memo:
        memo[(rows, cols)] = paths(rows - 1, cols) + paths(rows, cols - 1)
    return memo[(rows, cols)]

rows = int(input())
cols = int(input())
print(paths(rows, cols))`,
  },
];
