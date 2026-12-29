# Lab 12 — Trees

**Goal:** solve a problem on a whole tree by asking the left side and the right side.

Like the other labs, you will **not** use `input()`. Each problem is a **function**: it gets its values from its **parameters** and gives the answer back with **`return`**. A test file calls your functions and checks the answers.

> Before this lab: the Python guide pages of Module 12 (the words, nodes, traversals).

> This is **Lab 12 on this website**. It is not the course's Lab 9 notebook, where you build trees and write the three traversals. You still do those.

---

## The nodes in this lab

Every file has the class `Node` at the top. Do not change it.

```python
class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right
```

- Your function gets `root`: the **top node** of the tree. An empty tree is `None`.
- In the tables, `TREE(...)` shows the values **level by level**, from left to right. `None` means: no node here.

```
TREE(5, 3, 8, None, 4)          5
                              /   \
                             3     8
                              \
                               4
```

The 3 has no left child, so there is a `None` for it. The 4 is its right child.

- A `None` has no children, so nothing is written for them. In `TREE(1, None, 2, None, 3)` the last two values belong to the 2: no left child, and 3 is its right child.
- `TREE(...)` is a picture. You cannot type it in Python. To try your function yourself, build the nodes by hand: `root = Node(5, Node(3, None, Node(4)), Node(8))`.

---

## How to work

Each problem has its own file: `lab12_p1.py` for problem 1, `lab12_p2.py` for problem 2, and so on.

1. Open a problem on the website and press **Download lab12_pN.py**. Open it in IDLE or VS Code.
2. Do the example by hand first. Draw the tree. Write next to every node what your function gives back for it.
3. Write the Python. Keep the file name.
4. Run the tests. **On the website:** on the same problem page, press **Upload** and choose your file. The tests run by themselves. **On your computer:** put your files in the same folder as `test_lab12.py`, then run:

   ```
   python test_lab12.py        # all problems you have files for
   python test_lab12.py 4      # only problem 4
   ```

5. Read every `FAIL` line. It shows the call, the expected answer and your answer. Fix your file and upload it again.

### Rules

- No `input()`. No `print()` for the answer — use `return`.
- Recursion is the easy way here: ask the left side, ask the right side, then put the two answers together.
- Always start with the question: is this node `None`?
- Keep the function names exactly as written.
- Do not edit `test_lab12.py`.

### What to submit

| Problem | Submit |
|---|---|
| 1–6 | `lab12_p1.py` … `lab12_p6.py`, uploaded on each problem page |
| 7–8 (optional) | only if you want more practice |

---

## Problem 1 — Count the Leaves

<!-- stars: 1.5 -->

A **leaf** is a node without children. Return how many leaves the tree has. An empty tree has 0.

```python
def count_leaves(root):
```

| Call | Returns |
|---|---|
| `count_leaves(TREE(5, 3, 8))` | `2` |
| `count_leaves(TREE(5, 3, 8, None, 4))` | `2` |
| `count_leaves(TREE(7))` | `1` |
| `count_leaves(TREE())` | `0` |

In the second example the leaves are 4 and 8. The 3 is not a leaf, because it has a child.

<details><summary>Hint 1 — the idea</summary>

Ask three questions. What is the answer for an empty tree? What is the answer for a leaf? And if the node is not a leaf, whom can you ask?

</details>

<details><summary>Hint 2 — the steps</summary>

Write three cases: no node, a leaf, any other node. How do you see that a node is a leaf? Look at its two children. For each case, say the answer in your own words before you write it.

</details>

<details><summary>Hint 3 — watch out</summary>

A node that is not a leaf does not count itself. So do not add `1 +` for a node that is not a leaf. That is the difference to counting all nodes.

</details>

---

## Problem 2 — The Biggest Value in a Tree

<!-- stars: 2 -->

Return the biggest value in the tree. The tree has **at least one** node. The numbers can be negative, and they are not in any order.

```python
def biggest(root):
```

| Call | Returns |
|---|---|
| `biggest(TREE(5, 3, 8))` | `8` |
| `biggest(TREE(-5, -9, -7))` | `-5` |
| `biggest(TREE(4))` | `4` |

<details><summary>Hint 1 — the idea</summary>

The biggest value of the whole tree is one of three numbers. Which three?

</details>

<details><summary>Hint 2 — the steps</summary>

1. Start with your own value as the best so far.
2. Is there a left side? Ask for its biggest value. Is it bigger than your best? Remember it.
3. Do the same with the right side.
4. Return the best.

</details>

<details><summary>Hint 3 — watch out</summary>

An empty side has no biggest value. If you return 0 for it, `TREE(-5, -9, -7)` gives 0, and that is wrong. So only ask a side that is not `None`.

</details>

---

## Problem 3 — Is It in There?

<!-- stars: 2 -->

Return `True` if one of the nodes has the value `target`, else `False`. The values are **not** in any order, so you have to look on both sides.

```python
def contains(root, target):
```

| Call | Returns |
|---|---|
| `contains(TREE(5, 3, 8, None, 4), 4)` | `True` |
| `contains(TREE(5, 3, 8), 7)` | `False` |
| `contains(TREE(), 1)` | `False` |

<details><summary>Hint 1 — the idea</summary>

For an empty tree the answer is clear. For a node: when can you say `True` at once? If not, whom do you ask?

</details>

<details><summary>Hint 2 — the steps</summary>

In two cases you know the answer at once. Which two? In every other case you must ask the smaller trees. How many of them? And when is the answer of the whole tree `True`?

</details>

<details><summary>Hint 3 — watch out</summary>

Do not write `return contains(root.left, target)` alone: then nobody ever looks at the right side. `a or b` is `True` when one of them is `True`.

</details>

---

## Problem 4 — How Many Levels?

<!-- stars: 2 -->

Return how many **levels** the tree has. An empty tree has 0 levels, and a tree with only a root has 1.

```python
def levels(root):
```

| Call | Returns |
|---|---|
| `levels(TREE(5, 3, 8))` | `2` |
| `levels(TREE(5, 3, 8, None, 4))` | `3` |
| `levels(TREE(1))` | `1` |
| `levels(TREE())` | `0` |

<details><summary>Hint 1 — the idea</summary>

You stand at the root. The left side says "I have 2 levels", the right side says "I have 1". How many does the whole tree have?

</details>

<details><summary>Hint 2 — the steps</summary>

1. Empty tree: 0.
2. Ask both sides for their levels.
3. The **bigger** answer counts. Add 1 for your own level.

</details>

<details><summary>Hint 3 — watch out</summary>

Do not add the two answers: that would count nodes, not levels. `max(a, b)` gives the bigger one of two numbers.

</details>

---

## Problem 5 — Twins

<!-- stars: 2.5 -->

Return `True` if the two trees are the same: the same shape, and the same value in every place.

```python
def same_tree(first, second):
```

| Call | Returns |
|---|---|
| `same_tree(TREE(1, 2, 3), TREE(1, 2, 3))` | `True` |
| `same_tree(TREE(1, 2), TREE(1, None, 2))` | `False` |
| `same_tree(TREE(1, 2, 3), TREE(1, 3, 2))` | `False` |
| `same_tree(TREE(), TREE())` | `True` |

In the second example the 2 is once a left child and once a right child. This is not the same tree.

<details><summary>Hint 1 — the idea</summary>

Walk through both trees at the same time, with one finger on each. At every place you compare the two fingers. What can be under them? Two nodes, one node, or nothing.

</details>

<details><summary>Hint 2 — the steps</summary>

First deal with the missing nodes. What do you return if **both** are missing? What if only **one** is missing? Only then compare the two values. If they are equal, you are not finished: which two pairs of smaller trees must you still check?

</details>

<details><summary>Hint 3 — watch out</summary>

Ask about `None` first. If you compare the values first, `None.value` crashes. After the case "both are missing", `first is None or second is None` means that exactly one is missing.

</details>

---

## Problem 6 — Sum on Every Level

<!-- stars: 3 -->

Return a list with the sum of the values on every level, from the top to the bottom. An empty tree gives `[]`.

```python
def level_sums(root):
```

| Call | Returns |
|---|---|
| `level_sums(TREE(5, 3, 8, None, 4))` | `[5, 11, 4]` |
| `level_sums(TREE(1))` | `[1]` |
| `level_sums(TREE())` | `[]` |

<details><summary>Hint 1 — the idea</summary>

Which walk visits a tree level by level? Look at the last try box of the guide page "Level by level". At the start of every round, what is in the queue?

</details>

<details><summary>Hint 2 — the steps</summary>

Use the loop in a loop from the guide. The outer loop does one level in every round. Before the inner loop, start a sum at 0. In the inner loop, add the value of every node you take out. After the inner loop, write the sum into the answer.

</details>

<details><summary>Hint 3 — watch out</summary>

`for i in range(len(line))` works, even if the queue grows in the loop: Python calculates `len(line)` only once, at the start. That is exactly one level.

</details>

---

## Problem 7 — In the Mirror *(optional)*

<!-- stars: 2.5 -->

Turn the tree around like in a mirror: at **every** node, the left side and the right side change places. Return the root.

```python
def mirror(root):
```

| Call | Returns |
|---|---|
| `mirror(TREE(5, 3, 8))` | `TREE(5, 8, 3)` |
| `mirror(TREE(1, 2, None, 3))` | `TREE(1, None, 2, None, 3)` |
| `mirror(TREE())` | `TREE()` |

<details><summary>Hint 1 — the idea</summary>

At one node it is a swap, like in Module 8. And what must happen inside the two sides?

</details>

<details><summary>Hint 2 — the steps</summary>

1. Empty tree: return `None`.
2. Swap the left and the right child.
3. Turn around the left side, and turn around the right side.
4. Return the root.

</details>

---

## Problem 8 — A Way with This Sum *(optional)*

<!-- stars: 3 -->

Walk from the root down to a **leaf** and add all values on the way. Is there a way with the sum `target`? Return `True` or `False`. An empty tree has no way.

```python
def has_path(root, target):
```

| Call | Returns |
|---|---|
| `has_path(TREE(5, 3, 8, None, 4), 12)` | `True` |
| `has_path(TREE(5, 3, 8, None, 4), 8)` | `False` |
| `has_path(TREE(), 0)` | `False` |

5 + 3 + 4 = 12. But 5 + 3 = 8 is not a way to a leaf: the 3 has a child.

<details><summary>Hint 1 — the idea</summary>

Do not add on the way down. **Take away:** you need 12, and the root gives you 5. How much must the rest of the way give?

</details>

<details><summary>Hint 2 — the steps</summary>

1. Empty: `False`.
2. A leaf: is its value exactly what is still missing?
3. Otherwise: ask the left side **or** the right side for the rest, `target - root.value`.

</details>
