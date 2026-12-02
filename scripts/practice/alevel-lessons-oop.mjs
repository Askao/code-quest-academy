// A level "Object-oriented": 4 lessons with notes, a worked example, a quick check and lesson tasks.
// Build: TRACK=alevel node scripts/practice/build-lessons.mjs oop scripts/practice/alevel-lessons-oop.mjs [--write]
export const lessons = [
  {
    title: "Classes and objects",
    summary: "A class is a blueprint. Objects made from it hold their own data and have methods.",
    notes: `In **object-oriented programming** (OOP), a program is built from **objects** that combine **data** and the **code** that works on it.

- a **class** is a blueprint: it says what data an object holds and what it can do
- an **object** (or **instance**) is one thing made from the class
- an **attribute** is a piece of data belonging to an object
- a **method** is a subprogram that belongs to a class
- the **constructor** is the method that runs when an object is made. In Python it is called \`__init__\`

\`\`\`python
class Student:
    def __init__(self, name, mark):
        self.name = name        # attribute
        self.mark = mark        # attribute

    def grade(self):            # method
        if self.mark >= 70:
            return "Merit"
        return "Pass"

ada = Student("Ada", 72)        # make an object
print(ada.name)                 # Ada
print(ada.grade())              # Merit
\`\`\`

---

**\`self\`** means "the object this method is working on". Python passes it in automatically, so you write \`ada.grade()\` but the method is defined with \`def grade(self)\`.

Every object has its **own copy** of its attributes. Changing \`ada.mark\` does not change another student's mark.

---

**Printing an object.** If you \`print(ada)\` you get an unhelpful memory address. Define a \`__str__\` method that returns text, and \`print\` will use it:

\`\`\`python
def __str__(self):
    return self.name + ": " + str(self.mark)
\`\`\`

In an exam, name the parts correctly: the class, the object, the attributes, the methods and the constructor.`,
    worked_example: `class Student:
    def __init__(self, name, mark):
        self.name = name
        self.mark = mark

    def grade(self):
        if self.mark >= 70:
            return "Merit"
        return "Pass"

name = input()
mark = int(input())
student = Student(name, mark)
print(student.name + " got " + str(student.mark))
print("Grade: " + student.grade())`,
    worked_example_note: "`Student(name, mark)` creates an object and runs `__init__`. Then `student.grade()` runs the method on that object, using its own `mark`.",
    worked_example_demo_input: ["Ada", "72"],
  },
  {
    title: "Encapsulation",
    summary: "Keeping an object's data private and changing it only through methods.",
    notes: `**Encapsulation** means bundling an object's data with the methods that use it, and **hiding** the data so that other code can only reach it through those methods.

In Python, an attribute whose name starts with two underscores is **private** to its class:

\`\`\`python
class Account:
    def __init__(self, balance):
        self.__balance = balance      # private

    def get_balance(self):            # getter
        return self.__balance

    def deposit(self, amount):
        if amount > 0:
            self.__balance = self.__balance + amount

    def withdraw(self, amount):
        if 0 < amount <= self.__balance:
            self.__balance = self.__balance - amount
            return True
        return False
\`\`\`

Code outside the class cannot read or change \`__balance\` directly. It has to call \`deposit\` or \`withdraw\`.

---

**Why do it?**

- the methods can **validate** every change, so the data is never put into an invalid state (no negative deposits, no overdrawing)
- the class can change how it stores the data without breaking code that uses it
- it is easier to find where a bug came from, because only the class's own methods can change the data

A method that returns an attribute is a **getter**. A method that changes it is a **setter** (or a mutator). A setter is the right place for validation.

---

**Note.** Python does not make private attributes completely unreachable. It renames them so they are hard to reach by accident. The idea of encapsulation is what matters: other code should use the methods.`,
    worked_example: `class Account:
    def __init__(self, balance):
        self.__balance = balance

    def get_balance(self):
        return self.__balance

    def deposit(self, amount):
        if amount > 0:
            self.__balance = self.__balance + amount

    def withdraw(self, amount):
        if 0 < amount <= self.__balance:
            self.__balance = self.__balance - amount
            return True
        return False

start = int(input())
amount = int(input())
account = Account(start)
account.deposit(amount)
print("After deposit: " + str(account.get_balance()))
if account.withdraw(500):
    print("Withdrew 500")
else:
    print("Not enough money for 500")
print("Balance: " + str(account.get_balance()))`,
    worked_example_note: "The balance is only changed inside `deposit` and `withdraw`, which check the amount first. The main program never touches `__balance` itself.",
    worked_example_demo_input: ["100", "50"],
  },
  {
    title: "Inheritance",
    summary: "A child class reuses a parent class and can change or add to it.",
    notes: `**Inheritance** lets a new class (the **child**, or subclass) take on the attributes and methods of an existing class (the **parent**, or superclass). It is an **is-a** relationship: a Dog *is an* Animal.

\`\`\`python
class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

class Dog(Animal):                 # Dog inherits from Animal
    def speak(self):               # overriding
        return "Woof"

class Cat(Animal):
    def speak(self):
        return "Meow"

rex = Dog("Rex")
print(rex.name)                    # inherited attribute: Rex
print(rex.speak())                 # Woof
\`\`\`

\`Dog\` and \`Cat\` have no \`__init__\` of their own, so they use \`Animal\`'s.

---

**Overriding** means a child class gives its own version of a method it inherited. The child's version is used for objects of the child.

**\`super()\`** lets a child class use its parent's code. This is how a child adds new attributes without repeating the parent's set-up:

\`\`\`python
class Puppy(Dog):
    def __init__(self, name, age):
        super().__init__(name)     # the parent sets up name
        self.age = age             # new attribute only a Puppy has
\`\`\`

---

**Why use it?**

- **reuse**: shared code is written once, in the parent
- **less repetition**, so fewer places for mistakes
- a change to the parent is passed to every child

A class diagram shows this with an arrow from the child up to the parent.`,
    worked_example: `class Animal:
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

kind = input()
name = input()
if kind == "dog":
    pet = Dog(name)
elif kind == "cat":
    pet = Cat(name)
else:
    pet = Animal(name)
print(pet.name + " says " + pet.speak())`,
    worked_example_note: "All three classes share `name` from `Animal`. `speak` is overridden in `Dog` and `Cat`, so the same call gives a different answer for each kind of object.",
    worked_example_demo_input: ["dog", "Rex"],
  },
  {
    title: "Polymorphism and composition",
    summary: "Different objects answering the same method call, and objects that contain other objects.",
    notes: `**Polymorphism** means "many forms": objects of **different classes** can respond to the **same method call**, each in its own way. The code that calls the method does not need to know which class the object is.

\`\`\`python
class Shape:
    def area(self):
        raise NotImplementedError      # an abstract method

class Square(Shape):
    def __init__(self, side):
        self.side = side
    def area(self):
        return self.side * self.side

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius
    def area(self):
        return 3.14159 * self.radius * self.radius

for shape in [Square(3), Circle(2)]:
    print(shape.area())                # the right area() runs each time
\`\`\`

\`Shape.area\` raises \`NotImplementedError\`. It is an **abstract method**: it says every shape must have an \`area\`, and each child class **must provide its own version**.

---

**Composition** is when an object is made of other objects. It is a **has-a** relationship: a Car *has an* Engine.

\`\`\`python
class Engine:
    def __init__(self, litres):
        self.litres = litres

class Car:
    def __init__(self, brand, litres):
        self.brand = brand
        self.engine = Engine(litres)   # a Car has an Engine
\`\`\`

---

**Inheritance or composition?** Ask the question in words:

- "A dog **is an** animal": use inheritance
- "A car **has an** engine": use composition

Do not use inheritance just to reuse code. If the "is-a" sentence is wrong, use composition.`,
    worked_example: `class Shape:
    def area(self):
        raise NotImplementedError

class Square(Shape):
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side * self.side

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14159 * self.radius * self.radius

shapes = [Square(3), Circle(2), Square(5)]
for shape in shapes:
    print(round(shape.area(), 2))`,
    worked_example_note: "The loop calls `area()` on each object without checking its class. Each object runs its own version. That is polymorphism.",
  },
];

export const quiz = [
  // Lesson 1
  {
    lesson: 1, question: "What is the difference between a class and an object?",
    options: ["A class is a blueprint; an object is one instance made from it", "A class is one instance; an object is the blueprint", "They mean the same thing", "An object is a kind of class attribute"],
    answer: "A class is a blueprint; an object is one instance made from it",
    explanation: "You write one class and can make many objects from it. Each object has its own attribute values.",
  },
  {
    lesson: 1, question: "What does `self` refer to inside a method?",
    options: ["The object the method was called on", "The class itself", "The parent class", "A global variable"],
    answer: "The object the method was called on",
    explanation: "For `ada.grade()`, `self` is `ada`, so `self.mark` is Ada's mark.",
  },
  {
    lesson: 1, question: "What is the job of the constructor (`__init__`)?",
    options: ["It runs when an object is created and sets up its attributes", "It deletes an object", "It prints the object", "It makes the class private"],
    answer: "It runs when an object is created and sets up its attributes",
    explanation: "Calling `Student(\"Ada\", 72)` runs `__init__`, which stores the name and the mark.",
  },
  // Lesson 2
  {
    lesson: 2, question: "What is encapsulation?",
    options: ["Bundling data with the methods that use it, and hiding the data from outside code", "Making one class from another", "Using the same method name in different classes", "Printing an object"],
    answer: "Bundling data with the methods that use it, and hiding the data from outside code",
    explanation: "Other code has to go through the class's methods, so the class controls how its data changes.",
  },
  {
    lesson: 2, question: "Why use a setter method rather than changing an attribute directly?",
    options: ["The setter can check that the new value is valid", "Setters run faster", "Attributes cannot be changed otherwise", "It makes the attribute public"],
    answer: "The setter can check that the new value is valid",
    explanation: "Validation in one place stops the object ever holding an invalid value.",
  },
  {
    lesson: 2, question: "In Python, which attribute name is treated as private to its class?",
    options: ["__balance", "balance", "Balance", "balance_"],
    answer: "__balance",
    explanation: "Two leading underscores mark an attribute as private. Python renames it so that outside code cannot reach it by accident.",
  },
  // Lesson 3
  {
    lesson: 3, question: "What does a child class inherit from its parent class?",
    options: ["Its attributes and methods", "Only its private data", "Nothing", "Only the name of its constructor"],
    answer: "Its attributes and methods",
    explanation: "The child can use everything the parent defines, and can add to it or override it.",
  },
  {
    lesson: 3, question: "What is method overriding?",
    options: ["A child class provides its own version of a method it inherited", "Deleting a method from the parent", "Calling a method twice", "Making a method private"],
    answer: "A child class provides its own version of a method it inherited",
    explanation: "When the method is called on an object of the child, the child's version runs.",
  },
  {
    lesson: 3, question: "What does `super().__init__(name)` do in a child class constructor?",
    options: ["Runs the parent's constructor so its attributes are set up", "Deletes the parent class", "Creates a second child object", "Makes the child private"],
    answer: "Runs the parent's constructor so its attributes are set up",
    explanation: "The child does not have to repeat the parent's set-up code. It calls it, then adds its own attributes.",
  },
  // Lesson 4
  {
    lesson: 4, question: "What is polymorphism?",
    options: ["Objects of different classes responding to the same method call in their own way", "A class with many attributes", "Hiding an object's data", "Making a copy of an object"],
    answer: "Objects of different classes responding to the same method call in their own way",
    explanation: "The calling code does not need to know the class. It just calls the method.",
  },
  {
    lesson: 4, question: "A Car object that holds an Engine object as one of its attributes is an example of:",
    options: ["Composition (a has-a relationship)", "Inheritance (an is-a relationship)", "Overriding", "Encapsulation only"],
    answer: "Composition (a has-a relationship)",
    explanation: "A car has an engine. It is not a kind of engine, so inheritance would be wrong.",
  },
  {
    lesson: 4, question: "Why might a parent class method raise `NotImplementedError`?",
    options: ["To force each child class to provide its own version", "To stop the program running", "To make the method private", "To make the code faster"],
    answer: "To force each child class to provide its own version",
    explanation: "It marks the method as abstract. Calling it on an object whose class has not overridden it is an error.",
  },
];

export const tasks = [
  // ---------------------------------------------------------------- Lesson 1
  {
    lesson: 1, key: "01", tier: 1, difficulty: 1, xp: 10, title: "A Phone class",
    brief: "Write a class `Phone`. Its constructor `__init__(self, brand, battery)` stores both values as attributes. It has a method `describe(self)` that returns `<brand> phone, battery <battery>%`.\n\nInput a brand, then a battery level (a whole number), one per line. Create a `Phone` and print its `describe()`.\n\nExample: `Nova` and `80` prints `Nova phone, battery 80%`.",
    hints: ["Store the values with `self.brand = brand` and `self.battery = battery`.", "`describe` builds the text from the attributes: `self.brand + \" phone, battery \" + str(self.battery) + \"%\"`."],
    inputs: ["Nova\n80", "Zed\n5", "Pixel\n100", "Orbit\n0"],
    solution: `class Phone:
    def __init__(self, brand, battery):
        self.brand = brand
        self.battery = battery

    def describe(self):
        return self.brand + " phone, battery " + str(self.battery) + "%"

brand = input()
battery = int(input())
print(Phone(brand, battery).describe())`,
  },
  {
    lesson: 1, key: "02", tier: 2, difficulty: 2, xp: 15, title: "Charge the phone",
    brief: "Use a class `Phone` with attributes `brand` and `battery` (a whole number from 0 to 100). Add a method `charge(self, amount)` that adds `amount` to the battery, but the battery can never go above 100.\n\nInput a brand, the starting battery, and an amount to charge (all whole numbers except the brand), one per line. Create the `Phone`, charge it, and print `Battery: <battery>`.\n\nExample: a battery of `80` charged by `15` prints `Battery: 95`. Charged by `30` it prints `Battery: 100`.",
    hints: ["In `charge`, add the amount, then check `if self.battery > 100:` and set it to 100.", "Or use `min`: `self.battery = min(100, self.battery + amount)`."],
    inputs: ["Nova\n80\n15", "Zed\n5\n30", "Pixel\n100\n1", "Orbit\n0\n100", "Nova\n60\n39"],
    solution: `class Phone:
    def __init__(self, brand, battery):
        self.brand = brand
        self.battery = battery

    def charge(self, amount):
        self.battery = min(100, self.battery + amount)

brand = input()
battery = int(input())
amount = int(input())
phone = Phone(brand, battery)
phone.charge(amount)
print("Battery: " + str(phone.battery))`,
  },
  {
    lesson: 1, key: "03", tier: 3, difficulty: 3, xp: 20, title: "The longest book",
    brief: "Write a class `Book` with a constructor `__init__(self, title, pages)`.\n\nInput a whole number N (at least 1). Then input N lines, each `<title> <pages>` (the title is one word, the pages a whole number). Make one `Book` object for each line and keep them in a list.\n\nFind the book with the most pages. If two books have the same number of pages, choose the one entered first. Print `Longest: ` followed by its title.\n\nExample: `Dune 600`, `Emma 400`, `Holes 600` prints `Longest: Dune`.",
    hints: ["Split each line with `parts = line.split()`. The pages are `int(parts[1])`.", "Start with `longest = books[0]` and replace it only when a book has strictly more pages."],
    inputs: ["3\nDune 600\nEmma 400\nHoles 600", "1\nMatilda 240", "4\na 10\nb 20\nc 30\nd 25", "2\nx 5\ny 9"],
    solution: `class Book:
    def __init__(self, title, pages):
        self.title = title
        self.pages = pages

n = int(input())
books = []
for i in range(n):
    parts = input().split()
    books.append(Book(parts[0], int(parts[1])))
longest = books[0]
for book in books:
    if book.pages > longest.pages:
        longest = book
print("Longest: " + longest.title)`,
  },
  {
    lesson: 1, key: "stretch", tier: 4, difficulty: 5, xp: 40, title: "Playing cards",
    brief: "Write a class `Card` with a constructor `__init__(self, rank, suit)` (both text). Give it:\n- a method `value(self)` that returns the card's points: a rank of `2` to `10` is worth that number, `J`, `Q` and `K` are worth 10, and `A` is worth 11\n- a method `__str__(self)` that returns `<rank> of <suit>`\n\nInput a whole number N (at least 1), then N lines, each `<rank> <suit>`. Make a `Card` for each.\n\nPrint each card using `print(card)`, in the order entered. Then print `Total: ` followed by the total points of all the cards.\n\nExample: `A Hearts` and `7 Spades` prints:\n`A of Hearts`\n`7 of Spades`\n`Total: 18`",
    hints: ["In `value`, check the face cards first: `if self.rank in (\"J\", \"Q\", \"K\"): return 10`, then `\"A\"`, then use `int(self.rank)`.", "Keep the cards in a list. Loop to print them, then loop again (or add as you go) for the total."],
    inputs: ["2\nA Hearts\n7 Spades", "1\nK Clubs", "3\n10 Diamonds\nQ Hearts\n2 Clubs", "4\n5 Spades\n5 Hearts\nJ Spades\nA Clubs"],
    solution: `class Card:
    def __init__(self, rank, suit):
        self.rank = rank
        self.suit = suit

    def value(self):
        if self.rank in ("J", "Q", "K"):
            return 10
        if self.rank == "A":
            return 11
        return int(self.rank)

    def __str__(self):
        return self.rank + " of " + self.suit

n = int(input())
cards = []
for i in range(n):
    rank, suit = input().split()
    cards.append(Card(rank, suit))
total = 0
for card in cards:
    print(card)
    total = total + card.value()
print("Total: " + str(total))`,
  },
  // ---------------------------------------------------------------- Lesson 2
  {
    lesson: 2, key: "01", tier: 1, difficulty: 2, xp: 15, title: "A private score",
    brief: "Write a class `Player` with a private attribute `__score` that starts at 0. It has two methods:\n- `add_points(self, points)` adds `points` to the score, but only if `points` is more than 0. Otherwise it prints `Points must be positive` and changes nothing.\n- `get_score(self)` returns the score.\n\nInput a whole number N (at least 1), then N amounts (whole numbers), one per line. Call `add_points` for each. At the end print `Score: <score>`.\n\nExample: the amounts `5`, `-2`, `10` prints:\n`Points must be positive`\n`Score: 15`",
    hints: ["Inside the class, use `self.__score`. In the main program, only use the two methods.", "In `add_points`, check `if points > 0:` and add. Put the `else` branch's `print` inside the method too."],
    inputs: ["3\n5\n-2\n10", "1\n7", "2\n0\n0", "4\n1\n2\n3\n4", "2\n-5\n20"],
    solution: `class Player:
    def __init__(self):
        self.__score = 0

    def add_points(self, points):
        if points > 0:
            self.__score = self.__score + points
        else:
            print("Points must be positive")

    def get_score(self):
        return self.__score

player = Player()
n = int(input())
for i in range(n):
    player.add_points(int(input()))
print("Score: " + str(player.get_score()))`,
  },
  {
    lesson: 2, key: "02", tier: 2, difficulty: 3, xp: 20, title: "A safe thermostat",
    brief: "Write a class `Thermostat` with a private attribute `__target`, which starts at 20. It has two methods:\n- `set_target(self, value)` changes the target only if `value` is from 10 to 30 (including 10 and 30). Otherwise it prints `Target must be 10 to 30` and keeps the old target.\n- `get_target(self)` returns the target.\n\nInput a whole number N (at least 1), then N values (whole numbers), one per line. Call `set_target` for each. At the end print `Target: <target>`.\n\nExample: the values `25`, `5`, `18` prints:\n`Target must be 10 to 30`\n`Target: 18`",
    hints: ["The validation goes inside `set_target`, so that nothing outside the class can set an invalid value.", "`if 10 <= value <= 30:` set `self.__target = value`, `else:` print the message."],
    inputs: ["3\n25\n5\n18", "1\n30", "2\n31\n9", "4\n10\n11\n12\n13", "2\n0\n100"],
    solution: `class Thermostat:
    def __init__(self):
        self.__target = 20

    def set_target(self, value):
        if 10 <= value <= 30:
            self.__target = value
        else:
            print("Target must be 10 to 30")

    def get_target(self):
        return self.__target

thermostat = Thermostat()
n = int(input())
for i in range(n):
    thermostat.set_target(int(input()))
print("Target: " + str(thermostat.get_target()))`,
  },
  {
    lesson: 2, key: "03", tier: 3, difficulty: 3, xp: 20, title: "A locker with a code",
    brief: "Write a class `Locker`. Its constructor `__init__(self, code)` stores the code in a private attribute `__code`, and sets up a private empty list `__items`. It has two methods:\n- `add(self, code, item)` adds the item only if `code` matches. Otherwise it prints `Wrong code`.\n- `count(self)` returns how many items are inside.\n\nInput the locker's code. Then input a whole number N, then N lines, each `<code> <item>`. Call `add` for each line. At the end print `Items: <count>`.\n\nExample: the code `42` with the lines `42 book`, `7 pen`, `42 lamp` prints:\n`Wrong code`\n`Items: 2`",
    hints: ["Split each line with `parts = line.split()`. The code is `parts[0]` and the item is `parts[1]`.", "The code is stored as text, so compare text with text: `if code == self.__code:`."],
    inputs: ["42\n3\n42 book\n7 pen\n42 lamp", "abc\n1\nabc cup", "9\n2\n1 x\n2 y", "000\n4\n000 a\n000 b\n000 c\n111 d"],
    solution: `class Locker:
    def __init__(self, code):
        self.__code = code
        self.__items = []

    def add(self, code, item):
        if code == self.__code:
            self.__items.append(item)
        else:
            print("Wrong code")

    def count(self):
        return len(self.__items)

locker = Locker(input())
n = int(input())
for i in range(n):
    parts = input().split()
    locker.add(parts[0], parts[1])
print("Items: " + str(locker.count()))`,
  },
  {
    lesson: 2, key: "stretch", tier: 4, difficulty: 5, xp: 40, title: "An account with a history",
    brief: "Write a class `Account` with a private balance `__balance` (starting at 0) and a private list `__history`. It has these methods:\n- `deposit(self, amount)` adds to the balance and records the text `deposit <amount>` in the history.\n- `withdraw(self, amount)` takes `amount` off the balance and records `withdraw <amount>`, but only if there is enough money. Otherwise it records `refused <amount>` and changes nothing.\n- `get_balance(self)` returns the balance.\n- `statement(self)` returns a copy of the history list.\n\nInput a whole number N, then N commands, one per line: `deposit <amount>` or `withdraw <amount>`.\n\nAfter the commands, print each history entry on its own line, then `Balance: <balance>`.\n\nExample: `deposit 50`, `withdraw 80`, `withdraw 20` prints:\n`deposit 50`\n`refused 80`\n`withdraw 20`\n`Balance: 30`",
    hints: ["Return a copy of the history so outside code cannot change it: `return list(self.__history)`.", "In `withdraw`, decide first: `if amount <= self.__balance:` take the money and record `withdraw`, `else:` record `refused`."],
    inputs: ["3\ndeposit 50\nwithdraw 80\nwithdraw 20", "1\ndeposit 10", "2\nwithdraw 5\nwithdraw 5", "4\ndeposit 100\nwithdraw 30\ndeposit 5\nwithdraw 75"],
    solution: `class Account:
    def __init__(self):
        self.__balance = 0
        self.__history = []

    def deposit(self, amount):
        self.__balance = self.__balance + amount
        self.__history.append("deposit " + str(amount))

    def withdraw(self, amount):
        if amount <= self.__balance:
            self.__balance = self.__balance - amount
            self.__history.append("withdraw " + str(amount))
        else:
            self.__history.append("refused " + str(amount))

    def get_balance(self):
        return self.__balance

    def statement(self):
        return list(self.__history)

account = Account()
n = int(input())
for i in range(n):
    parts = input().split()
    if parts[0] == "deposit":
        account.deposit(int(parts[1]))
    else:
        account.withdraw(int(parts[1]))
for entry in account.statement():
    print(entry)
print("Balance: " + str(account.get_balance()))`,
  },
  // ---------------------------------------------------------------- Lesson 3
  {
    lesson: 3, key: "01", tier: 1, difficulty: 1, xp: 10, title: "Vehicles and bikes",
    brief: "Write a class `Vehicle` with a constructor `__init__(self, brand)` and a method `describe(self)` that returns `<brand> vehicle`.\n\nWrite a class `Bike`, a child of `Vehicle`, that overrides `describe` so it returns `<brand> bike`.\n\nInput a whole number N (at least 1). Then input N lines, each `vehicle <brand>` or `bike <brand>`. Make the right object for each, and print its `describe()`.\n\nExample: `vehicle Ford` and `bike Trek` prints:\n`Ford vehicle`\n`Trek bike`",
    hints: ["`class Bike(Vehicle):` gives `Bike` the constructor for free. You only need to write `describe` again.", "Make the objects with an `if`, then call `.describe()` on each. The right version runs for each class."],
    inputs: ["2\nvehicle Ford\nbike Trek", "1\nbike Giant", "3\nvehicle A\nvehicle B\nbike C", "2\nbike X\nvehicle Y"],
    solution: `class Vehicle:
    def __init__(self, brand):
        self.brand = brand

    def describe(self):
        return self.brand + " vehicle"

class Bike(Vehicle):
    def describe(self):
        return self.brand + " bike"

n = int(input())
for i in range(n):
    kind, brand = input().split()
    if kind == "bike":
        thing = Bike(brand)
    else:
        thing = Vehicle(brand)
    print(thing.describe())`,
  },
  {
    lesson: 3, key: "02", tier: 2, difficulty: 3, xp: 20, title: "Staff and teachers",
    brief: "Write a class `Staff` with a constructor `__init__(self, name, salary)` and a method `pay(self)` that returns the salary.\n\nWrite a class `Teacher`, a child of `Staff`. It adds an attribute `allowance` (set by its constructor, which calls the parent's) and overrides `pay` so it returns the salary plus the allowance.\n\nInput a whole number N (at least 1). Then input N lines, each `staff <name> <salary>` or `teacher <name> <salary> <allowance>`. Print `<name>: <pay>` for each person.\n\nExample: `staff Ann 2000` and `teacher Bo 3000 500` prints:\n`Ann: 2000`\n`Bo: 3500`",
    hints: ["In `Teacher.__init__`, call `super().__init__(name, salary)` first, then set `self.allowance = allowance`.", "`Teacher.pay` can reuse the parent: `return super().pay() + self.allowance`."],
    inputs: ["2\nstaff Ann 2000\nteacher Bo 3000 500", "1\nteacher Cy 100 0", "3\nstaff A 1\nstaff B 2\nteacher C 3 4", "2\nteacher D 2500 250\nstaff E 1800"],
    solution: `class Staff:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def pay(self):
        return self.salary

class Teacher(Staff):
    def __init__(self, name, salary, allowance):
        super().__init__(name, salary)
        self.allowance = allowance

    def pay(self):
        return super().pay() + self.allowance

n = int(input())
for i in range(n):
    parts = input().split()
    if parts[0] == "teacher":
        person = Teacher(parts[1], int(parts[2]), int(parts[3]))
    else:
        person = Staff(parts[1], int(parts[2]))
    print(person.name + ": " + str(person.pay()))`,
  },
  {
    lesson: 3, key: "03", tier: 3, difficulty: 3, xp: 20, title: "Rectangles and squares",
    brief: "Write a class `Rectangle` with a constructor `__init__(self, width, height)` and a method `perimeter(self)` that returns `2 * (width + height)`.\n\nWrite a class `Square`, a child of `Rectangle`. Its constructor takes only `side`, and calls the parent constructor with `side` as both the width and the height.\n\nInput a whole number N (at least 1). Then input N lines, each `rectangle <width> <height>` or `square <side>`. Print the perimeter of each shape, one per line.\n\nExample: `rectangle 3 4` and `square 5` prints:\n`14`\n`20`",
    hints: ["`class Square(Rectangle):` then `def __init__(self, side): super().__init__(side, side)`.", "`Square` does not need its own `perimeter`. It inherits the parent's."],
    inputs: ["2\nrectangle 3 4\nsquare 5", "1\nsquare 1", "3\nrectangle 1 1\nrectangle 10 20\nsquare 3", "2\nsquare 7\nrectangle 2 9"],
    solution: `class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def perimeter(self):
        return 2 * (self.width + self.height)

class Square(Rectangle):
    def __init__(self, side):
        super().__init__(side, side)

n = int(input())
for i in range(n):
    parts = input().split()
    if parts[0] == "square":
        shape = Square(int(parts[1]))
    else:
        shape = Rectangle(int(parts[1]), int(parts[2]))
    print(shape.perimeter())`,
  },
  {
    lesson: 3, key: "stretch", tier: 4, difficulty: 5, xp: 40, title: "Three levels of inheritance",
    brief: "Write three classes in a chain:\n- `Person`, with a constructor `__init__(self, name)` and a method `describe(self)` that returns `<name>`.\n- `Employee`, a child of `Person`, with a constructor `__init__(self, name, job)`. Its `describe` returns the parent's text followed by `, <job>`.\n- `Manager`, a child of `Employee`, with a constructor `__init__(self, name, job, team)`. Its `describe` returns the parent's text followed by `, manages <team> people`.\n\nEach class must use `super()` to reuse its parent's code.\n\nInput a whole number N (at least 1). Then input N lines. The first word says the kind: `person <name>`, `employee <name> <job>` or `manager <name> <job> <team>` (team is a whole number). Print each object's `describe()`.\n\nExample: `manager Cy head 6` prints `Cy, head, manages 6 people`.",
    hints: ["Each `__init__` calls its parent's: `Employee` calls `super().__init__(name)`, and `Manager` calls `super().__init__(name, job)`.", "Each `describe` builds on the parent's: `return super().describe() + \", \" + self.job`."],
    inputs: ["3\nperson Ann\nemployee Bo cook\nmanager Cy head 6", "1\nmanager Di lead 12", "2\nemployee Ed clerk\nperson Flo", "2\nmanager Gus chef 3\nperson Hal"],
    solution: `class Person:
    def __init__(self, name):
        self.name = name

    def describe(self):
        return self.name

class Employee(Person):
    def __init__(self, name, job):
        super().__init__(name)
        self.job = job

    def describe(self):
        return super().describe() + ", " + self.job

class Manager(Employee):
    def __init__(self, name, job, team):
        super().__init__(name, job)
        self.team = team

    def describe(self):
        return super().describe() + ", manages " + str(self.team) + " people"

n = int(input())
for i in range(n):
    parts = input().split()
    if parts[0] == "manager":
        who = Manager(parts[1], parts[2], int(parts[3]))
    elif parts[0] == "employee":
        who = Employee(parts[1], parts[2])
    else:
        who = Person(parts[1])
    print(who.describe())`,
  },
  // ---------------------------------------------------------------- Lesson 4
  {
    lesson: 4, key: "01", tier: 2, difficulty: 2, xp: 15, title: "Payment fees",
    brief: "Write a class `Payment` with a method `fee(self, amount)` that returns 0.\n\nWrite two child classes:\n- `Cash`, which uses the parent's `fee` (no fee).\n- `Card`, which overrides `fee` to return 2% of the amount.\n\nInput a whole number N (at least 1). Then input N lines, each `cash <amount>` or `card <amount>` (a whole number of pounds). Print `Fee: ` followed by the fee for each, with 2 decimal places.\n\nExample: `cash 100` and `card 150` prints:\n`Fee: 0.00`\n`Fee: 3.00`",
    hints: ["Make the right object for each line, then call `payment.fee(amount)` on it. The calling code does not care which class it is.", "Print with `f\"Fee: {payment.fee(amount):.2f}\"`. A fee of 0 prints as `0.00`."],
    inputs: ["2\ncash 100\ncard 150", "1\ncard 10", "3\ncard 50\ncash 5\ncard 999", "2\ncash 0\ncard 1"],
    solution: `class Payment:
    def fee(self, amount):
        return 0

class Cash(Payment):
    pass

class Card(Payment):
    def fee(self, amount):
        return amount * 0.02

n = int(input())
for i in range(n):
    kind, amount = input().split()
    if kind == "card":
        payment = Card()
    else:
        payment = Cash()
    print(f"Fee: {payment.fee(int(amount)):.2f}")`,
  },
  {
    lesson: 4, key: "02", tier: 3, difficulty: 3, xp: 20, title: "A garage of cars",
    brief: "Use composition: one object holds other objects.\n\nWrite a class `Engine` with a constructor `__init__(self, litres)`. Write a class `Car` with a constructor `__init__(self, brand, litres)` that stores the brand and creates its own `Engine` object. `Car` has a method `describe(self)` that returns `<brand> with a <litres> litre engine`.\n\nWrite a class `Garage` that keeps a list of cars and has methods `add(self, car)` and `report(self)`, which returns the list of descriptions in the order added.\n\nInput a whole number N (at least 1), then N lines, each `<brand> <litres>`. Add a `Car` for each to one `Garage`.\n\nPrint `Cars: <N>`, then each description on its own line.\n\nExample: `Ford 1.6` and `Mini 1.2` prints:\n`Cars: 2`\n`Ford with a 1.6 litre engine`\n`Mini with a 1.2 litre engine`",
    hints: ["The litres can be kept as the text that was typed in. Keep the engine's value with `self.engine = Engine(litres)`, and describe the car with `self.engine.litres`.", "`Garage` has a list `self.cars`. `report` builds a list of `car.describe()` for each car."],
    inputs: ["2\nFord 1.6\nMini 1.2", "1\nTesla 0", "3\nA 2.0\nB 1.4\nC 3.0", "2\nFiat 1.0\nVW 1.5"],
    solution: `class Engine:
    def __init__(self, litres):
        self.litres = litres

class Car:
    def __init__(self, brand, litres):
        self.brand = brand
        self.engine = Engine(litres)

    def describe(self):
        return self.brand + " with a " + self.engine.litres + " litre engine"

class Garage:
    def __init__(self):
        self.cars = []

    def add(self, car):
        self.cars.append(car)

    def report(self):
        return [car.describe() for car in self.cars]

garage = Garage()
n = int(input())
for i in range(n):
    brand, litres = input().split()
    garage.add(Car(brand, litres))
print("Cars: " + str(n))
for line in garage.report():
    print(line)`,
  },
  {
    lesson: 4, key: "03", tier: 3, difficulty: 4, xp: 25, title: "An abstract shape",
    brief: "Write a class `Shape` whose method `area(self)` raises `NotImplementedError`. It marks the method as one that every child class must provide.\n\nWrite two child classes:\n- `Rectangle`, with a constructor `__init__(self, width, height)`. Its `area` returns `width * height`.\n- `Triangle`, with a constructor `__init__(self, base, height)`. Its `area` returns `base * height / 2`.\n\nInput a whole number N (at least 1). Then input N lines: `rectangle <w> <h>`, `triangle <b> <h>` or `shape` (a plain `Shape` object).\n\nFor each line, print `Area: ` and the area. If the call raises `NotImplementedError`, print `Not implemented` instead. Use `try` and `except`.\n\nExample: `rectangle 3 4`, `shape`, `triangle 4 5` prints:\n`Area: 12`\n`Not implemented`\n`Area: 10.0`",
    hints: ["Make the object for each line, then use `try: print(\"Area: \" + str(shape.area()))` with `except NotImplementedError: print(\"Not implemented\")`.", "The triangle's area uses `/`, so it is a decimal, for example `10.0`."],
    inputs: ["3\nrectangle 3 4\nshape\ntriangle 4 5", "1\nshape", "2\ntriangle 3 3\nrectangle 1 1", "4\nrectangle 2 2\ntriangle 2 2\nshape\nshape"],
    solution: `class Shape:
    def area(self):
        raise NotImplementedError

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

class Triangle(Shape):
    def __init__(self, base, height):
        self.base = base
        self.height = height

    def area(self):
        return self.base * self.height / 2

n = int(input())
for i in range(n):
    parts = input().split()
    if parts[0] == "rectangle":
        shape = Rectangle(int(parts[1]), int(parts[2]))
    elif parts[0] == "triangle":
        shape = Triangle(int(parts[1]), int(parts[2]))
    else:
        shape = Shape()
    try:
        print("Area: " + str(shape.area()))
    except NotImplementedError:
        print("Not implemented")`,
  },
  {
    lesson: 4, key: "stretch", tier: 4, difficulty: 5, xp: 40, title: "A library with loan periods",
    brief: "Combine inheritance and composition.\n\nWrite a class `Item` with a constructor `__init__(self, title)` and a method `loan_days(self)` that returns 14. Write two children: `Book` (uses the parent's 14 days) and `DVD` (overrides `loan_days` to return 7).\n\nWrite a class `Member` that holds a list of items (composition). It has `borrow(self, item)` and `total_days(self)`, which returns the total of every item's `loan_days()`.\n\nInput a whole number N (at least 1). Then input N lines, each `book <title>` or `dvd <title>`. The member borrows each one.\n\nPrint `Items: <N>` and then `Total loan days: <total>`.\n\nExample: `book Dune`, `dvd Alien`, `book Emma` prints:\n`Items: 3`\n`Total loan days: 35`",
    hints: ["`Member.total_days` loops over its list and adds `item.loan_days()`. It does not need to know whether each item is a `Book` or a `DVD`.", "`class DVD(Item):` and write only `loan_days` again, returning 7."],
    inputs: ["3\nbook Dune\ndvd Alien\nbook Emma", "1\ndvd Jaws", "2\nbook A\nbook B", "4\ndvd A\ndvd B\ndvd C\nbook D"],
    solution: `class Item:
    def __init__(self, title):
        self.title = title

    def loan_days(self):
        return 14

class Book(Item):
    pass

class DVD(Item):
    def loan_days(self):
        return 7

class Member:
    def __init__(self):
        self.items = []

    def borrow(self, item):
        self.items.append(item)

    def total_days(self):
        total = 0
        for item in self.items:
            total = total + item.loan_days()
        return total

member = Member()
n = int(input())
for i in range(n):
    kind, title = input().split()
    if kind == "dvd":
        member.borrow(DVD(title))
    else:
        member.borrow(Book(title))
print("Items: " + str(n))
print("Total loan days: " + str(member.total_days()))`,
  },
];
