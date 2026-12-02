// One more A level "Data structures" practice task so the linked lists lesson has three of its own.
// Run: TRACK=alevel node scripts/practice/build-from-solutions.mjs "data structures" scripts/practice/alevel-data-structures-topup.mjs [--write]
export const tasks = [
  {
    key: "17", lesson: 3, tier: 2, difficulty: 2, xp: 15, title: "Where is it in the list?",
    brief: "Build a linked list (a class `Node` with `value` and `next`, and a class `LinkedList` with a `head` and an `append` method).\n\nInput a whole number N (at least 1), then N values, one per line. Append each to the list. Then input a value to look for.\n\nFollow the pointers from the head. Print the position of the first node holding that value, counting from 0. If no node holds it, print `-1`.\n\nExample: the values `red`, `green`, `blue` and a search for `blue` prints `2`.",
    hints: ["Start with `current = self.head` and `position = 0`. Each time round the loop, check `current.value`, then move on with `current = current.next` and add 1 to `position`.", "Stop when `current` is `None`. If you get that far without a match, the answer is -1."],
    inputs: ["3\nred\ngreen\nblue\nblue", "3\nred\ngreen\nblue\nred", "3\nred\ngreen\nblue\npink", "1\nonly\nonly", "4\na\nb\na\nc\na", "2\nx\ny\ny"],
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

    def find(self, target):
        current = self.head
        position = 0
        while current is not None:
            if current.value == target:
                return position
            current = current.next
            position = position + 1
        return -1

items = LinkedList()
for i in range(int(input())):
    items.append(input())
print(items.find(input()))`,
  },
];
