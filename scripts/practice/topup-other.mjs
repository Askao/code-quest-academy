// Combining techniques, Searching & sorting and Robust programs top-ups.
// topup-combining-techniques.mjs, topup-searching-sorting.mjs and topup-robust-programs.mjs re-export one list each.
export const combining = [
  // ---- Lesson 3: Exam-style combined problems ----
  {
    key: "14", lesson: 3, tier: 4, difficulty: 4, xp: 30, title: "Bus fares",
    brief: "A bus charges each passenger by age:\n- under 5: free\n- 5 to 15: £1\n- 16 or over: £2\n\nInput a whole number N (at least 1), the number of passengers. Then input each passenger's age (a whole number), one per line.\n\nPrint `Total: £` followed by the total fare for everyone.\n\nExample: the ages `4`, `10`, `30` prints `Total: £3`.",
    hints: ["Use a `for` loop that runs N times. Inside it, work out one passenger's fare with `if`, `elif` and `else`.", "Add each fare to a running `total` that starts at 0. Print it after the loop."],
    inputs: ["3\n4\n10\n30", "1\n70", "4\n2\n5\n16\n15", "2\n0\n3", "5\n5\n15\n16\n4\n4"],
    solution: `n = int(input())
total = 0
for i in range(n):
    age = int(input())
    if age < 5:
        fare = 0
    elif age < 16:
        fare = 1
    else:
        fare = 2
    total = total + fare
print("Total: £" + str(total))`,
  },
  {
    key: "15", lesson: 3, tier: 4, difficulty: 4, xp: 30, title: "Warm days",
    brief: "Input a whole number N (at least 1), the number of temperature readings. Then input N readings (whole numbers), one per line.\n\nA day is warm if its reading is over 20.\n\nPrint two lines: `Warmest: ` followed by the highest reading, and `Warm days: ` followed by how many readings were over 20.\n\nExample: the readings `18`, `22`, `25`, `19` prints:\n`Warmest: 25`\n`Warm days: 2`",
    hints: ["Keep two things as you loop: the highest reading so far, and a count of warm days. Start `warmest` with the first reading, or with a very low number.", "For each reading, update `warmest` if the reading is higher, and add 1 to the count if the reading is over 20."],
    inputs: ["4\n18\n22\n25\n19", "1\n30", "3\n10\n11\n12", "5\n21\n20\n22\n19\n23"],
    solution: `n = int(input())
warmest = -1000
warm_days = 0
for i in range(n):
    reading = int(input())
    if reading > warmest:
        warmest = reading
    if reading > 20:
        warm_days = warm_days + 1
print("Warmest: " + str(warmest))
print("Warm days: " + str(warm_days))`,
  },
];

export const searching = [
  // ---- Lesson 1: Linear search ----
  {
    key: "23", lesson: 1, tier: 2, difficulty: 2, xp: 15, title: "The first even number",
    brief: "Input a whole number N. Then input N whole numbers, one per line, to make a list.\n\nUse a linear search to find the first even number in the list. Print its position, counting from 0. If there is no even number, print `-1`.\n\nExample: the list `3`, `7`, `8`, `5` prints `2`, because 8 is at position 2.",
    hints: ["A linear search checks the items one at a time from the start. Loop with `for i in range(len(numbers))`.", "A number is even if `numbers[i] % 2 == 0`. Print `i` and stop at the first one you find."],
    inputs: ["4\n3\n7\n8\n5", "3\n1\n3\n5", "1\n4", "5\n2\n4\n6\n8\n10", "3\n9\n9\n6"],
    solution: `n = int(input())
numbers = []
for i in range(n):
    numbers.append(int(input()))
found = -1
for i in range(len(numbers)):
    if numbers[i] % 2 == 0:
        found = i
        break
print(found)`,
  },
  // ---- Lesson 2: Linear search - tracing and efficiency ----
  {
    key: "24", lesson: 2, tier: 3, difficulty: 3, xp: 20, title: "Which target is quicker to find?",
    brief: "A linear search checks the items one at a time from the start, and stops as soon as it finds the target. If the target is not in the list, it checks every item.\n\nInput a whole number N. Then input N whole numbers, one per line, to make a list. Then input a target `A`, then a target `B`.\n\nWork out how many items a linear search checks for each target (count the matching item too). Print `A` if target A needs fewer checks, `B` if target B needs fewer checks, or `Same` if they need the same number.\n\nExample: the list `4`, `8`, `15`, `16`, `23` with targets `8` and `23` prints `A` (2 checks against 5).",
    hints: ["Write a small function `checks(numbers, target)` that returns how many items are looked at. Use it once for each target.", "Count 1 for every item you look at. Stop counting when the item matches the target. If it never matches, the answer is `len(numbers)`."],
    inputs: ["5\n4\n8\n15\n16\n23\n8\n23", "3\n1\n2\n3\n3\n1", "2\n5\n6\n9\n9", "4\n7\n7\n7\n7\n7\n8", "3\n10\n20\n30\n30\n20"],
    solution: `n = int(input())
numbers = []
for i in range(n):
    numbers.append(int(input()))
a = int(input())
b = int(input())

def checks(numbers, target):
    count = 0
    for x in numbers:
        count = count + 1
        if x == target:
            break
    return count

ca = checks(numbers, a)
cb = checks(numbers, b)
if ca < cb:
    print("A")
elif cb < ca:
    print("B")
else:
    print("Same")`,
  },
  // ---- Lesson 5: Merge sort ----
  {
    key: "25", lesson: 5, tier: 2, difficulty: 2, xp: 15, title: "How many rounds of splitting?",
    brief: "A merge sort starts by splitting the list in half again and again, until every piece has just 1 item. If a list has an odd number of items, the left half gets the extra one.\n\nStart with one list of N items (N is at least 1). In each round, split every piece that has more than 1 item into two halves. Count how many rounds it takes until every piece has exactly 1 item.\n\nInput N. Print the number of rounds.\n\nExample: N = 5 prints `3`. (5 splits into 3 and 2. Then 3 splits into 2 and 1, and 2 splits into 1 and 1. Then the last piece with 2 items splits into 1 and 1.)",
    hints: ["Keep the size of the biggest piece. The left half of a piece of size `s` has size `(s + 1) // 2`.", "In each round, the biggest piece becomes `(size + 1) // 2`. Loop until it is 1, counting the rounds."],
    inputs: ["5", "1", "2", "8", "9", "16"],
    solution: `n = int(input())
size = n
rounds = 0
while size > 1:
    size = (size + 1) // 2
    rounds = rounds + 1
print(rounds)`,
  },
  {
    key: "26", lesson: 5, tier: 3, difficulty: 3, xp: 20, title: "Merge two short lists",
    brief: "The merge step of a merge sort joins two sorted lists into one sorted list. It looks at the front item of each list, takes the smaller one, and repeats.\n\nInput a whole number A, then A whole numbers (already sorted from smallest to largest), one per line. Then input a whole number B, then B whole numbers (also sorted), one per line.\n\nMerge the two lists and print the new list on one line, with a space between the numbers. Do not use `sort()` or `sorted()`.\n\nExample: the lists `1 4 9` and `2 3` print `1 2 3 4 9`.",
    hints: ["Keep a position in each list (`i` and `j`, both starting at 0). While both are inside their lists, add the smaller front item to the result and move that position on.", "When one list runs out, add everything that is left in the other list."],
    inputs: ["3\n1\n4\n9\n2\n2\n3", "1\n5\n1\n1", "2\n1\n2\n2\n3\n4", "2\n2\n6\n2\n2\n5", "1\n7\n3\n1\n8\n9"],
    solution: `a_len = int(input())
a = []
for i in range(a_len):
    a.append(int(input()))
b_len = int(input())
b = []
for i in range(b_len):
    b.append(int(input()))
result = []
i = 0
j = 0
while i < len(a) and j < len(b):
    if a[i] <= b[j]:
        result.append(a[i])
        i = i + 1
    else:
        result.append(b[j])
        j = j + 1
while i < len(a):
    result.append(a[i])
    i = i + 1
while j < len(b):
    result.append(b[j])
    j = j + 1
print(" ".join(str(x) for x in result))`,
  },
  {
    key: "27", lesson: 5, tier: 3, difficulty: 3, xp: 20, title: "Count the comparisons in a merge",
    brief: "When two sorted lists are merged, the program compares the front item of each list. Each time it does this, that is 1 comparison. Once one list has run out, nothing more needs comparing, and the rest of the other list is just copied across.\n\nInput a whole number A, then A whole numbers (sorted, smallest first), one per line. Then input a whole number B, then B whole numbers (sorted), one per line.\n\nPrint how many comparisons the merge makes.\n\nExample: the lists `1 4 9` and `2 3` make 3 comparisons: 1 with 2, then 4 with 2, then 4 with 3. After that the second list has run out, so the 9 is just copied across. It prints `3`.",
    hints: ["Use the same merge loop as before: `while i < len(a) and j < len(b)`. Add 1 to a counter every time round this loop.", "You do not need to build the merged list. You only need the count."],
    inputs: ["3\n1\n4\n9\n2\n2\n3", "1\n5\n1\n1", "2\n1\n2\n2\n3\n4", "2\n2\n6\n2\n2\n5", "3\n1\n2\n3\n1\n9"],
    solution: `a_len = int(input())
a = []
for i in range(a_len):
    a.append(int(input()))
b_len = int(input())
b = []
for i in range(b_len):
    b.append(int(input()))
i = 0
j = 0
comparisons = 0
while i < len(a) and j < len(b):
    comparisons = comparisons + 1
    if a[i] <= b[j]:
        i = i + 1
    else:
        j = j + 1
print(comparisons)`,
  },
  {
    key: "28", lesson: 5, tier: 3, difficulty: 3, xp: 20, title: "Sort each half",
    brief: "A merge sort splits a list in half and sorts each half. If the list has an odd number of items, the left half gets the extra one.\n\nInput a whole number N (at least 2). Then input N whole numbers, one per line.\n\nSplit the list into a left half (the first `(N + 1) // 2` items) and a right half (the rest). Sort each half from smallest to largest (you may use `sorted()` here). Print the sorted left half on the first line and the sorted right half on the second line, with a space between the numbers.\n\nExample: `5`, `3`, `9`, `1`, `4` prints:\n`3 5 9`\n`1 4`",
    hints: ["Find the split point with `mid = (n + 1) // 2`. Then `left = numbers[:mid]` and `right = numbers[mid:]`.", "Print each half with `\" \".join(str(x) for x in sorted(left))`."],
    inputs: ["5\n5\n3\n9\n1\n4", "2\n9\n1", "4\n4\n3\n2\n1", "3\n7\n7\n7", "6\n6\n5\n4\n3\n2\n1"],
    solution: `n = int(input())
numbers = []
for i in range(n):
    numbers.append(int(input()))
mid = (n + 1) // 2
left = sorted(numbers[:mid])
right = sorted(numbers[mid:])
print(" ".join(str(x) for x in left))
print(" ".join(str(x) for x in right))`,
  },
  {
    key: "29", lesson: 5, tier: 4, difficulty: 4, xp: 30, title: "Merge sort a list",
    brief: "Write a merge sort. A merge sort splits the list in half, sorts each half the same way, and merges the two sorted halves. A list with 0 or 1 items is already sorted.\n\nInput a whole number N (at least 1). Then input N whole numbers, one per line. Sort them with your own merge sort. Do not use `sort()` or `sorted()`.\n\nPrint the sorted numbers on one line, with a space between them.\n\nExample: `38`, `27`, `43`, `3`, `9` prints `3 9 27 38 43`.",
    hints: ["Write `merge(a, b)` first (take the smaller front item each time, then copy what is left). Then write `merge_sort(numbers)` which calls itself on each half.", "`merge_sort` returns the list unchanged when `len(numbers) <= 1`. Otherwise it returns `merge(merge_sort(left), merge_sort(right))`."],
    inputs: ["5\n38\n27\n43\n3\n9", "1\n5", "4\n4\n3\n2\n1", "6\n1\n2\n3\n4\n5\n6", "5\n2\n2\n1\n1\n3"],
    solution: `def merge(a, b):
    result = []
    i = 0
    j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i = i + 1
        else:
            result.append(b[j])
            j = j + 1
    result.extend(a[i:])
    result.extend(b[j:])
    return result

def merge_sort(numbers):
    if len(numbers) <= 1:
        return numbers
    mid = len(numbers) // 2
    return merge(merge_sort(numbers[:mid]), merge_sort(numbers[mid:]))

n = int(input())
numbers = []
for i in range(n):
    numbers.append(int(input()))
print(" ".join(str(x) for x in merge_sort(numbers)))`,
  },
];

export const robust = [
  // ---- Lesson 3: Maintainable programs ----
  {
    key: "29", lesson: 3, tier: 2, difficulty: 2, xp: 15, title: "A function with a clear name",
    brief: "Good code uses clear names and small subprograms, so it is easy to read and change.\n\nWrite a function `is_adult(age)` that returns `True` if the age is 18 or more, and `False` otherwise.\n\nInput an age (a whole number). Use your function to decide what to print: `Adult` or `Child`.",
    hints: ["The function should only work out the answer. It returns `True` or `False` and does not print.", "In the main program: `if is_adult(age):` print `Adult`, `else:` print `Child`."],
    inputs: ["18", "17", "40", "5", "100"],
    solution: `def is_adult(age):
    return age >= 18

age = int(input())
if is_adult(age):
    print("Adult")
else:
    print("Child")`,
  },
  {
    key: "30", lesson: 3, tier: 3, difficulty: 3, xp: 20, title: "Use a named constant",
    brief: "A value that never changes while the program runs should be written once, with a clear name, so it can be changed in one place. A name written in capital letters, such as `VAT_RATE`, is the usual way to show it is a constant.\n\nAt the top of your program write `VAT_RATE = 0.2`. Input a price (it may include pence). Work out the price with VAT added, using `VAT_RATE`, rounded to 2 decimal places.\n\nPrint `Total: £` followed by the total.\n\nExample: `10` prints `Total: £12.0`.",
    hints: ["The total is the price plus the VAT: `price * (1 + VAT_RATE)`.", "Round with `round(total, 2)` and join it on with `str(...)`. Do not type 0.2 anywhere except on the `VAT_RATE` line."],
    inputs: ["10", "19.99", "0", "5", "100"],
    solution: `VAT_RATE = 0.2
price = float(input())
total = round(price * (1 + VAT_RATE), 2)
print("Total: £" + str(total))`,
  },
  {
    key: "31", lesson: 3, tier: 3, difficulty: 3, xp: 20, title: "Reuse the same check",
    brief: "A score is valid if it is from 0 to 100 (including 0 and 100).\n\nWrite a function `valid_score(score)` that returns `True` or `False`. Then input a whole number N (at least 1) and N scores, one per line. Call your function once for each score. Do not write the check out again inside the loop.\n\nPrint `<count> valid`, where `<count>` is how many scores were valid.\n\nExample: the scores `50`, `101`, `-1`, `100` prints `2 valid`.",
    hints: ["The function body is one line: `return 0 <= score <= 100`.", "In the loop: `if valid_score(score): count = count + 1`."],
    inputs: ["4\n50\n101\n-1\n100", "1\n0", "3\n200\n300\n-5", "5\n1\n2\n3\n4\n5", "2\n100\n101"],
    solution: `def valid_score(score):
    return 0 <= score <= 100

n = int(input())
count = 0
for i in range(n):
    score = int(input())
    if valid_score(score):
        count = count + 1
print(str(count) + " valid")`,
  },
  // ---- Lesson 5: Choosing test data ----
  {
    key: "32", lesson: 5, tier: 3, difficulty: 3, xp: 20, title: "What should the program do?",
    brief: "A test plan has an expected result for each test. Here is the rule for a shop: an order of £50 or more gets 10% off. An order under £50 has no discount.\n\nInput an order total in pounds (a whole number). Print the expected total after any discount, as `Expected: ` followed by the total as a decimal number.\n\nExample: `100` prints `Expected: 90.0`. `49` prints `Expected: 49.0`.",
    hints: ["Check the boundary: 50 exactly gets the discount, so the test is `total >= 50`.", "Turn the total into a decimal first with `float(total)`, so that every answer prints with `.0`. A discount of 10% is `* 0.9`."],
    inputs: ["100", "49", "50", "0", "200", "51"],
    solution: `total = float(input())
if total >= 50:
    total = total * 0.9
print("Expected: " + str(round(total, 2)))`,
  },
  {
    key: "33", lesson: 5, tier: 3, difficulty: 3, xp: 20, title: "Did the test pass?",
    brief: "A program should accept even numbers and reject odd numbers.\n\nA tester tried it. Input the number the tester typed, then what the program said (`Accepted` or `Rejected`), one per line.\n\nPrint `Pass` if the program did the right thing for that number, or `Fail` if it did not.\n\nExample: `7` and `Accepted` prints `Fail`, because 7 is odd and should have been rejected.",
    hints: ["Work out what the program should have said: `Accepted` if the number is even, `Rejected` if it is odd.", "Compare that with what the program actually said."],
    inputs: ["4\nAccepted", "7\nAccepted", "7\nRejected", "10\nRejected", "0\nAccepted"],
    solution: `number = int(input())
said = input()
if number % 2 == 0:
    should = "Accepted"
else:
    should = "Rejected"
if said == should:
    print("Pass")
else:
    print("Fail")`,
  },
  {
    key: "34", lesson: 5, tier: 4, difficulty: 4, xp: 30, title: "Is the test plan complete?",
    brief: "A program accepts whole numbers from 1 to 10. A good test plan has at least one value of each of these kinds:\n- Normal: from 2 to 9\n- Boundary: exactly 1 or exactly 10\n- Invalid: below 1 or above 10\n\nInput a whole number N (at least 1), then N test values (whole numbers), one per line.\n\nPrint `Complete` if the plan has all three kinds. Otherwise print `Missing: ` followed by the missing kinds, in the order Normal, Boundary, Invalid, separated by a comma and a space.\n\nExample: the values `5`, `6` prints `Missing: Boundary, Invalid`.",
    hints: ["Keep three True/False variables, one for each kind, all starting `False`. Set one to `True` when you see a value of that kind.", "At the end, build a list of the names whose variable is still `False`. If the list is empty print `Complete`, otherwise join the names with `\", \".join(...)`."],
    inputs: ["3\n5\n1\n0", "2\n5\n6", "3\n1\n10\n11", "1\n12", "4\n5\n10\n-3\n2"],
    solution: `n = int(input())
normal = False
boundary = False
invalid = False
for i in range(n):
    value = int(input())
    if value == 1 or value == 10:
        boundary = True
    elif 2 <= value <= 9:
        normal = True
    else:
        invalid = True
missing = []
if not normal:
    missing.append("Normal")
if not boundary:
    missing.append("Boundary")
if not invalid:
    missing.append("Invalid")
if len(missing) == 0:
    print("Complete")
else:
    print("Missing: " + ", ".join(missing))`,
  },
];
