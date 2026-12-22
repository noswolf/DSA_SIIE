# Lab 04 — Classes and objects

**Goal:** write your own classes: objects that remember things, methods, `__str__`, class attributes, objects that hold other objects, inheritance and abstract classes.

Like the other labs, you will **not** use `input()`. Each problem is a **class**. The test file makes objects from your class, calls the methods, and checks what they `return`.

> Before this lab: the Python guide pages of Module 4 (classes and objects, class attributes, methods, `__str__` and `__repr__`, objects that hold a list, inheritance, abstract base classes). Each problem links to the guide page it uses.

---

## How to work

Each problem has its own file: `lab04_p1.py` for problem 1, `lab04_p2.py` for problem 2, and so on. This is the same as Lab 01 and Lab 02.

1. Open a problem on the website and press **Download lab04_pN.py**. Open it in IDLE or VS Code.
2. Read it. Write down the **attributes** (what each object remembers, set in `__init__`) and the **methods** (what each one returns). Make an object on paper, call the methods one by one, and write down what each returns.
3. Write the Python. Keep the file name.
4. Run the tests. **On the website:** on the same problem page, press **Upload** and choose your file. The tests run by themselves. **On your computer:** put your files in the same folder as `test_lab04.py`, then run:

   ```
   python test_lab04.py        # all problems you have files for
   python test_lab04.py 4      # only problem 4
   ```

5. Read every `FAIL` line, fix your file, and upload it again.

A `FAIL` line shows every step of the test, then what went wrong: `a = BankAccount('Ann'); a.deposit(100) -> expected 100, got None`.

The tests only use your `import`, `def` and `class` lines.

### Or work in Google Colab (one notebook)

Prefer Google Colab? One notebook holds every problem, and there is nothing to install. Upload one file, and the website tests every problem at once.

1. Open the starter notebook: [Open lab04.ipynb in Colab](https://colab.research.google.com/github/noswolf/DSA_SIIE/blob/main/docs/lab04/lab04.ipynb). Sign in with your Google account.
2. Press **File → Save a copy in Drive**. Work in your copy, or your work is lost.
3. Write the Python in its cell. Run the **Check** cell under it: it shows ✓ or ✗ for each example, the same examples as the website. A ✗ never stops **Runtime → Run all**, so you can work on the problems in any order.
4. Press **File → Download → Download .ipynb**.
5. On the website, open **Lab 04 · Python** and press **Upload your .ipynb**. The tests run on **every** problem at once. Read every `FAIL` line, fix your notebook, and upload again.

### Rules

- No `input()`. No `print()` for the answer — use `return`.
- Every method has `self` as its first parameter.
- Keep the class name and the method names exactly as written.
- Problems 5, 6, 7, 9, 10 and 11 have two or three classes. Write all of them in the same file.
- Do not edit `test_lab04.py`.

### What to submit

| Problem | Submit |
|---|---|
| 1–11 | `lab04_p1.py` … `lab04_p11.py`, uploaded on each problem page |

Working in Colab instead? Upload your `lab04.ipynb` once: it counts for all eleven problems.

---

## Problem 1 — Rectangle

<!-- stars: 1.5 -->

A rectangle remembers its `width` and `height`.

```python
class Rectangle:
    def __init__(self, width, height):
```

| Method | Returns |
|---|---|
| `area()` | width × height |
| `perimeter()` | 2 × (width + height) |
| `is_square()` | `True` if width and height are the same |

The attributes must be called `self.width` and `self.height`.

```python
r = Rectangle(3, 4)
r.area()        # 12
r.perimeter()   # 14
r.is_square()   # False
```

<details><summary>Hint 1 — the idea</summary>

`__init__` stores the two numbers on the object. Each method reads them back with `self.`.

</details>

<details><summary>Hint 2 — the steps</summary>

In `__init__`: `self.width = width` and `self.height = height`. In `area`: `return self.width * self.height`. The other two are the same idea.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
__init__(self, width, height): remember width and height
area(self):      return width * height
perimeter(self): return 2 * (width + height)
is_square(self): return width == height
```

</details>

---

## Problem 2 — Bank Account

<!-- stars: 2 -->

A bank account has an `owner` (a name) and a balance that starts at 0.

```python
class BankAccount:
    def __init__(self, owner):
```

| Method | What it does | Returns |
|---|---|---|
| `deposit(amount)` | adds `amount` to the balance | the new balance |
| `withdraw(amount)` | takes `amount` out, **only if** the balance is big enough | `True` if it worked, `False` if not (then nothing changes) |
| `get_balance()` | — | the balance |

The owner must be in `self.owner`.

```python
a = BankAccount("Ann")
a.deposit(100)      # 100
a.withdraw(130)     # False (not enough money)
a.withdraw(30)      # True
a.get_balance()     # 70
```

<details><summary>Hint 1 — the idea</summary>

The object must remember two things: the owner and the balance. Every method changes or reads `self.balance`.

</details>

<details><summary>Hint 2 — the steps</summary>

`__init__`: `self.owner = owner` and `self.balance = 0`. `withdraw`: if `amount > self.balance`, return `False` at once. Else take it out and return `True`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
deposit(amount):  balance = balance + amount; return balance
withdraw(amount): if amount > balance: return False
                  balance = balance - amount; return True
get_balance():    return balance
```

</details>

---

## Problem 3 — Clock

<!-- stars: 2.5 -->

A 24-hour clock remembers an hour (0–23) and a minute (0–59).

```python
class Clock:
    def __init__(self, hour, minute):
```

| Method | What it does | Returns |
|---|---|---|
| `tick(minutes)` | moves the clock forward by `minutes` (can be more than 60, even more than a day) | nothing |
| `show()` | — | the time as a string `"HH:MM"`, always 2 digits each: `"09:05"` |

```python
c = Clock(23, 50)
c.tick(15)
c.show()      # "00:05"
```

After 23:59 comes 00:00. This is the `%` you used for the clock in Module 1.

<details><summary>Hint 1 — the idea</summary>

Turn the time into minutes since 00:00, add, then turn it back: hours with `//` and `%`, minutes with `%`.

</details>

<details><summary>Hint 2 — the steps</summary>

`total = self.hour * 60 + self.minute + minutes` · `self.hour = (total // 60) % 24` · `self.minute = total % 60`. In `show`, add a `"0"` in front of a number with one digit.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
tick(minutes):
    total = hour * 60 + minute + minutes
    hour = (total // 60) % 24
    minute = total % 60
show():
    h = str(hour), m = str(minute)
    if h has 1 character: h = "0" + h   (the same for m)
    return h + ":" + m
```

</details>

---

## Problem 4 — Fraction

<!-- stars: 2 -->

A fraction remembers a `top` number and a `bottom` number: `Fraction(3, 4)` is 3/4.

```python
class Fraction:
    def __init__(self, top, bottom):
```

| Method | Returns |
|---|---|
| `to_float()` | top ÷ bottom, for example `0.75` |
| `add(other)` | a **new** `Fraction`: this fraction + `other` (another `Fraction`) |
| `__str__()` | the text `"top/bottom"`, for example `"3/4"` |

To add a/b and c/d: the new top is a × d + c × b, and the new bottom is b × d. You do not need to make the answer smaller (1/2 + 1/4 gives 6/8).

```python
f = Fraction(1, 2)
g = f.add(Fraction(1, 4))
str(g)          # "6/8"
f.to_float()    # 0.5
```

`add` must return a `Fraction` object, not the text `"6/8"`. Guide: [__str__ and __repr__](https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-strrepr).

<details><summary>Hint 1 — the idea</summary>

Inside `add` there are two fractions: `self` and `other`. Read `self.top`, `self.bottom`, `other.top` and `other.bottom`, work out the new top and bottom, then make a new object with `Fraction(new_top, new_bottom)`.

</details>

<details><summary>Hint 2 — the steps</summary>

`top = self.top * other.bottom + other.top * self.bottom` · `bottom = self.bottom * other.bottom` · `return Fraction(top, bottom)`. In `__str__`, join the numbers with `str(...)` and `"/"`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
__init__(self, top, bottom): remember top and bottom
to_float(self): return top / bottom
add(self, other):
    new_top = self.top * other.bottom + other.top * self.bottom
    new_bottom = self.bottom * other.bottom
    return Fraction(new_top, new_bottom)
__str__(self): return str(top) + "/" + str(bottom)
```

</details>

---

## Problem 5 — Library

<!-- stars: 2.5 -->

A library keeps a list of `Book` objects. Write **two** classes in the same file.

```python
class Library:
    def __init__(self, name):
```

```python
class Book:
    def __init__(self, title, year):
```

A new book is available: `self.available = True`.

| `Book` method | What it does | Returns |
|---|---|---|
| `borrow()` | if the book is available, it is not available any more | `True` if it worked, `False` if the book was already out |
| `give_back()` | the book is available again | nothing |

| `Library` method | Returns |
|---|---|
| `add(book)` | puts `book` in the library, then returns how many books it has |
| `count_available()` | how many books are available |
| `borrow(title)` | borrows the book with this title: `True` if it worked, `False` if it is already out or there is no such book |
| `titles_after(year)` | a list of the titles of the books from **after** `year`, in the order they were added |

```python
lib = Library("City")
lib.add(Book("Dune", 1965))      # 1
lib.add(Book("Holes", 1998))     # 2
lib.borrow("Dune")               # True
lib.borrow("Dune")               # False  (already out)
lib.count_available()            # 1
lib.titles_after(1990)           # ["Holes"]
```

Guide: [Objects that hold a list](https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-objlists).

<details><summary>Hint 1 — the idea</summary>

The library does not copy the book's data. It keeps the `Book` objects in `self.books`. To answer a question, loop over `self.books` and ask each book (`book.title`, `book.year`, `book.available`).

</details>

<details><summary>Hint 2 — the steps</summary>

`__init__`: `self.books = []`. `add`: `append`, then `return len(self.books)`. `borrow(title)`: loop; when `book.title == title`, return `book.borrow()` (the book already knows if it is out). After the loop, return `False`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
Book.borrow(self):
    if not available: return False
    available = False
    return True

Library.count_available(self):
    count = 0
    for each book in books: if book.available: count = count + 1
    return count
Library.titles_after(self, year):
    out = []
    for each book in books: if book.year > year: add book.title to out
    return out
```

</details>

---

## Problem 6 — Football Players

<!-- stars: 2.5 -->

Every player has a name and a team. A football player is a player **plus** a shirt number and a position (`"GK"`, `"DF"`, `"MF"` or `"FW"`).

```python
class Player:
    def __init__(self, name, team):
```

```python
class FootballPlayer(Player):
    def __init__(self, name, team, number, position):
```

| Class | Method | Returns |
|---|---|---|
| `Player` | `is_same_team(other)` | `True` if `other` plays in the same team |
| `FootballPlayer` | `is_same_position(other)` | `True` if `other` plays in the same position |
| `FootballPlayer` | `__str__()` | `"name #number (position)"`, for example `"Messi #10 (FW)"` |

`FootballPlayer` gets `is_same_team` from `Player`: do not write it again. In `FootballPlayer.__init__`, let `Player` store the name and the team with `super().__init__(name, team)`.

```python
a = FootballPlayer("Messi", "Inter", 10, "FW")
b = FootballPlayer("Lee", "Inter", 7, "MF")
a.is_same_team(b)        # True   (from Player)
a.is_same_position(b)    # False
str(a)                   # "Messi #10 (FW)"
```

Guide: [Inheritance](https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-inherit).

<details><summary>Hint 1 — the idea</summary>

`class FootballPlayer(Player)` means "a FootballPlayer is a Player". Everything `Player` has, `FootballPlayer` has too. You only write what is new.

</details>

<details><summary>Hint 2 — the steps</summary>

`Player.__init__` stores `self.name` and `self.team`. `FootballPlayer.__init__` calls `super().__init__(name, team)`, then stores `self.number` and `self.position`. In `__str__`, turn the number into text with `str(...)`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
Player.is_same_team(self, other): return self.team == other.team

FootballPlayer.__init__(self, name, team, number, position):
    super().__init__(name, team)
    remember number and position
FootballPlayer.is_same_position(self, other): return self.position == other.position
FootballPlayer.__str__(self): return name + " #" + str(number) + " (" + position + ")"
```

</details>

---

## Problem 7 — Shapes

<!-- stars: 3 -->

`Shape` is an **abstract** class: nobody can make a plain `Shape()`, only a `Circle` or a `Square`. Each child class writes its own `area()`. `describe()` is written **once**, in `Shape`, and works for every child.

```python
from abc import ABC, abstractmethod

class Shape(ABC):
    name = "Shape"
```

```python
class Circle(Shape):
    name = "Circle"
    def __init__(self, radius):
```

```python
class Square(Shape):
    name = "Square"
    def __init__(self, side):
```

| Method | Where | Returns |
|---|---|---|
| `area()` | `Shape`: abstract (`@abstractmethod`) · `Circle`: 3.14 × radius × radius · `Square`: side × side | the area |
| `describe()` | `Shape` only | `"<name> with area <area>"`, the area rounded to 2 places: `"Circle with area 12.56"` |

```python
Circle(2).describe()     # "Circle with area 12.56"
Square(3).describe()     # "Square with area 9"
Shape()                  # TypeError: Can't instantiate abstract class Shape ...
```

Use `3.14` for pi. Guide: [Abstract base classes](https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-abc).

<details><summary>Hint 1 — the idea</summary>

In `describe`, `self` is a `Circle` or a `Square`. So `self.name` and `self.area()` give that shape's own name and area, even though `describe` is written in `Shape`.

</details>

<details><summary>Hint 2 — the steps</summary>

Put `@abstractmethod` on the line above `def area(self):` in `Shape`. In `describe`, return `self.name + " with area " + str(round(self.area(), 2))`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
Shape(ABC):
    @abstractmethod
    area(self): (nothing here: every child writes its own)
    describe(self): return name + " with area " + str(round(area(), 2))
Circle(Shape): area(self): return 3.14 * radius * radius
Square(Shape): area(self): return side * side
```

</details>

---

## Problem 8 — Student Grades

<!-- stars: 2 -->

A student has a midterm score and a final score. The pass mark is the same for every student, so it is a **class attribute**: `PASS_MARK = 50`.

```python
class Student:
    PASS_MARK = 50
    def __init__(self, name, midterm, final):
```

| Method | Returns |
|---|---|
| `total()` | midterm + final |
| `grade()` | `"A"` if the total is 80 or more, `"B"` 70 or more, `"C"` 60 or more, `"D"` 50 or more, else `"F"` |
| `passed()` | `True` if the total is at least `Student.PASS_MARK` |
| `__str__()` | `"name: total (grade)"`, for example `"Ann: 85 (A)"` |

```python
s = Student("Ann", 40, 45)
s.total()       # 85
s.grade()       # "A"
s.passed()      # True
str(s)          # "Ann: 85 (A)"
```

Guide: [Class attributes](https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-classattr).

<details><summary>Hint 1 — the idea</summary>

`grade`, `passed` and `__str__` all need the total. Do not add the two scores again in each method: call `self.total()`.

</details>

<details><summary>Hint 2 — the steps</summary>

In `grade`, check from the top grade down: `if t >= 80` … `elif t >= 70` … The first one that is true wins. In `passed`, compare with `Student.PASS_MARK`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
total(self): return midterm + final
grade(self):
    t = total()
    if t >= 80: return "A"
    elif t >= 70: return "B"
    elif t >= 60: return "C"
    elif t >= 50: return "D"
    return "F"
passed(self): return total() >= Student.PASS_MARK
__str__(self): return name + ": " + str(total()) + " (" + grade() + ")"
```

</details>

---

## Problem 9 — Wallet and Employee

<!-- stars: 3 -->

An employee **has** a wallet: the `Wallet` object is stored inside the `Employee`. Write both classes in the same file.

```python
class Wallet:
    def __init__(self, balance):
```

```python
class Employee:
    def __init__(self, name, wallet):
```

A new employee has `self.energy = 50`.

| Class | Method | What it does | Returns |
|---|---|---|---|
| `Wallet` | `pay(amount)` | takes `amount` away if there is enough money (if not, changes nothing) | `True` if paid, else `False` |
| `Employee` | `buy(price, energy)` | pays `price` from **its wallet**. If that worked, adds `energy` (never more than 100) | `True` if bought, else `False` |
| `Employee` | `work(hours)` | loses 10 energy for each hour (never below 0) | the energy left |

```python
w = Wallet(100)
e = Employee("Ann", w)
e.buy(40, 20)      # True
e.energy           # 70
w.balance          # 60   (the same wallet: Ann paid from it)
e.buy(90, 10)      # False (only 60 left)
e.work(3)          # 40
```

Guide: [Objects that hold other objects](https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-objlists).

<details><summary>Hint 1 — the idea</summary>

The employee does not look at the money itself. It asks its wallet: `self.wallet.pay(price)`. The wallet says yes (`True`) or no (`False`).

</details>

<details><summary>Hint 2 — the steps</summary>

In `buy`: `if not self.wallet.pay(price): return False`. Then `self.energy = min(100, self.energy + energy)` and return `True`. In `work`, use `max(0, ...)` so the energy never goes below 0.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
Wallet.pay(self, amount):
    if amount > balance: return False
    balance = balance - amount
    return True

Employee.buy(self, price, energy):
    if wallet.pay(price) is False: return False
    self.energy = min(100, self.energy + energy)
    return True
Employee.work(self, hours):
    self.energy = max(0, self.energy - 10 * hours)
    return self.energy
```

</details>

---

## Problem 10 — Vehicles

<!-- stars: 2.5 -->

Every vehicle has fuel. A car and a plane move in their own way, so each one writes its **own** `move()` (it replaces the one from `Vehicle`).

```python
class Vehicle:
    def __init__(self, fuel):
```

```python
class Car(Vehicle):
```

```python
class Plane(Vehicle):
```

| Class | `move()` uses | `move()` returns |
|---|---|---|
| `Vehicle` | 10 fuel | `"Moved"` |
| `Car` | 50 fuel | `"Drove"` |
| `Plane` | 200 fuel | `"Flew"` |

If there is not enough fuel, `move()` changes nothing and returns `"Please add fuel."`.
`refuel(amount)` is written once, in `Vehicle`: it adds `amount` to the fuel and returns the fuel now.

```python
c = Car(120)
c.move()        # "Drove"   (fuel 70)
c.move()        # "Drove"   (fuel 20)
c.move()        # "Please add fuel."
c.refuel(30)    # 50
```

`Car` and `Plane` do not need their own `__init__`: they use the one from `Vehicle`. Guide: [Inheritance](https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-inherit).

<details><summary>Hint 1 — the idea</summary>

When you call `c.move()`, Python looks for `move` in `Car` first. It finds it there, so the `Vehicle` one is not used. `c.refuel(30)` is not in `Car`, so Python uses the one in `Vehicle`.

</details>

<details><summary>Hint 2 — the steps</summary>

Each `move` has the same shape: `if self.fuel < need: return "Please add fuel."`, then take the fuel away and return the word.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
Vehicle.refuel(self, amount): fuel = fuel + amount; return fuel
Vehicle.move(self):
    if fuel < 10: return "Please add fuel."
    fuel = fuel - 10
    return "Moved"
Car.move(self):   the same with 50 and "Drove"
Plane.move(self): the same with 200 and "Flew"
```

</details>

---

## Problem 11 — Wizard Duel

<!-- stars: 3.5 -->

A wizard has hp (health) and mana (magic power). A wizard casts a spell on a target wizard. Every spell is a class with a `cost` (mana) and its own `use()`. `Spell` is abstract: there is no plain `Spell()`.

```python
class Wizard:
    def __init__(self, name, hp, mana):
```

```python
from abc import ABC, abstractmethod

class Spell(ABC):
    cost = 0
```

| Class | `cost` | `use(caster, target)` does |
|---|---|---|
| `Fireball(Spell)` | 20 | takes 30 hp from the **target** (hp never goes below 0) |
| `Heal(Spell)` | 15 | gives the **caster** 25 hp |

| `Wizard` method | What it does | Returns |
|---|---|---|
| `cast(spell, target)` | not enough mana for `spell.cost`: nothing happens. Else: pays the mana, then calls `spell.use(self, target)` | `True` if cast, else `False` |
| `is_alive()` | — | `True` if hp is more than 0 |

```python
ann = Wizard("Ann", 100, 50)
bo = Wizard("Bo", 40, 50)
ann.cast(Fireball(), bo)   # True    ann.mana 30, bo.hp 10
ann.cast(Fireball(), bo)   # True    ann.mana 10, bo.hp 0
bo.is_alive()              # False
ann.cast(Heal(), bo)       # False   (10 mana is not enough)
```

`cast` does not check which spell it has: it just calls `spell.use(...)`, and each spell does its own thing. Guide: [Abstract base classes](https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-abc).

<details><summary>Hint 1 — the idea</summary>

`cost` is a class attribute of each spell, so `spell.cost` is 20 for a `Fireball()` and 15 for a `Heal()`. `use` gets both wizards, so a spell can change the target or the caster.

</details>

<details><summary>Hint 2 — the steps</summary>

`Spell` gets `@abstractmethod` on `use`. In `Fireball.use`: `target.hp = max(0, target.hp - 30)`. In `Heal.use`: `caster.hp = caster.hp + 25`. In `Wizard.cast`: check the mana, take it away, call `spell.use(self, target)`, return `True`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
Wizard.cast(self, spell, target):
    if mana < spell.cost: return False
    mana = mana - spell.cost
    spell.use(self, target)
    return True
Wizard.is_alive(self): return hp > 0

Spell(ABC): cost = 0, @abstractmethod use(self, caster, target)
Fireball(Spell): cost = 20, use: target.hp = max(0, target.hp - 30)
Heal(Spell):     cost = 15, use: caster.hp = caster.hp + 25
```

</details>
