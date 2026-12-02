// A level "Data structures" practice tasks (OCR H446 / AQA 7517: arrays, records, lists, stacks, queues, linked lists,
// hash tables, trees, graphs).
// Run: TRACK=alevel node scripts/practice/build-from-solutions.mjs "data structures" scripts/practice/alevel-data-structures.mjs [--write]
// Each task asks the student to build the structure themselves from lists, classes or dictionaries, then
// read some commands or values and print what the structure holds. Graphs are "N M" then M edge lines.
export const tasks = [
  {
    key: "01", tier: 1, difficulty: 1, xp: 10, title: "Reverse a word with a stack",
    brief: "A stack is last in, first out: the last item you push on is the first one you pop off. A Python list can act as a stack. `append` pushes and `pop()` removes the top item.\n\nInput a word. Push each letter onto a stack, one at a time, from the first to the last. Then pop every letter off, and print the letters in the order they come off, joined into one word.\n\nExample: `stack` prints `kcats`.",
    hints: ["Start with `stack = []`. For each letter, call `stack.append(letter)`.", "Then loop while `len(stack) > 0`, and add `stack.pop()` to the result text."],
    inputs: ["stack", "a", "python", "level", "ab"],
    solution: `word = input()
stack = []
for letter in word:
    stack.append(letter)
result = ""
while len(stack) > 0:
    result = result + stack.pop()
print(result)`,
  },
  {
    key: "02", tier: 1, difficulty: 1, xp: 10, title: "A queue at the counter",
    brief: "A queue is first in, first out. A Python list can act as a queue. `append` joins the back and `pop(0)` removes the person at the front.\n\nInput a whole number N, then N commands, one per line. A command is `join <name>` or `serve`.\n- `join` adds the name to the back of the queue. It prints nothing.\n- `serve` removes the person at the front and prints their name. If nobody is waiting, it prints `Nobody waiting`.\n\nExample: `join Ann`, `join Bo`, `serve`, `serve`, `serve` prints:\n`Ann`\n`Bo`\n`Nobody waiting`",
    hints: ["Split each command with `parts = line.split()`. `parts[0]` is the command word.", "Before you call `queue.pop(0)`, check that `len(queue) > 0`."],
    inputs: ["5\njoin Ann\njoin Bo\nserve\nserve\nserve", "1\nserve", "4\njoin A\njoin B\njoin C\nserve", "3\njoin Zed\nserve\njoin Yan"],
    solution: `queue = []
n = int(input())
for i in range(n):
    parts = input().split()
    if parts[0] == "join":
        queue.append(parts[1])
    else:
        if len(queue) > 0:
            print(queue.pop(0))
        else:
            print("Nobody waiting")`,
  },
  {
    key: "03", tier: 1, difficulty: 1, xp: 10, title: "Counting words with a dictionary",
    brief: "A dictionary stores values against keys. Finding a value by its key is fast, because Python uses a hash table inside the dictionary.\n\nInput a line of words separated by spaces. Count how many times each word appears. Print each different word with its count, one per line, as `<word>: <count>`, in alphabetical order of the words.\n\nExample: `the cat the dog` prints:\n`cat: 1`\n`dog: 1`\n`the: 2`",
    hints: ["Start with `counts = {}`. For each word, use `counts[word] = counts.get(word, 0) + 1`.", "`sorted(counts)` gives the keys in alphabetical order."],
    inputs: ["the cat the dog", "hello", "b a b a b", "to be or not to be", "x y z"],
    solution: `words = input().split()
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1
for word in sorted(counts):
    print(word + ": " + str(counts[word]))`,
  },
  {
    key: "04", tier: 2, difficulty: 2, xp: 15, title: "Balanced brackets",
    brief: "A stack can check whether brackets are balanced. Push each opening bracket. When you meet a closing bracket, the top of the stack must be its matching opening bracket, which you then pop.\n\nThe brackets are `()`, `[]` and `{}`. Input a line of text made only of these bracket characters. Print `Balanced` if every bracket is closed by the right kind, in the right order, and nothing is left open at the end. Otherwise print `Not balanced`.\n\nExample: `{[()]}` prints `Balanced`. `([)]` prints `Not balanced`.",
    hints: ["Use a dictionary of matches such as `pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}`.", "For a closing bracket, it is `Not balanced` if the stack is empty or `stack[-1]` is not `pairs[char]`. At the end the stack must be empty."],
    inputs: ["{[()]}", "([)]", "(((", "", "()[]{}", "(()"],
    solution: `text = input()
pairs = {")": "(", "]": "[", "}": "{"}
stack = []
ok = True
for char in text:
    if char in "([{":
        stack.append(char)
    else:
        if len(stack) == 0 or stack[-1] != pairs[char]:
            ok = False
            break
        stack.pop()
if ok and len(stack) == 0:
    print("Balanced")
else:
    print("Not balanced")`,
  },
  {
    key: "05", tier: 2, difficulty: 2, xp: 15, title: "Reverse Polish notation",
    brief: "In reverse Polish notation (postfix), the operator comes after its two numbers, so no brackets are needed. For example, `3 4 +` means 3 + 4. A stack evaluates it: push each number. When you read an operator, pop two numbers, apply the operator, and push the result.\n\nInput one line of tokens separated by spaces. The tokens are whole numbers and the operators `+`, `-` and `*`. For `-`, the first number you popped is the right-hand side, so `5 2 -` means 5 - 2 = 3.\n\nPrint the final result.\n\nExample: `2 3 4 * +` prints `14`.",
    hints: ["Loop over `input().split()`. If the token is `+`, `-` or `*`, pop `b` first and then `a`, so the sum is `a + b`.", "Otherwise push `int(token)`. At the end, the answer is the only item left on the stack."],
    inputs: ["2 3 4 * +", "5 2 -", "7", "10 2 3 * -", "1 2 + 3 4 + *"],
    solution: `tokens = input().split()
stack = []
for token in tokens:
    if token in ("+", "-", "*"):
        b = stack.pop()
        a = stack.pop()
        if token == "+":
            stack.append(a + b)
        elif token == "-":
            stack.append(a - b)
        else:
            stack.append(a * b)
    else:
        stack.append(int(token))
print(stack[0])`,
  },
  {
    key: "06", tier: 2, difficulty: 2, xp: 15, title: "A circular queue",
    brief: "A circular queue stores its items in a fixed-size array and reuses the space at the front as items are removed. It keeps a `front` position, and a count of how many items it holds. The next free position is `(front + count) % size`.\n\nInput the size K of the queue (a whole number, at least 1). Make an array `items = [None] * K`. Then input a whole number N and N commands, one per line: `enqueue <word>` or `dequeue`.\n- `enqueue` adds the word at the next free position. If the queue already holds K items, print `Full` instead and add nothing.\n- `dequeue` removes the item at `front`, moves `front` on by 1 (wrapping round to 0 after the end of the array) and prints the item. If the queue is empty, print `Empty`.\n\nExample: size 2 with `enqueue a`, `enqueue b`, `enqueue c`, `dequeue`, `enqueue c`, `dequeue`, `dequeue`, `dequeue` prints:\n`Full`\n`a`\n`b`\n`c`\n`Empty`",
    hints: ["Keep three variables: the `items` array, `front = 0` and `count = 0`.", "To enqueue: `items[(front + count) % size] = word` then `count += 1`. To dequeue: read `items[front]`, then `front = (front + 1) % size` and `count -= 1`."],
    inputs: ["2\n8\nenqueue a\nenqueue b\nenqueue c\ndequeue\nenqueue c\ndequeue\ndequeue\ndequeue", "3\n3\nenqueue x\nenqueue y\ndequeue", "1\n4\nenqueue p\nenqueue q\ndequeue\ndequeue", "4\n1\ndequeue"],
    solution: `size = int(input())
items = [None] * size
front = 0
count = 0
n = int(input())
for i in range(n):
    parts = input().split()
    if parts[0] == "enqueue":
        if count == size:
            print("Full")
        else:
            items[(front + count) % size] = parts[1]
            count += 1
    else:
        if count == 0:
            print("Empty")
        else:
            print(items[front])
            front = (front + 1) % size
            count -= 1`,
  },
  {
    key: "07", tier: 2, difficulty: 2, xp: 15, title: "Records as tuples",
    brief: "A record groups related fields. In Python, a tuple such as `(\"Ann\", 90)` can hold one record. A tuple cannot be changed after it is made.\n\nInput a whole number N (at least 1). Then input N lines, each `<name> <score>` (the name is one word and the score is a whole number). Store each as a tuple `(name, score)` in a list.\n\nPrint `Highest: <name> <score>` and `Lowest: <name> <score>`. If two people have the same score, the one entered first wins.\n\nExample: `Ann 90`, `Bo 40`, `Cy 90` prints:\n`Highest: Ann 90`\n`Lowest: Bo 40`",
    hints: ["Make each record with `(parts[0], int(parts[1]))`. `record[1]` is the score and `record[0]` is the name.", "Start with `highest = records[0]` and `lowest = records[0]`. Replace one only when a record has a strictly bigger or smaller score."],
    inputs: ["3\nAnn 90\nBo 40\nCy 90", "1\nZed 5", "4\nA 10\nB 20\nC 20\nD 10", "2\nMax 0\nMia 100"],
    solution: `n = int(input())
records = []
for i in range(n):
    parts = input().split()
    records.append((parts[0], int(parts[1])))
highest = records[0]
lowest = records[0]
for record in records:
    if record[1] > highest[1]:
        highest = record
    if record[1] < lowest[1]:
        lowest = record
print("Highest: " + highest[0] + " " + str(highest[1]))
print("Lowest: " + lowest[0] + " " + str(lowest[1]))`,
  },
  {
    key: "08", tier: 2, difficulty: 2, xp: 15, title: "Transpose a 2D array",
    brief: "A two-dimensional array is a list of rows, where each row is a list. The item in row `r` and column `c` is `grid[r][c]`.\n\nThe transpose of a grid swaps its rows and columns, so the item at row `r`, column `c` moves to row `c`, column `r`.\n\nInput two whole numbers `R C` on the first line (the number of rows and columns). Then input R lines, each with C whole numbers separated by spaces. Print the transposed grid: C lines, each with R numbers separated by spaces.\n\nExample: `2 3` with the rows `1 2 3` and `4 5 6` prints:\n`1 4`\n`2 5`\n`3 6`",
    hints: ["Read the grid with `grid = [[int(x) for x in input().split()] for i in range(r)]`.", "The new row `c` is made of `grid[0][c]`, `grid[1][c]` ... `grid[r - 1][c]`. Use a loop inside a loop."],
    inputs: ["2 3\n1 2 3\n4 5 6", "1 1\n7", "3 2\n1 2\n3 4\n5 6", "1 4\n9 8 7 6", "2 2\n0 1\n1 0"],
    solution: `r, c = [int(x) for x in input().split()]
grid = [[int(x) for x in input().split()] for i in range(r)]
for col in range(c):
    row = []
    for line in range(r):
        row.append(str(grid[line][col]))
    print(" ".join(row))`,
  },
  {
    key: "09", tier: 3, difficulty: 3, xp: 20, title: "Build a linked list",
    brief: "A linked list is made of nodes. Each node holds a value and a pointer to the next node. The last node's pointer is `None`.\n\nWrite a class `Node` with a constructor `__init__(self, value)` that stores the value and sets `next` to `None`. Write a class `LinkedList` with a `head` (starting as `None`), a method `append(self, value)` that adds a new node at the end, and a method `to_text(self)` that returns the values joined as `a -> b -> c`.\n\nInput a whole number N (at least 1), then N values, one per line. Append each value to the list. Print `to_text()`.\n\nExample: `x`, `y`, `z` prints `x -> y -> z`.",
    hints: ["In `append`, if `self.head` is `None`, the new node is the head. Otherwise walk along with `current = current.next` until `current.next` is `None`, and attach the new node there.", "In `to_text`, walk from `self.head` and collect each `current.value` in a list, then return `\" -> \".join(...)`."],
    inputs: ["3\nx\ny\nz", "1\nonly", "4\n1\n2\n3\n4", "2\nhello\nworld"],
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

    def to_text(self):
        values = []
        current = self.head
        while current is not None:
            values.append(current.value)
            current = current.next
        return " -> ".join(values)

n = int(input())
items = LinkedList()
for i in range(n):
    items.append(input())
print(items.to_text())`,
  },
  {
    key: "10", tier: 3, difficulty: 3, xp: 20, title: "Delete from a linked list",
    brief: "Use the same `Node` and `LinkedList` classes as the last task (with `append` and `to_text`), and add a method `delete(self, value)` that removes the first node holding `value`. It returns `True` if it removed one, or `False` if the value was not in the list.\n\nTo delete, find the node before the one to remove, and point its `next` past the removed node. Take care when the first node is the one to remove: then `head` must move on.\n\nInput a whole number N (at least 1), then N values, one per line, then one more value to delete. Append the N values, then call `delete`.\n\nIf `delete` returned `False`, print `Not found`. Otherwise print the list with `to_text()`, or `Empty` if no nodes are left.\n\nExample: the values `a`, `b`, `c` and delete `b` prints `a -> c`.",
    hints: ["If `self.head.value == value`, set `self.head = self.head.next` and return `True`.", "Otherwise walk with `current` while `current.next` is not `None`. If `current.next.value == value`, set `current.next = current.next.next` and return `True`."],
    inputs: ["3\na\nb\nc\nb", "3\na\nb\nc\na", "1\nx\nx", "2\nm\nn\nz", "4\n1\n2\n2\n3\n2"],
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

    def delete(self, value):
        if self.head is None:
            return False
        if self.head.value == value:
            self.head = self.head.next
            return True
        current = self.head
        while current.next is not None:
            if current.next.value == value:
                current.next = current.next.next
                return True
            current = current.next
        return False

    def to_text(self):
        values = []
        current = self.head
        while current is not None:
            values.append(current.value)
            current = current.next
        return " -> ".join(values)

n = int(input())
items = LinkedList()
for i in range(n):
    items.append(input())
target = input()
if items.delete(target):
    if items.head is None:
        print("Empty")
    else:
        print(items.to_text())
else:
    print("Not found")`,
  },
  {
    key: "11", tier: 3, difficulty: 3, xp: 20, title: "A hash table with chaining",
    brief: "A hash table stores each key in a position (a bucket) worked out by a hash function. When two keys give the same bucket, that is a collision. With chaining, each bucket holds a list of all the keys that landed in it.\n\nUse a table of 5 buckets, numbered 0 to 4. The hash function adds up the character codes of the key's letters (`ord(letter)`) and takes the remainder when divided by 5.\n\nInput a whole number N, then N keys (one word each), one per line. Insert each key at the end of its bucket's list.\n\nPrint one line for each bucket, 0 to 4, as `<number>: <keys in the order inserted, separated by spaces>`. If a bucket is empty, print `<number>: empty`.\n\nExample: the key `a` (character code 97, and 97 % 5 is 2) prints `2: a`, with the other buckets `empty`.",
    hints: ["Make the table with `table = [[] for i in range(5)]`.", "Work out `index = sum(ord(c) for c in key) % 5`, then `table[index].append(key)`."],
    inputs: ["1\na", "4\ncat\ndog\nbird\nfish", "3\nab\nba\nzz", "2\nx\nx", "5\none\ntwo\nthree\nfour\nfive"],
    solution: `table = [[] for i in range(5)]
n = int(input())
for i in range(n):
    key = input()
    index = sum(ord(c) for c in key) % 5
    table[index].append(key)
for i in range(5):
    if len(table[i]) == 0:
        print(str(i) + ": empty")
    else:
        print(str(i) + ": " + " ".join(table[i]))`,
  },
  {
    key: "12", tier: 3, difficulty: 3, xp: 20, title: "Binary search tree: in-order",
    brief: "A binary search tree (BST) is made of nodes. Each node holds a value, a `left` child and a `right` child. Every value in a node's left subtree is smaller than the node. Every value in its right subtree is bigger.\n\nWrite a class `Node` (value, `left` and `right`, both starting as `None`). Write a function `insert(node, value)` that adds a value and returns the root of the tree. If the node is `None`, return a new node. If the value is smaller, put it on the left. Otherwise put it on the right.\n\nIn-order traversal visits left, then the node, then right. On a BST it gives the values in sorted order.\n\nInput a whole number N (at least 1), then N different whole numbers, one per line. Insert them in the order given. Print the in-order traversal, on one line, separated by spaces.\n\nExample: `5`, `3`, `8`, `1` prints `1 3 5 8`.",
    hints: ["`insert` is recursive: `node.left = insert(node.left, value)` when the value is smaller, and `node.right = insert(node.right, value)` otherwise. Return `node` at the end.", "Write `in_order(node, result)`: if `node` is not `None`, call it on `node.left`, then append `node.value`, then call it on `node.right`."],
    inputs: ["4\n5\n3\n8\n1", "1\n7", "5\n10\n5\n15\n3\n7", "3\n3\n2\n1", "4\n1\n2\n3\n4"],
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

def in_order(node, result):
    if node is not None:
        in_order(node.left, result)
        result.append(node.value)
        in_order(node.right, result)

root = None
n = int(input())
for i in range(n):
    root = insert(root, int(input()))
result = []
in_order(root, result)
print(" ".join(str(x) for x in result))`,
  },
  {
    key: "13", tier: 3, difficulty: 3, xp: 20, title: "How tall is the tree?",
    brief: "The height of a tree is the number of levels it has. A tree with just one node has height 1. An empty tree has height 0.\n\nBuild a binary search tree as in the last task (a `Node` class and a recursive `insert`). Write a recursive function `height(node)`:\n- An empty tree (`None`) has height 0.\n- Otherwise, the height is 1 plus the bigger of the heights of the left and right subtrees.\n\nInput a whole number N (at least 1), then N different whole numbers, one per line. Insert them in the order given. Print the height of the tree.\n\nExample: `5`, `3`, `8`, `1` prints `3`.",
    hints: ["Use the same `Node` class and `insert` function as before. Only the last part is new.", "`def height(node): if node is None: return 0` then `return 1 + max(height(node.left), height(node.right))`."],
    inputs: ["4\n5\n3\n8\n1", "1\n7", "4\n1\n2\n3\n4", "5\n10\n5\n15\n3\n7", "3\n2\n1\n3"],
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

def height(node):
    if node is None:
        return 0
    return 1 + max(height(node.left), height(node.right))

root = None
n = int(input())
for i in range(n):
    root = insert(root, int(input()))
print(height(root))`,
  },
  {
    key: "14", tier: 3, difficulty: 3, xp: 20, title: "A graph as an adjacency list",
    brief: "An adjacency list stores a graph by listing, for every node, the nodes it is joined to.\n\nInput `N M` on the first line: the number of nodes (numbered 0 to N - 1) and the number of edges. Then input M lines, each `a b`: an edge between node `a` and node `b` (it joins them in both directions).\n\nBuild the adjacency list. Then print one line for every node, in order from 0 to N - 1, as `<node>: <neighbours in ascending order, separated by spaces>`. If a node has no neighbours, print `<node>: none`.\n\nExample: 3 nodes and the edges `0 1` and `0 2` prints:\n`0: 1 2`\n`1: 0`\n`2: 0`",
    hints: ["Make `graph = [[] for i in range(n)]`. For each edge, add `b` to `graph[a]` and `a` to `graph[b]`.", "Sort each list before printing: `sorted(graph[node])`."],
    inputs: ["3 2\n0 1\n0 2", "2 0", "4 3\n3 2\n2 1\n1 0", "1 0", "4 4\n0 1\n1 2\n2 0\n2 3"],
    solution: `first = input().split()
n = int(first[0])
m = int(first[1])
graph = [[] for i in range(n)]
for i in range(m):
    a, b = [int(x) for x in input().split()]
    graph[a].append(b)
    graph[b].append(a)
for node in range(n):
    if len(graph[node]) == 0:
        print(str(node) + ": none")
    else:
        print(str(node) + ": " + " ".join(str(x) for x in sorted(graph[node])))`,
  },
  {
    key: "15", tier: 4, difficulty: 4, xp: 30, title: "Three ways to walk a tree",
    brief: "Build a binary search tree (a `Node` class with `value`, `left` and `right`, and a recursive `insert`, as in the earlier tasks). There are three depth-first traversals:\n- Pre-order: the node, then the left subtree, then the right subtree.\n- In-order: the left subtree, then the node, then the right subtree.\n- Post-order: the left subtree, then the right subtree, then the node.\n\nInput a whole number N (at least 1), then N different whole numbers, one per line. Insert them in the order given.\n\nPrint three lines: `Pre: <values>`, `In: <values>` and `Post: <values>`, with the values separated by spaces.\n\nExample: `5`, `3`, `8`, `1` prints:\n`Pre: 5 3 1 8`\n`In: 1 3 5 8`\n`Post: 1 3 8 5`",
    hints: ["Write three recursive functions that differ only in where `result.append(node.value)` goes: before, between or after the two recursive calls.", "Each function should do nothing when `node is None`."],
    inputs: ["4\n5\n3\n8\n1", "1\n9", "5\n10\n5\n15\n3\n7", "3\n3\n2\n1", "6\n8\n4\n12\n2\n6\n10"],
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

def pre_order(node, result):
    if node is not None:
        result.append(node.value)
        pre_order(node.left, result)
        pre_order(node.right, result)

def in_order(node, result):
    if node is not None:
        in_order(node.left, result)
        result.append(node.value)
        in_order(node.right, result)

def post_order(node, result):
    if node is not None:
        post_order(node.left, result)
        post_order(node.right, result)
        result.append(node.value)

root = None
n = int(input())
for i in range(n):
    root = insert(root, int(input()))
for label, function in (("Pre", pre_order), ("In", in_order), ("Post", post_order)):
    result = []
    function(root, result)
    print(label + ": " + " ".join(str(x) for x in result))`,
  },
  {
    key: "16", tier: 4, difficulty: 4, xp: 30, title: "A priority queue",
    brief: "In a priority queue, the item with the smallest priority number is removed first, whatever order the items arrived in. If two items have the same priority, the one that arrived first is removed first.\n\nInput a whole number N, then N commands, one per line: `add <priority> <name>` or `next`.\n- `add` puts the name in the queue with that priority (a whole number). It prints nothing.\n- `next` removes the item that should come out first and prints its name. If the queue is empty, it prints `Nothing to do`.\n\nExample: `add 2 write`, `add 1 plan`, `add 2 test`, `next`, `next`, `next`, `next` prints:\n`plan`\n`write`\n`test`\n`Nothing to do`",
    hints: ["Store each item as a tuple `(priority, arrival_number, name)`. Count `arrival_number` upwards as items are added, so ties are decided by arrival.", "To remove the right item, either keep the list sorted with `sorted`/`sort`, or find the smallest tuple with `min(queue)` and `queue.remove(...)` it. The `heapq` module does the same job."],
    inputs: ["7\nadd 2 write\nadd 1 plan\nadd 2 test\nnext\nnext\nnext\nnext", "1\nnext", "5\nadd 5 a\nadd 5 b\nadd 5 c\nnext\nnext", "6\nadd 3 x\nnext\nadd 1 y\nadd 2 z\nnext\nnext"],
    solution: `import heapq

queue = []
arrival = 0
n = int(input())
for i in range(n):
    parts = input().split()
    if parts[0] == "add":
        heapq.heappush(queue, (int(parts[1]), arrival, parts[2]))
        arrival += 1
    else:
        if len(queue) == 0:
            print("Nothing to do")
        else:
            print(heapq.heappop(queue)[2])`,
  },
  {
    key: "s1", tier: 4, difficulty: 5, xp: 40, stretch: true, title: "Infix to postfix",
    brief: "People write sums in infix form (`3 + 4 * 2`). A computer can evaluate postfix form (`3 4 2 * +`) with a stack. The shunting-yard algorithm converts infix to postfix with a stack of operators.\n\nInput one line of tokens separated by spaces. The tokens are whole numbers, the operators `+`, `-`, `*` and `/`, and the brackets `(` and `)`. `*` and `/` have higher precedence than `+` and `-`. Operators of the same precedence are applied left to right.\n\nPrint the postfix form, with the tokens separated by spaces.\n\nThe algorithm, for each token:\n- A number goes straight to the output.\n- An operator: while the top of the stack is an operator with the same or higher precedence, pop it to the output. Then push the new operator.\n- `(` is pushed on the stack.\n- `)`: pop operators to the output until you reach `(`, then discard the `(`.\n\nAt the end, pop everything left on the stack to the output.\n\nExample: `3 + 4 * 2` prints `3 4 2 * +`.",
    hints: ["Use `precedence = {\"+\": 1, \"-\": 1, \"*\": 2, \"/\": 2}`. A token is an operator if it is a key of that dictionary.", "Careful with `(` on the stack: stop popping when the top of the stack is `(` (it is not in `precedence`, so check for it)."],
    inputs: ["3 + 4 * 2", "( 1 + 2 ) * 3", "8 - 3 - 2", "7", "2 * ( 3 + 4 ) / 5 - 1"],
    solution: `tokens = input().split()
precedence = {"+": 1, "-": 1, "*": 2, "/": 2}
output = []
stack = []
for token in tokens:
    if token in precedence:
        while len(stack) > 0 and stack[-1] in precedence and precedence[stack[-1]] >= precedence[token]:
            output.append(stack.pop())
        stack.append(token)
    elif token == "(":
        stack.append(token)
    elif token == ")":
        while stack[-1] != "(":
            output.append(stack.pop())
        stack.pop()
    else:
        output.append(token)
while len(stack) > 0:
    output.append(stack.pop())
print(" ".join(output))`,
  },
  {
    key: "s2", tier: 4, difficulty: 5, xp: 40, stretch: true, title: "Does the list loop back?",
    brief: "A linked list can be stored in arrays. Node `i` has a pointer `nxt[i]`, which is the number of the node it points to, or `-1` if it is the last node. If a pointer leads back to a node already visited, the list has a cycle and walking along it never ends.\n\nInput a whole number N (at least 1), then N whole numbers, one per line: `nxt[0]`, `nxt[1]` ... `nxt[N - 1]`. Start at node 0 and follow the pointers.\n\nPrint `Cycle` if you would visit some node twice. Print `No cycle` if you reach a pointer of `-1`.\n\nExample: for 3 nodes with pointers `1`, `2`, `0` (node 2 points back to node 0) it prints `Cycle`.",
    hints: ["Keep a set of the nodes you have visited. Start at `node = 0` and loop while `node != -1`.", "If `node` is already in the set, print `Cycle` and stop. Otherwise add it and move on with `node = nxt[node]`."],
    inputs: ["3\n1\n2\n0", "3\n1\n2\n-1", "1\n-1", "1\n0", "4\n1\n2\n3\n1"],
    solution: `n = int(input())
nxt = [int(input()) for i in range(n)]
seen = set()
node = 0
cycle = False
while node != -1:
    if node in seen:
        cycle = True
        break
    seen.add(node)
    node = nxt[node]
print("Cycle" if cycle else "No cycle")`,
  },
  {
    key: "s3", tier: 4, difficulty: 5, xp: 40, stretch: true, title: "Counting separate groups",
    brief: "In a graph, a connected component is a group of nodes that can all reach each other. Two nodes are in different components if no path joins them.\n\nInput `N M` on the first line: the number of nodes (numbered 0 to N - 1) and the number of edges. Then input M lines, each `a b`: an edge between node `a` and node `b` (it joins them in both directions).\n\nPrint how many connected components the graph has. A node with no edges counts as a component by itself.\n\nExample: 5 nodes with the edges `0 1`, `1 2` and `3 4` prints `2`.",
    hints: ["Build an adjacency list. Keep a `visited` list. For each node not yet visited, add 1 to your count, then visit everything reachable from it (breadth-first or depth-first).", "Everything you visit in one go belongs to the same component, so mark it all as visited before moving on to the next node."],
    inputs: ["5 3\n0 1\n1 2\n3 4", "4 0", "1 0", "6 5\n0 1\n1 2\n2 0\n3 4\n4 5", "5 4\n0 1\n1 2\n2 3\n3 4"],
    solution: `first = input().split()
n = int(first[0])
m = int(first[1])
graph = [[] for i in range(n)]
for i in range(m):
    a, b = [int(x) for x in input().split()]
    graph[a].append(b)
    graph[b].append(a)
visited = [False] * n
components = 0
for start in range(n):
    if not visited[start]:
        components += 1
        stack = [start]
        visited[start] = True
        while stack:
            node = stack.pop()
            for neighbour in graph[node]:
                if not visited[neighbour]:
                    visited[neighbour] = True
                    stack.append(neighbour)
print(components)`,
  },
];
