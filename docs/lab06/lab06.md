# Lab 06 — Binary Search

**Goal:** search a list one by one, and search a sorted list by cutting it in half.

Like the other labs, you will **not** use `input()`. Each problem is a **function**: it gets its values from its **parameters** and gives the answer back with **`return`**. A test file calls your functions and checks the answers.

> Before this lab: the Python guide pages of Module 6 (linear search, binary search, counting the steps).

> This is **Lab 06 on this website**. It is not the course's Lab 5 (Searching) or Lab 6 notebook. You still do those.

> In this lab, "not found" is **`-1`**. In the course's Lab 5 notebook it is `False`.

---

## How to work

Each problem has its own file: `lab06_p1.py` for problem 1, `lab06_p2.py` for problem 2, and so on.

1. Open a problem on the website and press **Download lab06_pN.py**. Open it in IDLE or VS Code.
2. Do the example by hand first. Write `low`, `high` and `mid` on paper after every look.
3. Write the Python. Keep the file name.
4. Run the tests. **On the website:** on the same problem page, press **Upload** and choose your file. The tests run by themselves. **On your computer:** put your files in the same folder as `test_lab06.py`, then run:

   ```
   python test_lab06.py        # all problems you have files for
   python test_lab06.py 4      # only problem 4
   ```

5. Read every `FAIL` line. It shows the call, the expected answer and your answer. Fix your file and upload it again.

### Rules

- No `input()`. No `print()` for the answer — use `return`.
- Problems 1 and 2 walk along the list. Problems 3 to 8 are practice for binary search: cut in half, do not walk. In problems 4 to 6 the tests count your looks at the list.
- Keep the function names exactly as written.
- Do not edit `test_lab06.py`.

### What to submit

| Problem | Submit |
|---|---|
| 1–6 | `lab06_p1.py` … `lab06_p6.py`, uploaded on each problem page |
| 7–8 (optional) | `lab06_p7.py` and `lab06_p8.py`, only if you want more practice |

---

## Problem 1 — Last Seen

<!-- stars: 1.5 -->

A door writes down the name of every person who comes in, in order. `data` is that list. When did `target` come in for the **last** time?

Return the **index** of the last place where `target` is. If it is not in the list, return `-1`. The names are in no order.

```python
def last_seen(data, target):
```

| Call | Returns |
|---|---|
| `last_seen(["Ann", "Bo", "Ann", "Cy"], "Ann")` | `2` |
| `last_seen(["Ann", "Bo"], "Bo")` | `1` |
| `last_seen(["Ann", "Bo"], "Dee")` | `-1` |
| `last_seen([], "Ann")` | `-1` |

<details><summary>Hint 1 — the idea</summary>

A normal linear search stops at the first one it meets. Here you need the last one. Is it still right to stop at the first one?

</details>

<details><summary>Hint 2 — the steps</summary>

There are two good ways. Go to the end and remember the newest index you found. Or begin at the end and walk to the front: `range` can count down when its third number is `-1`. What does your function return when nothing was found?

</details>

---

## Problem 2 — Is It in Order?

<!-- stars: 1.5 -->

Binary search needs a list that is in order. Write a check for that.

Return `True` if the items go from small to big. Two equal items next to each other are fine. Return `False` if an item is smaller than the one before it. An empty list and a list with one item are in order.

```python
def in_order(data):
```

| Call | Returns |
|---|---|
| `in_order([2, 5, 5, 9])` | `True` |
| `in_order([2, 9, 5])` | `False` |
| `in_order([4])` | `True` |
| `in_order([])` | `True` |

<details><summary>Hint 1 — the idea</summary>

Look at two neighbours at a time. What must be true for every pair?

</details>

<details><summary>Hint 2 — the steps</summary>

One wrong pair is enough to say `False`. But one good pair is not enough to say `True`. So where does each `return` go: inside the loop or after it?

</details>

---

## Problem 3 — Guess the Number

<!-- stars: 2.5 -->

Your friend picks a secret number from `1` to `n`. After every guess, your friend says "higher", "lower" or "correct".

You always guess the **middle** of the numbers that are still possible. If there are two middle numbers, guess the smaller one. Return **how many guesses** you need, with the correct one too.

`secret` is always from `1` to `n`.

```python
def count_guesses(n, secret):
```

| Call | Returns |
|---|---|
| `count_guesses(10, 5)` | `1` |
| `count_guesses(10, 8)` | `2` |
| `count_guesses(10, 10)` | `4` |
| `count_guesses(1, 1)` | `1` |

For `count_guesses(10, 10)`, the guesses are 5, 8, 9 and 10.

<details><summary>Hint 1 — the idea</summary>

Keep two numbers: the smallest one that is still possible and the biggest one that is still possible. What are they before the first guess?

</details>

<details><summary>Hint 2 — the steps</summary>

Each time around the loop is one guess: find the middle, count it, then compare it with `secret`. "Higher" and "lower" each change only one of your two numbers. The guess was wrong, so it is not possible any more. These are the steps from the guide page "Binary search", but here there is no list.

</details>

---

## Problem 4 — Where Does It Fit?

<!-- stars: 2.5 -->

Books stand on a shelf in order of their number, from small to big. Every number is on the shelf only once. A new book `target` arrives.

- If `target` is already on the shelf, return its index.
- If not, return the index where it must go, so that the shelf stays in order.

Do not change the list. Use binary search. Do not cut the list into slices like `data[a:b]`: move `low` and `high`.

```python
def where_to_insert(data, target):
```

| Call | Returns |
|---|---|
| `where_to_insert([10, 20, 30, 40], 30)` | `2` |
| `where_to_insert([10, 20, 30, 40], 25)` | `2` |
| `where_to_insert([10, 20, 30, 40], 50)` | `4` |
| `where_to_insert([], 5)` | `0` |

In the second example, 25 goes between 20 and 30. It takes index 2, and 30 and 40 move to the right.

<details><summary>Hint 1 — the idea</summary>

Do a normal binary search first. If the target is there, you have the answer. If it is not there, the loop ends. Look at `low` and `high` at that moment.

</details>

<details><summary>Hint 2 — the steps</summary>

Do the second example by hand and write `low` and `high` after every look. Then do it for 5 and for 50. When the loop ends, one of the two is always the place you need. Which one?

</details>

---

## Problem 5 — The First Bad One

<!-- stars: 3 -->

A machine makes cups. At some moment it breaks, and from then on **every** cup is bad. `items` holds `"ok"` or `"bad"` for each cup, in the order they were made. So all the `"ok"` cups come first and all the `"bad"` cups come after them.

Return the index of the **first** bad cup. If no cup is bad, return `-1`.

Checking a cup takes a long time, so look at as few cups as you can: use binary search.

```python
def first_bad(items):
```

| Call | Returns |
|---|---|
| `first_bad(["ok", "ok", "bad", "bad", "bad"])` | `2` |
| `first_bad(["bad", "bad"])` | `0` |
| `first_bad(["ok", "ok", "ok"])` | `-1` |
| `first_bad([])` | `-1` |

<details><summary>Hint 1 — the idea</summary>

You look at the middle cup. It is `"ok"`: where can the first bad cup be? It is `"bad"`: can you be sure that it is the first one?

</details>

<details><summary>Hint 2 — the steps</summary>

This is new: when you find a bad cup, do **not** stop. It may be the first one, so remember its index in a variable. Then go on searching on its left. What is in that variable at the start, before you have seen a bad cup?

</details>

---

## Problem 6 — How Many Copies?

<!-- stars: 3.5 -->

`data` holds test scores in order, from small to big. The same score can be there many times. Return **how many times** `target` is in the list.

Use the order of the list: equal scores stand next to each other. Do it with binary search, also for the end of the group: the group can be very long.

```python
def count_copies(data, target):
```

| Call | Returns |
|---|---|
| `count_copies([3, 5, 5, 5, 8], 5)` | `3` |
| `count_copies([3, 5, 5, 5, 8], 8)` | `1` |
| `count_copies([3, 5, 5, 5, 8], 4)` | `0` |
| `count_copies([], 1)` | `0` |

<details><summary>Hint 1 — the idea</summary>

If you know the index of the first copy and the index of the last copy, how many copies are there? Try it with the first example: the first is at 1 and the last is at 3.

</details>

<details><summary>Hint 2 — the steps</summary>

Do two searches. The first one is like problem 5: when you find the target, remember the index and go on to the **left**. The second one finds the last copy: remember the index and go on to the **right**. If the first search finds nothing, you already know the answer. You may write a second function in the same file and call it from `count_copies`.

</details>

---

## Problem 7 — Whole Square Root *(optional)*

<!-- stars: 3 -->

You have `n` square tiles. You want to make one big square floor. How many tiles can one side have?

Return the **biggest whole number** whose square is not more than `n`. Do not use `** 0.5` or `math.sqrt`. `n` is `0` or more.

```python
def whole_sqrt(n):
```

| Call | Returns |
|---|---|
| `whole_sqrt(16)` | `4` |
| `whole_sqrt(20)` | `4` |
| `whole_sqrt(1)` | `1` |
| `whole_sqrt(0)` | `0` |

With 20 tiles, a side of 4 needs 16 tiles. A side of 5 needs 25, and that is too many.

<details><summary>Hint 1 — the idea</summary>

There is no list here. You search in the numbers from 0 to `n`, like in problem 3. What do you compare when you look at the middle number?

</details>

<details><summary>Hint 2 — the steps</summary>

Is the square of the middle number too big? Then go lower. If it is not too big, it may be the answer. Remember it, then try something bigger, like in problem 5.

</details>

---

## Problem 8 — Search a Table *(optional)*

<!-- stars: 3.5 -->

`grid` is a table of numbers: a list of rows. Every row has the same length. Each row goes from small to big, and each row starts with a number that is bigger than the last number of the row before it.

Return `True` if `target` is in the table, else `False`. Do it with **one** binary search over the whole table. There is at least one row and one column.

```python
def in_table(grid, target):
```

| Call | Returns |
|---|---|
| `in_table([[1, 3, 5], [7, 9, 11]], 9)` | `True` |
| `in_table([[1, 3, 5], [7, 9, 11]], 6)` | `False` |
| `in_table([[4]], 4)` | `True` |
| `in_table([[1], [2], [3]], 0)` | `False` |

<details><summary>Hint 1 — the idea</summary>

Read the table row by row, as one long line. Is that line in order? How many numbers does it have?

</details>

<details><summary>Hint 2 — the steps</summary>

Search in the long line: its indexes go from 0 to the number of items minus 1. For each `mid` you need the row and the column. In Lab 05, "Line to Grid", you went from row and column to the index: index = row × columns + column. Now go back: `//` gives one of them and `%` gives the other.

</details>
