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

`__init__` saves the two parameters in attributes of `self`. Each method reads those attributes to work out its answer.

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

A new account starts with a balance of 0. In `withdraw`, check first whether there is enough money. Take the money out only when there is.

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

Turn the time into minutes after midnight, add the new minutes, then turn it back into hours and minutes. A day has 24 hours. In `show`, a number below 10 needs a `0` in front.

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

Add the two fractions the way you do on paper: give them the same bottom first. Return a new `Fraction` and do not change `self`. In `__str__`, the numbers must become strings.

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

The library keeps a list of `Book` objects. Each method loops over that list and asks the books. Let the `Book` decide if it can be borrowed.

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

`Player` stores the name and the team. `FootballPlayer` lets its parent store those two, then stores its own extra attributes. In `__str__`, numbers must become strings.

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

Mark `area` in `Shape` as an abstract method, so every shape must write its own. `describe` asks the shape for its area, rounds it, and builds the sentence.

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

In `grade`, check from the top grade down. The first one that is true wins. In `passed`, use the pass mark that belongs to the class.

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

In `buy`, ask the wallet to pay first. If it cannot, stop there. Otherwise add the energy, but never above 100. In `work`, the energy never goes below 0.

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

Every `move` has the same shape: check the fuel first, and if there is not enough, return the message. Otherwise use the fuel and return the word.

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

`Spell` is abstract, so mark `use` as an abstract method. Each spell changes the hp of the target or the caster (hp never goes below 0). In `cast`, check the mana first, then pay it and use the spell.

</details>
