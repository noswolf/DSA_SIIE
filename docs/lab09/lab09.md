# Lab 09 — Linked Lists

**Goal:** walk along nodes, and change a list by changing its arrows.

Like the other labs, you will **not** use `input()`. Each problem is a **function**: it gets its values from its **parameters** and gives the answer back with **`return`**. A test file calls your functions and checks the answers.

> Before this lab: the Python guide pages of Module 9 (nodes, walking, insert, delete).

> This is **Lab 09 on this website**. It is not the course's Lab 7 notebook, where you write the methods of a linked list class. You still do those.

---

## The nodes in this lab

Every file has the class `Node` at the top. Do not change it.

```python
class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next
```

- Your function gets `head`: the **first node** of the list. It is not a Python list, so `len(head)` and `head[0]` do not work.
- An empty list is `None`.
- In the tables, `(3 -> 1 -> 2)` means three nodes, and `head` is the node with the 3. The test makes these nodes for you.
- "Return the list" means: return its **first node**.
- `(3 -> 1 -> 2)` is a picture. You cannot type it in Python. To try your function yourself, build the nodes by hand: `head = Node(3, Node(1, Node(2)))`.

---

## How to work

Each problem has its own file: `lab09_p1.py` for problem 1, `lab09_p2.py` for problem 2, and so on.

1. Open a problem on the website and press **Download lab09_pN.py**. Open it in IDLE or VS Code.
2. Do the example by hand first. Draw the boxes and arrows. Put your finger on the head and move it, one arrow at a time.
3. Write the Python. Keep the file name.
4. Run the tests. **On the website:** on the same problem page, press **Upload** and choose your file. The tests run by themselves. **On your computer:** put your files in the same folder as `test_lab09.py`, then run:

   ```
   python test_lab09.py        # all problems you have files for
   python test_lab09.py 4      # only problem 4
   ```

5. Read every `FAIL` line. It shows the call, the expected answer and your answer. Fix your file and upload it again.

### Rules

- No `input()`. No `print()` for the answer — use `return`.
- Work with the nodes. Do not copy the values into a Python list first (only problem 3 starts with one).
- Before you write `node.next` or `node.value`, ask: can `node` be `None` here?
- Keep the function names exactly as written.
- Do not edit `test_lab09.py`.

### What to submit

| Problem | Submit |
|---|---|
| 1–6 | `lab09_p1.py` … `lab09_p6.py`, uploaded on each problem page |
| 7–8 (optional) | only if you want more practice |

---

## Problem 1 — Add Them Up

<!-- stars: 1 -->

Return the sum of all values in the list. An empty list has the sum `0`.

```python
def add_up(head):
```

| Call | Returns |
|---|---|
| `add_up((3 -> 1 -> 2))` | `6` |
| `add_up((5))` | `5` |
| `add_up(None)` | `0` |

<details><summary>Hint 1 — the idea</summary>

Put your finger on the first node. Say the number. Follow the arrow. Say the new sum. When do you stop?

</details>

<details><summary>Hint 2 — the steps</summary>

1. A variable for the sum starts at 0.
2. `current` starts at `head`.
3. While `current` is not `None`: add its value, then move `current` to the next node.
4. Return the sum after the loop.

</details>

<details><summary>Hint 3 — watch out</summary>

If the website says TIMEOUT, or the test on your computer never stops (press Ctrl+C), your loop never ends. Did you write the line that moves `current`? Is it **inside** the loop?

</details>

---

## Problem 2 — The Biggest Value

<!-- stars: 1.5 -->

Return the biggest value in the list. If the list is empty, return `None`. The numbers can all be negative.

```python
def biggest(head):
```

| Call | Returns |
|---|---|
| `biggest((3 -> 9 -> 2))` | `9` |
| `biggest((-5 -> -2 -> -8))` | `-2` |
| `biggest(None)` | `None` |

<details><summary>Hint 1 — the idea</summary>

It is the same walk as in problem 1. What do you remember on the way, instead of the sum?

</details>

<details><summary>Hint 2 — the steps</summary>

1. First deal with the empty list.
2. Remember the value of the **first** node as the biggest so far.
3. Walk. If a value is bigger, remember this one instead.

</details>

<details><summary>Hint 3 — watch out</summary>

Do not start with 0. In `(-5 -> -2 -> -8)` the answer is -2, but 0 is bigger than all of them.

</details>

---

## Problem 3 — From List to Nodes

<!-- stars: 2 -->

`values` is a normal Python list. Make a linked list with the same values in the same order, and return its first node. For `[]` return `None`.

```python
def make_nodes(values):
```

| Call | Returns |
|---|---|
| `make_nodes([4, 7, 1])` | `(4 -> 7 -> 1)` |
| `make_nodes(["a"])` | `("a")` |
| `make_nodes([])` | `None` |

<details><summary>Hint 1 — the idea</summary>

You can only add at the front quickly. If you add 4, then 7, then 1 at the front, in which order do they stand?

</details>

<details><summary>Hint 2 — the steps</summary>

Way A, from the back: start with `head = None`. Take the **last** value first. Make a node that points to the old head. This node is the new head.

Way B, from the front: remember the last node you made. Every new node goes behind it.

</details>

<details><summary>Hint 3 — watch out</summary>

A list in the wrong order, `(1 -> 7 -> 4)`, means that you went through the values from the front but added at the front too. `reversed(values)` goes through a list from the back.

</details>

---

## Problem 4 — Join Two Lists

<!-- stars: 2 -->

Put the second list behind the first one, and return the first node of the whole list. Do not make new nodes: change **one** arrow. Both lists can be empty.

```python
def join(first, second):
```

| Call | Returns |
|---|---|
| `join((1 -> 2), (8 -> 9))` | `(1 -> 2 -> 8 -> 9)` |
| `join(None, (5))` | `(5)` |
| `join((3), None)` | `(3)` |

<details><summary>Hint 1 — the idea</summary>

Draw both lists. Which one arrow do you change? Where does it point now, and where must it point after?

</details>

<details><summary>Hint 2 — the steps</summary>

1. If the first list is empty, the answer is easy.
2. Walk to the **last node** of the first list.
3. Let its arrow point to the head of the second list.
4. Return the head of the first list.

</details>

<details><summary>Hint 3 — watch out</summary>

In problem 1 you walked until `current` was `None`. That is one step too far here: `None` has no arrow. Stop **on** the last node. How do you know that a node is the last one? Its `next` is `None`.

</details>

---

## Problem 5 — Remove the Repeats

<!-- stars: 2.5 -->

The list is **sorted**, so equal values stand side by side. Keep every value only once. Change the arrows and return the head.

```python
def remove_repeats(head):
```

| Call | Returns |
|---|---|
| `remove_repeats((1 -> 1 -> 2 -> 3 -> 3))` | `(1 -> 2 -> 3)` |
| `remove_repeats((4 -> 4 -> 4))` | `(4)` |
| `remove_repeats(None)` | `None` |

<details><summary>Hint 1 — the idea</summary>

Stand on the first node and look at the next one. Same value? Then that node must go. Look at the guide page "Delete a node": what do you do with your own arrow?

</details>

<details><summary>Hint 2 — the steps</summary>

Walk with `current`. As long as there is a next node, compare the two values:

- **Equal:** jump over the next node. **Stay** where you are.
- **Different:** move on to the next node.

</details>

<details><summary>Hint 3 — watch out</summary>

Why stay? Try `(4 -> 4 -> 4)`. You jump over the second 4. Now your next node is the third 4, and you still have to look at it. If you move on at once, one 4 stays in the list.

</details>

---

## Problem 6 — Keep Every Second Node

<!-- stars: 2.5 -->

Keep the 1st, 3rd, 5th … node and take the others out. Change the arrows and return the head.

```python
def every_second(head):
```

| Call | Returns |
|---|---|
| `every_second((1 -> 2 -> 3 -> 4 -> 5))` | `(1 -> 3 -> 5)` |
| `every_second((1 -> 2 -> 3 -> 4))` | `(1 -> 3)` |
| `every_second((9))` | `(9)` |
| `every_second(None)` | `None` |

<details><summary>Hint 1 — the idea</summary>

Draw five nodes. Cross out the 2nd and the 4th. Now draw the arrows that jump over them. Which nodes change their arrow?

</details>

<details><summary>Hint 2 — the steps</summary>

Stand on a node that stays. Is there a next node? Let your arrow jump over it. Then move `current` along its **new** arrow: this is the next node that stays. Do it again.

</details>

<details><summary>Hint 3 — watch out</summary>

After the jump, `current.next` can be `None` (when the number of nodes is even). So the loop has to ask two things before every round: am I on a node? Is there a node behind me?

</details>

---

## Problem 7 — Turn It Around *(optional)*

<!-- stars: 3.5 -->

Turn all arrows around, so the last node is the first. Return the new head. Do not make new nodes.

```python
def turn_around(head):
```

| Call | Returns |
|---|---|
| `turn_around((1 -> 2 -> 3))` | `(3 -> 2 -> 1)` |
| `turn_around((7))` | `(7)` |
| `turn_around(None)` | `None` |

<details><summary>Hint 1 — the idea</summary>

Draw 1 → 2 → 3. Turn the arrow of the 1 around: it must point to `None`. But now, how do you get to the 2? You need to remember it **before** you turn the arrow.

</details>

<details><summary>Hint 2 — the steps</summary>

Use three names: the node **before** you (it starts as `None`), the node you are **on**, and the node **after** you. In every round:

1. Remember the node after you.
2. Turn your arrow: it points to the node before you.
3. Everybody moves one step: "before" becomes the node you are on, and you go to the node you remembered.

</details>

<details><summary>Hint 3 — watch out</summary>

When the loop stops, you are on `None`. So you cannot return that one. Which of the three names is on the last real node?

</details>

---

## Problem 8 — Is There a Loop? *(optional)*

<!-- stars: 3.5 -->

Sometimes a wrong arrow points **back** to an earlier node. Then a walk never ends. Return `True` if the list has such a loop, else `False`.

Two nodes with the same **value** are not a loop. It must be the same **node**.

```python
def has_loop(head):
```

| Call | Returns |
|---|---|
| `has_loop((1 -> 2 -> 3 -> back to 2))` | `True` |
| `has_loop((1 -> 2 -> 3))` | `False` |
| `has_loop((5 -> 5))` | `False` |
| `has_loop(None)` | `False` |

<details><summary>Hint 1 — the idea</summary>

You walk through a forest. How do you notice that you walk in a circle? You see a tree that you have seen before.

</details>

<details><summary>Hint 2 — the steps</summary>

Way A: keep a `set` of the nodes you have seen (the nodes, not the values). If the next node is in the set, there is a loop.

Way B, without extra memory: two walkers start at the head. One takes 1 step at a time, the other one takes 2. In a loop the fast one meets the slow one again. Without a loop the fast one reaches `None`.

</details>

<details><summary>Hint 3 — watch out</summary>

For way B, the fast walker takes two steps, so check two things before every round: `fast is not None and fast.next is not None`. Compare nodes with `is`: `slow is fast`.

</details>
