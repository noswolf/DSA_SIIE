# Lab 04 — Classes and objects

**Goal:** write your own classes, and build the first data structures of the course: a stack, a circular queue, a hash table and a chain.

Like the other labs, you will **not** use `input()`. Each problem is a **class**. The test file makes objects from your class, calls the methods, and checks what they `return`.

> Before this lab: the Python guide pages of Module 4 (classes and objects, class attributes, methods, `__str__` and `__repr__`, objects that hold a list, inheritance, abstract base classes). Problems 4–7 each have their own guide page with a step-by-step picture: [Stack](https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-stack), [Circular queue](https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-queue), [Hash table](https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-hash), [A chain](https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-chain).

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

A `FAIL` line shows every step of the test, then what went wrong: `s = Stack(); s.push(3); s.pop() -> expected 3, got None`.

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
- Do not edit `test_lab04.py`.

### What to submit

| Problem | Submit |
|---|---|
| 1–7 | `lab04_p1.py` … `lab04_p7.py`, uploaded on each problem page |

Working in Colab instead? Upload your `lab04.ipynb` once: it counts for all seven problems.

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

## Problem 4 — Stack

<!-- stars: 2.5 -->

A **stack** is like a pile of plates: you add on top and take from the top. The last item in is the first item out.

> New to stacks? Read the guide page [Stack](https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-stack) first. Its picture runs `push`, `pop` and `peek` step by step.

Keep the items in a list inside the object. The top of the stack is the **end** of the list.

```python
class Stack:
    def __init__(self):
```

| Method | What it does | Returns |
|---|---|---|
| `push(item)` | puts `item` on top | nothing |
| `pop()` | takes the top item off | that item, or `None` if the stack is empty |
| `peek()` | looks at the top item (does not take it) | that item, or `None` if empty |
| `is_empty()` | — | `True` or `False` |
| `size()` | — | how many items |

```python
s = Stack()
s.push(3)
s.push(5)
s.pop()       # 5
s.peek()      # 3
s.size()      # 1
```

<details><summary>Hint 1 — the idea</summary>

`__init__` makes an empty list: `self.items = []`. A list already has `append` and `pop()` for the end.

</details>

<details><summary>Hint 2 — the steps</summary>

`push`: `self.items.append(item)`. `pop`: if empty return `None`, else `return self.items.pop()`. `peek`: `self.items[-1]`. `size`: `len(self.items)`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
__init__():   items = empty list
push(item):   add item to the end of items
pop():        if items is empty: return None
              remove the last item and return it
peek():       if empty: return None, else return the last item
is_empty():   return len(items) == 0
size():       return len(items)
```

</details>

---

## Problem 5 — Circular Queue

<!-- stars: 3.5 -->

> New to queues? Read the guide page [Circular queue](https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-queue) first. Its picture shows `head` and `count`, and how the back wraps around to index 0.

A **queue** is a line at a shop: the first item in is the first item out. A **circular queue** keeps the items in a **fixed** list of `capacity` places, and wraps around to index 0 when it reaches the end, with `%`.

Do **not** use `append`, `insert` or `pop(0)`. Make the list once in `__init__` (`[None] * capacity`) and keep two numbers: `head` (the index of the first item) and `count` (how many items).

```python
class CircularQueue:
    def __init__(self, capacity):
```

| Method | What it does | Returns |
|---|---|---|
| `enqueue(item)` | adds `item` at the back | `True`, or `False` if the queue is full (then nothing changes) |
| `dequeue()` | takes the item at the front | that item, or `None` if empty |
| `is_empty()`, `is_full()` | — | `True` or `False` |
| `size()` | — | how many items |

```python
q = CircularQueue(3)
q.enqueue(1); q.enqueue(2); q.enqueue(3)
q.enqueue(4)     # False (full)
q.dequeue()      # 1
q.enqueue(4)     # True: it goes into index 0 again
```

<details><summary>Hint 1 — the idea</summary>

The back of the queue is `count` places after `head`. Wrap it with `% capacity`. When you take the front item, move `head` one place forward, again with `%`.

</details>

<details><summary>Hint 2 — the steps</summary>

`enqueue`: if full return `False` · `tail = (self.head + self.count) % self.capacity` · `self.items[tail] = item` · `self.count += 1` · return `True`.
`dequeue`: if empty return `None` · `item = self.items[self.head]` · `self.head = (self.head + 1) % self.capacity` · `self.count -= 1` · return `item`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
__init__(capacity): items = [None] * capacity, head = 0, count = 0
enqueue(item): if count == capacity: return False
               items[(head + count) % capacity] = item
               count = count + 1; return True
dequeue():     if count == 0: return None
               item = items[head]
               head = (head + 1) % capacity
               count = count - 1; return item
```

</details>

---

## Problem 6 — Hash Table

<!-- stars: 4 -->

> New to hash tables? Read the guide page [Hash table](https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-hash) first. Its picture puts keys into buckets, shows a collision, and finds a key.

A **hash table** finds a value by its key in about one step, like a dictionary. It has `size` **buckets** (a list of lists). The key (a whole number) goes into bucket `key % size`. Two keys can land in the same bucket (for example 3 and 13 when size is 10), so each bucket is a **list** of `[key, value]` pairs.

Do **not** use a Python dictionary in this problem.

```python
class HashTable:
    def __init__(self, size):
```

| Method | What it does | Returns |
|---|---|---|
| `bucket_of(key)` | — | `key % size` |
| `put(key, value)` | stores the pair; if `key` is there already, changes its value | nothing |
| `get(key)` | — | the value, or `None` if the key is not there |
| `count()` | — | how many keys are stored |

```python
h = HashTable(10)
h.put(3, "cat")
h.put(13, "dog")      # the same bucket as 3
h.get(13)             # "dog"
h.get(23)             # None
h.count()             # 2
```

<details><summary>Hint 1 — the idea</summary>

`put` and `get` only look in **one** bucket: `self.buckets[self.bucket_of(key)]`. Inside that bucket, go over the pairs and compare the keys.

</details>

<details><summary>Hint 2 — the steps</summary>

`__init__`: `self.buckets = []` then `size` times `self.buckets.append([])`. `put`: in the bucket, if a pair has this key, change `pair[1]` and return; else append `[key, value]`. `get`: the same loop, return `pair[1]`; after the loop return `None`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
put(key, value):
    bucket = buckets[key % size]
    for each pair in bucket:
        if pair[0] == key: pair[1] = value; return
    add [key, value] to bucket
get(key):
    for each pair in buckets[key % size]:
        if pair[0] == key: return pair[1]
    return None
count(): add up the length of every bucket
```

Careful: `[[]] * size` makes **one** list shared by every bucket. Use a loop with `append([])`.

</details>

---

## Problem 7 — Follow the Chain

<!-- stars: 3 -->

> New to chains? Read the guide page [A chain (linked list)](https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-chain) first. Its picture walks this very chain and shows `insert_after`.

A **chain** keeps its items in a list, but the order of the chain is **not** the order of the list. Each item says where the **next** item is:

- `values[i]` is the item at index `i`.
- `nxt[i]` is the index of the item that comes **after** item `i`, or `None` when item `i` is the last one. (`nxt` is short for "next". `next` is already a Python word, so we use `nxt`.)
- `head` is the index of the **first** item, or `None` when the chain is empty.

Some items in `values` may not be in the chain at all. Only the items you reach from `head` count.

With `values = ["C", "A", "B"]`, `nxt = [None, 2, 0]` and `head = 1`: start at index 1 (`"A"`), then `nxt[1]` is 2 (`"B"`), then `nxt[2]` is 0 (`"C"`), then `nxt[0]` is `None`: stop. The chain is A, B, C.

This is the idea of a **linked list**: you can only walk from one item to the next. In the real DSA lab each item is an object with a link to the next object, but the walk is the same.

```python
class Chain:
    def __init__(self, values, nxt, head):
```

| Method | What it does | Returns |
|---|---|---|
| `to_list()` | walks the chain from `head` | a list of the items, in chain order |
| `length()` | — | how many items are in the chain |
| `insert_after(i, value)` | adds `value` at the end of `values`, and links it **right after** the item at index `i` (`i` is always an item in the chain) | the index of the new item |

```python
c = Chain(["C", "A", "B"], [None, 2, 0], 1)
c.to_list()             # ["A", "B", "C"]
c.length()              # 3
c.insert_after(1, "Z")  # 3: the new item is values[3]
c.to_list()             # ["A", "Z", "B", "C"]
```

Follow `nxt`. Do not just go over `values` from left to right. In `length()`, do not use `len(self.values)`: it also counts items that are not in the chain. Walk the chain and count instead.

<details><summary>Hint 1 — the idea</summary>

Keep a variable `i` for "where am I now". Start with `i = self.head`. While `i` is not `None`: use `self.values[i]`, then move with `i = self.nxt[i]`.

</details>

<details><summary>Hint 2 — the steps</summary>

`__init__`: keep the three values as `self.values`, `self.nxt`, `self.head`. `to_list`: the walk from Hint 1, appending each item. `length`: the same walk, counting. `insert_after(i, value)`: `new = len(self.values)` · `self.values.append(value)` · `self.nxt.append(self.nxt[i])` · `self.nxt[i] = new` · `return new`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
to_list():
    out = empty list
    i = head
    while i is not None:
        add values[i] to out
        i = nxt[i]
    return out
insert_after(i, value):
    new = len(values)
    add value to the end of values
    add nxt[i] to the end of nxt      (the new item points where item i pointed)
    nxt[i] = new                      (item i now points to the new item)
    return new
```

Check the order in `insert_after`: copy `nxt[i]` **before** you change it.

</details>
