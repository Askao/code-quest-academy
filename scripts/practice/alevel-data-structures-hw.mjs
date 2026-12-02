// A level "Data structures" homework tasks. Run:
//   TRACK=alevel KIND=homework node scripts/practice/build-from-solutions.mjs "data structures" scripts/practice/alevel-data-structures-hw.mjs [--write]
export const tasks = [
  {
    key: "01", tier: 1, difficulty: 1, xp: 10, title: "Push and pop",
    brief: "A stack is last in, first out. Use a Python list as a stack: `append` pushes an item on top and `pop()` removes the top item.\n\nInput a whole number N, then N commands, one per line: `push <word>` or `pop`.\n- `push` puts the word on top of the stack. It prints nothing.\n- `pop` removes the top word and prints it. If the stack is empty, it prints `Empty`.\n\nExample: `push a`, `push b`, `pop`, `pop`, `pop` prints:\n`b`\n`a`\n`Empty`",
    hints: ["Split each command with `parts = line.split()`. `parts[0]` is the command word.", "Check `len(stack) > 0` before you call `stack.pop()`."],
    inputs: ["5\npush a\npush b\npop\npop\npop", "1\npop", "3\npush x\npush y\npop", "4\npush 1\npop\npush 2\npop"],
    solution: `stack = []
n = int(input())
for i in range(n):
    parts = input().split()
    if parts[0] == "push":
        stack.append(parts[1])
    else:
        if len(stack) > 0:
            print(stack.pop())
        else:
            print("Empty")`,
  },
  {
    key: "02", tier: 1, difficulty: 1, xp: 10, title: "Who is first in the queue?",
    brief: "A queue is first in, first out. Use a Python list as a queue: `append` adds to the back and `pop(0)` removes from the front.\n\nInput a whole number N, then N commands, one per line: `add <name>`, `leave` or `front`.\n- `add` puts the name at the back. It prints nothing.\n- `leave` removes the person at the front. It prints nothing. If the queue is empty, it does nothing.\n- `front` prints the name of the person at the front without removing them. If the queue is empty, it prints `Empty`.\n\nExample: `add Ann`, `add Bo`, `front`, `leave`, `front` prints:\n`Ann`\n`Bo`",
    hints: ["The front of the list is `queue[0]`.", "Check `len(queue) > 0` before you use `queue[0]` or `queue.pop(0)`."],
    inputs: ["5\nadd Ann\nadd Bo\nfront\nleave\nfront", "2\nfront\nleave", "4\nadd A\nadd B\nleave\nfront", "3\nadd X\nfront\nfront"],
    solution: `queue = []
n = int(input())
for i in range(n):
    parts = input().split()
    if parts[0] == "add":
        queue.append(parts[1])
    elif parts[0] == "leave":
        if len(queue) > 0:
            queue.pop(0)
    else:
        if len(queue) > 0:
            print(queue[0])
        else:
            print("Empty")`,
  },
  {
    key: "03", tier: 1, difficulty: 1, xp: 10, title: "A phone book",
    brief: "A dictionary stores a value against a key, so you can look the key up quickly.\n\nInput a whole number N. Then input N lines, each `<name> <number>`. Store them in a dictionary with the name as the key. If a name appears twice, the later number replaces the earlier one.\n\nThen input a whole number Q, and Q names, one per line. For each name, print its number, or `Not found` if the name is not in the phone book.\n\nExample: the entries `Ann 111` and `Bo 222`, then the names `Bo` and `Cy`, prints:\n`222`\n`Not found`",
    hints: ["Add an entry with `book[parts[0]] = parts[1]`.", "Test with `if name in book:` before you read `book[name]`, or use `book.get(name, \"Not found\")`."],
    inputs: ["2\nAnn 111\nBo 222\n2\nBo\nCy", "1\nZed 999\n1\nZed", "3\nA 1\nB 2\nA 3\n2\nA\nB", "1\nMax 5\n1\nMia"],
    solution: `book = {}
n = int(input())
for i in range(n):
    parts = input().split()
    book[parts[0]] = parts[1]
q = int(input())
for i in range(q):
    name = input()
    print(book.get(name, "Not found"))`,
  },
  {
    key: "04", tier: 2, difficulty: 2, xp: 15, title: "Undo in a text editor",
    brief: "Many editors use a stack to undo changes. Each time you type a word, it is pushed on the stack. Undo pops the last word off.\n\nInput a whole number N, then N commands, one per line: `type <word>` or `undo`.\n- `type` adds the word to the end of the text.\n- `undo` removes the word that was typed most recently. If there is nothing to undo, it does nothing.\n\nAfter all commands, print the text: the words still on the stack, in the order they were typed, separated by spaces. If there are none, print `(empty)`.\n\nExample: `type hello`, `type world`, `undo`, `type there` prints `hello there`.",
    hints: ["Keep the words in a list `words`. `type` appends. `undo` pops, but only if the list is not empty.", "At the end, `\" \".join(words)` gives the text in the order typed."],
    inputs: ["4\ntype hello\ntype world\nundo\ntype there", "2\nundo\nundo", "3\ntype a\ntype b\ntype c", "3\ntype x\nundo\nundo"],
    solution: `words = []
n = int(input())
for i in range(n):
    parts = input().split()
    if parts[0] == "type":
        words.append(parts[1])
    else:
        if len(words) > 0:
            words.pop()
if len(words) == 0:
    print("(empty)")
else:
    print(" ".join(words))`,
  },
  {
    key: "05", tier: 2, difficulty: 2, xp: 15, title: "Row totals",
    brief: "A two-dimensional array is a list of rows. The item in row `r` and column `c` is `grid[r][c]`.\n\nInput two whole numbers `R C` on the first line (the number of rows and columns). Then input R lines, each with C whole numbers separated by spaces.\n\nPrint the total of each row, one per line, in order. Then print `Grand total: <sum of everything>`.\n\nExample: `2 3` with the rows `1 2 3` and `4 5 6` prints:\n`6`\n`15`\n`Grand total: 21`",
    hints: ["Read the grid with `grid = [[int(x) for x in input().split()] for i in range(r)]`.", "`sum(row)` adds up one row. Keep a running `grand` total."],
    inputs: ["2 3\n1 2 3\n4 5 6", "1 1\n7", "3 2\n1 1\n2 2\n3 3", "2 2\n0 0\n0 0", "1 4\n5 5 5 5"],
    solution: `r, c = [int(x) for x in input().split()]
grid = [[int(x) for x in input().split()] for i in range(r)]
grand = 0
for row in grid:
    print(sum(row))
    grand += sum(row)
print("Grand total: " + str(grand))`,
  },
  {
    key: "06", tier: 2, difficulty: 2, xp: 15, title: "League table",
    brief: "Input a whole number N (at least 1). Then input N lines, each `<name> <score>` (the name is one word and the score is a whole number). Store each as a record (a tuple) `(name, score)` in a list.\n\nPrint the names in order of score, highest first, one per line, as `<name> <score>`. If two people have the same score, put them in alphabetical order of name.\n\nExample: `Ann 50`, `Bo 70`, `Cy 50` prints:\n`Bo 70`\n`Ann 50`\n`Cy 50`",
    hints: ["`sorted(records, key=lambda r: (-r[1], r[0]))` puts the highest score first, then sorts ties by name.", "Print each record with `record[0] + \" \" + str(record[1])`."],
    inputs: ["3\nAnn 50\nBo 70\nCy 50", "1\nZed 1", "4\nD 5\nC 5\nB 5\nA 5", "2\nMax 0\nMia 10"],
    solution: `n = int(input())
records = []
for i in range(n):
    parts = input().split()
    records.append((parts[0], int(parts[1])))
for record in sorted(records, key=lambda r: (-r[1], r[0])):
    print(record[0] + " " + str(record[1]))`,
  },
  {
    key: "07", tier: 2, difficulty: 2, xp: 15, title: "How long is the linked list?",
    brief: "A linked list is made of nodes. Each node holds a value and a pointer to the next node. The last node's pointer is `None`.\n\nWrite a class `Node` with a constructor `__init__(self, value)` that stores the value and sets `next` to `None`.\n\nInput a whole number N (at least 1), then N values, one per line. Build a linked list by making a `Node` for each value and joining them in the order entered. Keep the first node as `head`.\n\nThen walk along the list from `head` using `next`, counting the nodes. Print `Length: <count>`.\n\nExample: 3 values prints `Length: 3`.",
    hints: ["Keep `head` and `tail` variables. For each new node, if `head` is `None` it becomes both. Otherwise set `tail.next = node` and then `tail = node`.", "To count, start at `current = head` and loop `while current is not None:`, adding 1 and moving on with `current = current.next`."],
    inputs: ["3\na\nb\nc", "1\nx", "5\n1\n2\n3\n4\n5", "2\nhi\nthere"],
    solution: `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

n = int(input())
head = None
tail = None
for i in range(n):
    node = Node(input())
    if head is None:
        head = node
        tail = node
    else:
        tail.next = node
        tail = node
count = 0
current = head
while current is not None:
    count += 1
    current = current.next
print("Length: " + str(count))`,
  },
  {
    key: "08", tier: 3, difficulty: 3, xp: 20, title: "Records with tuple unpacking",
    brief: "A record can be stored as a tuple, such as `(\"Ann\", 14, \"Maths\")`. Tuple unpacking copies the fields into separate variables in one line: `name, age, subject = record`.\n\nInput a whole number N (at least 1). Then input N lines, each `<name> <age> <subject>` (three words). Store each as a tuple `(name, age, subject)`, with the age as a whole number.\n\nPrint the oldest person as `<name> (<age>) studies <subject>`. If two people share the oldest age, use the one entered first.\n\nExample: `Ann 14 Maths`, `Bo 16 Art`, `Cy 16 Music` prints `Bo (16) studies Art`.",
    hints: ["Make each tuple with `(parts[0], int(parts[1]), parts[2])`.", "Keep the `oldest` record so far. Replace it only if a record's age is strictly bigger. Then unpack it to print."],
    inputs: ["3\nAnn 14 Maths\nBo 16 Art\nCy 16 Music", "1\nZed 11 PE", "2\nA 12 X\nB 13 Y", "4\nP 9 a\nQ 9 b\nR 9 c\nS 8 d"],
    solution: `n = int(input())
records = []
for i in range(n):
    parts = input().split()
    records.append((parts[0], int(parts[1]), parts[2]))
oldest = records[0]
for record in records:
    if record[1] > oldest[1]:
        oldest = record
name, age, subject = oldest
print(name + " (" + str(age) + ") studies " + subject)`,
  },
  {
    key: "09", tier: 3, difficulty: 3, xp: 20, title: "Is it in the tree?",
    brief: "A binary search tree (BST) is made of nodes. Each node holds a value, a `left` child and a `right` child. Every value in a node's left subtree is smaller than the node. Every value in its right subtree is bigger.\n\nBuild a BST: write a class `Node` (value, `left` and `right`, both starting as `None`) and a recursive `insert(node, value)` that returns the root. A value that is smaller goes left. Otherwise it goes right.\n\nInput a whole number N (at least 1), then N different whole numbers, one per line. Insert them in order. Then input a number to look for.\n\nSearch the tree: at each node, if the value matches, it is found. If it is smaller, go left. If it is bigger, go right. If you reach `None`, it is not there. Print `Found` or `Not found`.\n\nExample: the numbers 5, 3, 8 and a search for 8 prints `Found`.",
    hints: ["`insert` is recursive: if `node is None`, return `Node(value)`. Otherwise insert into `node.left` or `node.right` and return `node`.", "To search, use a loop: `current = root`, then `while current is not None:` compare and move left or right."],
    inputs: ["3\n5\n3\n8\n8", "3\n5\n3\n8\n4", "1\n7\n7", "4\n10\n5\n15\n12\n13", "2\n2\n1\n3"],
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
n = int(input())
for i in range(n):
    root = insert(root, int(input()))
target = int(input())
current = root
found = False
while current is not None:
    if target == current.value:
        found = True
        break
    elif target < current.value:
        current = current.left
    else:
        current = current.right
print("Found" if found else "Not found")`,
  },
  {
    key: "10", tier: 3, difficulty: 3, xp: 20, title: "The busiest node",
    brief: "In a graph, the degree of a node is the number of edges that touch it.\n\nInput `N M` on the first line: the number of nodes (numbered 0 to N - 1) and the number of edges. Then input M lines, each `a b`: an edge between node `a` and node `b` (it joins them in both directions).\n\nFind the node with the biggest degree. If two nodes tie, choose the one with the smaller number. Print `Node <number> has <degree> edges`.\n\nExample: 4 nodes and the edges `0 1`, `0 2`, `0 3` prints `Node 0 has 3 edges`.",
    hints: ["Make a list `degree = [0] * n`. For each edge `a b`, add 1 to `degree[a]` and 1 to `degree[b]`.", "Find the best node with a loop and `>` (not `>=`) so the smaller number wins a tie."],
    inputs: ["4 3\n0 1\n0 2\n0 3", "3 0", "4 3\n0 1\n1 2\n2 3", "2 1\n0 1", "5 4\n4 3\n4 2\n4 1\n0 1"],
    solution: `first = input().split()
n = int(first[0])
m = int(first[1])
degree = [0] * n
for i in range(m):
    a, b = [int(x) for x in input().split()]
    degree[a] += 1
    degree[b] += 1
best = 0
for node in range(n):
    if degree[node] > degree[best]:
        best = node
print("Node " + str(best) + " has " + str(degree[best]) + " edges")`,
  },
];
