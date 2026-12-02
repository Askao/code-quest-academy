// A level "Object-oriented" homework tasks. Run:
//   TRACK=alevel KIND=homework node scripts/practice/build-from-solutions.mjs oop scripts/practice/alevel-oop-hw.mjs [--write]
export const tasks = [
  {
    key: "01", tier: 1, difficulty: 1, xp: 10, title: "A Pet class",
    brief: "Write a class `Pet`. Its constructor `__init__(self, name, species)` stores both values as attributes. It has a method `describe(self)` that returns `<name> is a <species>`.\n\nInput a name, then a species, one per line. Create a `Pet` and print `describe()`.\n\nExample: `Rex` and `dog` prints `Rex is a dog`.",
    hints: ["Store the values with `self.name = name` and `self.species = species`.", "`def describe(self): return self.name + \" is a \" + self.species`."],
    inputs: ["Rex\ndog", "Tom\ncat", "Goldie\nfish", "Polly\nparrot"],
    solution: `class Pet:
    def __init__(self, name, species):
        self.name = name
        self.species = species

    def describe(self):
        return self.name + " is a " + self.species

name = input()
species = input()
print(Pet(name, species).describe())`,
  },
  {
    key: "02", tier: 1, difficulty: 1, xp: 10, title: "A Circle class",
    brief: "Write a class `Circle` with a constructor `__init__(self, radius)` and a method `area(self)` that returns `3.14159 * radius * radius`.\n\nInput a radius (a whole number). Create a `Circle` and print `Area: <area>`, with the area rounded to 2 decimal places.\n\nExample: a radius of 2 prints `Area: 12.57`.",
    hints: ["Store the radius in `self.radius`.", "Print the result with `f\"Area: {circle.area():.2f}\"`."],
    inputs: ["2", "1", "10", "5", "0"],
    solution: `class Circle:
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14159 * self.radius * self.radius

radius = int(input())
circle = Circle(radius)
print(f"Area: {circle.area():.2f}")`,
  },
  {
    key: "03", tier: 1, difficulty: 1, xp: 10, title: "A light switch",
    brief: "Write a class `Light`. Its constructor takes no values and sets an attribute `is_on` to `False`. It has a method `toggle(self)` that changes `is_on` from `False` to `True`, or from `True` to `False`.\n\nInput a whole number N (at least 1). Create one `Light` and call `toggle()` N times.\n\nPrint `On` if the light is on at the end, or `Off` if it is off.\n\nExample: N = 3 prints `On`.",
    hints: ["In `toggle`, write `self.is_on = not self.is_on`.", "Use a `for` loop to call `light.toggle()` N times. Then check `light.is_on`."],
    inputs: ["3", "1", "2", "10", "7"],
    solution: `class Light:
    def __init__(self):
        self.is_on = False

    def toggle(self):
        self.is_on = not self.is_on

light = Light()
n = int(input())
for i in range(n):
    light.toggle()
print("On" if light.is_on else "Off")`,
  },
  {
    key: "04", tier: 2, difficulty: 2, xp: 15, title: "Temperature converter class",
    brief: "Write a class `Temperature` with a constructor `__init__(self, celsius)` and a method `to_fahrenheit(self)` that returns `celsius * 9 / 5 + 32`.\n\nInput a temperature in Celsius (a whole number). Create a `Temperature` and print `<celsius>C is <fahrenheit>F`, with the Fahrenheit value rounded to 1 decimal place.\n\nExample: `100` prints `100C is 212.0F`.",
    hints: ["Store the value in `self.celsius`.", "Print with `f\"{c}C is {t.to_fahrenheit():.1f}F\"`, where `c` is the whole number you read in."],
    inputs: ["100", "0", "37", "-40", "21"],
    solution: `class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    def to_fahrenheit(self):
        return self.celsius * 9 / 5 + 32

c = int(input())
t = Temperature(c)
print(f"{c}C is {t.to_fahrenheit():.1f}F")`,
  },
  {
    key: "05", tier: 2, difficulty: 2, xp: 15, title: "A default value",
    brief: "A constructor can give a parameter a default value, which is used when no value is passed.\n\nWrite a class `Greeter` with a constructor `__init__(self, name=\"friend\")` and a method `greet(self)` that returns `Hello, <name>!`.\n\nInput a name. If the line is empty (the user just pressed Enter), create the `Greeter` with no name. Otherwise create it with the name given. Print `greet()`.\n\nExample: `Sam` prints `Hello, Sam!`. An empty line prints `Hello, friend!`.",
    hints: ["Write `def __init__(self, name=\"friend\"):` and store it in `self.name`.", "`if name == \"\": greeter = Greeter()` else `greeter = Greeter(name)`."],
    inputs: ["Sam", "", "Ada", "Max"],
    solution: `class Greeter:
    def __init__(self, name="friend"):
        self.name = name

    def greet(self):
        return "Hello, " + self.name + "!"

name = input()
if name == "":
    greeter = Greeter()
else:
    greeter = Greeter(name)
print(greeter.greet())`,
  },
  {
    key: "06", tier: 2, difficulty: 2, xp: 15, title: "People and pupils",
    brief: "Write two classes:\n- `Person`, with a constructor `__init__(self, name)` and a method `introduce(self)` that returns `I am <name>`.\n- `Pupil`, a child of `Person`, with a constructor `__init__(self, name, year)` that calls the parent constructor and stores `year`. Its `introduce` returns the parent's text followed by ` in year <year>`.\n\nInput a name, then a year (a whole number), one per line. Create a `Pupil` and print `introduce()`.\n\nExample: `Mia` and `10` prints `I am Mia in year 10`.",
    hints: ["In `Pupil.__init__`, call `super().__init__(name)` and then `self.year = year`.", "In `Pupil.introduce`, return `super().introduce() + \" in year \" + str(self.year)`."],
    inputs: ["Mia\n10", "Leo\n7", "Zoe\n13", "Kit\n9"],
    solution: `class Person:
    def __init__(self, name):
        self.name = name

    def introduce(self):
        return "I am " + self.name

class Pupil(Person):
    def __init__(self, name, year):
        super().__init__(name)
        self.year = year

    def introduce(self):
        return super().introduce() + " in year " + str(self.year)

name = input()
year = int(input())
print(Pupil(name, year).introduce())`,
  },
  {
    key: "07", tier: 2, difficulty: 2, xp: 15, title: "A locked box",
    brief: "Write a class `Box`. Its constructor `__init__(self, secret, code)` stores the secret in a private attribute `__secret` and the code in a private attribute `__code`. It has a method `open(self, attempt)` that returns the secret if `attempt` equals the code, and otherwise returns `Wrong code`.\n\nInput the secret, then the code, then an attempt, one per line. Create a `Box`, call `open` with the attempt, and print what it returns.\n\nExample: `gold`, `1234` and an attempt of `1234` prints `gold`. An attempt of `0000` prints `Wrong code`.",
    hints: ["Inside the class, use `self.__secret` and `self.__code`. Outside, a student can only reach them through `open`.", "`def open(self, attempt): if attempt == self.__code: return self.__secret`, otherwise return `\"Wrong code\"`."],
    inputs: ["gold\n1234\n1234", "gold\n1234\n0000", "map\nabc\nabc", "key\nxyz\nabc"],
    solution: `class Box:
    def __init__(self, secret, code):
        self.__secret = secret
        self.__code = code

    def open(self, attempt):
        if attempt == self.__code:
            return self.__secret
        return "Wrong code"

secret = input()
code = input()
attempt = input()
print(Box(secret, code).open(attempt))`,
  },
  {
    key: "08", tier: 3, difficulty: 3, xp: 20, title: "Pupils in the same school",
    brief: "Write a class `Pupil` with a class attribute `school` set to `\"Oak Lane\"`. Its constructor `__init__(self, name)` stores the name.\n\nInput a whole number N (at least 1), then N names, one per line. Create a `Pupil` for each name and keep them in a list.\n\nFor each pupil, in the order entered, print `<name> goes to <school>`, using the class attribute. Then change `Pupil.school` to `\"Hill Top\"` and print the school of the first pupil again, as `Now: <school>`.\n\nExample: the names Ann, Bo prints:\n`Ann goes to Oak Lane`\n`Bo goes to Oak Lane`\n`Now: Hill Top`",
    hints: ["Write `school = \"Oak Lane\"` at the top of the class, outside any method.", "Because every object shares the class attribute, `pupils[0].school` shows the new value after you set `Pupil.school = \"Hill Top\"`."],
    inputs: ["2\nAnn\nBo", "1\nZed", "3\nA\nB\nC", "2\nMax\nMia"],
    solution: `class Pupil:
    school = "Oak Lane"

    def __init__(self, name):
        self.name = name

n = int(input())
pupils = []
for i in range(n):
    pupils.append(Pupil(input()))
for pupil in pupils:
    print(pupil.name + " goes to " + pupil.school)
Pupil.school = "Hill Top"
print("Now: " + pupils[0].school)`,
  },
  {
    key: "09", tier: 3, difficulty: 3, xp: 20, title: "Best player",
    brief: "Write a class `Player` with a constructor `__init__(self, name, score)`.\n\nInput a whole number N (at least 1). Then input N lines, each `<name> <score>` (one word, then a whole number). Make a `Player` object for each line and keep them in a list.\n\nFind the player with the highest score. If two players have the same highest score, choose the one entered first. Print `<name> wins with <score>`.\n\nExample: `Ann 40`, `Bo 55`, `Cy 55` prints `Bo wins with 55`.",
    hints: ["Start with `best = players[0]`. Go through the list and replace `best` only when a player's score is strictly bigger.", "Use `player.score` and `player.name` to read the attributes."],
    inputs: ["3\nAnn 40\nBo 55\nCy 55", "1\nZed 3", "4\nA 1\nB 2\nC 3\nD 4", "2\nMax 9\nMia 8"],
    solution: `class Player:
    def __init__(self, name, score):
        self.name = name
        self.score = score

n = int(input())
players = []
for i in range(n):
    parts = input().split()
    players.append(Player(parts[0], int(parts[1])))
best = players[0]
for player in players:
    if player.score > best.score:
        best = player
print(best.name + " wins with " + str(best.score))`,
  },
  {
    key: "10", tier: 3, difficulty: 3, xp: 20, title: "A clock that rolls over",
    brief: "Write a class `Clock` with a constructor `__init__(self, hours, minutes)` and a method `add_minutes(self, extra)` that moves the time forward. When the minutes go past 59, they carry over to the hours, and when the hours go past 23, they go back to 0.\n\nThe method `show(self)` returns the time as `<hours>:<minutes>`, with the minutes always 2 digits (for example `7:05`).\n\nInput the hours, the minutes, then the extra minutes (whole numbers), one per line. Create a `Clock`, call `add_minutes`, and print `show()`.\n\nExample: `23`, `50` and `20` prints `0:10`.",
    hints: ["Work in total minutes: `total = self.hours * 60 + self.minutes + extra`. Then `self.hours = (total // 60) % 24` and `self.minutes = total % 60`.", "Show the minutes with 2 digits using `f\"{self.hours}:{self.minutes:02d}\"`."],
    inputs: ["23\n50\n20", "7\n5\n0", "10\n30\n45", "0\n0\n1440", "12\n59\n1"],
    solution: `class Clock:
    def __init__(self, hours, minutes):
        self.hours = hours
        self.minutes = minutes

    def add_minutes(self, extra):
        total = self.hours * 60 + self.minutes + extra
        self.hours = (total // 60) % 24
        self.minutes = total % 60

    def show(self):
        return f"{self.hours}:{self.minutes:02d}"

hours = int(input())
minutes = int(input())
extra = int(input())
clock = Clock(hours, minutes)
clock.add_minutes(extra)
print(clock.show())`,
  },
];
