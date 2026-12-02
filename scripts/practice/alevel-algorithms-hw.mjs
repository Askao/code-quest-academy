// A level "Algorithms" homework tasks. Run:
//   TRACK=alevel KIND=homework node scripts/practice/build-from-solutions.mjs algorithms scripts/practice/alevel-algorithms-hw.mjs [--write]
export const tasks = [
  {
    key: "01", tier: 1, difficulty: 1, xp: 10, title: "Smallest number and where it is",
    brief: "Input some whole numbers on one line, separated by spaces. Find the smallest number by looking at each one in turn (do not use `min()`).\n\nPrint the smallest number, then its position (index, counting from 0). If the smallest number appears more than once, give the position of the first one.\n\nPrint them on one line as `<number> at <position>`.\n\nExample: `7 3 9 3` prints `3 at 1`.",
    hints: ["Start with `smallest_index = 0`. Loop over the list and update it whenever `numbers[i] < numbers[smallest_index]`.", "Using `<` (not `<=`) keeps the first one when there is a tie."],
    inputs: ["7 3 9 3", "5", "4 3 2 1", "1 2 3 4", "8 8 8"],
    solution: `numbers = [int(x) for x in input().split()]
smallest_index = 0
for i in range(len(numbers)):
    if numbers[i] < numbers[smallest_index]:
        smallest_index = i
print(str(numbers[smallest_index]) + " at " + str(smallest_index))`,
  },
  {
    key: "02", tier: 1, difficulty: 1, xp: 10, title: "How many times?",
    brief: "Input some whole numbers on one line, separated by spaces. Then input a target number.\n\nGo through the list one item at a time. Print how many items are equal to the target.\n\nExample: `4 7 4 1 4` and a target of `4` prints `3`.",
    hints: ["Start with `count = 0`. Add 1 each time `numbers[i] == target`.", "Print `count` after the loop. It is 0 if the target never appears."],
    inputs: ["4 7 4 1 4\n4", "1 2 3\n5", "9\n9", "2 2 2 2\n2", "5 6 7 5\n6"],
    solution: `numbers = [int(x) for x in input().split()]
target = int(input())
count = 0
for x in numbers:
    if x == target:
        count += 1
print(count)`,
  },
  {
    key: "03", tier: 1, difficulty: 1, xp: 10, title: "Is the list in order?",
    brief: "Input some whole numbers on one line, separated by spaces.\n\nCheck whether the list is sorted from smallest to largest. Equal neighbours are allowed (`2 2 5` is in order). Print `Sorted` if it is in order, or `Not sorted` if it is not.\n\nExample: `1 3 3 8` prints `Sorted`. `1 5 4` prints `Not sorted`.",
    hints: ["Compare each item with the one after it: `numbers[i]` and `numbers[i + 1]`.", "If you find any `numbers[i] > numbers[i + 1]`, the list is not in order."],
    inputs: ["1 3 3 8", "1 5 4", "7", "9 8", "2 2 2", "1 2 3 2"],
    solution: `numbers = [int(x) for x in input().split()]
in_order = True
for i in range(len(numbers) - 1):
    if numbers[i] > numbers[i + 1]:
        in_order = False
print("Sorted" if in_order else "Not sorted")`,
  },
  {
    key: "04", tier: 2, difficulty: 2, xp: 15, title: "One pass of a bubble sort",
    brief: "In one pass of a bubble sort, you compare each pair of neighbouring items from the left, and swap them if the left one is bigger.\n\nInput some whole numbers on one line, separated by spaces. Do exactly one pass (do not repeat it, and do not use `sort()`).\n\nPrint the list after that one pass, on one line, separated by spaces.\n\nExample: `5 1 4 2 8` prints `1 4 2 5 8`.",
    hints: ["Use `for i in range(len(numbers) - 1)`. Compare `numbers[i]` with `numbers[i + 1]`.", "Swap with `numbers[i], numbers[i + 1] = numbers[i + 1], numbers[i]`."],
    inputs: ["5 1 4 2 8", "1 2 3", "3 2 1", "4", "2 2 1"],
    solution: `numbers = [int(x) for x in input().split()]
for i in range(len(numbers) - 1):
    if numbers[i] > numbers[i + 1]:
        numbers[i], numbers[i + 1] = numbers[i + 1], numbers[i]
print(" ".join(str(x) for x in numbers))`,
  },
  {
    key: "05", tier: 2, difficulty: 2, xp: 15, title: "Where does it go?",
    brief: "Input some whole numbers on one line, already sorted from smallest to largest. Then input a new number.\n\nFind the position (index, counting from 0) where the new number should be inserted so the list stays in order. If the list already holds equal numbers, insert it before them. Use a loop, not the `bisect` module.\n\nPrint the position.\n\nExample: `10 20 30 40` and a new number `25` prints `2`.",
    hints: ["Go through the list from the start. The position is the first `i` where `numbers[i] >= new_number`.", "If there is no such item, the new number goes at the end, so the position is `len(numbers)`."],
    inputs: ["10 20 30 40\n25", "10 20 30 40\n5", "10 20 30 40\n99", "5 5 5\n5", "7\n7", "1 3 5\n3"],
    solution: `numbers = [int(x) for x in input().split()]
new_number = int(input())
position = len(numbers)
for i in range(len(numbers)):
    if numbers[i] >= new_number:
        position = i
        break
print(position)`,
  },
  {
    key: "06", tier: 2, difficulty: 2, xp: 15, title: "Following a binary search",
    brief: "Input some whole numbers on one line, already sorted from smallest to largest, with no repeats. Then input a target number.\n\nDo a binary search with a loop. Each time you look at the middle item (`mid = (low + high) // 2`), print that item on its own line. Stop when you find the target, or when there is nothing left to search.\n\nExample: `1 3 5 7 9 11 13` and a target of `3` prints:\n`7`\n`3`",
    hints: ["Use `low = 0`, `high = len(numbers) - 1` and loop while `low <= high`.", "Print `numbers[mid]` each time round. If it is too small move `low` up (`mid + 1`), if too big move `high` down (`mid - 1`)."],
    inputs: ["1 3 5 7 9 11 13\n3", "1 3 5 7 9 11 13\n13", "1 3 5 7 9 11 13\n8", "4\n4", "2 4 6 8\n7"],
    solution: `numbers = [int(x) for x in input().split()]
target = int(input())
low = 0
high = len(numbers) - 1
while low <= high:
    mid = (low + high) // 2
    print(numbers[mid])
    if numbers[mid] == target:
        break
    elif numbers[mid] < target:
        low = mid + 1
    else:
        high = mid - 1`,
  },
  {
    key: "07", tier: 2, difficulty: 2, xp: 15, title: "First step of a selection sort",
    brief: "The first step of a selection sort finds the smallest item in the whole list and swaps it with the item at the front.\n\nInput some whole numbers on one line, separated by spaces. Do that first step only (do not use `sort()`). If the smallest number appears more than once, use the first one.\n\nPrint the list after the step, on one line, separated by spaces.\n\nExample: `64 25 12 22 11` prints `11 25 12 22 64`.",
    hints: ["Find the position of the smallest item with a loop, as in the \"Smallest number and where it is\" task.", "Then swap: `numbers[0], numbers[smallest] = numbers[smallest], numbers[0]`."],
    inputs: ["64 25 12 22 11", "1 2 3", "3 2 1", "5", "4 1 1 9"],
    solution: `numbers = [int(x) for x in input().split()]
smallest = 0
for i in range(len(numbers)):
    if numbers[i] < numbers[smallest]:
        smallest = i
numbers[0], numbers[smallest] = numbers[smallest], numbers[0]
print(" ".join(str(x) for x in numbers))`,
  },
  {
    key: "08", tier: 2, difficulty: 2, xp: 15, title: "Splitting a list in half",
    brief: "A merge sort starts by splitting a list in half. If the list has an odd number of items, the left half gets the extra item.\n\nInput some whole numbers on one line, separated by spaces. Print the left half on the first line and the right half on the second line, each with the numbers separated by spaces. If the right half is empty, print an empty second line.\n\nThe middle position is `mid = (len(numbers) + 1) // 2`. The left half is everything before `mid`.\n\nExample: `4 8 15 16 23` prints:\n`4 8 15`\n`16 23`",
    hints: ["`left = numbers[:mid]` and `right = numbers[mid:]`.", "Print each half with `\" \".join(str(x) for x in half)`."],
    inputs: ["4 8 15 16 23", "1 2 3 4", "9", "5 6", "7 7 7"],
    solution: `numbers = [int(x) for x in input().split()]
mid = (len(numbers) + 1) // 2
left = numbers[:mid]
right = numbers[mid:]
print(" ".join(str(x) for x in left))
print(" ".join(str(x) for x in right))`,
  },
  {
    key: "09", tier: 3, difficulty: 3, xp: 20, title: "How many items did the search check?",
    brief: "A linear search checks the items one at a time from the start, and stops as soon as it finds the target. If the target is not there, it checks every item.\n\nInput some whole numbers on one line, separated by spaces. Then input a target number.\n\nPrint how many items the linear search checks. Count the item that matches too.\n\nExample: `5 8 2 9` and a target of `2` prints `3`. A target of `7` prints `4`.",
    hints: ["Add 1 to a counter for each item you look at, before you test whether it matches.", "Stop the loop (`break`) as soon as an item matches the target."],
    inputs: ["5 8 2 9\n2", "5 8 2 9\n7", "4\n4", "1 2 3 4 5\n1", "1 2 3 4 5\n5", "6 6 6\n6"],
    solution: `numbers = [int(x) for x in input().split()]
target = int(input())
checked = 0
for x in numbers:
    checked += 1
    if x == target:
        break
print(checked)`,
  },
  {
    key: "10", tier: 3, difficulty: 3, xp: 20, title: "Remove the repeats",
    brief: "Input some whole numbers on one line, already sorted from smallest to largest. Some numbers may appear more than once, and repeats are always next to each other.\n\nPrint the list with each repeated number kept only once, on one line, separated by spaces. Do it in a single pass: compare each item with the one just before it.\n\nExample: `1 1 2 3 3 3 5` prints `1 2 3 5`.",
    hints: ["Always keep the first item. After that, keep an item only if it is different from the one just before it.", "Build the answer in a new list: `result = [numbers[0]]`, then `result.append(numbers[i])` when `numbers[i] != numbers[i - 1]`."],
    inputs: ["1 1 2 3 3 3 5", "4", "2 2 2", "1 2 3", "5 5 6 7 7"],
    solution: `numbers = [int(x) for x in input().split()]
result = [numbers[0]]
for i in range(1, len(numbers)):
    if numbers[i] != numbers[i - 1]:
        result.append(numbers[i])
print(" ".join(str(x) for x in result))`,
  },
];
