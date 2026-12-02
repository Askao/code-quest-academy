// A level "Recursion" homework tasks. Run:
//   TRACK=alevel KIND=homework node scripts/practice/build-from-solutions.mjs recursion scripts/practice/alevel-recursion-hw.mjs [--write]
export const tasks = [
  {
    key: "01", tier: 1, difficulty: 1, xp: 10, title: "Count up",
    brief: "Write a recursive function `count_up(n)` that prints the numbers from 1 up to `n`, one per line.\n\nTo get the order right, the function must call itself first, and print `n` after the call comes back. When `n` is 0, do nothing.\n\nInput a whole number N (at least 1) and call `count_up(N)`.\n\nExample: N = 3 prints:\n`1`\n`2`\n`3`",
    hints: ["The base case is `n == 0`: return without printing.", "Call `count_up(n - 1)` first. Then `print(n)`."],
    inputs: ["3", "1", "6", "10"],
    solution: `def count_up(n):
    if n == 0:
        return
    count_up(n - 1)
    print(n)

count_up(int(input()))`,
  },
  {
    key: "02", tier: 1, difficulty: 1, xp: 10, title: "Repeat a word",
    brief: "Write a recursive function `repeat(word, times)` that prints `word` on its own line, `times` times. Do not use a loop.\n\nInput a word, then a whole number (at least 1), one per line. Call `repeat` with them.\n\nExample: `hi` and `3` prints `hi` three times, one per line.",
    hints: ["The base case is `times == 0`: do nothing.", "Print the word once, then call `repeat(word, times - 1)`."],
    inputs: ["hi\n3", "go\n1", "abc\n5", "z\n2"],
    solution: `def repeat(word, times):
    if times == 0:
        return
    print(word)
    repeat(word, times - 1)

word = input()
times = int(input())
repeat(word, times)`,
  },
  {
    key: "03", tier: 2, difficulty: 2, xp: 15, title: "Length of a string",
    brief: "Write a recursive function `length(text)` that returns how many characters are in `text`. Do not use `len()`.\n\nAn empty string has length 0. Otherwise, the length is 1 plus the length of the text without its first character.\n\nInput a word. Print `length(word)`.\n\nExample: `hello` prints `5`.",
    hints: ["The base case is `text == \"\"`, which returns 0.", "Otherwise return `1 + length(text[1:])`."],
    inputs: ["hello", "a", "recursion", "ab", "python"],
    solution: `def length(text):
    if text == "":
        return 0
    return 1 + length(text[1:])

print(length(input()))`,
  },
  {
    key: "04", tier: 2, difficulty: 2, xp: 15, title: "Largest in a list",
    brief: "Write a recursive function `largest(numbers)` that returns the biggest number in a list. Do not use `max()` or a loop. The list always has at least one number.\n\n- A list with one number: that number is the biggest.\n- Otherwise: the biggest is the larger of the first number and the biggest of the rest.\n\nInput the numbers on one line, separated by spaces. Print the biggest.\n\nExample: `3 9 4` prints `9`.",
    hints: ["The base case is `len(numbers) == 1`, which returns `numbers[0]`.", "Compare `numbers[0]` with `largest(numbers[1:])` and return the bigger one."],
    inputs: ["3 9 4", "5", "-4 -2 -9", "1 2 3 4 5", "7 7 7"],
    solution: `def largest(numbers):
    if len(numbers) == 1:
        return numbers[0]
    rest = largest(numbers[1:])
    if numbers[0] > rest:
        return numbers[0]
    return rest

numbers = [int(x) for x in input().split()]
print(largest(numbers))`,
  },
  {
    key: "05", tier: 2, difficulty: 2, xp: 15, title: "Sum of squares",
    brief: "Write a recursive function `sum_squares(n)` that returns 1 squared + 2 squared + ... + `n` squared. When `n` is 0 the answer is 0.\n\nInput a whole number N (0 or more). Print `sum_squares(N)`.\n\nExample: N = 3 prints `14`, because 1 + 4 + 9 = 14.",
    hints: ["The base case is `n == 0`, which returns 0.", "Otherwise return `n * n + sum_squares(n - 1)`."],
    inputs: ["3", "0", "1", "10", "20"],
    solution: `def sum_squares(n):
    if n == 0:
        return 0
    return n * n + sum_squares(n - 1)

print(sum_squares(int(input())))`,
  },
  {
    key: "06", tier: 2, difficulty: 2, xp: 15, title: "Is it a power of two?",
    brief: "The powers of two are 1, 2, 4, 8, 16 and so on.\n\nWrite a recursive function `is_power_of_two(n)` for a whole number `n` that is at least 1:\n- If `n` is 1, return `True`.\n- If `n` is odd (and not 1), return `False`.\n- Otherwise, return `is_power_of_two(n // 2)`.\n\nInput a whole number N (at least 1). Print `Yes` or `No`.\n\nExample: `16` prints `Yes` and `12` prints `No`.",
    hints: ["Check `n == 1` first. Then check `n % 2 == 1` for an odd number.", "For an even number, halve it and ask again: `is_power_of_two(n // 2)`."],
    inputs: ["16", "12", "1", "3", "1024", "96"],
    solution: `def is_power_of_two(n):
    if n == 1:
        return True
    if n % 2 == 1:
        return False
    return is_power_of_two(n // 2)

print("Yes" if is_power_of_two(int(input())) else "No")`,
  },
  {
    key: "07", tier: 2, difficulty: 2, xp: 15, title: "One letter at a time",
    brief: "Write a recursive function `spell(word)` that prints each letter of `word` on its own line, from the first letter to the last. Do not use a loop.\n\nWhen the word is empty, do nothing. Otherwise print the first letter, then call `spell` on the rest of the word.\n\nInput a word and call `spell` with it.\n\nExample: `cat` prints:\n`c`\n`a`\n`t`",
    hints: ["The base case is `word == \"\"`: return.", "Print `word[0]`, then call `spell(word[1:])`."],
    inputs: ["cat", "a", "python", "go"],
    solution: `def spell(word):
    if word == "":
        return
    print(word[0])
    spell(word[1:])

spell(input())`,
  },
  {
    key: "08", tier: 3, difficulty: 3, xp: 20, title: "Biggest digit",
    brief: "Write a recursive function `biggest_digit(n)` that returns the biggest digit in a whole number `n` (0 or more).\n\n- If `n` is less than 10, it has one digit, so return `n`.\n- Otherwise, compare the last digit (`n % 10`) with the biggest digit of the rest of the number (`n // 10`), and return the bigger.\n\nInput a whole number N. Print `biggest_digit(N)`.\n\nExample: `4172` prints `7`.",
    hints: ["The base case is `n < 10`, which returns `n`.", "`return max(n % 10, biggest_digit(n // 10))`."],
    inputs: ["4172", "9", "1000", "55555", "123456789", "0"],
    solution: `def biggest_digit(n):
    if n < 10:
        return n
    return max(n % 10, biggest_digit(n // 10))

print(biggest_digit(int(input())))`,
  },
  {
    key: "09", tier: 3, difficulty: 3, xp: 20, title: "Counting the calls",
    brief: "The recursive Fibonacci function `fib(n)` calls itself twice each time. That makes it slow for big numbers, because it repeats the same work many times.\n\nWrite a recursive function `calls(n)` that returns how many calls are made in total (counting the first call) when `fib(n)` is worked out:\n- `calls(0)` is 1 and `calls(1)` is 1.\n- For bigger `n`, it is 1 (this call) plus `calls(n - 1)` plus `calls(n - 2)`.\n\nInput a whole number N (from 0 to 20). Print `calls(N)`.\n\nExample: N = 2 prints `3`.",
    hints: ["There are two base cases: `n == 0` and `n == 1`. Both return 1.", "Otherwise return `1 + calls(n - 1) + calls(n - 2)`."],
    inputs: ["0", "1", "2", "5", "10"],
    solution: `def calls(n):
    if n <= 1:
        return 1
    return 1 + calls(n - 1) + calls(n - 2)

print(calls(int(input())))`,
  },
  {
    key: "10", tier: 3, difficulty: 3, xp: 20, title: "Steps to reach 1",
    brief: "Start with any whole number bigger than 0. If it is even, halve it. If it is odd, multiply it by 3 and add 1. Keep going. The numbers always reach 1 in the end (nobody has found one that does not).\n\nWrite a recursive function `steps(n)` that returns how many steps it takes to reach 1:\n- If `n` is 1, it takes 0 steps.\n- Otherwise, it is 1 step plus the steps from the next number.\n\nInput a whole number N (at least 1). Print `steps(N)`.\n\nExample: N = 6 prints `8`, because 6, 3, 10, 5, 16, 8, 4, 2, 1 is 8 steps.",
    hints: ["The base case is `n == 1`, which returns 0.", "Work out the next number with `n // 2` if `n` is even, or `3 * n + 1` if it is odd. Return `1 + steps(next_number)`."],
    inputs: ["6", "1", "7", "27", "12"],
    solution: `def steps(n):
    if n == 1:
        return 0
    if n % 2 == 0:
        return 1 + steps(n // 2)
    return 1 + steps(3 * n + 1)

print(steps(int(input())))`,
  },
];
