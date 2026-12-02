// A level "Data structures": 4 lessons with notes, a worked example, a quick check and lesson tasks.
// Build: TRACK=alevel node scripts/practice/build-lessons.mjs "data structures" scripts/practice/alevel-lessons-data-structures.mjs [--write]
export const lessons = [
  {
    title: "Stacks and queues",
    summary: "Last in, first out and first in, first out: how each works and where each is used.",
    notes: `A **data structure** is a way of organising data so that it can be used efficiently. The first two are linear structures where you can only add and remove at particular ends.

**Stack: last in, first out (LIFO).** Think of a pile of plates: you add to the top and take from the top.

- **push**: add an item to the top
- **pop**: remove and return the top item
- **peek**: look at the top item without removing it
- **isEmpty** and **isFull**: check the state

\`\`\`python
stack = []
stack.append("a")     # push
stack.append("b")     # push
top = stack.pop()     # pop gives "b"
\`\`\`

Stacks are used for the **call stack** (remembering where to return after a subprogram), **undo** features, and evaluating expressions (reverse Polish notation).

---

**Queue: first in, first out (FIFO).** Think of people waiting in a line.

- **enqueue**: add an item at the back
- **dequeue**: remove and return the item at the front

\`\`\`python
queue = []
queue.append("Ann")   # enqueue
queue.append("Bo")    # enqueue
front = queue.pop(0)  # dequeue gives "Ann"
\`\`\`

Queues are used for print jobs, keyboard buffers and scheduling processes. A **priority queue** removes the item with the highest priority first, whatever order they arrived in.

---

**Errors you must name**

- **stack overflow** (or queue overflow): adding to a structure that is full
- **stack underflow** (or queue underflow): removing from a structure that is empty

A **circular queue** reuses space at the start of a fixed-size array as items leave. It keeps a **front pointer** and a **rear pointer**, and the pointers wrap round to 0 when they reach the end.

In an exam you may be asked to show the contents of a stack or queue after a series of operations. Work through them one at a time.`,
    worked_example: `count = int(input())
words = []
for i in range(count):
    words.append(input())

stack = []
queue = []
for word in words:
    stack.append(word)
    queue.append(word)

print("Added in this order:", " ".join(words))

print("Popping the stack:")
while len(stack) > 0:
    print("  ", stack.pop())

print("Dequeuing the queue:")
while len(queue) > 0:
    print("  ", queue.pop(0))`,
    worked_example_note: "The same three words go into both structures. The stack gives them back in reverse (last in, first out). The queue gives them back in the order they went in (first in, first out).",
    worked_example_demo_input: ["3", "red", "green", "blue"],
  },
  {
    title: "Arrays, records and hash tables",
    summary: "Two-dimensional arrays, records, dictionaries and how hashing finds an item quickly.",
    notes: `**Arrays.** An array stores items of the same type under one name. You reach an item by its **index**. A **two-dimensional array** is a table of rows and columns, so you need two indexes: \`grid[row][column]\`.

\`\`\`python
grid = [[1, 2, 3],
        [4, 5, 6]]
print(grid[1][2])         # row 1, column 2: prints 6

total = 0
for row in grid:          # one loop for rows
    for value in row:     # one inside it for columns
        total = total + value
\`\`\`

---

**Records.** A record groups **several fields about one thing**, and the fields can have different data types, for example a student's name, age and mark. In Python a record can be a **tuple** (fixed, cannot be changed) or a small class.

\`\`\`python
student = ("Ada", 17, 72.5)
name, age, mark = student         # unpacking
\`\`\`

---

**Dictionaries and hash tables.** A dictionary stores **key and value pairs**. You look up a value by its key, not by a position:

\`\`\`python
ages = {"Ada": 17, "Bo": 16}
ages["Cy"] = 18
print(ages["Bo"])         # 16
\`\`\`

A dictionary is usually built as a **hash table**. A **hash function** turns the key into a number, which says which **bucket** (position) to store it in.

\`\`\`python
def hash_key(key, size):
    total = 0
    for letter in key:
        total = total + ord(letter)
    return total % size
\`\`\`

To look something up, hash the key and go straight to that bucket. That takes about **O(1)** time, however many items are stored. A list would have to be searched, which is O(n).

**Collisions.** Two different keys can hash to the same bucket. This is a **collision**. Two ways to deal with it:

- **chaining**: each bucket holds a list of everything that landed there
- **open addressing** (probing): move on to the next free bucket

A good hash function spreads keys evenly, so there are few collisions. Many collisions slow the table down towards O(n).`,
    worked_example: `rows = int(input())
grid = []
for i in range(rows):
    grid.append(list(map(int, input().split())))

for r in range(rows):
    print("Row", r, "total:", sum(grid[r]))

words = input().split()
counts = {}
for word in words:
    if word in counts:
        counts[word] = counts[word] + 1
    else:
        counts[word] = 1

for word in sorted(counts):
    total = 0
    for letter in word:
        total = total + ord(letter)
    print(word, "appears", counts[word], "times. Hash bucket (size 5):", total % 5)`,
    worked_example_note: "The grid is a list of rows, so `grid[r]` is one whole row. The dictionary uses each word as a key. The last line shows which bucket of a 5-bucket hash table each word would go to.",
    worked_example_demo_input: ["3", "1 2 3", "4 5 6", "7 8 9", "red blue red green blue red"],
  },
  {
    title: "Linked lists",
    summary: "Nodes joined by pointers, and how to add, find and change them.",
    notes: `A **linked list** is a chain of **nodes**. Each node holds a **value** and a **pointer** to the next node. The last node's pointer is \`None\` (null). The list is reached through a **head** pointer to the first node.

\`\`\`python
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def add_first(self, value):          # add at the front
        node = Node(value)
        node.next = self.head
        self.head = node

    def append(self, value):             # add at the end
        node = Node(value)
        if self.head is None:
            self.head = node
            return
        current = self.head
        while current.next is not None:
            current = current.next
        current.next = node
\`\`\`

**Traversing** a linked list means following the pointers from the head:

\`\`\`python
current = self.head
while current is not None:
    print(current.value)
    current = current.next
\`\`\`

---

**Compared with an array**

| | Array | Linked list |
|---|---|---|
| reach item *i* | straight away, O(1) | follow pointers, O(n) |
| insert at the front | shift every item, O(n) | change two pointers, O(1) |
| size | usually fixed | grows and shrinks as needed |
| memory | just the data | data plus a pointer for each node |

So a linked list is good when you add and remove items often and do not need to jump to a position.

---

**Changing pointers.** Inserting or deleting only means changing pointers, never moving the data. To delete the node after \`current\`, set \`current.next = current.next.next\`.

**Two-pointer trick.** Move a \`slow\` pointer one node and a \`fast\` pointer two nodes at a time. When \`fast\` reaches the end, \`slow\` is in the middle. If the list loops back on itself, \`fast\` eventually catches up with \`slow\`.

Variations: a **doubly linked list** also has a pointer to the previous node, and a **circular linked list** has its last node pointing back to the first.`,
    worked_example: `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def append(self, value):
        node = Node(value)
        if self.head is None:
            self.head = node
            return
        current = self.head
        while current.next is not None:
            current = current.next
        current.next = node

    def to_text(self):
        parts = []
        current = self.head
        while current is not None:
            parts.append(current.value)
            current = current.next
        return " -> ".join(parts)

items = LinkedList()
for i in range(int(input())):
    items.append(input())
print(items.to_text())

length = 0
current = items.head
while current is not None:
    length = length + 1
    current = current.next
print("Nodes:", length)`,
    worked_example_note: "`append` walks to the last node and attaches the new one. `to_text` follows `next` from the head until it reaches `None`. The same loop pattern counts the nodes.",
    worked_example_demo_input: ["3", "red", "green", "blue"],
  },
  {
    title: "Trees and graphs",
    summary: "Binary search trees, how they are searched and traversed, and the two ways to store a graph.",
    notes: `A **tree** is a hierarchy of nodes with no loops. The top node is the **root**. Each node can have **children**, and a node with no children is a **leaf**.

A **binary tree** gives each node at most two children, **left** and **right**. A **binary search tree** (BST) keeps them ordered:

- everything in the **left** subtree is **smaller** than the node
- everything in the **right** subtree is **larger**

\`\`\`python
class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def insert(node, value):
    if node is None:
        return Node(value)
    if value < node.value:
        node.left = insert(node.left, value)
    else:
        node.right = insert(node.right, value)
    return node

def search(node, target):
    while node is not None:
        if target == node.value:
            return True
        elif target < node.value:
            node = node.left
        else:
            node = node.right
    return False
\`\`\`

Each comparison throws away one whole side, so searching a balanced BST is **O(log n)**. If values are inserted in sorted order the tree becomes a straight line and the search is O(n).

---

**Traversals** visit every node:

- **pre-order**: node, left, right (used to copy a tree)
- **in-order**: left, node, right (gives a BST's values **in sorted order**)
- **post-order**: left, right, node (used to delete a tree)

**Deleting from a BST** has three cases: a leaf is simply removed. A node with one child is replaced by that child. A node with two children takes the value of the **smallest node in its right subtree**, and then that node is deleted instead.

---

**Graphs.** A graph is a set of nodes and edges, and unlike a tree it can have cycles. There are two common ways to store it:

- **adjacency matrix**: a 2D array where \`matrix[a][b]\` is 1 (or the weight) if there is an edge from a to b. Quick to check an edge, but uses n × n space
- **adjacency list**: for each node, a list of its neighbours. Uses less space for graphs with few edges

For an undirected graph, the matrix is symmetrical (\`matrix[a][b]\` equals \`matrix[b][a]\`).`,
    worked_example: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def insert(node, value):
    if node is None:
        return Node(value)
    if value < node.value:
        node.left = insert(node.left, value)
    else:
        node.right = insert(node.right, value)
    return node

def in_order(node, result):
    if node is not None:
        in_order(node.left, result)
        result.append(node.value)
        in_order(node.right, result)

numbers = list(map(int, input().split()))
target = int(input())

root = None
for number in numbers:
    root = insert(root, number)

result = []
in_order(root, result)
print("In order:", " ".join(str(x) for x in result))

path = []
node = root
while node is not None:
    path.append(node.value)
    if target == node.value:
        break
    elif target < node.value:
        node = node.left
    else:
        node = node.right
print("Search path for", target, ":", " -> ".join(str(x) for x in path))`,
    worked_example_note: "The in-order traversal prints the values in sorted order, whatever order they were inserted in. The search path shows how few nodes were visited: 3 of the 6.",
    worked_example_demo_input: ["5 3 8 1 4 9", "4"],
  },
];

export const quiz = [
  // Lesson 1
  {
    lesson: 1, question: "A stack works on the principle of:",
    options: ["Last in, first out (LIFO)", "First in, first out (FIFO)", "Smallest item out first", "Random order"],
    answer: "Last in, first out (LIFO)",
    explanation: "The last item pushed on is the first one popped off, like a pile of plates.",
  },
  {
    lesson: 1, question: "What is the name of the error when you try to pop an item from an empty stack?",
    options: ["Underflow", "Overflow", "Collision", "Deadlock"],
    answer: "Underflow",
    explanation: "Underflow means removing from an empty structure. Overflow means adding to one that is full.",
  },
  {
    lesson: 1, question: "Which situation is best modelled by a queue?",
    options: ["Print jobs waiting for a printer", "Undoing the last change in a document", "Keeping track of subprogram calls", "Looking up a phone number by name"],
    answer: "Print jobs waiting for a printer",
    explanation: "Print jobs are done in the order they were sent: first in, first out. Undo and the call stack are stacks.",
  },
  // Lesson 2
  {
    lesson: 2, question: "What is a record?",
    options: ["A set of related fields about one thing, which can have different data types", "A list where every item has the same type", "A function that changes a key into a number", "A queue stored in an array"],
    answer: "A set of related fields about one thing, which can have different data types",
    explanation: "For example, a student record might hold a name (text), an age (integer) and a mark (real).",
  },
  {
    lesson: 2, question: "What is a collision in a hash table?",
    options: ["Two different keys produce the same hash value", "The table is full", "A key is looked up that does not exist", "Two values are added together"],
    answer: "Two different keys produce the same hash value",
    explanation: "Both keys point at the same bucket, so the table needs a way to deal with it, such as chaining or probing.",
  },
  {
    lesson: 2, question: "In a two-dimensional array, what does `grid[2][3]` mean?",
    options: ["The item in row 2, column 3", "The item in column 2, row 3", "The sum of 2 and 3", "Row 2 and row 3"],
    answer: "The item in row 2, column 3",
    explanation: "The first index chooses the row and the second chooses the column. Both count from 0.",
  },
  // Lesson 3
  {
    lesson: 3, question: "What does each node of a linked list contain?",
    options: ["A data value and a pointer to the next node", "Only a data value", "A pointer to the head", "The length of the list"],
    answer: "A data value and a pointer to the next node",
    explanation: "The pointers are what join the nodes into a list. The last node's pointer is None.",
  },
  {
    lesson: 3, question: "What is an advantage of a linked list over an array?",
    options: ["Items can be added or removed without shifting other items along", "Any item can be reached straight away by its index", "It uses less memory per item", "It is always sorted"],
    answer: "Items can be added or removed without shifting other items along",
    explanation: "Only pointers change. An array has to move every item after the change.",
  },
  {
    lesson: 3, question: "What is a disadvantage of a linked list compared with an array?",
    options: ["To reach item number i you must follow the pointers from the head", "It cannot hold more than ten items", "It cannot hold text", "The data has to be sorted"],
    answer: "To reach item number i you must follow the pointers from the head",
    explanation: "There is no direct access by position, so reaching an item is O(n).",
  },
  // Lesson 4
  {
    lesson: 4, question: "In a binary search tree, where is a value smaller than the current node placed?",
    options: ["In the left subtree", "In the right subtree", "At the root", "At a leaf chosen at random"],
    answer: "In the left subtree",
    explanation: "Smaller values go left and larger values go right, which is what makes searching quick.",
  },
  {
    lesson: 4, question: "Which traversal of a binary search tree gives the values in ascending order?",
    options: ["In-order", "Pre-order", "Post-order", "Breadth-first"],
    answer: "In-order",
    explanation: "In-order visits the left subtree, then the node, then the right subtree, so smaller values come out first.",
  },
  {
    lesson: 4, question: "How many entries are in the adjacency matrix of a graph with 5 nodes?",
    options: ["25", "5", "10", "20"],
    answer: "25",
    explanation: "The matrix has a row and a column for every node, so 5 × 5 entries.",
  },
];

export const tasks = [
  // ---------------------------------------------------------------- Lesson 1
  {
    lesson: 1, key: "01", tier: 2, difficulty: 3, xp: 20, title: "A stack with a limit",
    brief: "A stack can be given a maximum size. Pushing onto a full stack is an **overflow**. Popping from an empty stack is an **underflow**.\n\nInput the maximum size of the stack (a whole number). Then input a whole number N, then N commands, one per line: `push <item>` or `pop`.\n- `push` adds the item to the top, unless the stack is full. If it is full, print `Stack full` and do not add it.\n- `pop` removes the top item and prints it. If the stack is empty, print `Stack empty`.\n\nAt the end, print `Size: ` and the number of items left.\n\nExample: a maximum of `2` with `push a`, `push b`, `push c`, `pop`, `pop`, `pop` prints:\n`Stack full`\n`b`\n`a`\n`Stack empty`\n`Size: 0`",
    hints: ["Use a list. `append` is a push and `pop()` removes from the top. Check `len(stack) == maximum` before pushing and `len(stack) == 0` before popping.", "Split each command with `parts = command.split()`. `parts[0]` is the word and `parts[1]` is the item."],
    inputs: ["2\n6\npush a\npush b\npush c\npop\npop\npop", "3\n2\npush x\npush y", "1\n3\npop\npush q\npop", "2\n5\npush 1\npush 2\npop\npush 3\npush 4", "5\n1\npop"],
    solution: `maximum = int(input())
n = int(input())
stack = []
for i in range(n):
    parts = input().split()
    if parts[0] == "push":
        if len(stack) == maximum:
            print("Stack full")
        else:
            stack.append(parts[1])
    else:
        if len(stack) == 0:
            print("Stack empty")
        else:
            print(stack.pop())
print("Size: " + str(len(stack)))`,
  },
  {
    lesson: 1, key: "02", tier: 2, difficulty: 3, xp: 20, title: "How deeply nested?",
    brief: "A stack can keep track of brackets. Push when you meet `(` and pop when you meet `)`. The biggest size the stack reaches is the deepest level of nesting.\n\nInput a line of text. Ignore every character except `(` and `)`. The brackets are always balanced: every `(` has a matching `)`.\n\nUse a stack to find the deepest level of nesting, and print it. If there are no brackets, print `0`.\n\nExample: `(()(()))` prints `3`. `(a(b)c)(d)` prints `2`.",
    hints: ["Add an item to a list for every `(` and remove one for every `)`. After each push, compare `len(stack)` with the biggest size seen so far.", "Loop with `for character in text:` and only act when the character is `(` or `)`."],
    inputs: ["(()(()))", "(a(b)c)(d)", "no brackets here", "()", "((((()))))", "()()()"],
    solution: `text = input()
stack = []
deepest = 0
for character in text:
    if character == "(":
        stack.append(character)
        if len(stack) > deepest:
            deepest = len(stack)
    elif character == ")":
        stack.pop()
print(deepest)`,
  },
  {
    lesson: 1, key: "03", tier: 3, difficulty: 4, xp: 25, title: "Taking turns",
    brief: "An operating system can share the processor between jobs using a **round robin**. Each job in the queue gets a fixed **time slice**. If it still needs more time after its slice, it goes to the back of the queue. If it has finished, it leaves.\n\nInput the time slice Q (a whole number). Then input a whole number N, then N lines, each `<name> <time>`: a job and the time it needs.\n\nUse a queue. Take the job at the front and run it for the time slice, or for the time it has left if that is shorter. Keep a running clock that starts at 0. When a job finishes, print `<name> finished at <clock>`.\n\nExample: a slice of `3` with `A 5`, `B 2`, `C 4` prints:\n`B finished at 5`\n`A finished at 10`\n`C finished at 11`",
    hints: ["Keep the queue as a list of `[name, time_left]`. Take the front with `pop(0)`. Run it for `min(Q, time_left)` and add that to the clock.", "If the job has time left after running, `append` it to the back of the queue. Otherwise print that it finished."],
    inputs: ["3\n3\nA 5\nB 2\nC 4", "5\n1\nX 3", "2\n3\nP 1\nQ 1\nR 1", "1\n2\nA 2\nB 2", "4\n3\nJ1 10\nJ2 3\nJ3 6"],
    solution: `q = int(input())
n = int(input())
queue = []
for i in range(n):
    name, time_needed = input().split()
    queue.append([name, int(time_needed)])
clock = 0
while len(queue) > 0:
    job = queue.pop(0)
    run = min(q, job[1])
    clock = clock + run
    job[1] = job[1] - run
    if job[1] > 0:
        queue.append(job)
    else:
        print(job[0] + " finished at " + str(clock))`,
  },
  {
    lesson: 1, key: "stretch", tier: 4, difficulty: 5, xp: 40, title: "The next bigger number",
    brief: "For each number in a list, find the first number to its **right** that is **bigger**. If there is none, the answer for that number is `-1`.\n\nInput some whole numbers on one line, separated by spaces. Print the answers on one line, separated by spaces, in the same order as the numbers.\n\nExample: `4 5 2 25` prints `5 25 25 -1`.\n\nA stack lets you do this in one pass through the list, instead of searching to the right for every number.",
    hints: ["Keep a stack of **positions** whose answer is not yet known. For each new number, while the number at the top position is smaller, pop it and give it this number as its answer.", "After the loop, anything left on the stack has no bigger number to its right, so its answer stays `-1`. Start with `answers = [-1] * len(items)`."],
    inputs: ["4 5 2 25", "1 2 3 4", "4 3 2 1", "7", "3 1 4 1 5 9 2 6", "5 5 5"],
    solution: `items = list(map(int, input().split()))
answers = [-1] * len(items)
stack = []
for i in range(len(items)):
    while len(stack) > 0 and items[stack[-1]] < items[i]:
        answers[stack.pop()] = items[i]
    stack.append(i)
print(" ".join(str(x) for x in answers))`,
  },
  // ---------------------------------------------------------------- Lesson 2
  {
    lesson: 2, key: "01", tier: 1, difficulty: 2, xp: 15, title: "Along the diagonals",
    brief: "A square grid has the same number of rows and columns. Two diagonals run across it: the **main diagonal** from the top-left to the bottom-right, and the **other diagonal** from the top-right to the bottom-left.\n\nInput a whole number N (at least 1). Then input N lines, each with N whole numbers separated by spaces. Store them as a 2D array.\n\nPrint `Main: ` and the total of the main diagonal, then `Other: ` and the total of the other diagonal.\n\nExample: the grid `1 2 3`, `4 5 6`, `7 8 9` prints:\n`Main: 15`\n`Other: 15`",
    hints: ["The main diagonal is `grid[i][i]` for each `i`. The other diagonal is `grid[i][n - 1 - i]`.", "Build the grid with `grid.append(list(map(int, input().split())))` inside a loop that runs N times."],
    inputs: ["3\n1 2 3\n4 5 6\n7 8 9", "1\n7", "2\n1 2\n3 4", "3\n5 0 0\n0 1 0\n9 0 2", "4\n1 1 1 1\n2 2 2 2\n3 3 3 3\n4 4 4 4"],
    solution: `n = int(input())
grid = []
for i in range(n):
    grid.append(list(map(int, input().split())))
main = 0
other = 0
for i in range(n):
    main = main + grid[i][i]
    other = other + grid[i][n - 1 - i]
print("Main: " + str(main))
print("Other: " + str(other))`,
  },
  {
    lesson: 2, key: "02", tier: 2, difficulty: 3, xp: 20, title: "Words by first letter",
    brief: "A dictionary can group things. Each key is a first letter, and each value is a list of the words that start with it.\n\nInput a whole number N (at least 1), then N words, one per line (all lower case).\n\nGroup the words by their first letter in a dictionary. Print one line for each letter, in alphabetical order, as `<letter>: <words in the order they were entered, separated by spaces>`.\n\nExample: `apple`, `bat`, `ant` prints:\n`a: apple ant`\n`b: bat`",
    hints: ["The first letter is `word[0]`. If it is not yet in the dictionary, start it with an empty list `[]`, then `append` the word.", "Loop with `for letter in sorted(groups):` to print the letters in alphabetical order."],
    inputs: ["3\napple\nbat\nant", "1\nzebra", "4\ncat\ncow\ncar\ncot", "5\npear\nplum\nfig\npea\nfir", "2\nkiwi\nlime"],
    solution: `n = int(input())
groups = {}
for i in range(n):
    word = input()
    letter = word[0]
    if letter not in groups:
        groups[letter] = []
    groups[letter].append(word)
for letter in sorted(groups):
    print(letter + ": " + " ".join(groups[letter]))`,
  },
  {
    lesson: 2, key: "03", tier: 3, difficulty: 4, xp: 25, title: "Counting collisions",
    brief: "A hash table has 7 buckets, numbered 0 to 6. The hash function adds up the character codes of the key's letters (`ord(letter)`) and takes the remainder when divided by 7.\n\nA **collision** happens when a key's bucket already holds at least one key.\n\nInput a whole number N (at least 1), then N different keys (one word each), one per line. Insert them in order. Print `Collisions: ` and the number of collisions.\n\nExample: the keys `a`, `b` and `h`. Their codes 97, 98 and 104 give buckets 6, 0 and 6. The key `h` lands in bucket 6, which already holds `a`, so it prints `Collisions: 1`.",
    hints: ["Keep a list of 7 lists, one for each bucket: `buckets = [[] for i in range(7)]`.", "For each key work out the bucket. If `len(buckets[b]) > 0` before inserting, add 1 to the collision count. Then append the key."],
    inputs: ["3\na\nb\nh", "1\nhello", "4\nab\nba\nabc\ncab", "5\ncat\ndog\nbird\nfish\nhorse", "2\nx\nx0"],
    solution: `n = int(input())
buckets = [[] for i in range(7)]
collisions = 0
for i in range(n):
    key = input()
    total = 0
    for letter in key:
        total = total + ord(letter)
    b = total % 7
    if len(buckets[b]) > 0:
        collisions = collisions + 1
    buckets[b].append(key)
print("Collisions: " + str(collisions))`,
  },
  {
    lesson: 2, key: "stretch", tier: 4, difficulty: 5, xp: 40, title: "Top of every subject",
    brief: "Each exam result is a record with three fields: a student's name, a subject and a mark.\n\nInput a whole number N (at least 1). Then input N lines, each `<name> <subject> <mark>` (one word each, and the mark is a whole number).\n\nFor each subject, find the student with the highest mark. If two students share the highest mark, choose the one entered first.\n\nPrint one line for each subject, in alphabetical order of subject, as `<subject>: <name> <mark>`.\n\nExample: `Ann maths 70`, `Bo maths 85`, `Cy art 60`, `Di art 60` prints:\n`art: Cy 60`\n`maths: Bo 85`",
    hints: ["Use a dictionary where the key is the subject and the value is the best record so far, for example a tuple `(name, mark)`.", "Replace the stored record only when the new mark is **strictly higher** (`>`). That keeps the first student on a tie."],
    inputs: ["4\nAnn maths 70\nBo maths 85\nCy art 60\nDi art 60", "1\nEd music 40", "3\nA x 1\nB x 2\nC x 3", "5\nA bio 50\nB chem 50\nC bio 80\nD chem 50\nE phys 10", "2\nF art 90\nG art 90"],
    solution: `n = int(input())
best = {}
for i in range(n):
    name, subject, mark = input().split()
    mark = int(mark)
    if subject not in best or mark > best[subject][1]:
        best[subject] = (name, mark)
for subject in sorted(best):
    name, mark = best[subject]
    print(subject + ": " + name + " " + str(mark))`,
  },
  // ---------------------------------------------------------------- Lesson 3
  {
    lesson: 3, key: "01", tier: 1, difficulty: 2, xp: 15, title: "Add to the front",
    brief: "Write a class `Node` with a constructor `__init__(self, value)` that stores the value and sets `next` to `None`.\n\nWrite a class `LinkedList` with a `head` (starting as `None`), a method `add_first(self, value)` that puts a new node at the **front** of the list, and a method `to_text(self)` that returns the values joined as `a -> b -> c`.\n\nInput a whole number N (at least 1), then N values, one per line. Call `add_first` for each value in turn. Print `to_text()`.\n\nExample: `x`, `y`, `z` prints `z -> y -> x`.",
    hints: ["To add at the front: make a new node, set its `next` to the current `head`, then set `head` to the new node.", "`to_text` starts at `self.head` and follows `next` until it reaches `None`, collecting each value."],
    inputs: ["3\nx\ny\nz", "1\nonly", "2\n1\n2", "4\nred\ngreen\nblue\nplum"],
    solution: `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def add_first(self, value):
        node = Node(value)
        node.next = self.head
        self.head = node

    def to_text(self):
        parts = []
        current = self.head
        while current is not None:
            parts.append(current.value)
            current = current.next
        return " -> ".join(parts)

items = LinkedList()
for i in range(int(input())):
    items.add_first(input())
print(items.to_text())`,
  },
  {
    lesson: 3, key: "02", tier: 3, difficulty: 4, xp: 25, title: "The middle node",
    brief: "Build a linked list from the values (use classes `Node` and `LinkedList`, with `append`, as in the lesson).\n\nInput a whole number N (at least 1), then N values, one per line. Append each to a linked list.\n\nFind the node in the **middle** of the list and print its value. If the list has an even number of nodes, there are two middle nodes: print the **second** one.\n\nTry to do it in one pass using a slow pointer that moves one node at a time and a fast pointer that moves two.\n\nExample: `a`, `b`, `c` prints `b`. `a`, `b`, `c`, `d` prints `c`.",
    hints: ["Start `slow` and `fast` at the head. While `fast` is not `None` and `fast.next` is not `None`, move `slow = slow.next` and `fast = fast.next.next`.", "When the loop stops, `slow.value` is the answer."],
    inputs: ["3\na\nb\nc", "4\na\nb\nc\nd", "1\nonly", "2\nleft\nright", "5\n1\n2\n3\n4\n5", "6\nx\ny\nz\nw\nv\nu"],
    solution: `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def append(self, value):
        node = Node(value)
        if self.head is None:
            self.head = node
            return
        current = self.head
        while current.next is not None:
            current = current.next
        current.next = node

items = LinkedList()
for i in range(int(input())):
    items.append(input())

slow = items.head
fast = items.head
while fast is not None and fast.next is not None:
    slow = slow.next
    fast = fast.next.next
print(slow.value)`,
  },
  {
    lesson: 3, key: "03", tier: 3, difficulty: 4, xp: 25, title: "Reverse the chain",
    brief: "Reverse a linked list by changing its **pointers**. Do not copy the values into a Python list and reverse that.\n\nBuild a linked list (classes `Node` and `LinkedList`, with `append` and `to_text` as in the lesson). Input a whole number N (at least 1), then N values, one per line. Append each to the list.\n\nAdd a method `reverse(self)` that makes every node point to the node before it, and makes the old last node the new head. Call it, then print `to_text()`.\n\nExample: `1`, `2`, `3` prints `3 -> 2 -> 1`.",
    hints: ["Keep three pointers: `previous` (starts `None`), `current` (starts at the head) and `following`. In a loop: save `following = current.next`, set `current.next = previous`, then move `previous = current` and `current = following`.", "When `current` is `None`, set `self.head = previous`."],
    inputs: ["3\n1\n2\n3", "1\nsolo", "2\nup\ndown", "5\na\nb\nc\nd\ne", "4\nred\ngreen\nblue\nplum"],
    solution: `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def append(self, value):
        node = Node(value)
        if self.head is None:
            self.head = node
            return
        current = self.head
        while current.next is not None:
            current = current.next
        current.next = node

    def reverse(self):
        previous = None
        current = self.head
        while current is not None:
            following = current.next
            current.next = previous
            previous = current
            current = following
        self.head = previous

    def to_text(self):
        parts = []
        current = self.head
        while current is not None:
            parts.append(current.value)
            current = current.next
        return " -> ".join(parts)

items = LinkedList()
for i in range(int(input())):
    items.append(input())
items.reverse()
print(items.to_text())`,
  },
  {
    lesson: 3, key: "stretch", tier: 4, difficulty: 5, xp: 40, title: "Merge two sorted chains",
    brief: "Input two lines. Each line has some whole numbers separated by spaces (at least one), already sorted from smallest to largest.\n\nBuild a linked list from each line (classes `Node` and `LinkedList`). Then merge them into **one** sorted linked list by changing the `next` pointers of the existing nodes. Do not create new nodes during the merge and do not sort a Python list.\n\nIf two values are equal, take the one from the **first** list first.\n\nPrint the merged list as `a -> b -> c`.\n\nExample: `1 4 6` and `2 4 9` prints `1 -> 2 -> 4 -> 4 -> 6 -> 9`.",
    hints: ["Make a temporary first node (a dummy) and a `tail` pointer that starts there. While both lists have nodes, attach the smaller front node to `tail.next`, then move `tail` and that list forward.", "When one list runs out, attach what remains of the other with `tail.next = a or b`. The merged list starts at `dummy.next`."],
    inputs: ["1 4 6\n2 4 9", "5\n1", "1 2 3\n4 5 6", "4 5 6\n1 2 3", "2 2 2\n2 2", "1 10 20\n5"],
    solution: `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

def build(values):
    head = None
    tail = None
    for value in values:
        node = Node(value)
        if head is None:
            head = node
        else:
            tail.next = node
        tail = node
    return head

a = build(list(map(int, input().split())))
b = build(list(map(int, input().split())))

dummy = Node(0)
tail = dummy
while a is not None and b is not None:
    if a.value <= b.value:
        tail.next = a
        a = a.next
    else:
        tail.next = b
        b = b.next
    tail = tail.next
if a is not None:
    tail.next = a
else:
    tail.next = b

parts = []
current = dummy.next
while current is not None:
    parts.append(str(current.value))
    current = current.next
print(" -> ".join(parts))`,
  },
  // ---------------------------------------------------------------- Lesson 4
  {
    lesson: 4, key: "01", tier: 2, difficulty: 3, xp: 20, title: "An adjacency matrix",
    brief: "An **adjacency matrix** stores a graph as a 2D array. The entry in row `a` and column `b` is `1` if there is an edge between node `a` and node `b`, and `0` if there is not.\n\nInput `N M` on the first line: the number of nodes (numbered 0 to N - 1) and the number of edges. Then input M lines, each `a b`: an edge between node `a` and node `b`. It joins them in both directions.\n\nBuild the matrix. Print it as N lines, one for each row, with the entries separated by spaces.\n\nExample: 3 nodes and the edges `0 1` and `1 2` prints:\n`0 1 0`\n`1 0 1`\n`0 1 0`",
    hints: ["Start with a grid of zeros: `matrix = [[0] * n for i in range(n)]`.", "For each edge `a b`, set both `matrix[a][b] = 1` and `matrix[b][a] = 1`, because the edge works in both directions."],
    inputs: ["3 2\n0 1\n1 2", "1 0", "4 3\n0 1\n0 2\n0 3", "3 3\n0 1\n1 2\n0 2", "4 1\n1 3"],
    solution: `first = input().split()
n = int(first[0])
m = int(first[1])
matrix = [[0] * n for i in range(n)]
for i in range(m):
    a, b = input().split()
    matrix[int(a)][int(b)] = 1
    matrix[int(b)][int(a)] = 1
for row in matrix:
    print(" ".join(str(x) for x in row))`,
  },
  {
    lesson: 4, key: "02", tier: 2, difficulty: 3, xp: 20, title: "Smallest and largest in a tree",
    brief: "In a binary search tree, the smallest value is found by following **left** pointers as far as possible, and the largest by following **right** pointers.\n\nBuild a binary search tree with a class `Node` (value, `left`, `right`) and a recursive `insert(node, value)` that returns the root. Input a whole number N (at least 1), then N different whole numbers, one per line. Insert them in the order given.\n\nWalk down the tree to find the smallest and largest values. Do not use `min()`, `max()` or `sorted()`. Print `Smallest: ` and the smallest, then `Largest: ` and the largest.\n\nExample: `5`, `3`, `8`, `1`, `9` prints:\n`Smallest: 1`\n`Largest: 9`",
    hints: ["Start at the root. For the smallest: `while node.left is not None: node = node.left`. For the largest do the same with `right`.", "`insert` returns a new `Node` when it reaches `None`. Otherwise it goes left for smaller values and right for larger ones."],
    inputs: ["5\n5\n3\n8\n1\n9", "1\n42", "3\n1\n2\n3", "3\n3\n2\n1", "6\n50\n30\n70\n60\n80\n20"],
    solution: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def insert(node, value):
    if node is None:
        return Node(value)
    if value < node.value:
        node.left = insert(node.left, value)
    else:
        node.right = insert(node.right, value)
    return node

root = None
for i in range(int(input())):
    root = insert(root, int(input()))

node = root
while node.left is not None:
    node = node.left
print("Smallest: " + str(node.value))
node = root
while node.right is not None:
    node = node.right
print("Largest: " + str(node.value))`,
  },
  {
    lesson: 4, key: "03", tier: 3, difficulty: 4, xp: 25, title: "Steps to find a value",
    brief: "Searching a binary search tree starts at the root. At each node, stop if it is the value you want. Otherwise go left if the target is smaller, or right if it is larger, until you reach the value or run out of nodes.\n\nBuild a binary search tree with a class `Node` and a recursive `insert(node, value)`. Input a whole number N (at least 1), then N different whole numbers, one per line. Insert them in the order given. Then input a target number.\n\nSearch for the target. Count the nodes you look at, including the node where you find it. Print `Visited: ` and the count. On the next line print `Found` or `Not found`.\n\nExample: insert `5`, `3`, `8`, `1`, `4`, then search for `4`. The search looks at 5, then 3, then 4. It prints:\n`Visited: 3`\n`Found`",
    hints: ["Use a loop: `while node is not None:` add 1 to the count, then check equal, smaller or larger and move to `node.left` or `node.right`.", "If the loop ends because `node` became `None`, the target is not in the tree, but the nodes you already counted still count."],
    inputs: ["5\n5\n3\n8\n1\n4\n4", "5\n5\n3\n8\n1\n4\n7", "5\n5\n3\n8\n1\n4\n5", "1\n10\n10", "1\n10\n3", "6\n50\n30\n70\n60\n80\n20\n65"],
    solution: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def insert(node, value):
    if node is None:
        return Node(value)
    if value < node.value:
        node.left = insert(node.left, value)
    else:
        node.right = insert(node.right, value)
    return node

root = None
for i in range(int(input())):
    root = insert(root, int(input()))
target = int(input())

visited = 0
found = False
node = root
while node is not None:
    visited = visited + 1
    if target == node.value:
        found = True
        break
    elif target < node.value:
        node = node.left
    else:
        node = node.right
print("Visited: " + str(visited))
if found:
    print("Found")
else:
    print("Not found")`,
  },
  {
    lesson: 4, key: "stretch", tier: 4, difficulty: 5, xp: 40, title: "Delete from a tree",
    brief: "Deleting a value from a binary search tree has three cases:\n- a **leaf** (no children): remove it\n- a node with **one child**: replace it with that child\n- a node with **two children**: copy in the **smallest value of its right subtree**, then delete that smaller node from the right subtree\n\nBuild a binary search tree with a class `Node` and a recursive `insert`. Input a whole number N (at least 1), then N different whole numbers, one per line. Insert them in the order given. Then input a whole number K, then K numbers to delete, one per line. Every number to delete is in the tree when its turn comes.\n\nDelete them in order. Then print the in-order traversal (values from smallest to largest) on one line, separated by spaces. If the tree is empty, print `empty`.\n\nExample: insert `50`, `30`, `70`, `20`, `40`, delete `30` (two children). It prints `20 40 50 70`.",
    hints: ["Write a recursive `delete(node, value)` that returns the new root of that subtree. Go left or right until you find the value, then handle the three cases.", "For two children: find the smallest in the right subtree (`while succ.left: succ = succ.left`), copy its value into the node, then `node.right = delete(node.right, succ.value)`."],
    inputs: ["7\n50\n30\n70\n20\n40\n60\n80\n1\n20", "7\n50\n30\n70\n20\n40\n60\n80\n2\n30\n70", "7\n50\n30\n70\n20\n40\n60\n80\n1\n50", "1\n5\n1\n5", "4\n5\n3\n8\n1\n1\n3", "5\n10\n5\n15\n12\n20\n3\n15\n10\n5"],
    solution: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def insert(node, value):
    if node is None:
        return Node(value)
    if value < node.value:
        node.left = insert(node.left, value)
    else:
        node.right = insert(node.right, value)
    return node

def delete(node, value):
    if node is None:
        return None
    if value < node.value:
        node.left = delete(node.left, value)
    elif value > node.value:
        node.right = delete(node.right, value)
    else:
        if node.left is None:
            return node.right
        if node.right is None:
            return node.left
        successor = node.right
        while successor.left is not None:
            successor = successor.left
        node.value = successor.value
        node.right = delete(node.right, successor.value)
    return node

def in_order(node, result):
    if node is not None:
        in_order(node.left, result)
        result.append(node.value)
        in_order(node.right, result)

root = None
for i in range(int(input())):
    root = insert(root, int(input()))
for i in range(int(input())):
    root = delete(root, int(input()))

result = []
in_order(root, result)
if result:
    print(" ".join(str(x) for x in result))
else:
    print("empty")`,
  },
];
