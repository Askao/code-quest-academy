// A level "Object-oriented" practice tasks (OCR H446 / AQA 7517: classes, objects, methods, attributes,
// encapsulation, inheritance, polymorphism).
// Run: TRACK=alevel node scripts/practice/build-from-solutions.mjs oop scripts/practice/alevel-oop.mjs [--write]
// Every task reads its input with input() and prints its answer, so the site can mark it. The brief always
// names the class, its methods and the exact words to print.
export const tasks = [
  {
    key: "01", tier: 1, difficulty: 1, xp: 10, title: "A Student class",
    brief: "A class is a blueprint for objects. An object made from a class has attributes (its data).\n\nWrite a class `Student`. Its constructor `__init__(self, name, mark)` stores `name` and `mark` as attributes.\n\nInput a name, then a mark (a whole number), one per line. Create a `Student` object from them. Print `<name> scored <mark>`, using the object's attributes.\n\nExample: `Asha` and `72` prints `Asha scored 72`.",
    hints: ["In the constructor, write `self.name = name` and `self.mark = mark`.", "Make the object with `student = Student(name, mark)`, then use `student.name` and `student.mark`."],
    inputs: ["Asha\n72", "Ben\n100", "Chloe\n0", "Dev\n58"],
    solution: `class Student:
    def __init__(self, name, mark):
        self.name = name
        self.mark = mark

name = input()
mark = int(input())
student = Student(name, mark)
print(student.name + " scored " + str(student.mark))`,
  },
  {
    key: "02", tier: 1, difficulty: 1, xp: 10, title: "A method that calculates",
    brief: "A method is a function that belongs to a class.\n\nWrite a class `Rectangle` with a constructor `__init__(self, width, height)` and a method `area(self)` that returns the width multiplied by the height.\n\nInput the width, then the height (whole numbers), one per line. Create a `Rectangle` and print `Area: <area>`.\n\nExample: 3 and 4 prints `Area: 12`.",
    hints: ["Store `width` and `height` as attributes in `__init__`.", "`def area(self): return self.width * self.height`."],
    inputs: ["3\n4", "10\n10", "1\n7", "6\n2"],
    solution: `class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

width = int(input())
height = int(input())
shape = Rectangle(width, height)
print("Area: " + str(shape.area()))`,
  },
  {
    key: "03", tier: 1, difficulty: 1, xp: 10, title: "A counter object",
    brief: "Write a class `Counter`. Its constructor takes no values and sets an attribute `total` to 0. It has a method `add(self, amount)` that adds `amount` to `total`.\n\nInput a whole number N (at least 1). Then input N whole numbers, one per line. Create one `Counter` and call `add` once for each number.\n\nAt the end, print `Total: <total>`.\n\nExample: the numbers 5, 10, 2 print `Total: 17`.",
    hints: ["Set `self.total = 0` in `__init__`.", "In `add`, write `self.total = self.total + amount`. Call it with `counter.add(...)` inside your loop."],
    inputs: ["3\n5\n10\n2", "1\n9", "4\n-3\n8\n0\n1", "2\n100\n200"],
    solution: `class Counter:
    def __init__(self):
        self.total = 0

    def add(self, amount):
        self.total = self.total + amount

counter = Counter()
n = int(input())
for i in range(n):
    counter.add(int(input()))
print("Total: " + str(counter.total))`,
  },
  {
    key: "04", tier: 2, difficulty: 2, xp: 15, title: "Bank account",
    brief: "Write a class `Account`. Its constructor `__init__(self, balance)` stores the balance. It has two methods:\n- `deposit(self, amount)` adds `amount` to the balance.\n- `withdraw(self, amount)` takes `amount` off the balance, but only if the balance is big enough. If it is not, print `Not enough money` and leave the balance unchanged.\n\nInput the starting balance, then a number of commands N, then N commands, one per line. Each command is `deposit <amount>` or `withdraw <amount>`.\n\nAfter all the commands, print `Balance: <balance>`.\n\nExample: a balance of 100 with the commands `deposit 50` and `withdraw 500` prints:\n`Not enough money`\n`Balance: 150`",
    hints: ["Split each command with `parts = line.split()`. Then `parts[0]` is the word and `int(parts[1])` is the amount.", "In `withdraw`, check `if amount > self.balance:` first and print the message. Otherwise subtract."],
    inputs: ["100\n3\ndeposit 50\nwithdraw 30\nwithdraw 500", "0\n2\ndeposit 20\nwithdraw 20", "50\n1\nwithdraw 60", "10\n4\ndeposit 5\ndeposit 5\nwithdraw 15\nwithdraw 1"],
    solution: `class Account:
    def __init__(self, balance):
        self.balance = balance

    def deposit(self, amount):
        self.balance = self.balance + amount

    def withdraw(self, amount):
        if amount > self.balance:
            print("Not enough money")
        else:
            self.balance = self.balance - amount

account = Account(int(input()))
n = int(input())
for i in range(n):
    parts = input().split()
    if parts[0] == "deposit":
        account.deposit(int(parts[1]))
    else:
        account.withdraw(int(parts[1]))
print("Balance: " + str(account.balance))`,
  },
  {
    key: "05", tier: 2, difficulty: 2, xp: 15, title: "Printing an object with __str__",
    brief: "When you `print` an object, Python calls its `__str__` method to get the text. Without one, you see something unhelpful like `<__main__.Book object at 0x7f...>`.\n\nWrite a class `Book` with a constructor `__init__(self, title, author)` and a `__str__(self)` method that returns `<title> by <author>`.\n\nInput a title, then an author, one per line. Create a `Book` and `print` the object itself (not its attributes).\n\nExample: `Dune` and `Frank Herbert` prints `Dune by Frank Herbert`.",
    hints: ["`__str__` must return a string. It does not print anything itself.", "Write `return self.title + \" by \" + self.author`, then `print(book)`."],
    inputs: ["Dune\nFrank Herbert", "Matilda\nRoald Dahl", "Emma\nJane Austen", "Holes\nLouis Sachar"],
    solution: `class Book:
    def __init__(self, title, author):
        self.title = title
        self.author = author

    def __str__(self):
        return self.title + " by " + self.author

title = input()
author = input()
print(Book(title, author))`,
  },
  {
    key: "06", tier: 2, difficulty: 2, xp: 15, title: "Protecting an attribute",
    brief: "Encapsulation means keeping an object's data private and only changing it through methods. In Python, an attribute whose name starts with two underscores (such as `__age`) is private.\n\nWrite a class `Person` with a constructor `__init__(self, age)` that stores the age in a private attribute `__age`. It has two methods:\n- `get_age(self)` returns the age.\n- `set_age(self, age)` changes the age only if the new age is from 0 to 120 (including 0 and 120). Otherwise it prints `Invalid age` and leaves the age as it was.\n\nInput the starting age, then a new age (whole numbers), one per line. Create a `Person`, call `set_age` with the new age, then print `Age: <age>` using `get_age()`.\n\nExample: starting age 15 and new age 200 prints:\n`Invalid age`\n`Age: 15`",
    hints: ["Inside the class, use `self.__age`. Outside the class, only use the methods.", "In `set_age`, check `if 0 <= age <= 120:` and set `self.__age = age`, otherwise `print(\"Invalid age\")`."],
    inputs: ["15\n16", "15\n200", "30\n-1", "40\n120", "9\n0"],
    solution: `class Person:
    def __init__(self, age):
        self.__age = age

    def get_age(self):
        return self.__age

    def set_age(self, age):
        if 0 <= age <= 120:
            self.__age = age
        else:
            print("Invalid age")

person = Person(int(input()))
person.set_age(int(input()))
print("Age: " + str(person.get_age()))`,
  },
  {
    key: "07", tier: 2, difficulty: 2, xp: 15, title: "Counting every object made",
    brief: "An attribute written in the class itself, outside any method, belongs to the class and is shared by every object. It is called a class attribute.\n\nWrite a class `Dog` with a class attribute `count` that starts at 0. Its constructor `__init__(self, name)` stores the name and adds 1 to `Dog.count` each time a dog is made.\n\nInput a whole number N (at least 1), then N dog names, one per line. Create a `Dog` object for each name.\n\nPrint `Dogs made: <count>` using `Dog.count`, then print the name of the last dog made.\n\nExample: the names Rex, Fido, Bella prints:\n`Dogs made: 3`\n`Bella`",
    hints: ["Write `count = 0` at the top of the class, above `__init__`.", "Inside `__init__`, write `Dog.count = Dog.count + 1`. Keep the last object in a variable as you loop."],
    inputs: ["3\nRex\nFido\nBella", "1\nSpot", "5\na\nb\nc\nd\ne", "2\nMax\nMax"],
    solution: `class Dog:
    count = 0

    def __init__(self, name):
        self.name = name
        Dog.count = Dog.count + 1

n = int(input())
last = None
for i in range(n):
    last = Dog(input())
print("Dogs made: " + str(Dog.count))
print(last.name)`,
  },
  {
    key: "08", tier: 3, difficulty: 3, xp: 20, title: "Animals that speak",
    brief: "Inheritance lets a class (the child) reuse another class (the parent). A child can override a parent's method with its own version.\n\nWrite three classes:\n- `Animal`, with a constructor `__init__(self, name)` and a method `speak(self)` that returns `...`.\n- `Dog`, a child of `Animal`, whose `speak` returns `Woof`.\n- `Cat`, a child of `Animal`, whose `speak` returns `Meow`.\n\nInput a whole number N (at least 1). Then input N lines, each with a kind (`animal`, `dog` or `cat`) and a name, separated by a space.\n\nFor each line, make the right object. Then, for each object, print `<name> says <speak()>`.\n\nExample: the lines `dog Rex` and `cat Tom` print:\n`Rex says Woof`\n`Tom says Meow`",
    hints: ["`Dog` and `Cat` do not need their own constructor: write `class Dog(Animal):` and they inherit it.", "Collect the objects in a list, then loop and call `animal.speak()` on each. Python picks the right version for each object."],
    inputs: ["2\ndog Rex\ncat Tom", "1\nanimal Bob", "3\ncat Lily\ndog Max\nanimal Zed", "4\ndog A\ndog B\ncat C\ncat D"],
    solution: `class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):
        return "Woof"

class Cat(Animal):
    def speak(self):
        return "Meow"

n = int(input())
animals = []
for i in range(n):
    kind, name = input().split()
    if kind == "dog":
        animals.append(Dog(name))
    elif kind == "cat":
        animals.append(Cat(name))
    else:
        animals.append(Animal(name))
for animal in animals:
    print(animal.name + " says " + animal.speak())`,
  },
  {
    key: "09", tier: 3, difficulty: 3, xp: 20, title: "Shapes and polymorphism",
    brief: "Polymorphism means different objects can be used in the same way, each behaving in its own way.\n\nUse 3.14159 for pi. Write three classes:\n- `Shape`, with a method `area(self)` that returns 0.\n- `Circle`, a child of `Shape`, with a constructor taking `radius`. Its `area` returns `3.14159 * radius * radius`.\n- `Square`, a child of `Shape`, with a constructor taking `side`. Its `area` returns `side * side`.\n\nInput a whole number N (at least 1). Then input N lines, each `circle <number>` or `square <number>` (the number is a whole number).\n\nPrint the area of each shape, rounded to 2 decimal places, one per line, in the order entered.\n\nExample: `circle 2` prints `12.57` and `square 3` prints `9.00`.",
    hints: ["Make the right object for each line and add it to a list. Then call `shape.area()` on every item in the same loop.", "Print each area with `f\"{shape.area():.2f}\"` so a whole number such as 9 shows as `9.00`."],
    inputs: ["2\ncircle 2\nsquare 3", "1\nsquare 10", "3\ncircle 1\ncircle 5\nsquare 4", "2\nsquare 1\ncircle 3"],
    solution: `class Shape:
    def area(self):
        return 0

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14159 * self.radius * self.radius

class Square(Shape):
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side * self.side

n = int(input())
shapes = []
for i in range(n):
    kind, number = input().split()
    if kind == "circle":
        shapes.append(Circle(int(number)))
    else:
        shapes.append(Square(int(number)))
for shape in shapes:
    print(f"{shape.area():.2f}")`,
  },
  {
    key: "10", tier: 3, difficulty: 3, xp: 20, title: "Calling the parent with super()",
    brief: "A child class often needs to set up the attributes its parent already sets up. It does this by calling `super().__init__(...)`.\n\nWrite two classes:\n- `Vehicle`, with a constructor `__init__(self, brand, wheels)` and a method `describe(self)` that returns `<brand> has <wheels> wheels`.\n- `Car`, a child of `Vehicle`. Its constructor `__init__(self, brand, doors)` calls `super().__init__(brand, 4)` and also stores `doors`. Its `describe` returns the parent's description followed by ` and <doors> doors`.\n\nInput a brand, then a number of doors, one per line. Create a `Car` and print its `describe()`.\n\nExample: `Ford` and `5` prints `Ford has 4 wheels and 5 doors`.",
    hints: ["In `Car.__init__`, call `super().__init__(brand, 4)` first, then write `self.doors = doors`.", "In `Car.describe`, build on the parent: `return super().describe() + \" and \" + str(self.doors) + \" doors\"`."],
    inputs: ["Ford\n5", "Mini\n3", "Tesla\n4", "Fiat\n2"],
    solution: `class Vehicle:
    def __init__(self, brand, wheels):
        self.brand = brand
        self.wheels = wheels

    def describe(self):
        return self.brand + " has " + str(self.wheels) + " wheels"

class Car(Vehicle):
    def __init__(self, brand, doors):
        super().__init__(brand, 4)
        self.doors = doors

    def describe(self):
        return super().describe() + " and " + str(self.doors) + " doors"

brand = input()
doors = int(input())
print(Car(brand, doors).describe())`,
  },
  {
    key: "11", tier: 3, difficulty: 3, xp: 20, title: "A Stack class",
    brief: "A stack is last in, first out. Write a class `Stack` that keeps its items in a list stored in an attribute. It has these methods:\n- `push(self, item)` puts an item on top.\n- `pop(self)` removes and returns the top item.\n- `peek(self)` returns the top item without removing it.\n- `is_empty(self)` returns `True` if the stack has no items.\n\nInput a whole number N, then N commands, one per line. A command is `push <word>`, `pop` or `peek`.\n- `pop` prints the item it removed, or `Empty` if the stack is empty.\n- `peek` prints the top item, or `Empty` if the stack is empty.\n- `push` prints nothing.\n\nExample: the commands `push a`, `push b`, `pop`, `peek`, `pop`, `pop` print:\n`b`\n`a`\n`a`\n`Empty`",
    hints: ["Keep the items in `self.items = []`. Use `append` to push and `pop()` to remove the last item.", "Check `is_empty()` before you pop or peek, and print `Empty` instead when it is true."],
    inputs: ["6\npush a\npush b\npop\npeek\npop\npop", "3\npop\npush x\npeek", "4\npush 1\npush 2\npush 3\npop", "2\npeek\npop"],
    solution: `class Stack:
    def __init__(self):
        self.items = []

    def push(self, item):
        self.items.append(item)

    def pop(self):
        return self.items.pop()

    def peek(self):
        return self.items[-1]

    def is_empty(self):
        return len(self.items) == 0

stack = Stack()
n = int(input())
for i in range(n):
    parts = input().split()
    if parts[0] == "push":
        stack.push(parts[1])
    elif parts[0] == "pop":
        print("Empty" if stack.is_empty() else stack.pop())
    else:
        print("Empty" if stack.is_empty() else stack.peek())`,
  },
  {
    key: "12", tier: 3, difficulty: 3, xp: 20, title: "A Queue class",
    brief: "A queue is first in, first out. Write a class `Queue` that keeps its items in a list stored in an attribute. It has these methods:\n- `enqueue(self, item)` adds an item to the back.\n- `dequeue(self)` removes and returns the item at the front.\n- `size(self)` returns how many items are in the queue.\n\nInput a whole number N, then N commands, one per line. A command is `enqueue <word>`, `dequeue` or `size`.\n- `dequeue` prints the item it removed, or `Empty` if the queue is empty.\n- `size` prints the number of items.\n- `enqueue` prints nothing.\n\nExample: the commands `enqueue a`, `enqueue b`, `dequeue`, `size`, `dequeue`, `dequeue` print:\n`a`\n`1`\n`b`\n`Empty`",
    hints: ["Use `self.items.append(item)` to enqueue and `self.items.pop(0)` to dequeue (index 0 is the front).", "Check `size() == 0` before you dequeue, and print `Empty` instead when it is true."],
    inputs: ["6\nenqueue a\nenqueue b\ndequeue\nsize\ndequeue\ndequeue", "2\nsize\ndequeue", "4\nenqueue x\nenqueue y\nenqueue z\ndequeue", "3\nenqueue 1\nsize\nsize"],
    solution: `class Queue:
    def __init__(self):
        self.items = []

    def enqueue(self, item):
        self.items.append(item)

    def dequeue(self):
        return self.items.pop(0)

    def size(self):
        return len(self.items)

queue = Queue()
n = int(input())
for i in range(n):
    parts = input().split()
    if parts[0] == "enqueue":
        queue.enqueue(parts[1])
    elif parts[0] == "dequeue":
        print("Empty" if queue.size() == 0 else queue.dequeue())
    else:
        print(queue.size())`,
  },
  {
    key: "13", tier: 3, difficulty: 3, xp: 20, title: "Objects that hold other objects",
    brief: "Composition means one object holds other objects.\n\nWrite two classes:\n- `Book`, with a constructor `__init__(self, title)` that stores the title.\n- `Library`, whose constructor creates an empty list of books. It has a method `add_book(self, title)` that makes a `Book` and adds it to the list, and a method `titles(self)` that returns the titles of its books in alphabetical order.\n\nInput a whole number N (at least 1), then N titles, one per line. Add each title to one `Library`.\n\nPrint `Books: <N>`, then each title in alphabetical order, one per line.\n\nExample: the titles Holes, Dune, Emma prints:\n`Books: 3`\n`Dune`\n`Emma`\n`Holes`",
    hints: ["`Library` keeps `self.books = []`. In `add_book`, append `Book(title)` to it.", "In `titles`, build a list of `book.title` for each book, then return `sorted(...)` of it."],
    inputs: ["3\nHoles\nDune\nEmma", "1\nMatilda", "4\nb\na\nd\nc", "2\nZoo\nApe"],
    solution: `class Book:
    def __init__(self, title):
        self.title = title

class Library:
    def __init__(self):
        self.books = []

    def add_book(self, title):
        self.books.append(Book(title))

    def titles(self):
        return sorted([book.title for book in self.books])

library = Library()
n = int(input())
for i in range(n):
    library.add_book(input())
print("Books: " + str(n))
for title in library.titles():
    print(title)`,
  },
  {
    key: "14", tier: 4, difficulty: 4, xp: 30, title: "Comparing points",
    brief: "Write a class `Point` with a constructor `__init__(self, x, y)`.\n\nGive it two more methods:\n- `__eq__(self, other)` returns `True` when both points have the same `x` and the same `y`. Python uses this when you write `a == b`.\n- `distance_to(self, other)` returns the straight-line distance between the two points, using `math.sqrt((x2 - x1)**2 + (y2 - y1)**2)`.\n\nInput the first point as `x y` on one line, then the second point as `x y` on the next line (whole numbers). Create two `Point` objects.\n\nIf they are equal, print `Same point`. Otherwise print `Distance: <d>`, with `d` rounded to 2 decimal places.\n\nExample: `0 0` and `3 4` prints `Distance: 5.00`.",
    hints: ["Start the program with `import math`. Use `x1, y1 = [int(v) for v in input().split()]` to read a point.", "Test equality with `if a == b:`. That calls your `__eq__` method. Print the distance with `f\"{d:.2f}\"`."],
    inputs: ["0 0\n3 4", "2 5\n2 5", "1 1\n2 2", "-3 -4\n0 0", "10 0\n10 7"],
    solution: `import math

class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, other):
        return self.x == other.x and self.y == other.y

    def distance_to(self, other):
        return math.sqrt((other.x - self.x) ** 2 + (other.y - self.y) ** 2)

x1, y1 = [int(v) for v in input().split()]
x2, y2 = [int(v) for v in input().split()]
a = Point(x1, y1)
b = Point(x2, y2)
if a == b:
    print("Same point")
else:
    print(f"Distance: {a.distance_to(b):.2f}")`,
  },
  {
    key: "15", tier: 4, difficulty: 4, xp: 30, title: "Employees and managers",
    brief: "Write two classes:\n- `Employee`, with a constructor `__init__(self, name, salary)` and a method `pay(self)` that returns the salary.\n- `Manager`, a child of `Employee`. Its constructor `__init__(self, name, salary, bonus)` calls the parent constructor and stores `bonus`. Its `pay` returns the salary plus the bonus.\n\nInput a whole number N (at least 1). Then input N lines. Each is either `employee <name> <salary>` or `manager <name> <salary> <bonus>` (salary and bonus are whole numbers).\n\nFor each person, print `<name>: <pay>` using their `pay()` method. After all of them, print `Total: <sum of all pay>`.\n\nExample: `employee Ann 2000` and `manager Bob 3000 500` prints:\n`Ann: 2000`\n`Bob: 3500`\n`Total: 5500`",
    hints: ["Put every object into one list. The same loop can call `person.pay()` on an `Employee` or a `Manager`.", "In `Manager.__init__`, call `super().__init__(name, salary)` and then set `self.bonus = bonus`. Override `pay` with `return super().pay() + self.bonus`."],
    inputs: ["2\nemployee Ann 2000\nmanager Bob 3000 500", "1\nemployee Cy 1500", "3\nmanager Di 4000 1000\nemployee Ed 2500\nemployee Flo 2500", "2\nmanager Gus 100 0\nmanager Hal 200 50"],
    solution: `class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def pay(self):
        return self.salary

class Manager(Employee):
    def __init__(self, name, salary, bonus):
        super().__init__(name, salary)
        self.bonus = bonus

    def pay(self):
        return super().pay() + self.bonus

n = int(input())
people = []
for i in range(n):
    parts = input().split()
    if parts[0] == "employee":
        people.append(Employee(parts[1], int(parts[2])))
    else:
        people.append(Manager(parts[1], int(parts[2]), int(parts[3])))
total = 0
for person in people:
    print(person.name + ": " + str(person.pay()))
    total = total + person.pay()
print("Total: " + str(total))`,
  },
  {
    key: "16", tier: 4, difficulty: 4, xp: 30, title: "Class methods and static methods",
    brief: "A `@staticmethod` does not use the object or the class. A `@classmethod` receives the class itself (`cls`), so it can use class attributes.\n\nWrite a class `Ticket`:\n- A class attribute `next_id` that starts at 1.\n- A static method `is_valid_owner(name)` that returns `True` if `name` is not empty and contains only letters.\n- A class method `create(cls, owner)` that makes a `Ticket` with the current `next_id`, then adds 1 to `Ticket.next_id`, and returns the new ticket.\n- The constructor `__init__(self, ticket_id, owner)` stores both values.\n\nInput a whole number N, then N names, one per line. For each name: if it is valid, create a ticket with `Ticket.create(name)` and print `Ticket <id> for <name>`. If it is not valid, print `Invalid owner` and do not use up an id.\n\nExample: the names Ann, B2, Cy print:\n`Ticket 1 for Ann`\n`Invalid owner`\n`Ticket 2 for Cy`",
    hints: ["`name.isalpha()` is `True` only when the text is not empty and every character is a letter.", "In the class method, build the object with `cls(Ticket.next_id, owner)` before you increase `Ticket.next_id`."],
    inputs: ["3\nAnn\nB2\nCy", "1\nZed", "4\n\nAnn\nBo\nx y", "2\nQ1\nR2"],
    solution: `class Ticket:
    next_id = 1

    def __init__(self, ticket_id, owner):
        self.ticket_id = ticket_id
        self.owner = owner

    @staticmethod
    def is_valid_owner(name):
        return name.isalpha()

    @classmethod
    def create(cls, owner):
        ticket = cls(Ticket.next_id, owner)
        Ticket.next_id = Ticket.next_id + 1
        return ticket

n = int(input())
for i in range(n):
    name = input()
    if Ticket.is_valid_owner(name):
        ticket = Ticket.create(name)
        print("Ticket " + str(ticket.ticket_id) + " for " + ticket.owner)
    else:
        print("Invalid owner")`,
  },
  {
    key: "s1", tier: 4, difficulty: 5, xp: 40, stretch: true, title: "Adding vectors with operators",
    brief: "Python lets a class define what `+` and `*` mean for its objects, using the special methods `__add__` and `__mul__`. This is called operator overloading.\n\nWrite a class `Vector` with a constructor `__init__(self, x, y)`, and these methods:\n- `__add__(self, other)` returns a new `Vector` that adds the two vectors.\n- `__mul__(self, k)` returns a new `Vector` with both parts multiplied by the whole number `k`.\n- `__str__(self)` returns `(<x>, <y>)`.\n\nInput the first vector as `x y`, then the second vector as `x y`, then a whole number `k`. Print the sum of the two vectors, then the first vector multiplied by `k`. Use `+` and `*` in your program, not method names.\n\nExample: `1 2`, `3 4` and `2` prints:\n`(4, 6)`\n`(2, 4)`",
    hints: ["`__add__` should end with `return Vector(self.x + other.x, self.y + other.y)`.", "Python turns `a + b` into `a.__add__(b)`, and `a * 3` into `a.__mul__(3)`. Print the results directly, as `__str__` formats them."],
    inputs: ["1 2\n3 4\n2", "0 0\n5 5\n3", "-1 4\n2 -6\n0", "10 20\n1 1\n1"],
    solution: `class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __mul__(self, k):
        return Vector(self.x * k, self.y * k)

    def __str__(self):
        return "(" + str(self.x) + ", " + str(self.y) + ")"

x1, y1 = [int(v) for v in input().split()]
x2, y2 = [int(v) for v in input().split()]
k = int(input())
a = Vector(x1, y1)
b = Vector(x2, y2)
print(a + b)
print(a * k)`,
  },
  {
    key: "s2", tier: 4, difficulty: 5, xp: 40, stretch: true, title: "Sorting your own objects",
    brief: "To sort objects with `sorted()`, a class needs a `__lt__(self, other)` method. It returns `True` when `self` should come before `other`.\n\nWrite a class `Task` with a constructor `__init__(self, priority, name)`. Define `__lt__` so a task with a smaller `priority` comes first. If two tasks have the same priority, the one whose `name` comes first alphabetically comes first.\n\nInput a whole number N (at least 1), then N lines, each `<priority> <name>` (the priority is a whole number and the name is one word).\n\nPrint the names in sorted order, one per line, using `sorted()` on a list of `Task` objects.\n\nExample: `2 write`, `1 plan`, `2 test` prints:\n`plan`\n`test`\n`write`",
    hints: ["Compare tuples: `return (self.priority, self.name) < (other.priority, other.name)` does exactly what is needed.", "Build a list of `Task` objects, call `sorted(tasks)`, then print `task.name` for each one."],
    inputs: ["3\n2 write\n1 plan\n2 test", "1\n5 only", "4\n3 c\n3 a\n3 b\n1 z", "2\n10 x\n9 y"],
    solution: `class Task:
    def __init__(self, priority, name):
        self.priority = priority
        self.name = name

    def __lt__(self, other):
        return (self.priority, self.name) < (other.priority, other.name)

n = int(input())
tasks = []
for i in range(n):
    priority, name = input().split()
    tasks.append(Task(int(priority), name))
for task in sorted(tasks):
    print(task.name)`,
  },
  {
    key: "s3", tier: 4, difficulty: 5, xp: 40, stretch: true, title: "A safe inventory",
    brief: "Write a class `Inventory` that keeps its stock in a private dictionary `__stock` (item name to quantity). It has these methods:\n- `add(self, item, quantity)` adds to the stock of that item.\n- `remove(self, item, quantity)` takes stock away. If there is not enough of that item, it raises `ValueError(\"Not enough \" + item)` and changes nothing.\n- `report(self)` returns a list of `<item>: <quantity>` texts, in alphabetical order of item, leaving out any item with a quantity of 0.\n\nInput a whole number N, then N commands, one per line: `add <item> <quantity>` or `remove <item> <quantity>`. Use `try` and `except` in your main program: if `remove` raises an error, print its message.\n\nAfter all commands, print each line of the report.\n\nExample: `add pen 5`, `remove pen 8`, `remove pen 5`, `add cup 2` prints:\n`Not enough pen`\n`cup: 2`",
    hints: ["Use `self.__stock.get(item, 0)` to read a quantity that may not exist yet.", "In `remove`, check the quantity first and `raise ValueError(...)` before changing anything. In the main program, catch it with `except ValueError as error:` and print `error`."],
    inputs: ["4\nadd pen 5\nremove pen 8\nremove pen 5\nadd cup 2", "2\nadd ink 3\nadd ink 4", "1\nremove cap 1", "5\nadd b 1\nadd a 2\nremove a 1\nremove b 1\nadd c 9"],
    solution: `class Inventory:
    def __init__(self):
        self.__stock = {}

    def add(self, item, quantity):
        self.__stock[item] = self.__stock.get(item, 0) + quantity

    def remove(self, item, quantity):
        if self.__stock.get(item, 0) < quantity:
            raise ValueError("Not enough " + item)
        self.__stock[item] = self.__stock[item] - quantity

    def report(self):
        lines = []
        for item in sorted(self.__stock):
            if self.__stock[item] > 0:
                lines.append(item + ": " + str(self.__stock[item]))
        return lines

inventory = Inventory()
n = int(input())
for i in range(n):
    parts = input().split()
    try:
        if parts[0] == "add":
            inventory.add(parts[1], int(parts[2]))
        else:
            inventory.remove(parts[1], int(parts[2]))
    except ValueError as error:
        print(error)
for line in inventory.report():
    print(line)`,
  },
];
