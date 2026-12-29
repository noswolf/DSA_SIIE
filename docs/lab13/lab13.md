# Lab 13 — Binary Search Trees

**Goal:** use the order in a binary search tree, so you do not have to look at every node.

Like the other labs, you will **not** use `input()`. Each problem is a **function**: it gets its values from its **parameters** and gives the answer back with **`return`**. A test file calls your functions and checks the answers.

> Before this lab: the Python guide pages of Module 13 (search, insert, delete, speed).

> This is **Lab 13 on this website**. It is not the course's Lab 10 notebook, where you write insert, search, smallest, biggest and delete. You still do those.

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

In this lab every tree is a **binary search tree** (only in problem 6 you have to check it): everything on the left of a node is smaller, everything on the right is bigger, and every number is there only once.

---

## How to work

Each problem has its own file: `lab13_p1.py` for problem 1, `lab13_p2.py` for problem 2, and so on.

1. Open a problem on the website and press **Download lab13_pN.py**. Open it in IDLE or VS Code.
2. Do the example by hand first. Draw the tree and cross out every side that you do not need.
3. Write the Python. Keep the file name.
4. Run the tests. **On the website:** on the same problem page, press **Upload** and choose your file. The tests run by themselves. **On your computer:** put your files in the same folder as `test_lab13.py`, then run:

   ```
   python test_lab13.py        # all problems you have files for
   python test_lab13.py 4      # only problem 4
   ```

5. Read every `FAIL` line. It shows the call, the expected answer and your answer. Fix your file and upload it again.

### Rules

- No `input()`. No `print()` for the answer — use `return`.
- Use the order. If you can say "the answer cannot be on this side", do not go there.
- Always ask first: is this node `None`?
- The tests for problems 2 to 5 check it: in one test, a side you do not need has `STOP` in it. If your code uses this node, it stops with an error.
- Keep the function names exactly as written.
- Do not edit `test_lab13.py`.

### What to submit

| Problem | Submit |
|---|---|
| 1–6 | `lab13_p1.py` … `lab13_p6.py`, uploaded on each problem page |
| 7–8 (optional) | only if you want more practice |

---

## Problem 1 — The Way Down

<!-- stars: 2 -->

You search for `target`. Return a list with the values of all nodes you look at, from the root down. If `target` is in the tree, it is the last one in the list. If not, the list ends where the search ends.

```python
def way_down(root, target):
```

| Call | Returns |
|---|---|
| `way_down(TREE(50, 30, 70, 20, 40), 40)` | `[50, 30, 40]` |
| `way_down(TREE(50, 30, 70, 20, 40), 60)` | `[50, 70]` |
| `way_down(TREE(), 5)` | `[]` |

<details><summary>Hint 1 — the idea</summary>

Play it in the guide picture "Search". Write down every yellow node.

</details>

<details><summary>Hint 2 — the steps</summary>

1. Start at the root, with an empty list.
2. While you are on a node: write its value into the list.
3. Is it the target? Stop.
4. Otherwise go to the left or to the right child.

</details>

<details><summary>Hint 3 — watch out</summary>

You never go back up and never look at both sides. So a `while` loop is enough, like the walk in a linked list. The difference: at every node you **choose** one of two arrows.

</details>

---

## Problem 2 — How Many Are Smaller?

<!-- stars: 2.5 -->

Return how many numbers in the tree are **smaller** than `limit`.

```python
def count_smaller(root, limit):
```

| Call | Returns |
|---|---|
| `count_smaller(TREE(50, 30, 70, 20, 40), 45)` | `3` |
| `count_smaller(TREE(50, 30, 70, 20, 40), 20)` | `0` |
| `count_smaller(TREE(), 9)` | `0` |

<details><summary>Hint 1 — the idea</summary>

You stand on 50 and the limit is 45. Does 50 count? Can anything on its right side count? So where do you go?

</details>

<details><summary>Hint 2 — the steps</summary>

Make two drawings: the node is smaller than the limit, and the node is not smaller. For each drawing write down: does the node count? Can something on its left side count? Can something on its right side count? Only ask the sides where the answer is yes. And what do you return for an empty tree?

</details>

---

## Problem 3 — Sum Between Two Numbers

<!-- stars: 2.5 -->

Return the sum of all numbers from `low` to `high` (both count too). Do not go to a side where nothing can be in this range.

```python
def range_sum(root, low, high):
```

| Call | Returns |
|---|---|
| `range_sum(TREE(50, 30, 70, 20, 40), 30, 50)` | `120` |
| `range_sum(TREE(50, 30, 70, 20, 40), 60, 65)` | `0` |
| `range_sum(TREE(), 1, 9)` | `0` |

First example: 30 + 40 + 50 = 120.

<details><summary>Hint 1 — the idea</summary>

A node can be too small, too big, or in the range. Draw the three cases. Which side do you need in each case?

</details>

<details><summary>Hint 2 — the steps</summary>

Write the answer for each of your three drawings: too small, too big, in the range. In which drawing do you add the value? How many sides do you ask in each one? And what is the answer for an empty tree?

</details>

---

## Problem 4 — The Next Bigger One

<!-- stars: 3 -->

Return the **smallest** number in the tree that is **bigger** than `x`. If there is none, return `None`. `x` does not have to be in the tree.

```python
def next_bigger(root, x):
```

| Call | Returns |
|---|---|
| `next_bigger(TREE(50, 30, 70, 20, 40), 30)` | `40` |
| `next_bigger(TREE(50, 30, 70, 20, 40), 41)` | `50` |
| `next_bigger(TREE(50, 30, 70, 20, 40), 70)` | `None` |

<details><summary>Hint 1 — the idea</summary>

Walk down and remember the best number so far. You stand on 50 and x is 41. 50 is bigger than 41, so it is a good one. Could there be a better one? On which side?

</details>

<details><summary>Hint 2 — the steps</summary>

1. Start with no best number (`None`).
2. While you are on a node:
   - Its value is bigger than x: it is better than the old best. Remember it. A better one can only be on the **left**.
   - If not: the node and its left side are too small. Go to the **right**.
3. Return the best.

</details>

<details><summary>Hint 3 — watch out</summary>

Why is every new one better than the old one? After 50 you go to the left side of 50. There everything is smaller than 50. So the next good number is closer to x.

</details>

---

## Problem 5 — The Closest Number

<!-- stars: 3 -->

Return the number in the tree that is closest to `x`. If two numbers are equally close, return the **smaller** one. The tree has at least one node.

```python
def closest(root, x):
```

| Call | Returns |
|---|---|
| `closest(TREE(50, 30, 70, 20, 40), 43)` | `40` |
| `closest(TREE(50, 30, 70, 20, 40), 45)` | `40` |
| `closest(TREE(50, 30, 70, 20, 40), 99)` | `70` |

45 is 5 away from 40 and 5 away from 50, so the smaller one is the answer.

<details><summary>Hint 1 — the idea</summary>

Search for x as usual. The closest number is always one of the nodes on this way. What do you remember while you walk?

</details>

<details><summary>Hint 2 — the steps</summary>

1. The root is the best so far.
2. Walk down as if you search for x.
3. At every node, compare its distance to x with the distance of the best. The distance is `abs(value - x)`.
4. Closer: this is the new best. The same distance: take the smaller number.

</details>

<details><summary>Hint 3 — watch out</summary>

`abs(...)` makes every number positive: 40 - 43 is -3, and `abs(-3)` is 3. Without it, a negative distance looks very small.

</details>

---

## Problem 6 — Is It a BST?

<!-- stars: 3.5 -->

Return `True` if the tree follows the rule of a binary search tree: for **every** node, the **whole** left side is smaller and the **whole** right side is bigger. Equal numbers are not allowed. An empty tree is a BST.

```python
def is_bst(root):
```

| Call | Returns |
|---|---|
| `is_bst(TREE(5, 3, 8))` | `True` |
| `is_bst(TREE(5, 8, 3))` | `False` |
| `is_bst(TREE(50, 30, 70, 20, 60))` | `False` |
| `is_bst(TREE())` | `True` |

In the third example 60 is the right child of 30, and 60 > 30 is fine. But 60 is on the left side of 50, and it is bigger than 50.

<details><summary>Hint 1 — the idea</summary>

It is not enough to compare a node with its two children (look at the third example). What do you know about the numbers when you write down a BST **in-order**?

</details>

<details><summary>Hint 2 — the steps</summary>

Way A: collect all values in-order in a list. Then check that every number is bigger than the one before it.

Way B: give every node two borders, `low` and `high`. The root has no borders. When you go left, your own value becomes the new `high`. When you go right, it becomes the new `low`. Every node must be between its borders.

</details>

<details><summary>Hint 3 — watch out</summary>

You may write a second function in the same file that helps you, for example `def between(node, low, high):`. For the root, use `None` for "no border", and ask for it before you compare.

</details>

---

## Problem 7 — Number k from Below *(optional)*

<!-- stars: 3 -->

Return the `k`-th smallest number: for `k = 1` the smallest, for `k = 2` the next one, and so on. `k` is never too big.

```python
def kth_smallest(root, k):
```

| Call | Returns |
|---|---|
| `kth_smallest(TREE(50, 30, 70, 20, 40), 1)` | `20` |
| `kth_smallest(TREE(50, 30, 70, 20, 40), 3)` | `40` |

<details><summary>Hint 1 — the idea</summary>

Which walk gives the numbers from small to big?

</details>

<details><summary>Hint 2 — the steps</summary>

Collect the values in-order in a list and take the right index (k starts at 1, the index starts at 0). To save work, stop when the list has k numbers.

</details>

---

## Problem 8 — Build a Good Tree *(optional)*

<!-- stars: 3.5 -->

`nums` is sorted, and every number is there once. Build a BST that is as **low** as possible and return its root. For `[]` return `None`.

So that there is only one right answer: the root is the number at index `len(nums) // 2`, and every side follows the same rule.

```python
def build_tree(nums):
```

| Call | Returns |
|---|---|
| `build_tree([1, 2, 3])` | `TREE(2, 1, 3)` |
| `build_tree([1, 2])` | `TREE(2, 1)` |
| `build_tree([])` | `TREE()` |

<details><summary>Hint 1 — the idea</summary>

The number in the middle is the root. Which numbers go to the left side? Which ones go to the right side? How do you build **them**?

</details>

<details><summary>Hint 2 — the steps</summary>

1. Empty list: `None`.
2. Make a node with the number in the middle.
3. Its left side is the tree you build from the numbers **before** the middle. Its right side comes from the numbers **after** the middle.
4. Return the node.

</details>

<details><summary>Hint 3 — watch out</summary>

`nums[:middle]` is everything before the middle, and `nums[middle + 1:]` is everything after it. The middle itself must not be in one of the two, or the recursion never ends.

</details>
