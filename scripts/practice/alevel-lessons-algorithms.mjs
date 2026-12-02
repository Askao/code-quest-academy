// A level "Algorithms": 4 lessons with notes, a worked example, a quick check and lesson tasks.
// Build: TRACK=alevel node scripts/practice/build-lessons.mjs algorithms scripts/practice/alevel-lessons-algorithms.mjs [--write]
export const lessons = [
  {
    title: "Measuring efficiency",
    summary: "Big O notation: how the work an algorithm does grows as the input grows.",
    notes: `Two algorithms can both give the right answer and still be very different. One finishes instantly. The other takes years once the input is big enough. **Efficiency** is how much **time** (steps) and **memory** an algorithm needs.

We do not measure seconds, because that depends on the computer. We count **steps** and ask how the number of steps **grows** as the input size, **n**, gets bigger. **Big O notation** describes this growth.

| Big O | Name | Example |
|---|---|---|
| O(1) | constant | reading \`items[3]\` |
| O(log n) | logarithmic | binary search |
| O(n) | linear | linear search, one loop over the data |
| O(n log n) | linearithmic | merge sort |
| O(n²) | polynomial (quadratic) | a loop inside a loop, bubble sort |
| O(2^n) | exponential | trying every subset |

---

**How to read Big O**

- it shows the **shape of the growth**, not the exact number of steps
- drop **constants** and smaller terms: 3n + 20 is O(n), and n² + n is O(n²)
- it normally describes the **worst case**, the input that makes the algorithm do the most work

\`\`\`python
for i in range(n):          # n steps
    for j in range(n):      # n steps each time
        print(i, j)         # n x n steps in total: O(n²)
\`\`\`

---

**Halving gives log n.** If every step throws away half of what is left, 1000 items take about 10 steps and a million items take about 20. This is why a binary search is so fast.

**Constants do matter for small n.** An algorithm that takes 50n steps is slower than one that takes n² steps when n is 10. Big O only tells you which one wins once n gets **large enough**.

**Space complexity** is the same idea for memory: how much extra storage the algorithm needs as n grows.`,
    worked_example: `n = int(input())

linear = 0
for i in range(n):
    linear = linear + 1

quadratic = 0
for i in range(n):
    for j in range(n):
        quadratic = quadratic + 1

halvings = 0
left = n
while left > 1:
    left = left // 2
    halvings = halvings + 1

print("n =", n)
print("one loop:", linear, "steps")
print("loop inside a loop:", quadratic, "steps")
print("halving:", halvings, "steps")`,
    worked_example_note: "The counters show the growth. For n = 16 the single loop takes 16 steps, the nested loops take 256 and halving takes only 4. Try a bigger n and watch how far apart they get.",
    worked_example_demo_input: ["16"],
  },
  {
    title: "Searching",
    summary: "Linear search and binary search, and why binary search needs sorted data.",
    notes: `**Searching** means finding out whether an item is in a collection and, usually, where.

**Linear search** checks each item in turn from the start until it finds the target or reaches the end.

\`\`\`python
def linear_search(items, target):
    for i in range(len(items)):
        if items[i] == target:
            return i
    return -1
\`\`\`

- works on **any** list, sorted or not
- worst case: the target is last or missing, so n checks: **O(n)**

---

**Binary search** only works on a list that is **already sorted**. It looks at the middle item and throws away the half that cannot hold the target.

\`\`\`python
def binary_search(items, target):
    low = 0
    high = len(items) - 1
    while low <= high:
        mid = (low + high) // 2
        if items[mid] == target:
            return mid
        elif items[mid] < target:
            low = mid + 1          # target is in the right half
        else:
            high = mid - 1         # target is in the left half
    return -1
\`\`\`

Each check halves the search area, so the worst case is **O(log n)**. A list of 1000 items needs at most about 10 checks. Doubling the list adds only **one** more check.

---

**Choosing between them**

- **sorted list**: binary search is far faster
- **unsorted list**: use linear search, or sort first. Sorting costs more than one linear search, so it only pays off if you will search many times
- a binary search can also be used to find **where an item belongs**: when the loop ends, \`low\` is the position where the target would be inserted

Common mistakes: forgetting \`+ 1\` or \`- 1\` when moving \`low\` and \`high\` (the loop then never ends), and using \`<\` instead of \`<=\` in the loop condition (the last item is never checked).`,
    worked_example: `numbers = list(map(int, input().split()))
target = int(input())

low = 0
high = len(numbers) - 1
checks = 0
found = -1
while low <= high:
    mid = (low + high) // 2
    checks = checks + 1
    print("Checking position", mid, "which holds", numbers[mid])
    if numbers[mid] == target:
        found = mid
        break
    elif numbers[mid] < target:
        low = mid + 1
    else:
        high = mid - 1

if found == -1:
    print(target, "is not in the list")
else:
    print("Found at position", found, "after", checks, "checks")`,
    worked_example_note: "Every line starting `Checking` is one comparison. The target 33 was found after only 2 checks in a list of 7, because each check throws away half of what is left.",
    worked_example_demo_input: ["3 8 12 20 27 33 41", "33"],
  },
  {
    title: "Sorting",
    summary: "Bubble, insertion, merge and quick sort, and how they compare.",
    notes: `**Sorting** puts items into order. Four algorithms to know:

**Bubble sort.** Go through the list comparing neighbours and swapping any pair in the wrong order. Repeat the passes until a pass makes **no swaps**.

\`\`\`python
def bubble_sort(items):
    swapped = True
    while swapped:
        swapped = False
        for i in range(len(items) - 1):
            if items[i] > items[i + 1]:
                items[i], items[i + 1] = items[i + 1], items[i]
                swapped = True
\`\`\`

- simple, but **O(n²)**. With the \`swapped\` flag, a list that is already sorted takes one pass: O(n)

**Insertion sort.** Take each item in turn and **insert** it into the right place in the sorted part on its left, shifting larger items up one place. **O(n²)**, but fast on lists that are nearly sorted, and it sorts **in place** (no extra list).

---

**Merge sort.** A **divide and conquer** algorithm. Split the list in half, sort each half (by the same method, recursively), then **merge** the two sorted halves into one.

- **O(n log n)** in every case
- needs **extra memory** for the merged lists

**Quick sort.** Choose a **pivot**. Put everything smaller than the pivot on its left and everything else on its right (the **partition** step), then sort each side the same way.

- **O(n log n)** on average, but **O(n²)** in the worst case (for example when the pivot is always the smallest item)
- sorts in place, so it uses little extra memory

---

**Stable sorts.** A sort is **stable** if items with equal keys stay in the order they started in. This matters when sorting records, for example by mark and then by name. Insertion sort and merge sort are stable when written carefully.

**Which one?** Small or nearly sorted list: insertion sort. Large list where time matters: merge or quick sort. Memory is tight: quick sort. You need a guaranteed time: merge sort.`,
    worked_example: `items = list(map(int, input().split()))
print("Start: ", items)

pass_number = 0
swapped = True
while swapped:
    swapped = False
    pass_number = pass_number + 1
    for i in range(len(items) - 1):
        if items[i] > items[i + 1]:
            items[i], items[i + 1] = items[i + 1], items[i]
            swapped = True
    print("Pass", pass_number, ":", items)

print("Sorted:", items)`,
    worked_example_note: "After pass 1 the biggest item has 'bubbled' to the end. The last pass makes no swaps, which is how the algorithm knows it is finished.",
    worked_example_demo_input: ["5 1 4 2 8"],
  },
  {
    title: "Graph algorithms",
    summary: "Breadth-first and depth-first search, Dijkstra's algorithm and A*.",
    notes: `A **graph** is a set of **nodes** (vertices) joined by **edges**. Edges can have a **weight** (a distance or cost). Graphs model maps, networks and social connections.

A **traversal** visits every node that can be reached from a start node.

**Breadth-first search (BFS)** visits the start, then everything one edge away, then everything two edges away, and so on. It uses a **queue**.

\`\`\`python
def bfs(graph, start):
    visited = {start}
    queue = [start]
    while queue:
        node = queue.pop(0)             # take from the front
        print(node)
        for neighbour in graph[node]:
            if neighbour not in visited:
                visited.add(neighbour)
                queue.append(neighbour)  # join the back
\`\`\`

BFS finds the route with the **fewest edges**.

**Depth-first search (DFS)** goes as far as it can along one path, then **backtracks**. It uses a **stack** (or recursion, which uses the call stack).

\`\`\`python
def dfs(graph, node, visited):
    visited.add(node)
    print(node)
    for neighbour in graph[node]:
        if neighbour not in visited:
            dfs(graph, neighbour, visited)
\`\`\`

---

**Dijkstra's algorithm** finds the **shortest weighted route** from a start node to every other node. The weights must **not be negative**.

1. give the start node distance 0 and every other node distance infinity
2. pick the unvisited node with the **smallest** distance and mark it visited
3. for each neighbour, check if going through this node gives a shorter distance. If so, update it
4. repeat from step 2 until every node is visited

**A\\* (A star)** is Dijkstra with a **heuristic**: an estimate of the distance still to go (for example, the straight-line distance to the goal). It picks the node with the smallest *(distance so far + estimate)*, so it heads towards the goal and usually checks far fewer nodes.

---

Remember which structure goes with which: **BFS = queue, DFS = stack, Dijkstra = a priority queue** (or a search for the smallest unvisited distance).`,
    worked_example: `first = input().split()
n = int(first[0])
m = int(first[1])
graph = {}
for node in range(n):
    graph[node] = []
for i in range(m):
    a, b = input().split()
    graph[int(a)].append(int(b))
    graph[int(b)].append(int(a))
start = int(input())

distance = {start: 0}
queue = [start]
order = []
while queue:
    node = queue.pop(0)
    order.append(node)
    for neighbour in sorted(graph[node]):
        if neighbour not in distance:
            distance[neighbour] = distance[node] + 1
            queue.append(neighbour)

print("Visited in order:", order)
for node in order:
    print("Node", node, "is", distance[node], "edges from the start")`,
    worked_example_note: "The queue makes the search spread out in rings. A node is added with a distance one more than the node that found it, so every distance printed is the fewest edges from the start.",
    worked_example_demo_input: ["5 5", "0 1", "1 2", "0 3", "3 2", "2 4", "0"],
  },
];

export const quiz = [
  // Lesson 1
  {
    lesson: 1, question: "What does Big O notation describe?",
    options: ["How the steps an algorithm needs grow as the input gets bigger", "The exact time in seconds an algorithm takes", "How many lines of code the algorithm has", "Whether the algorithm gives the right answer"],
    answer: "How the steps an algorithm needs grow as the input gets bigger",
    explanation: "Big O ignores the speed of the computer and the exact step count. It shows the shape of the growth.",
  },
  {
    lesson: 1, question: "Which of these grows the slowest as n gets large?",
    options: ["O(log n)", "O(n)", "O(n²)", "O(2^n)"],
    answer: "O(log n)",
    explanation: "Logarithmic growth is very slow. Doubling n adds only one more step.",
  },
  {
    lesson: 1, question: "A loop that runs n times, with another loop of n steps inside it, has time complexity:",
    options: ["O(n²)", "O(n)", "O(2n)", "O(log n)"],
    answer: "O(n²)",
    explanation: "The inner loop does n steps for each of the n steps of the outer loop, so n × n.",
  },
  // Lesson 2
  {
    lesson: 2, question: "What must be true of a list before you can use a binary search on it?",
    options: ["It must already be sorted", "It must contain only numbers", "It must have an even number of items", "It must have no repeated items"],
    answer: "It must already be sorted",
    explanation: "A binary search throws away half the list by comparing with the middle item. That only works when the list is in order.",
  },
  {
    lesson: 2, question: "About how many checks does a binary search need, at most, for a sorted list of 1000 items?",
    options: ["10", "100", "500", "1000"],
    answer: "10",
    explanation: "Each check halves the list. 1000 halved ten times is about 1, so 10 checks.",
  },
  {
    lesson: 2, question: "What is the worst case time complexity of a linear search?",
    options: ["O(n)", "O(1)", "O(log n)", "O(n²)"],
    answer: "O(n)",
    explanation: "In the worst case the target is last or missing, so every one of the n items is checked.",
  },
  // Lesson 3
  {
    lesson: 3, question: "Which sorting algorithm splits the list in half, sorts each half, then merges them?",
    options: ["Merge sort", "Bubble sort", "Insertion sort", "Linear sort"],
    answer: "Merge sort",
    explanation: "Merge sort is divide and conquer: split, sort each half, merge.",
  },
  {
    lesson: 3, question: "What is the worst case time complexity of bubble sort?",
    options: ["O(n²)", "O(n)", "O(n log n)", "O(log n)"],
    answer: "O(n²)",
    explanation: "Each pass is up to n steps and up to n passes may be needed.",
  },
  {
    lesson: 3, question: "Which is a disadvantage of merge sort compared with bubble sort?",
    options: ["It needs extra memory for the merged lists", "It is slower on large lists", "It only works on lists that are already sorted", "It cannot sort numbers"],
    answer: "It needs extra memory for the merged lists",
    explanation: "Bubble sort works in place. Merge sort creates new lists as it merges, in return for its O(n log n) speed.",
  },
  // Lesson 4
  {
    lesson: 4, question: "Which data structure does a breadth-first search use to hold the nodes still to be visited?",
    options: ["A queue", "A stack", "A binary tree", "A hash table"],
    answer: "A queue",
    explanation: "A queue is first in, first out, so nodes are visited in rings: closest first.",
  },
  {
    lesson: 4, question: "What does Dijkstra's algorithm find?",
    options: ["The shortest weighted route from a start node to the other nodes", "The route that visits every node", "Whether a graph contains a cycle", "The deepest node in a tree"],
    answer: "The shortest weighted route from a start node to the other nodes",
    explanation: "It works when the weights are not negative. A breadth-first search only counts edges and ignores weights.",
  },
  {
    lesson: 4, question: "What makes A* different from Dijkstra's algorithm?",
    options: ["It uses a heuristic estimate of the distance still to go", "It works on graphs with no edges", "It uses a queue instead of a stack", "It visits nodes in random order"],
    answer: "It uses a heuristic estimate of the distance still to go",
    explanation: "The estimate steers the search towards the goal, so it usually looks at fewer nodes.",
  },
];

export const tasks = [
  // ---------------------------------------------------------------- Lesson 1
  {
    lesson: 1, key: "01", tier: 1, difficulty: 1, xp: 10, title: "How many halvings?",
    brief: "Input a whole number N (at least 1).\n\nCount how many times you can halve it, using whole-number division (`//`), before it reaches 1. Print that count.\n\nExample: `16` halves to 8, 4, 2, 1. That is 4 halvings, so it prints `4`. `10` goes 5, 2, 1, so it prints `3`.",
    hints: ["Start a counter at 0. While the number is more than 1, halve it with `n = n // 2` and add 1 to the counter.", "If N is already 1, the loop never runs and the answer is 0."],
    inputs: ["16", "10", "1", "1000", "2", "7"],
    solution: `n = int(input())
count = 0
while n > 1:
    n = n // 2
    count = count + 1
print(count)`,
  },
  {
    lesson: 1, key: "02", tier: 2, difficulty: 2, xp: 15, title: "Which is quicker?",
    brief: "Algorithm A takes n × n steps. Algorithm B takes 50 × n steps.\n\nInput a whole number n (at least 1). Print `A` if A takes fewer steps, `B` if B takes fewer steps, or `Same` if they take the same number.\n\nExample: n = 10 gives A 100 steps and B 500 steps, so it prints `A`. For n = 100, A takes 10000 and B takes 5000, so it prints `B`.",
    hints: ["Work out both step counts first: `a = n * n` and `b = 50 * n`.", "Compare them with `if a < b:`, `elif b < a:` and `else:`."],
    inputs: ["10", "100", "50", "1", "49", "51"],
    solution: `n = int(input())
a = n * n
b = 50 * n
if a < b:
    print("A")
elif b < a:
    print("B")
else:
    print("Same")`,
  },
  {
    lesson: 1, key: "03", tier: 3, difficulty: 3, xp: 20, title: "Checking for a repeat",
    brief: "Input some whole numbers on one line, separated by spaces.\n\nCheck for a repeated number with two loops. Compare item `i` with every later item `j` (so `j` starts at `i + 1`). Count every comparison. Stop as soon as you find two equal numbers.\n\nPrint `Comparisons: ` and the count. On the next line print `Duplicate found` or `No duplicates`.\n\nExample: `4 9 4 7` compares 4 with 9, then 4 with 4. That is 2 comparisons, so it prints:\n`Comparisons: 2`\n`Duplicate found`",
    hints: ["Put the two loops in a function so that `return` can stop both of them at once.", "Add 1 to the counter just before each `if items[i] == items[j]:` check."],
    inputs: ["4 9 4 7", "1 2 3", "5 5", "8", "1 2 3 4 5 6 1", "9 8 7 6 5 4 3 2 1"],
    solution: `items = list(map(int, input().split()))

def check(items):
    comparisons = 0
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            comparisons = comparisons + 1
            if items[i] == items[j]:
                return comparisons, True
    return comparisons, False

comparisons, found = check(items)
print("Comparisons: " + str(comparisons))
if found:
    print("Duplicate found")
else:
    print("No duplicates")`,
  },
  {
    lesson: 1, key: "stretch", tier: 4, difficulty: 5, xp: 40, title: "When the quadratic loses",
    brief: "Algorithm 1 takes n × n steps (it is O(n²)). Algorithm 2 takes a × n + b steps (it is O(n)).\n\nInput `a`, then `b` (whole numbers, `a` at least 1 and `b` at least 0), one per line.\n\nFind the smallest n, starting from 1, where Algorithm 1 takes **more** steps than Algorithm 2. Print that n.\n\nThis shows that O(n²) is slower for large enough n, even when the constants make it faster for small n.\n\nExample: `a = 2` and `b = 3`. At n = 3 both take 9 steps. At n = 4, Algorithm 1 takes 16 and Algorithm 2 takes 11. It prints `4`.",
    hints: ["Start with `n = 1` and use a `while` loop that adds 1 to n until `n * n > a * n + b`.", "At n = 3 in the example the two are equal, which does not count as 'more'."],
    inputs: ["2\n3", "10\n0", "1\n0", "50\n1000", "5\n100", "3\n7"],
    solution: `a = int(input())
b = int(input())
n = 1
while n * n <= a * n + b:
    n = n + 1
print(n)`,
  },
  // ---------------------------------------------------------------- Lesson 2
  {
    lesson: 2, key: "01", tier: 1, difficulty: 2, xp: 15, title: "Every place it appears",
    brief: "A linear search can find every match, not just the first.\n\nInput some whole numbers on one line, separated by spaces. Then input a target number on the next line.\n\nUse a linear search to find every position (counting from 0) where the target appears. Print the positions on one line, separated by spaces, in order. If the target is not in the list, print `Not found`.\n\nExample: `4 8 4 1 4` and a target of `4` prints `0 2 4`.",
    hints: ["Loop through every index with `for i in range(len(items)):` and do not stop at the first match.", "Keep the matches in a list. If the list is empty at the end, print `Not found`."],
    inputs: ["4 8 4 1 4\n4", "1 2 3\n9", "7\n7", "5 5 5 5\n5", "10 20 30 20\n20"],
    solution: `items = list(map(int, input().split()))
target = int(input())
positions = []
for i in range(len(items)):
    if items[i] == target:
        positions.append(str(i))
if positions:
    print(" ".join(positions))
else:
    print("Not found")`,
  },
  {
    lesson: 2, key: "02", tier: 2, difficulty: 3, xp: 20, title: "Searching a word list",
    brief: "Input some words on one line, separated by spaces. The words are already in alphabetical order. Then input a word to find on the next line.\n\nUse a binary search (with a loop) to find the word. Print its position, counting from 0. If the word is not in the list, print `Not found`.\n\nPython can compare words with `<` and `>`, using alphabetical order.\n\nExample: `apple banana cherry grape lemon` and `grape` prints `3`.",
    hints: ["Keep `low` and `high` as positions. Check `words[mid]` and move `low` up or `high` down, as in the lesson.", "The comparison `words[mid] < target` is true when the middle word comes earlier in the alphabet."],
    inputs: ["apple banana cherry grape lemon\ngrape", "apple banana cherry grape lemon\napple", "apple banana cherry grape lemon\nlemon", "apple banana cherry grape lemon\nfig", "kiwi\nkiwi", "ant bee cat dog eel fox\ncow"],
    solution: `words = input().split()
target = input()
low = 0
high = len(words) - 1
found = -1
while low <= high:
    mid = (low + high) // 2
    if words[mid] == target:
        found = mid
        break
    elif words[mid] < target:
        low = mid + 1
    else:
        high = mid - 1
if found == -1:
    print("Not found")
else:
    print(found)`,
  },
  {
    lesson: 2, key: "03", tier: 3, difficulty: 4, xp: 25, title: "Where does it belong?",
    brief: "A binary search can find where a new item should be inserted so a sorted list stays sorted.\n\nInput some whole numbers on one line, already sorted from smallest to largest (the same number can appear more than once). Then input a number.\n\nUse a binary search to print the position (counting from 0) where the number should be inserted. If the number is already in the list, print the position of its **first** copy.\n\nExample: `1 3 3 5 9` and `3` prints `1`. With `4` it prints `3`. With `10` it prints `5`.",
    hints: ["Use `low = 0` and `high = len(items)`. While `low < high`, find `mid`. If `items[mid] < target`, move `low = mid + 1`. Otherwise move `high = mid`.", "When the loop ends, `low` is the answer. Equal items are never skipped, so you land on the first copy."],
    inputs: ["1 3 3 5 9\n3", "1 3 3 5 9\n4", "1 3 3 5 9\n10", "1 3 3 5 9\n0", "5\n5", "2 2 2 2\n2", "2 4 6 8\n7"],
    solution: `items = list(map(int, input().split()))
target = int(input())
low = 0
high = len(items)
while low < high:
    mid = (low + high) // 2
    if items[mid] < target:
        low = mid + 1
    else:
        high = mid
print(low)`,
  },
  {
    lesson: 2, key: "stretch", tier: 4, difficulty: 5, xp: 40, title: "How many copies?",
    brief: "Input some whole numbers on one line, already sorted from smallest to largest (numbers can repeat). Then input a target number.\n\nWork out how many times the target appears **without looping through the whole list**. Use binary searches to find where the first copy starts and where the last copy ends.\n\nPrint `Count: ` followed by the number of copies (0 if there are none).\n\nExample: `1 3 3 3 5 9` and `3` prints `Count: 3`.",
    hints: ["Write a function that returns the first position where a value could go (the previous task). The count is that position for `target + 1` minus that position for `target`.", "Both searches are binary searches, so the whole task takes O(log n) steps."],
    inputs: ["1 3 3 3 5 9\n3", "1 3 3 3 5 9\n4", "2 2 2 2\n2", "1 2 3\n3", "5 6 7\n1", "1 1 2 2 2 2 2 9\n2"],
    solution: `items = list(map(int, input().split()))
target = int(input())

def first_position(value):
    low = 0
    high = len(items)
    while low < high:
        mid = (low + high) // 2
        if items[mid] < value:
            low = mid + 1
        else:
            high = mid
    return low

print("Count: " + str(first_position(target + 1) - first_position(target)))`,
  },
  // ---------------------------------------------------------------- Lesson 3
  {
    lesson: 3, key: "01", tier: 1, difficulty: 2, xp: 15, title: "Biggest first",
    brief: "Write a bubble sort yourself that puts the numbers in **descending** order (largest first). Do not use `sort()` or `sorted()`.\n\nInput some whole numbers on one line, separated by spaces. Print them from largest to smallest on one line, separated by spaces.\n\nExample: `5 1 4 2 8` prints `8 5 4 2 1`.",
    hints: ["It is the same as an ordinary bubble sort, but swap when `items[i] < items[i + 1]`.", "Repeat passes until a whole pass makes no swaps. Use a `swapped` flag."],
    inputs: ["5 1 4 2 8", "1 2 3", "9", "3 3 1 3", "10 20 30 40 50", "-5 0 5 -10"],
    solution: `items = list(map(int, input().split()))
swapped = True
while swapped:
    swapped = False
    for i in range(len(items) - 1):
        if items[i] < items[i + 1]:
            items[i], items[i + 1] = items[i + 1], items[i]
            swapped = True
print(" ".join(str(x) for x in items))`,
  },
  {
    lesson: 3, key: "02", tier: 2, difficulty: 3, xp: 20, title: "How many passes?",
    brief: "A bubble sort works in passes. Each pass compares every pair of neighbours from the start of the list to the end, and swaps any pair that is in the wrong order. The sort stops after a pass that makes **no swaps**. That final pass counts too.\n\nInput some whole numbers on one line, separated by spaces. Sort them from smallest to largest with a bubble sort, and print `Passes: ` followed by the number of passes made.\n\nExample: `3 2 1` needs 3 passes. Pass 1 gives `2 1 3`, pass 2 gives `1 2 3`, and pass 3 makes no swaps. A list that is already in order needs just 1 pass.",
    hints: ["Add 1 to a counter at the start of every pass, before the `for` loop.", "Set `swapped = False` at the start of each pass and set it to `True` whenever you swap. Stop the `while` loop when it stays `False`."],
    inputs: ["3 2 1", "1 2 3", "5 1 4 2 8", "2 1", "7", "4 3 2 1 0", "1 3 2 4"],
    solution: `items = list(map(int, input().split()))
passes = 0
swapped = True
while swapped:
    swapped = False
    passes = passes + 1
    for i in range(len(items) - 1):
        if items[i] > items[i + 1]:
            items[i], items[i + 1] = items[i + 1], items[i]
            swapped = True
print("Passes: " + str(passes))`,
  },
  {
    lesson: 3, key: "03", tier: 3, difficulty: 4, xp: 25, title: "A stable mark list",
    brief: "Write an insertion sort yourself. Do not use `sort()` or `sorted()`.\n\nInput a whole number N (at least 1). Then input N lines, each `<name> <mark>` (the name is one word, the mark a whole number).\n\nSort the students by mark with the **highest first**. If two students have the same mark, they must stay in the order they were entered (a stable sort). Print each student as `<name> <mark>`, one per line.\n\nExample: `Ann 60`, `Bo 75`, `Cy 60` prints:\n`Bo 75`\n`Ann 60`\n`Cy 60`",
    hints: ["Keep each student as a list or tuple `[name, mark]`. Work through the list from position 1. Hold the current student and shift earlier ones up while their mark is **lower**.", "Shift only when the earlier mark is strictly lower (`<`, not `<=`). Equal marks then stay in their original order."],
    inputs: ["3\nAnn 60\nBo 75\nCy 60", "1\nDi 50", "4\nA 1\nB 2\nC 3\nD 4", "4\nA 9\nB 9\nC 9\nD 9", "5\nEd 40\nFi 90\nGus 40\nHal 90\nIvy 70"],
    solution: `n = int(input())
students = []
for i in range(n):
    name, mark = input().split()
    students.append([name, int(mark)])

for i in range(1, len(students)):
    current = students[i]
    j = i - 1
    while j >= 0 and students[j][1] < current[1]:
        students[j + 1] = students[j]
        j = j - 1
    students[j + 1] = current

for student in students:
    print(student[0] + " " + str(student[1]))`,
  },
  {
    lesson: 3, key: "stretch", tier: 4, difficulty: 5, xp: 40, title: "One quick sort partition",
    brief: "The first step of a quick sort is the **partition**: pick a pivot, then split the other items into those smaller than the pivot and the rest.\n\nInput some whole numbers on one line, separated by spaces (at least one). The **first** number is the pivot.\n\nPrint three lines:\n- `Smaller: ` and the other numbers that are **less than** the pivot, in their original order\n- `Pivot: ` and the pivot\n- `Others: ` and the other numbers that are **equal to or greater than** the pivot, in their original order\n\nIf a group has no numbers, print `none` after its label.\n\nExample: `4 7 2 9 1 4` prints:\n`Smaller: 2 1`\n`Pivot: 4`\n`Others: 7 9 4`",
    hints: ["Take the pivot with `pivot = items[0]`, then loop over `items[1:]` and add each number to the `smaller` list or the `others` list.", "Join a list into text with `\" \".join(str(x) for x in smaller)`. If the list is empty, print `none` instead."],
    inputs: ["4 7 2 9 1 4", "5 1 2 3", "1 5 6", "7", "3 3 3", "10 20 5 15 25"],
    solution: `items = list(map(int, input().split()))
pivot = items[0]
smaller = []
others = []
for x in items[1:]:
    if x < pivot:
        smaller.append(x)
    else:
        others.append(x)

def show(group):
    if group:
        return " ".join(str(x) for x in group)
    return "none"

print("Smaller: " + show(smaller))
print("Pivot: " + str(pivot))
print("Others: " + show(others))`,
  },
  // ---------------------------------------------------------------- Lesson 4
  {
    lesson: 4, key: "01", tier: 2, difficulty: 2, xp: 15, title: "How many can you reach?",
    brief: "Input `N M` on the first line: the number of nodes (numbered 0 to N - 1) and the number of edges. Then input M lines, each `a b`: an edge between node `a` and node `b` (it can be used in both directions). Then input the start node.\n\nUse a breadth-first or depth-first search to find every node that can be reached from the start. Print the **number** of nodes reached, including the start itself.\n\nExample: 6 nodes with the edges `0 1`, `1 2` and `3 4`, starting at 0, prints `3` (nodes 0, 1 and 2).",
    hints: ["Keep a set of visited nodes and a list of nodes still to visit. Start both with the start node.", "Build the neighbours first: for each edge `a b`, add `b` to `graph[a]` and `a` to `graph[b]`. The answer is the size of the visited set."],
    inputs: ["6 3\n0 1\n1 2\n3 4\n0", "3 0\n1", "4 3\n0 1\n1 2\n2 3\n3", "5 4\n0 1\n0 2\n0 3\n0 4\n2", "5 2\n0 1\n3 4\n4"],
    solution: `first = input().split()
n = int(first[0])
m = int(first[1])
graph = {}
for node in range(n):
    graph[node] = []
for i in range(m):
    a, b = input().split()
    graph[int(a)].append(int(b))
    graph[int(b)].append(int(a))
start = int(input())

visited = {start}
stack = [start]
while stack:
    node = stack.pop()
    for neighbour in graph[node]:
        if neighbour not in visited:
            visited.add(neighbour)
            stack.append(neighbour)
print(len(visited))`,
  },
  {
    lesson: 4, key: "02", tier: 3, difficulty: 4, xp: 25, title: "Exactly this far away",
    brief: "Input `N M` on the first line: the number of nodes (numbered 0 to N - 1) and the number of edges. Then input M lines, each `a b`: an edge between node `a` and node `b` (it can be used in both directions). Then input the start node, then a whole number D.\n\nA node is D steps away if the fewest edges needed to reach it from the start is exactly D.\n\nPrint every node that is exactly D steps away, in ascending order, on one line separated by spaces. If there are none, print `none`.\n\nExample: 5 nodes with the edges `0 1`, `1 2`, `0 3`, `3 2` and `2 4`, starting at 0 with D = 2, prints `2`. With D = 1 it prints `1 3`.",
    hints: ["Use a breadth-first search. When you first reach a neighbour, record its distance as the current node's distance plus 1.", "At the end, collect the nodes whose recorded distance equals D, sort them, and print them. A node you never reached has no distance, so it is never D."],
    inputs: ["5 5\n0 1\n1 2\n0 3\n3 2\n2 4\n0\n2", "5 5\n0 1\n1 2\n0 3\n3 2\n2 4\n0\n1", "5 5\n0 1\n1 2\n0 3\n3 2\n2 4\n0\n3", "5 5\n0 1\n1 2\n0 3\n3 2\n2 4\n0\n9", "4 2\n0 1\n2 3\n0\n1", "3 2\n0 1\n1 2\n1\n1"],
    solution: `first = input().split()
n = int(first[0])
m = int(first[1])
graph = {}
for node in range(n):
    graph[node] = []
for i in range(m):
    a, b = input().split()
    graph[int(a)].append(int(b))
    graph[int(b)].append(int(a))
start = int(input())
d = int(input())

distance = {start: 0}
queue = [start]
while queue:
    node = queue.pop(0)
    for neighbour in graph[node]:
        if neighbour not in distance:
            distance[neighbour] = distance[node] + 1
            queue.append(neighbour)

found = sorted(node for node in distance if distance[node] == d)
if found:
    print(" ".join(str(x) for x in found))
else:
    print("none")`,
  },
  {
    lesson: 4, key: "03", tier: 3, difficulty: 5, xp: 30, title: "The closest other node",
    brief: "Input `N M` on the first line: the number of nodes (numbered 0 to N - 1) and the number of edges. Then input M lines, each `a b w`: an edge between node `a` and node `b` with weight `w` (a whole number, at least 1). Each edge can be used in both directions. Then input the start node.\n\nUse Dijkstra's algorithm to find the shortest route from the start to every node. Of the **other** nodes (not the start itself) that can be reached, find the one with the smallest distance. If two nodes tie, choose the lower node number.\n\nPrint `<node> <distance>`. If no other node can be reached, print `none`.\n\nExample: 4 nodes with the edges `0 1 4`, `0 2 1`, `2 1 2` and `1 3 5`, starting at 0, prints `2 1`.",
    hints: ["Give every node a distance of `None` (not reached) and the start 0. Repeat: pick the unvisited node with the smallest known distance, mark it visited, and update its neighbours.", "Once all distances are known, loop through the nodes in order 0 to N - 1, skip the start and any unreached node, and keep the first smallest distance you see. That gives the lower node number on a tie."],
    inputs: ["4 4\n0 1 4\n0 2 1\n2 1 2\n1 3 5\n0", "3 0\n1", "3 3\n0 1 5\n0 2 5\n1 2 1\n0", "4 2\n0 1 3\n2 3 1\n3", "5 4\n0 1 9\n1 2 1\n2 3 1\n3 4 1\n4"],
    solution: `first = input().split()
n = int(first[0])
m = int(first[1])
graph = {}
for node in range(n):
    graph[node] = []
for i in range(m):
    a, b, w = input().split()
    graph[int(a)].append((int(b), int(w)))
    graph[int(b)].append((int(a), int(w)))
start = int(input())

dist = {}
for node in range(n):
    dist[node] = None
dist[start] = 0
done = set()
while True:
    current = None
    for node in range(n):
        if node not in done and dist[node] is not None:
            if current is None or dist[node] < dist[current]:
                current = node
    if current is None:
        break
    done.add(current)
    for neighbour, weight in graph[current]:
        new = dist[current] + weight
        if dist[neighbour] is None or new < dist[neighbour]:
            dist[neighbour] = new

best = None
for node in range(n):
    if node != start and dist[node] is not None:
        if best is None or dist[node] < dist[best]:
            best = node
if best is None:
    print("none")
else:
    print(str(best) + " " + str(dist[best]))`,
  },
  {
    lesson: 4, key: "stretch", tier: 4, difficulty: 5, xp: 40, title: "Is there a cycle?",
    brief: "A **cycle** is a path that leads back to where it started without using the same edge twice. A graph with no cycles is a forest (a set of trees).\n\nInput `N M` on the first line: the number of nodes (numbered 0 to N - 1) and the number of edges. Then input M lines, each `a b`: an edge between node `a` and node `b` (it can be used in both directions). No edge is repeated and no edge joins a node to itself.\n\nPrint `Cycle` if the graph contains a cycle, or `No cycle` if it does not.\n\nExample: 3 nodes with the edges `0 1`, `1 2` and `2 0` prints `Cycle`. With only the first two edges it prints `No cycle`.",
    hints: ["In a depth-first search, remember which node you came from (the parent). If you meet a visited node that is **not** the parent, there is a cycle.", "Check every node as a start, because the graph may be in several separate pieces. Skip nodes already visited."],
    inputs: ["3 3\n0 1\n1 2\n2 0", "3 2\n0 1\n1 2", "4 0", "5 4\n0 1\n1 2\n2 3\n3 1", "6 4\n0 1\n1 2\n3 4\n4 5", "6 6\n0 1\n1 2\n3 4\n4 5\n5 3\n0 2"],
    solution: `first = input().split()
n = int(first[0])
m = int(first[1])
graph = {}
for node in range(n):
    graph[node] = []
for i in range(m):
    a, b = input().split()
    graph[int(a)].append(int(b))
    graph[int(b)].append(int(a))

visited = set()
cycle = False
for root in range(n):
    if root in visited:
        continue
    visited.add(root)
    stack = [(root, -1)]
    while stack:
        node, parent = stack.pop()
        for neighbour in graph[node]:
            if neighbour == parent:
                continue
            if neighbour in visited:
                cycle = True
            else:
                visited.add(neighbour)
                stack.append((neighbour, node))
if cycle:
    print("Cycle")
else:
    print("No cycle")`,
  },
];
