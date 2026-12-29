# Lab 05 — Arrays

**Goal:** walk along an array, move items inside it, and work with rows and columns.

Like the other labs, you will **not** use `input()`. Each problem is a **function**: it gets its values from its **parameters** and gives the answer back with **`return`**. A test file calls your functions and checks the answers.

> Before this lab: the Python guide pages of Module 5 (what an array is, insert and delete, how `append` grows). In this lab a Python **list** plays the part of the array.

> This is **Lab 05 on this website**. It is not the course's Lab 4 (Arrays) or Lab 5 notebook. You still do those.

---

## How to work

Each problem has its own file: `lab05_p1.py` for problem 1, `lab05_p2.py` for problem 2, and so on.

1. Open a problem on the website and press **Download lab05_pN.py**. Open it in IDLE or VS Code.
2. Draw the array on paper as a row of boxes. Write the index above each box. Do the example by hand and watch which item goes where.
3. Write the Python. Keep the file name.
4. Run the tests. **On the website:** on the same problem page, press **Upload** and choose your file. The tests run by themselves. **On your computer:** put your files in the same folder as `test_lab05.py`, then run:

   ```
   python test_lab05.py        # all problems you have files for
   python test_lab05.py 4      # only problem 4
   ```

5. Read every `FAIL` line. It shows the call, the expected answer and your answer. Fix your file and upload it again.

### Rules

- No `input()`. No `print()` for the answer — use `return`.
- You may change the list you get and return it, or make a new list and return that. Both are fine.
- Keep the function names exactly as written.
- Do not edit `test_lab05.py`.

### What to submit

| Problem | Submit |
|---|---|
| 1–6 | `lab05_p1.py` … `lab05_p6.py`, uploaded on each problem page |
| 7–8 (optional) | `lab05_p7.py` and `lab05_p8.py`, only if you want more practice |

---

## Problem 1 — Up and Down

<!-- stars: 1.5 -->

You walk over some hills. `heights` holds the height of each stop, in order. Going up and going down both count.

Return the **total change in height**: add up the difference between each stop and the next one. Every difference counts as a positive number.

```python
def total_climb(heights):
```

| Call | Returns |
|---|---|
| `total_climb([3, 8, 2])` | `11` |
| `total_climb([5, 5, 6])` | `1` |
| `total_climb([7])` | `0` |
| `total_climb([])` | `0` |

In `[3, 8, 2]`, from 3 to 8 is 5 and from 8 to 2 is 6. The answer is 5 + 6 = 11.

<details><summary>Hint 1 — the idea</summary>

Look at two neighbours at a time: the item at index `i` and the item at index `i + 1`.

</details>

<details><summary>Hint 2 — the steps</summary>

How many pairs of neighbours are there in 3 items? In 4 items? Use that number for your loop, so that `i + 1` never goes past the end. `abs()` makes a number positive.

</details>

---

## Problem 2 — Line to Grid

<!-- stars: 2 -->

A computer keeps a table in memory as one long line: first row 0, then row 1, and so on. Turn the line back into a table.

`data` is the line. `columns` is how many items each row has. Return a list of rows, where each row is a list. The items always fill every row.

```python
def to_grid(data, columns):
```

| Call | Returns |
|---|---|
| `to_grid([1, 2, 3, 4, 5, 6], 3)` | `[[1, 2, 3], [4, 5, 6]]` |
| `to_grid([1, 2, 3, 4, 5, 6], 2)` | `[[1, 2], [3, 4], [5, 6]]` |
| `to_grid(["a", "b"], 1)` | `[["a"], ["b"]]` |
| `to_grid([], 4)` | `[]` |

<details><summary>Hint 1 — the idea</summary>

First find how many rows there are. Then ask: where in `data` does row 0 start? Row 1? Row 2?

</details>

<details><summary>Hint 2 — the steps</summary>

Use a loop inside a loop: the outer one for the rows, the inner one for the columns. Start a new empty row each time the outer loop goes around. To find an item, count the full rows before it, then the steps inside its own row. It is the same way of thinking as the address of an item in an array.

</details>

---

## Problem 3 — Add to the Menu

<!-- stars: 2.5 -->

A menu board has a fixed number of places. The dishes stand together at the front. The free places at the end hold `None`.

Put `value` at index `k`. The dishes from index `k` on each move **one place to the right**.

- `data` is the board, and `size` is how many dishes are on it now.
- There is always at least one free place.
- `k` goes from `0` to `size`. When `k` is `size`, the new dish goes after the last one.

Return the board. Its length stays the same.

```python
def insert_at(data, size, k, value):
```

| Call | Returns |
|---|---|
| `insert_at(["rice", "soup", "cake", None], 3, 1, "fish")` | `["rice", "fish", "soup", "cake"]` |
| `insert_at(["rice", "soup", None, None], 2, 2, "tea")` | `["rice", "soup", "tea", None]` |
| `insert_at([None, None], 0, 0, "egg")` | `["egg", None]` |

<details><summary>Hint 1 — the idea</summary>

Make room first, then put the new dish in. Try it on paper with three coins in a row of four boxes: which coin must move first, so that no two coins land in the same box?

</details>

<details><summary>Hint 2 — the steps</summary>

If you move the dish at index `k` first, it lands on the next dish and that one is lost. So begin at the other end. `range` can count down when its third number is `-1`. Check by hand where your loop stops.

</details>

---

## Problem 4 — Off the Menu

<!-- stars: 2 -->

The same kind of board as problem 3. The dish at index `k` is sold out. Take it off, and move every dish after it **one place to the left**, so there is no gap.

- `size` is how many dishes are on the board now. It is at least 1.
- `k` goes from `0` to `size - 1`.
- The place that becomes free at the end holds `None`.

Return the board. Its length stays the same.

```python
def remove_at(data, size, k):
```

| Call | Returns |
|---|---|
| `remove_at(["rice", "fish", "soup", None], 3, 1)` | `["rice", "soup", None, None]` |
| `remove_at(["rice", "fish", "soup"], 3, 0)` | `["fish", "soup", None]` |
| `remove_at(["egg", None], 1, 0)` | `[None, None]` |

<details><summary>Hint 1 — the idea</summary>

This is problem 3 the other way around. Which dish moves first this time?

</details>

<details><summary>Hint 2 — the steps</summary>

Each place from `k` on takes the dish from the place on its right. The last dish has nothing on its right, so stop before it. After the loop, look at the board: one dish is there twice. What should be in that place?

</details>

---

## Problem 5 — Zeros to the End

<!-- stars: 2.5 -->

Move every `0` to the end of the list. The other numbers keep their order.

```python
def zeros_to_end(data):
```

| Call | Returns |
|---|---|
| `zeros_to_end([0, 5, 0, 3, 8])` | `[5, 3, 8, 0, 0]` |
| `zeros_to_end([4, 0, -2])` | `[4, -2, 0]` |
| `zeros_to_end([0, 0])` | `[0, 0]` |
| `zeros_to_end([])` | `[]` |

<details><summary>Hint 1 — the idea</summary>

Walk along the list once. When you meet a number that is not 0, where should it go? Keep that place in a variable.

</details>

<details><summary>Hint 2 — the steps</summary>

The variable starts at the front and moves one step only when you put a number there. When the walk ends, it tells you how many numbers are not 0. What must fill the rest of the list?

</details>

---

## Problem 6 — Merge Two Lines

<!-- stars: 3 -->

Two lines of children each stand from short to tall. Make **one** line that is also from short to tall.

`a` and `b` are lists of numbers, already in order from small to big. Return one list with all the numbers, in order from small to big. The two lists can have different lengths, and one can be empty.

```python
def merge_sorted(a, b):
```

| Call | Returns |
|---|---|
| `merge_sorted([1, 4, 9], [2, 4, 10])` | `[1, 2, 4, 4, 9, 10]` |
| `merge_sorted([5], [1, 2, 3])` | `[1, 2, 3, 5]` |
| `merge_sorted([], [6, 7])` | `[6, 7]` |

Both lists are already in order. Use that: you do not need to sort anything.

<details><summary>Hint 1 — the idea</summary>

Only the first child of each line can be the shortest one left. Compare these two, take the shorter one, and look again.

</details>

<details><summary>Hint 2 — the steps</summary>

Use two index variables, one for each list. Only the list you took from moves on. At some point one list has nothing left. What do you do with the rest of the other list?

</details>

---

## Problem 7 — Best Day to Sell *(optional)*

<!-- stars: 3 -->

`prices` holds the price of one gold coin on each day. You buy one coin on one day and sell it on a **later** day.

Return the biggest profit you can make. If you cannot make a profit, return `0`. An empty list gives `0` too.

```python
def best_profit(prices):
```

| Call | Returns |
|---|---|
| `best_profit([30, 12, 25, 9, 20])` | `13` |
| `best_profit([10, 8, 5])` | `0` |
| `best_profit([4])` | `0` |

In the first example, buy at 12 and sell at 25: 25 − 12 = 13. The lowest price is 9, but after it the best price is only 20, so that profit is 11.

<details><summary>Hint 1 — the idea</summary>

Stand on one day and say: "I sell today." Which earlier day was the best day to buy?

</details>

<details><summary>Hint 2 — the steps</summary>

Walk through the days once and remember two things: the lowest price so far, and the best profit so far. Think about what each new day can change.

</details>

---

## Problem 8 — Turn the Picture *(optional)*

<!-- stars: 3.5 -->

A picture is a list of rows. Turn it **90 degrees to the right**, like you turn a photo on your phone. Return the new picture.

Every row has the same length, and there is at least one row and one column. The picture does not have to be a square.

```python
def rotate_right(grid):
```

| Call | Returns |
|---|---|
| `rotate_right([[1, 2, 3], [4, 5, 6]])` | `[[4, 1], [5, 2], [6, 3]]` |
| `rotate_right([[1, 2], [3, 4]])` | `[[3, 1], [4, 2]]` |
| `rotate_right([[7, 8, 9]])` | `[[7], [8], [9]]` |

<details><summary>Hint 1 — the idea</summary>

Write the numbers on paper and turn the paper. Where does the left column go? Is it read from the top or from the bottom?

</details>

<details><summary>Hint 2 — the steps</summary>

How many rows does the new picture have? Build it one new row at a time. Each new row comes from one old column. Decide which way you walk along that column.

</details>
