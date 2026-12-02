// A level "Algorithms" practice tasks (OCR H446 / AQA 7517: searching, sorting, graph traversal and shortest path).
// Run: TRACK=alevel node scripts/practice/build-from-solutions.mjs algorithms scripts/practice/alevel-algorithms.mjs [--write]
// Numbers are input on one line separated by spaces. Graphs are input as "N M" (nodes are numbered 0 to N - 1),
// then M edge lines. Tasks ask for the algorithm to be written out; the tests check the answer it gives.
export const tasks = [
  {
    key: "01", tier: 1, difficulty: 1, xp: 10, title: "Linear search",
    brief: "A linear search checks each item in turn, from the first, until it finds the one it wants.\n\nInput some whole numbers on one line, separated by spaces. Then input a target number.\n\nPrint the position (index, counting from 0) of the first item equal to the target. If the target is not in the list, print `-1`.\n\nExample: `4 8 15 16` and a target of `15` prints `2`.",
    hints: ["Make the list with `numbers = [int(x) for x in input().split()]`.", "Loop with `for i in range(len(numbers))`. Print `i` and stop as soon as `numbers[i] == target`. If the loop ends, print `-1`."],
    inputs: ["4 8 15 16\n15", "4 8 15 16\n23", "7 7 7\n7", "9\n9", "5 3 8 1\n5"],
    solution: `numbers = [int(x) for x in input().split()]
target = int(input())
found = -1
for i in range(len(numbers)):
    if numbers[i] == target:
        found = i
        break
print(found)`,
  },
  {
    key: "02", tier: 1, difficulty: 1, xp: 10, title: "Binary search",
    brief: "A binary search only works on a list that is already sorted. It looks at the middle item and throws away the half that cannot contain the target. It repeats this until the target is found or nothing is left.\n\nInput some whole numbers on one line, already sorted from smallest to largest, with no repeats. Then input a target number.\n\nUse a binary search with a loop. Print the position (index, counting from 0) of the target, or `-1` if it is not there.\n\nExample: `2 5 8 12 16 23` and a target of `12` prints `3`.",
    hints: ["Keep two positions, `low = 0` and `high = len(numbers) - 1`. Loop while `low <= high`.", "Each time, find `mid = (low + high) // 2`. If the middle item is too small, set `low = mid + 1`. If it is too big, set `high = mid - 1`."],
    inputs: ["2 5 8 12 16 23\n12", "2 5 8 12 16 23\n3", "1\n1", "1 3 5 7\n7", "10 20 30 40 50\n10"],
    solution: `numbers = [int(x) for x in input().split()]
target = int(input())
low = 0
high = len(numbers) - 1
found = -1
while low <= high:
    mid = (low + high) // 2
    if numbers[mid] == target:
        found = mid
        break
    elif numbers[mid] < target:
        low = mid + 1
    else:
        high = mid - 1
print(found)`,
  },
  {
    key: "03", tier: 2, difficulty: 2, xp: 15, title: "Bubble sort",
    brief: "A bubble sort goes through a list again and again. Each time it compares neighbouring items and swaps them if they are in the wrong order. It stops when a whole pass makes no swaps.\n\nWrite a bubble sort yourself. Do not use `sort()` or `sorted()`.\n\nInput some whole numbers on one line, separated by spaces. Print them sorted from smallest to largest, on one line, separated by spaces.\n\nExample: `5 1 4 2 8` prints `1 2 4 5 8`.",
    hints: ["Use a `while` loop that repeats while a flag such as `swapped` is `True`. Set it to `False` at the start of each pass.", "In each pass, compare `numbers[i]` with `numbers[i + 1]`. If the first is bigger, swap them with `numbers[i], numbers[i + 1] = numbers[i + 1], numbers[i]` and set `swapped = True`."],
    inputs: ["5 1 4 2 8", "1 2 3", "3 2 1", "7", "4 4 1 4"],
    solution: `numbers = [int(x) for x in input().split()]
swapped = True
while swapped:
    swapped = False
    for i in range(len(numbers) - 1):
        if numbers[i] > numbers[i + 1]:
            numbers[i], numbers[i + 1] = numbers[i + 1], numbers[i]
            swapped = True
print(" ".join(str(x) for x in numbers))`,
  },
  {
    key: "04", tier: 2, difficulty: 2, xp: 15, title: "Count the swaps",
    brief: "Write a bubble sort (do not use `sort()` or `sorted()`) and count how many swaps it makes in total. A swap is one exchange of two neighbouring items.\n\nInput some whole numbers on one line, separated by spaces. Print the total number of swaps.\n\nExample: `3 2 1` prints `3`.",
    hints: ["Add a counter `swaps = 0` before the sort. Add 1 to it every time you swap two items.", "Repeat passes with a `while swapped:` loop until a pass makes no swaps. Print `swaps` at the end."],
    inputs: ["3 2 1", "1 2 3", "5 1 4 2 8", "2 1", "4 3 2 1"],
    solution: `numbers = [int(x) for x in input().split()]
swaps = 0
swapped = True
while swapped:
    swapped = False
    for i in range(len(numbers) - 1):
        if numbers[i] > numbers[i + 1]:
            numbers[i], numbers[i + 1] = numbers[i + 1], numbers[i]
            swaps += 1
            swapped = True
print(swaps)`,
  },
  {
    key: "05", tier: 2, difficulty: 2, xp: 15, title: "Insertion sort",
    brief: "An insertion sort builds a sorted part at the front of the list. It takes the next item and slides it back into the right place in the sorted part, shifting bigger items one place to the right.\n\nWrite an insertion sort yourself. Do not use `sort()` or `sorted()`.\n\nInput some whole numbers on one line, separated by spaces. Print them sorted from smallest to largest, on one line, separated by spaces.\n\nExample: `9 4 7 1` prints `1 4 7 9`.",
    hints: ["Loop `for i in range(1, len(numbers))`. Keep `current = numbers[i]` and set `j = i - 1`.", "While `j >= 0` and `numbers[j] > current`, copy `numbers[j]` into `numbers[j + 1]` and reduce `j` by 1. Then put `current` into `numbers[j + 1]`."],
    inputs: ["9 4 7 1", "1 2 3", "3 2 1", "5", "2 2 1 1"],
    solution: `numbers = [int(x) for x in input().split()]
for i in range(1, len(numbers)):
    current = numbers[i]
    j = i - 1
    while j >= 0 and numbers[j] > current:
        numbers[j + 1] = numbers[j]
        j -= 1
    numbers[j + 1] = current
print(" ".join(str(x) for x in numbers))`,
  },
  {
    key: "06", tier: 2, difficulty: 2, xp: 15, title: "Selection sort",
    brief: "A selection sort finds the smallest item in the unsorted part of the list and swaps it into the next place at the front. It repeats this for each place.\n\nWrite a selection sort yourself. Do not use `sort()` or `sorted()`.\n\nInput some whole numbers on one line, separated by spaces. Print them sorted from smallest to largest, on one line, separated by spaces.\n\nExample: `64 25 12 22 11` prints `11 12 22 25 64`.",
    hints: ["For each position `i`, set `smallest = i`. Then check every later position `j` and update `smallest` when `numbers[j] < numbers[smallest]`.", "After the inner loop, swap `numbers[i]` with `numbers[smallest]`."],
    inputs: ["64 25 12 22 11", "1 2 3", "3 2 1", "8", "5 5 2 9 2"],
    solution: `numbers = [int(x) for x in input().split()]
for i in range(len(numbers)):
    smallest = i
    for j in range(i + 1, len(numbers)):
        if numbers[j] < numbers[smallest]:
            smallest = j
    numbers[i], numbers[smallest] = numbers[smallest], numbers[i]
print(" ".join(str(x) for x in numbers))`,
  },
  {
    key: "07", tier: 3, difficulty: 3, xp: 20, title: "Tracing a bubble sort",
    brief: "Write a bubble sort that prints the list after every pass.\n\nA pass goes through the list once, swapping neighbouring items that are in the wrong order. Keep doing passes until a pass makes no swaps. Print the list after every pass, including the last pass that made no swaps.\n\nInput some whole numbers on one line, separated by spaces. After each pass, print the list on one line, separated by spaces.\n\nExample: `3 1 2` prints:\n`1 2 3`\n`1 2 3`\n(The first pass sorts it. The second pass makes no swaps, so the sort stops.)",
    hints: ["Do not use `sort()`. Write a `while` loop with a `swapped` flag, and a `for` loop inside for one pass.", "Print the list at the end of each pass, after the `for` loop, before you test `swapped`."],
    inputs: ["3 1 2", "1 2 3", "5 4 3 2 1", "2 1", "4 1 3 2"],
    solution: `numbers = [int(x) for x in input().split()]
swapped = True
while swapped:
    swapped = False
    for i in range(len(numbers) - 1):
        if numbers[i] > numbers[i + 1]:
            numbers[i], numbers[i + 1] = numbers[i + 1], numbers[i]
            swapped = True
    print(" ".join(str(x) for x in numbers))`,
  },
  {
    key: "08", tier: 3, difficulty: 3, xp: 20, title: "Merging two sorted lists",
    brief: "The merge step of a merge sort joins two lists that are already sorted into one sorted list. It looks at the front item of each list, takes the smaller one, and repeats.\n\nInput the first sorted list on one line and the second sorted list on the next line (whole numbers separated by spaces, smallest first). Write the merge yourself. Do not use `sort()` or `sorted()`.\n\nPrint the merged list on one line, separated by spaces.\n\nExample: `1 4 9` and `2 3 10` prints `1 2 3 4 9 10`.",
    hints: ["Keep a position in each list, `i = 0` and `j = 0`. While both are still inside their lists, add the smaller of `a[i]` and `b[j]` to the result and move that position on.", "When one list runs out, add everything left in the other list: `result.extend(a[i:])` and `result.extend(b[j:])`."],
    inputs: ["1 4 9\n2 3 10", "5\n1", "1 2\n3 4", "2 2 6\n2 5", "7 8 9\n1"],
    solution: `a = [int(x) for x in input().split()]
b = [int(x) for x in input().split()]
result = []
i = 0
j = 0
while i < len(a) and j < len(b):
    if a[i] <= b[j]:
        result.append(a[i])
        i += 1
    else:
        result.append(b[j])
        j += 1
result.extend(a[i:])
result.extend(b[j:])
print(" ".join(str(x) for x in result))`,
  },
  {
    key: "09", tier: 3, difficulty: 3, xp: 20, title: "Merge sort",
    brief: "A merge sort splits a list in half, sorts each half the same way, then merges the two sorted halves.\n\nWrite a recursive function `merge_sort(numbers)` that returns a new sorted list:\n- A list of 0 or 1 items is already sorted, so return it.\n- Otherwise, split the list at the middle, sort each half with `merge_sort`, and merge the two sorted halves.\n\nDo not use `sort()` or `sorted()`.\n\nInput some whole numbers on one line, separated by spaces. Print them sorted from smallest to largest, on one line, separated by spaces.\n\nExample: `38 27 43 3 9 82 10` prints `3 9 10 27 38 43 82`.",
    hints: ["The middle is `mid = len(numbers) // 2`. The halves are `numbers[:mid]` and `numbers[mid:]`.", "Write a helper `merge(a, b)` that takes the smaller front item each time, then adds whatever is left over."],
    inputs: ["38 27 43 3 9 82 10", "1 2 3", "9 8 7 6", "5", "3 3 1 2 1"],
    solution: `def merge(a, b):
    result = []
    i = 0
    j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    result.extend(a[i:])
    result.extend(b[j:])
    return result

def merge_sort(numbers):
    if len(numbers) <= 1:
        return numbers
    mid = len(numbers) // 2
    return merge(merge_sort(numbers[:mid]), merge_sort(numbers[mid:]))

numbers = [int(x) for x in input().split()]
print(" ".join(str(x) for x in merge_sort(numbers)))`,
  },
  {
    key: "10", tier: 3, difficulty: 3, xp: 20, title: "Quick sort",
    brief: "A quick sort picks a pivot, then splits the other items into those smaller than or equal to the pivot and those bigger than it. It sorts each group the same way, then joins them with the pivot in the middle.\n\nWrite a recursive function `quick_sort(numbers)` that returns a new sorted list:\n- A list of 0 or 1 items is already sorted, so return it.\n- Otherwise, use the first item as the pivot. Put the other items that are `<=` the pivot in one list and the items that are `>` the pivot in another. Return the sorted smaller list, then the pivot, then the sorted bigger list.\n\nDo not use `sort()` or `sorted()`.\n\nInput some whole numbers on one line, separated by spaces. Print them sorted, on one line, separated by spaces.\n\nExample: `10 7 8 9 1 5` prints `1 5 7 8 9 10`.",
    hints: ["`pivot = numbers[0]`. Make the two groups with list comprehensions over `numbers[1:]`.", "Return `quick_sort(smaller) + [pivot] + quick_sort(bigger)`."],
    inputs: ["10 7 8 9 1 5", "1 2 3 4", "4 3 2 1", "6", "5 5 5 1 1"],
    solution: `def quick_sort(numbers):
    if len(numbers) <= 1:
        return numbers
    pivot = numbers[0]
    smaller = [x for x in numbers[1:] if x <= pivot]
    bigger = [x for x in numbers[1:] if x > pivot]
    return quick_sort(smaller) + [pivot] + quick_sort(bigger)

numbers = [int(x) for x in input().split()]
print(" ".join(str(x) for x in quick_sort(numbers)))`,
  },
  {
    key: "11", tier: 3, difficulty: 3, xp: 20, title: "How many looks does a binary search take?",
    brief: "Write a binary search with a loop (as in the earlier binary search task) and count how many times it looks at a middle item. Each time you work out `mid` and look at `numbers[mid]`, that is 1 look.\n\nInput some whole numbers on one line, already sorted from smallest to largest, with no repeats. Then input a target number.\n\nPrint the number of looks the search made. The search stops as soon as it finds the target, or when nothing is left to search.\n\nExample: `1 3 5 7 9 11 13` and a target of `13` prints `3`.",
    hints: ["Start with `looks = 0` and add 1 to it each time round the loop, just after you find `mid`.", "Use `low = 0`, `high = len(numbers) - 1` and loop while `low <= high`. If the target is not in the list, the loop ends by itself."],
    inputs: ["1 3 5 7 9 11 13\n13", "1 3 5 7 9 11 13\n7", "1 3 5 7 9 11 13\n4", "5\n5", "2 4 6 8\n1"],
    solution: `numbers = [int(x) for x in input().split()]
target = int(input())
low = 0
high = len(numbers) - 1
looks = 0
while low <= high:
    mid = (low + high) // 2
    looks += 1
    if numbers[mid] == target:
        break
    elif numbers[mid] < target:
        low = mid + 1
    else:
        high = mid - 1
print(looks)`,
  },
  {
    key: "12", tier: 3, difficulty: 3, xp: 20, title: "Two numbers that add up",
    brief: "Input some whole numbers on one line, separated by spaces. Then input a target number.\n\nFind two different positions `i` and `j` (with `i` smaller than `j`) where `numbers[i] + numbers[j]` equals the target. Check the pairs in this order: `i` = 0 with each `j` from 1 upwards, then `i` = 1 with each `j` from 2 upwards, and so on. Stop at the first pair you find.\n\nPrint `i` and `j` separated by a space. If no pair adds up to the target, print `No pair`.\n\nExample: `2 7 11 15` and a target of `9` prints `0 1`.",
    hints: ["Use one loop inside another: `for i in range(len(numbers))` and `for j in range(i + 1, len(numbers))`.", "When `numbers[i] + numbers[j] == target`, print the positions and stop all the looping (for example, put the loops in a function and `return`)."],
    inputs: ["2 7 11 15\n9", "3 2 4\n6", "1 2 3\n10", "5 5\n10", "1 4 5 6\n10"],
    solution: `numbers = [int(x) for x in input().split()]
target = int(input())

def find_pair():
    for i in range(len(numbers)):
        for j in range(i + 1, len(numbers)):
            if numbers[i] + numbers[j] == target:
                return str(i) + " " + str(j)
    return "No pair"

print(find_pair())`,
  },
  {
    key: "13", tier: 4, difficulty: 4, xp: 30, title: "Dijkstra's shortest path",
    brief: "Dijkstra's algorithm finds the shortest distance from a start node to every other node in a graph whose edges have positive weights.\n\nInput `N M` on the first line: the number of nodes (numbered 0 to N - 1) and the number of edges. Then input M lines, each `a b w`: an edge between node `a` and node `b` with weight `w` (it can be used in both directions). Then input the start node, then the end node.\n\nPrint the length of the shortest route from the start to the end. If the end cannot be reached, print `-1`.\n\nExample: for 4 nodes and the edges `0 1 4`, `0 2 1`, `2 1 2`, `1 3 5`, a route from 0 to 3 prints `8` (0 to 2 to 1 to 3).",
    hints: ["Keep a list `dist` with `float(\"inf\")` for every node, and 0 for the start. Repeatedly take the unvisited node with the smallest `dist`.", "For each neighbour of that node, check whether going through it is shorter: `dist[node] + weight < dist[neighbour]`. If so, update it. A priority queue (`heapq`) makes it quicker, but is not needed."],
    inputs: ["4 4\n0 1 4\n0 2 1\n2 1 2\n1 3 5\n0\n3", "3 1\n0 1 7\n0\n2", "2 1\n0 1 3\n1\n0", "5 6\n0 1 2\n1 2 2\n0 2 5\n2 3 1\n3 4 1\n1 4 9\n0\n4", "1 0\n0\n0"],
    solution: `import heapq

first = input().split()
n = int(first[0])
m = int(first[1])
graph = [[] for i in range(n)]
for i in range(m):
    a, b, w = [int(x) for x in input().split()]
    graph[a].append((b, w))
    graph[b].append((a, w))
start = int(input())
end = int(input())

dist = [float("inf")] * n
dist[start] = 0
queue = [(0, start)]
while queue:
    d, node = heapq.heappop(queue)
    if d > dist[node]:
        continue
    for neighbour, weight in graph[node]:
        if d + weight < dist[neighbour]:
            dist[neighbour] = d + weight
            heapq.heappush(queue, (dist[neighbour], neighbour))
print(-1 if dist[end] == float("inf") else dist[end])`,
  },
  {
    key: "14", tier: 4, difficulty: 4, xp: 30, title: "Breadth-first search",
    brief: "A breadth-first search visits a graph in rings: first the start node, then every node one step away, then every node two steps away, and so on. It uses a queue. In a graph where every edge counts as one step, it finds the route with the fewest steps.\n\nInput `N M` on the first line: the number of nodes (numbered 0 to N - 1) and the number of edges. Then input M lines, each `a b`: an edge between node `a` and node `b` (it can be used in both directions). Then input the start node, then the end node.\n\nPrint the smallest number of edges needed to get from the start to the end. If the end cannot be reached, print `-1`.\n\nExample: for 5 nodes and the edges `0 1`, `1 2`, `0 3`, `3 2`, `2 4`, a route from 0 to 4 prints `3`.",
    hints: ["Use a list `steps` that holds `-1` for every node that has not been reached, and `0` for the start. Use a queue: take a node from the front, and add each unreached neighbour to the back.", "When you add a neighbour, set `steps[neighbour] = steps[node] + 1`. At the end, print `steps[end]`."],
    inputs: ["5 5\n0 1\n1 2\n0 3\n3 2\n2 4\n0\n4", "3 1\n0 1\n0\n2", "4 3\n0 1\n1 2\n2 3\n3\n0", "1 0\n0\n0", "6 6\n0 1\n0 2\n1 3\n2 3\n3 4\n4 5\n0\n5"],
    solution: `first = input().split()
n = int(first[0])
m = int(first[1])
graph = [[] for i in range(n)]
for i in range(m):
    a, b = [int(x) for x in input().split()]
    graph[a].append(b)
    graph[b].append(a)
start = int(input())
end = int(input())

steps = [-1] * n
steps[start] = 0
queue = [start]
while queue:
    node = queue.pop(0)
    for neighbour in graph[node]:
        if steps[neighbour] == -1:
            steps[neighbour] = steps[node] + 1
            queue.append(neighbour)
print(steps[end])`,
  },
  {
    key: "15", tier: 4, difficulty: 4, xp: 30, title: "Depth-first search order",
    brief: "A depth-first search goes as far along one path as it can before it backs up and tries another. It can be written with recursion, or with a stack.\n\nInput `N M` on the first line: the number of nodes (numbered 0 to N - 1) and the number of edges. Then input M lines, each `a b`: an edge between node `a` and node `b` (it can be used in both directions). Then input the start node.\n\nVisit the nodes by depth-first search. At each node, go to its neighbours in ascending order of node number, skipping nodes already visited. Print the nodes in the order they are first visited, on one line, separated by spaces.\n\nExample: for 5 nodes and the edges `0 1`, `0 2`, `1 3`, `1 4`, starting at 0, it prints `0 1 3 4 2`.",
    hints: ["Keep a `visited` list. Write a recursive function `visit(node)` that marks the node, prints (or records) it, then calls itself on each unvisited neighbour.", "Sort each neighbour list (`graph[node].sort()`) so the neighbours are tried in ascending order."],
    inputs: ["5 4\n0 1\n0 2\n1 3\n1 4\n0", "4 3\n0 1\n1 2\n2 3\n2", "3 3\n0 1\n1 2\n0 2\n0", "1 0\n0\n0", "6 5\n0 5\n0 3\n3 4\n5 1\n1 2\n0"],
    solution: `first = input().split()
n = int(first[0])
m = int(first[1])
graph = [[] for i in range(n)]
for i in range(m):
    a, b = [int(x) for x in input().split()]
    graph[a].append(b)
    graph[b].append(a)
for neighbours in graph:
    neighbours.sort()
start = int(input())

visited = [False] * n
order = []

def visit(node):
    visited[node] = True
    order.append(node)
    for neighbour in graph[node]:
        if not visited[neighbour]:
            visit(neighbour)

visit(start)
print(" ".join(str(x) for x in order))`,
  },
  {
    key: "16", tier: 4, difficulty: 4, xp: 30, title: "Sieve of Eratosthenes",
    brief: "The sieve of Eratosthenes finds all the prime numbers up to N. It writes down the numbers from 2 to N, then takes the smallest number that is not crossed out, keeps it as a prime, and crosses out all of its multiples. It repeats until no numbers are left.\n\nInput a whole number N (at least 2). Print every prime number up to and including N, on one line, separated by spaces. Use the sieve method, not a check of each number one by one.\n\nExample: N = 20 prints `2 3 5 7 11 13 17 19`.",
    hints: ["Make a list `is_prime` of `True` for positions 0 to N. Then set positions 0 and 1 to `False`.", "For each number `p` from 2 while `p * p <= n`, if `is_prime[p]` is `True`, cross out `p * p`, `p * p + p`, `p * p + 2 * p` ... up to `n`."],
    inputs: ["20", "2", "30", "3", "50"],
    solution: `n = int(input())
is_prime = [True] * (n + 1)
is_prime[0] = False
is_prime[1] = False
p = 2
while p * p <= n:
    if is_prime[p]:
        for multiple in range(p * p, n + 1, p):
            is_prime[multiple] = False
    p += 1
print(" ".join(str(i) for i in range(n + 1) if is_prime[i]))`,
  },
  {
    key: "s1", tier: 4, difficulty: 5, xp: 40, stretch: true, title: "Counting inversions with merge sort",
    brief: "An inversion is a pair of positions `i < j` where `numbers[i] > numbers[j]`. A sorted list has 0 inversions. The more out of order a list is, the more it has.\n\nInput some whole numbers on one line, separated by spaces. Print how many inversions the list has.\n\nChecking every pair works, but it is slow for long lists. A merge sort can count inversions as it sorts: when you merge two sorted halves and take an item from the right half, it is smaller than every item still waiting in the left half, so add that many inversions.\n\nExample: `2 4 1 3 5` prints `3` (the pairs are 2 and 1, 4 and 1, 4 and 3).",
    hints: ["Write `sort_count(numbers)` that returns the sorted list and the number of inversions. For one item (or none), return the list and 0.", "While merging, when you take `right[j]` before `left[i]`, add `len(left) - i` to the count. Add the counts from both halves too."],
    inputs: ["2 4 1 3 5", "1 2 3 4", "4 3 2 1", "7", "3 1 2 3 1"],
    solution: `def sort_count(numbers):
    if len(numbers) <= 1:
        return numbers, 0
    mid = len(numbers) // 2
    left, left_count = sort_count(numbers[:mid])
    right, right_count = sort_count(numbers[mid:])
    merged = []
    count = left_count + right_count
    i = 0
    j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
            count += len(left) - i
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged, count

numbers = [int(x) for x in input().split()]
print(sort_count(numbers)[1])`,
  },
  {
    key: "s2", tier: 4, difficulty: 5, xp: 40, stretch: true, title: "Shortest way through a maze",
    brief: "A maze is drawn on a grid. A `.` is an open square and a `#` is a wall. You start in the top-left square and want to reach the bottom-right square. You can move one square up, down, left or right (not diagonally), and not through walls.\n\nInput two whole numbers `R C` on the first line (the number of rows and columns). Then input R lines of C characters, each `.` or `#`. The top-left and bottom-right squares are always `.`.\n\nPrint the smallest number of moves needed. If there is no way through, print `-1`.\n\nExample: a 3 by 3 maze with the rows `...`, `.#.`, `...` prints `4`.",
    hints: ["Use a breadth-first search on the squares. A square is a pair `(row, column)`. Use a queue, and a table `steps` that starts at `-1` for every square.", "From each square, try the four neighbours: `(row - 1, col)`, `(row + 1, col)`, `(row, col - 1)` and `(row, col + 1)`. Skip any that are outside the grid, are walls, or have been reached already."],
    inputs: ["3 3\n...\n.#.\n...", "2 2\n.#\n#.", "1 1\n.", "3 4\n....\n.##.\n....", "3 3\n.#.\n.#.\n...", "4 4\n..#.\n#.#.\n#...\n###."],
    solution: `r, c = [int(x) for x in input().split()]
grid = [input() for i in range(r)]
steps = [[-1] * c for i in range(r)]
steps[0][0] = 0
queue = [(0, 0)]
while queue:
    row, col = queue.pop(0)
    for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        nr = row + dr
        nc = col + dc
        if 0 <= nr < r and 0 <= nc < c and grid[nr][nc] == "." and steps[nr][nc] == -1:
            steps[nr][nc] = steps[row][col] + 1
            queue.append((nr, nc))
print(steps[r - 1][c - 1])`,
  },
  {
    key: "s3", tier: 4, difficulty: 5, xp: 40, stretch: true, title: "The k-th smallest number",
    brief: "Quick select finds the k-th smallest number in a list without sorting all of it. It works like quick sort, but only follows the side of the pivot that holds the answer.\n\nInput some whole numbers on one line, separated by spaces. Then input `k` (counting from 1, so `k` = 1 is the smallest). The list may have repeated numbers, and each copy counts separately. `k` is never bigger than the length of the list.\n\nPrint the k-th smallest number.\n\nExample: `7 10 4 3 20 15` and `k` = 3 prints `7` (the sorted list is 3 4 7 10 15 20).",
    hints: ["Use the first item as the pivot. Split the rest into `smaller` (those `<` the pivot), `equal` (those `==` the pivot, including the pivot) and `bigger` (those `>` the pivot).", "If `k <= len(smaller)`, the answer is in `smaller`. Else if `k <= len(smaller) + len(equal)`, the answer is the pivot. Otherwise look in `bigger` for the `(k - len(smaller) - len(equal))`-th smallest."],
    inputs: ["7 10 4 3 20 15\n3", "5\n1", "2 2 2 9\n3", "9 8 7 6 5\n5", "4 1 3 2\n1", "1 5 1 5 3\n4"],
    solution: `def kth_smallest(numbers, k):
    pivot = numbers[0]
    smaller = [x for x in numbers if x < pivot]
    equal = [x for x in numbers if x == pivot]
    bigger = [x for x in numbers if x > pivot]
    if k <= len(smaller):
        return kth_smallest(smaller, k)
    if k <= len(smaller) + len(equal):
        return pivot
    return kth_smallest(bigger, k - len(smaller) - len(equal))

numbers = [int(x) for x in input().split()]
k = int(input())
print(kth_smallest(numbers, k))`,
  },
];
