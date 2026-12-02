// A level "Recursion" practice tasks (OCR H446 / AQA 7517: recursion as a programming technique).
// Run: TRACK=alevel node scripts/practice/build-from-solutions.mjs recursion scripts/practice/alevel-recursion.mjs [--write]
// Each brief says which function to write and what it must do. Tests cannot force a function to call
// itself, so the wording says so plainly.
export const tasks = [
  {
    key: "01", tier: 1, difficulty: 1, xp: 10, title: "Count down",
    brief: "A recursive function is a function that calls itself.\n\nWrite a recursive function `countdown(n)` that prints the numbers from `n` down to 1, one per line.\n\nInput a whole number N (at least 1) and call `countdown(N)`.\n\nExample: N = 3 prints:\n`3`\n`2`\n`1`",
    hints: ["Print `n` first, then call `countdown(n - 1)`.", "A recursive function needs a base case that stops it. Here, stop when `n` is 0 and do nothing."],
    inputs: ["3", "1", "5", "8"],
    solution: `def countdown(n):
    if n == 0:
        return
    print(n)
    countdown(n - 1)

n = int(input())
countdown(n)`,
  },
  {
    key: "02", tier: 1, difficulty: 1, xp: 10, title: "Factorial",
    brief: "The factorial of a number n (written n!) is n × (n - 1) × (n - 2) × ... × 1. By definition, 0! is 1.\n\nWrite a recursive function `factorial(n)` that returns n!.\n\nInput a whole number N (0 or more). Print `factorial(N)`.\n\nExample: N = 5 prints `120`, because 5 × 4 × 3 × 2 × 1 = 120.",
    hints: ["The base case is `n == 0`, which returns 1.", "Otherwise return `n * factorial(n - 1)`."],
    inputs: ["5", "0", "1", "10"],
    solution: `def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

print(factorial(int(input())))`,
  },
  {
    key: "03", tier: 1, difficulty: 1, xp: 10, title: "Sum to n",
    brief: "Write a recursive function `sum_to(n)` that returns 1 + 2 + 3 + ... + n. When `n` is 0 the answer is 0.\n\nInput a whole number N (0 or more). Print `sum_to(N)`.\n\nExample: N = 4 prints `10`, because 1 + 2 + 3 + 4 = 10.",
    hints: ["The base case is `n == 0`, which returns 0.", "Otherwise the answer is `n + sum_to(n - 1)`."],
    inputs: ["4", "0", "10", "100"],
    solution: `def sum_to(n):
    if n == 0:
        return 0
    return n + sum_to(n - 1)

print(sum_to(int(input())))`,
  },
  {
    key: "04", tier: 2, difficulty: 2, xp: 15, title: "Power without **",
    brief: "Write a recursive function `power(base, exponent)` that returns `base` raised to the power `exponent`. Do not use `**` or `pow()`.\n\nAnything to the power 0 is 1. Otherwise, `base` to the power `exponent` is `base` multiplied by `base` to the power `exponent - 1`.\n\nInput the base, then the exponent (a whole number, 0 or more), one per line. Print the result.\n\nExample: base 2 and exponent 5 prints `32`.",
    hints: ["The base case is `exponent == 0`, which returns 1.", "Otherwise return `base * power(base, exponent - 1)`."],
    inputs: ["2\n5", "7\n0", "3\n4", "10\n3", "1\n9"],
    solution: `def power(base, exponent):
    if exponent == 0:
        return 1
    return base * power(base, exponent - 1)

base = int(input())
exponent = int(input())
print(power(base, exponent))`,
  },
  {
    key: "05", tier: 2, difficulty: 2, xp: 15, title: "Fibonacci",
    brief: "The Fibonacci sequence starts 0, 1, 1, 2, 3, 5, 8 ... Each number is the sum of the two before it.\n\nWrite a recursive function `fib(n)` where `fib(0)` is 0, `fib(1)` is 1, and `fib(n)` is `fib(n - 1) + fib(n - 2)`.\n\nInput a whole number N (from 0 to 20). Print `fib(N)`.\n\nExample: N = 6 prints `8`.",
    hints: ["There are two base cases: `n == 0` returns 0 and `n == 1` returns 1.", "For any larger `n`, return `fib(n - 1) + fib(n - 2)`."],
    inputs: ["0", "1", "2", "10", "15"],
    solution: `def fib(n):
    if n == 0:
        return 0
    if n == 1:
        return 1
    return fib(n - 1) + fib(n - 2)

print(fib(int(input())))`,
  },
  {
    key: "06", tier: 2, difficulty: 2, xp: 15, title: "Sum of the digits",
    brief: "Write a recursive function `digit_sum(n)` that returns the sum of the digits of a whole number.\n\nThe last digit of `n` is `n % 10`. The rest of the number is `n // 10`. A number with no digits left (0) has a digit sum of 0.\n\nInput a whole number N (0 or more). Print `digit_sum(N)`.\n\nExample: N = 123 prints `6`, because 1 + 2 + 3 = 6.",
    hints: ["The base case is `n == 0`, which returns 0.", "Otherwise return `n % 10 + digit_sum(n // 10)`."],
    inputs: ["123", "7", "9045", "1000", "99999"],
    solution: `def digit_sum(n):
    if n == 0:
        return 0
    return n % 10 + digit_sum(n // 10)

print(digit_sum(int(input())))`,
  },
  {
    key: "07", tier: 2, difficulty: 2, xp: 15, title: "Reverse a word",
    brief: "Write a recursive function `reverse(text)` that returns the text with its letters in reverse order. Do not use slicing with a step such as `[::-1]`.\n\nThe reverse of an empty string is an empty string. Otherwise, the reverse is the reverse of everything after the first letter, followed by the first letter.\n\nInput a word. Print the reversed word.\n\nExample: `python` prints `nohtyp`.",
    hints: ["The base case is an empty string (`text == \"\"`), which returns `\"\"`.", "Otherwise return `reverse(text[1:]) + text[0]`."],
    inputs: ["python", "a", "abc", "racecar", "ab"],
    solution: `def reverse(text):
    if text == "":
        return ""
    return reverse(text[1:]) + text[0]

print(reverse(input()))`,
  },
  {
    key: "08", tier: 2, difficulty: 2, xp: 15, title: "Palindrome check",
    brief: "A palindrome reads the same forwards and backwards.\n\nWrite a recursive function `is_palindrome(text)` that returns `True` or `False`:\n- A word with 0 or 1 letters is a palindrome.\n- Otherwise, if the first and last letters are different, it is not a palindrome.\n- Otherwise, check the letters in the middle (everything except the first and last letter).\n\nInput a word in lower case. Print `Palindrome` or `Not a palindrome`.",
    hints: ["The base case: `len(text) <= 1` returns `True`.", "Compare `text[0]` with `text[-1]`, then call `is_palindrome(text[1:-1])`."],
    inputs: ["racecar", "hello", "a", "abba", "abca"],
    solution: `def is_palindrome(text):
    if len(text) <= 1:
        return True
    if text[0] != text[-1]:
        return False
    return is_palindrome(text[1:-1])

if is_palindrome(input()):
    print("Palindrome")
else:
    print("Not a palindrome")`,
  },
  {
    key: "09", tier: 3, difficulty: 3, xp: 20, title: "Greatest common divisor",
    brief: "Euclid's algorithm finds the greatest common divisor (GCD) of two whole numbers a and b:\n- If `b` is 0, the answer is `a`.\n- Otherwise, the answer is the GCD of `b` and `a % b`.\n\nWrite a recursive function `gcd(a, b)` that follows these rules.\n\nInput `a`, then `b`, one per line. Print `gcd(a, b)`.\n\nExample: 48 and 18 prints `6`.",
    hints: ["The base case is `b == 0`, which returns `a`.", "The recursive call is `gcd(b, a % b)`."],
    inputs: ["48\n18", "17\n5", "100\n75", "9\n0", "0\n5"],
    solution: `def gcd(a, b):
    if b == 0:
        return a
    return gcd(b, a % b)

a = int(input())
b = int(input())
print(gcd(a, b))`,
  },
  {
    key: "10", tier: 3, difficulty: 3, xp: 20, title: "Denary to binary",
    brief: "Write a recursive function `to_binary(n)` that returns the binary form of a whole number as a string.\n\n- If `n` is 0 or 1, the answer is `str(n)`.\n- Otherwise, the answer is `to_binary(n // 2)` followed by the digit `n % 2`.\n\nInput a whole number N (0 or more). Print `to_binary(N)`.\n\nExample: N = 10 prints `1010`.",
    hints: ["The base case is `n < 2`, which returns `str(n)`.", "Otherwise return `to_binary(n // 2) + str(n % 2)`."],
    inputs: ["10", "0", "1", "255", "64"],
    solution: `def to_binary(n):
    if n < 2:
        return str(n)
    return to_binary(n // 2) + str(n % 2)

print(to_binary(int(input())))`,
  },
  {
    key: "11", tier: 3, difficulty: 3, xp: 20, title: "Count a character",
    brief: "Write a recursive function `count_char(text, letter)` that returns how many times `letter` appears in `text`. The match is exact, so `A` and `a` are different.\n\nThe empty string contains 0 of anything. Otherwise, look at the first character, then count in the rest of the text.\n\nInput a line of text (it may contain spaces), then one character. Print the count.\n\nExample: `banana` and `a` prints `3`.",
    hints: ["The base case is `text == \"\"`, which returns 0.", "Add 1 if `text[0] == letter` (otherwise add 0), plus `count_char(text[1:], letter)`."],
    inputs: ["banana\na", "hello world\no", "mississippi\ns", "abc\nz", "aaaa\na"],
    solution: `def count_char(text, letter):
    if text == "":
        return 0
    first = 1 if text[0] == letter else 0
    return first + count_char(text[1:], letter)

text = input()
letter = input()
print(count_char(text, letter))`,
  },
  {
    key: "12", tier: 3, difficulty: 3, xp: 20, title: "Sum of a list",
    brief: "Write a recursive function `total(numbers)` that returns the sum of a list of whole numbers. Do not use `sum()` or a loop.\n\nThe total of an empty list is 0. Otherwise, it is the first number plus the total of the rest of the list.\n\nInput the numbers on one line, separated by spaces. Print the total.\n\nExample: `1 2 3 4` prints `10`.",
    hints: ["Turn the line into a list: `numbers = [int(x) for x in input().split()]`.", "The base case is an empty list. Otherwise return `numbers[0] + total(numbers[1:])`."],
    inputs: ["1 2 3 4", "10", "5 -5 5", "100 200 300 400 500"],
    solution: `def total(numbers):
    if len(numbers) == 0:
        return 0
    return numbers[0] + total(numbers[1:])

numbers = [int(x) for x in input().split()]
print(total(numbers))`,
  },
  {
    key: "13", tier: 3, difficulty: 3, xp: 20, title: "Tower of Hanoi: how many moves?",
    brief: "In the Tower of Hanoi puzzle, `n` discs must be moved from one peg to another. The smallest number of moves, `moves(n)`, follows these rules:\n- `moves(0)` is 0.\n- `moves(n)` is `moves(n - 1)`, plus 1 move for the biggest disc, plus `moves(n - 1)` again.\n\nWrite a recursive function `moves(n)`.\n\nInput a whole number N (from 0 to 20). Print `moves(N)`.\n\nExample: N = 3 prints `7`.",
    hints: ["The base case is `n == 0`, which returns 0.", "Return `2 * moves(n - 1) + 1`."],
    inputs: ["1", "3", "5", "10", "0"],
    solution: `def moves(n):
    if n == 0:
        return 0
    return 2 * moves(n - 1) + 1

print(moves(int(input())))`,
  },
  {
    key: "14", tier: 4, difficulty: 4, xp: 30, title: "Tower of Hanoi: list the moves",
    brief: "Write a recursive function `hanoi(n, source, target, spare)` that prints the moves needed to move `n` discs from the `source` peg to the `target` peg, using the `spare` peg.\n\nTo move `n` discs:\n1. Move `n - 1` discs from `source` to `spare` (using `target` as the spare).\n2. Print the move for disc `n`.\n3. Move `n - 1` discs from `spare` to `target` (using `source` as the spare).\n\nPrint each move as `Move disc <d> from <x> to <y>`. Disc 1 is the smallest.\n\nInput a whole number N (from 1 to 4). Call `hanoi(N, \"A\", \"C\", \"B\")`.\n\nExample: N = 2 prints:\n`Move disc 1 from A to B`\n`Move disc 2 from A to C`\n`Move disc 1 from B to C`",
    hints: ["The base case is `n == 0`: do nothing.", "Call `hanoi(n - 1, source, spare, target)`, then print the move, then call `hanoi(n - 1, spare, target, source)`."],
    inputs: ["1", "2", "3", "4"],
    solution: `def hanoi(n, source, target, spare):
    if n == 0:
        return
    hanoi(n - 1, source, spare, target)
    print("Move disc " + str(n) + " from " + source + " to " + target)
    hanoi(n - 1, spare, target, source)

hanoi(int(input()), "A", "C", "B")`,
  },
  {
    key: "15", tier: 4, difficulty: 4, xp: 30, title: "Recursive binary search",
    brief: "Write a recursive function `binary_search(numbers, target, low, high)` that searches a sorted list.\n\n- If `low > high`, the target is not there: return -1.\n- Find `mid = (low + high) // 2`.\n- If `numbers[mid]` equals the target, return `mid`.\n- If the target is smaller, search the left half. Otherwise, search the right half.\n\nInput the numbers on one line (already sorted, smallest first, no repeats), then the target on the next line. Print the position (index) of the target, counting from 0, or `-1` if it is not in the list.\n\nExample: `1 3 5 7 9 11` and a target of `7` prints `3`.",
    hints: ["Start with `binary_search(numbers, target, 0, len(numbers) - 1)`.", "If `target < numbers[mid]` search `low` to `mid - 1`. Otherwise search `mid + 1` to `high`."],
    inputs: ["1 3 5 7 9 11\n7", "1 3 5 7 9 11\n4", "2\n2", "2 4 6 8\n8", "10 20 30\n10"],
    solution: `def binary_search(numbers, target, low, high):
    if low > high:
        return -1
    mid = (low + high) // 2
    if numbers[mid] == target:
        return mid
    if target < numbers[mid]:
        return binary_search(numbers, target, low, mid - 1)
    return binary_search(numbers, target, mid + 1, high)

numbers = [int(x) for x in input().split()]
target = int(input())
print(binary_search(numbers, target, 0, len(numbers) - 1))`,
  },
  {
    key: "16", tier: 4, difficulty: 4, xp: 30, title: "Paths through a grid",
    brief: "A robot stands in the top-left square of a grid with `rows` rows and `cols` columns. It can only move one square right or one square down. It wants to reach the bottom-right square.\n\nWrite a recursive function `paths(rows, cols)` that returns how many different routes there are:\n- If `rows` is 1 or `cols` is 1, there is only 1 route.\n- Otherwise, the routes are `paths(rows - 1, cols)` plus `paths(rows, cols - 1)`.\n\nInput `rows`, then `cols` (each from 1 to 8), one per line. Print the number of routes.\n\nExample: 3 rows and 3 columns prints `6`.",
    hints: ["The base case: `rows == 1 or cols == 1` returns 1.", "Add the routes that go down first to the routes that go right first."],
    inputs: ["2\n2", "3\n3", "1\n5", "4\n6", "7\n7"],
    solution: `def paths(rows, cols):
    if rows == 1 or cols == 1:
        return 1
    return paths(rows - 1, cols) + paths(rows, cols - 1)

rows = int(input())
cols = int(input())
print(paths(rows, cols))`,
  },
  {
    key: "s1", tier: 4, difficulty: 5, xp: 40, stretch: true, title: "All the arrangements",
    brief: "Write a recursive function that prints every arrangement (permutation) of the letters of a word.\n\nInput a word of 1 to 4 different letters. Print every arrangement, one per line, in alphabetical order.\n\nExample: `abc` prints:\n`abc`\n`acb`\n`bac`\n`bca`\n`cab`\n`cba`",
    hints: ["Sort the letters first. Then try each letter in turn as the first letter of an arrangement.", "For each choice, call the function again on the letters that are left, adding the chosen letter to the front of what you have built so far."],
    inputs: ["abc", "a", "ba", "dbca"],
    solution: `def arrange(chosen, left):
    if left == "":
        print(chosen)
        return
    for i in range(len(left)):
        arrange(chosen + left[i], left[:i] + left[i + 1:])

arrange("", "".join(sorted(input())))`,
  },
  {
    key: "s2", tier: 4, difficulty: 5, xp: 40, stretch: true, title: "Subsets that add up",
    brief: "Input some positive whole numbers on one line, separated by spaces (at most 12 numbers). Then input a target number.\n\nPrint how many different groups of the numbers add up to the target. A group can use any of the numbers, each at most once. Two equal numbers in different positions count as different numbers.\n\nWrite a recursive function that, for each number, tries both options: use it, or leave it out.\n\nExample: `1 2 3 4` with a target of `5` prints `2`, because 1 + 4 and 2 + 3 both make 5.",
    hints: ["Write `count(position, remaining)`. If `remaining` is 0, that is one valid group (return 1).", "If you run out of numbers, return 0. Otherwise add `count(position + 1, remaining)` (leave it out) to `count(position + 1, remaining - number)` (use it, only if it still fits)."],
    inputs: ["1 2 3 4\n5", "3 3 3\n6", "5 10\n7", "1 1 1 1\n2", "2 4 6 8\n10"],
    solution: `numbers = [int(x) for x in input().split()]
target = int(input())

def count(position, remaining):
    if remaining == 0:
        return 1
    if position == len(numbers):
        return 0
    total = count(position + 1, remaining)
    if numbers[position] <= remaining:
        total += count(position + 1, remaining - numbers[position])
    return total

print(count(0, target))`,
  },
  {
    key: "s3", tier: 4, difficulty: 5, xp: 40, stretch: true, title: "Matching brackets",
    brief: "Input a whole number N (from 1 to 4). Print every way to write N pairs of matching round brackets, one per line, in alphabetical order. In alphabetical order, `(` comes before `)`.\n\nA way is valid when every `(` is closed by a later `)` and no `)` comes before its `(`.\n\nExample: N = 2 prints:\n`(())`\n`()()`",
    hints: ["Build the text one bracket at a time. Keep count of how many `(` and `)` you have used so far.", "You may add `(` if fewer than N have been used. You may add `)` only if fewer `)` than `(` have been used so far."],
    inputs: ["1", "2", "3", "4"],
    solution: `def build(text, opened, closed, n):
    if len(text) == 2 * n:
        print(text)
        return
    if opened < n:
        build(text + "(", opened + 1, closed, n)
    if closed < opened:
        build(text + ")", opened, closed + 1, n)

build("", 0, 0, int(input()))`,
  },
];
