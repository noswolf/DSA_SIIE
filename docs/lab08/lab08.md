# Lab 08 — Sorting

**Goal:** put things in order, and use the order to solve problems.

Like the other labs, you will **not** use `input()`. Each problem is a **function**: it gets its values from its **parameters** and gives the answer back with **`return`**. A test file calls your functions and checks the answers.

> Before this lab: the Python guide pages of Module 8 (bubble, selection, insertion and merge sort).

> This is **Lab 08 on this website**. It is not the course's Lab 6 notebook, where you write bubble, selection and insertion sort yourself. You still do those.

---

## How to work

Each problem has its own file: `lab08_p1.py` for problem 1, `lab08_p2.py` for problem 2, and so on.

1. Open a problem on the website and press **Download lab08_pN.py**. Open it in IDLE or VS Code.
2. Do the example by hand first. Write the list on small pieces of paper and move them.
3. Write the Python. Keep the file name.
4. Run the tests. **On the website:** on the same problem page, press **Upload** and choose your file. The tests run by themselves. **On your computer:** put your files in the same folder as `test_lab08.py`, then run:

   ```
   python test_lab08.py        # all problems you have files for
   python test_lab08.py 4      # only problem 4
   ```

5. Read every `FAIL` line. It shows the call, the expected answer and your answer. Fix your file and upload it again.

### Rules

- No `input()`. No `print()` for the answer — use `return`.
- Problems 1, 5, 6 and 8: do not use `sort()` or `sorted()`. One walk through the list is enough. The tests check it. In all other problems you may use them (guide page "Python's own sort").
- Do not change the list you get, unless the problem says so. `sorted(nums)` makes a new list. `nums.sort()` changes the old one.
- Keep the function names exactly as written.
- Do not edit `test_lab08.py`.

### What to submit

| Problem | Submit |
|---|---|
| 1–6 | `lab08_p1.py` … `lab08_p6.py`, uploaded on each problem page |
| 7–8 (optional) | only if you want more practice |

---

## Problem 1 — Wrong Neighbours

<!-- stars: 1 -->

Two neighbours are **wrong** when the left one is bigger than the right one. Count the wrong neighbours in `nums`. A sorted list has 0.

```python
def wrong_neighbours(nums):
```

| Call | Returns |
|---|---|
| `wrong_neighbours([1, 5, 3, 4])` | `1` |
| `wrong_neighbours([4, 3, 2, 1])` | `3` |
| `wrong_neighbours([1, 2, 2, 3])` | `0` |
| `wrong_neighbours([])` | `0` |

In the first example only 5 and 3 are wrong. In the third example 2 and 2 are equal, and that is fine.

<details><summary>Hint 1 — the idea</summary>

This is the "compare" part of bubble sort, without the swap. How many pairs of neighbours does a list with 4 numbers have? Draw them: (0,1), (1,2), (2,3).

</details>

<details><summary>Hint 2 — the steps</summary>

1. Start a counter at 0.
2. Loop over the index `i` of the **left** neighbour. The right neighbour is at `i + 1`.
3. If the left one is bigger, add 1 to the counter.
4. Return the counter after the loop.

</details>

<details><summary>Hint 3 — watch out</summary>

`IndexError`? The last number has no right neighbour, so the loop must stop one place earlier: `range(len(nums) - 1)`.

</details>

---

## Problem 2 — Rank the Scores

<!-- stars: 2 -->

After a game, everybody wants to know their place. The highest score gets rank `1`. Return a list with the rank of every score, **in the same order as `scores`**.

Equal scores get the same rank. The rank is 1 + the number of people who have **more** points.

```python
def ranks(scores):
```

| Call | Returns |
|---|---|
| `ranks([50, 90, 70])` | `[3, 1, 2]` |
| `ranks([80, 80, 60])` | `[1, 1, 3]` |
| `ranks([5])` | `[1]` |
| `ranks([])` | `[]` |

In the second example two people share rank 1. The third person has two people in front, so the rank is 3, not 2.

<details><summary>Hint 1 — the idea</summary>

Sort the scores from big to small and write them down: 90, 70, 50. Now you can read the rank of each score from its place in this line.

</details>

<details><summary>Hint 2 — the steps</summary>

1. Make a new list, sorted from big to small. Do not change `scores`: you need its order for the answer.
2. Go through the old list. For each score, find its **first** place in the sorted list.
3. The rank is this place + 1, because the first index is 0.

</details>

<details><summary>Hint 3 — watch out</summary>

`some_list.index(x)` gives the first place of `x`. This is good for equal scores: both find the same place. For [80, 80, 60], the places are 0, 0 and 2.

</details>

---

## Problem 3 — The Middle Score

<!-- stars: 2 -->

The **median** is the number in the middle, when all numbers stand in order.

- Odd number of items: return the one in the middle.
- Even number of items: there are two in the middle. Return their average (add them and divide by 2).

`nums` has at least one number. Do not change it.

```python
def median(nums):
```

| Call | Returns |
|---|---|
| `median([7, 1, 5])` | `5` |
| `median([4, 1, 3, 2])` | `2.5` |
| `median([10])` | `10` |

In order the first list is 1, **5**, 7. The second list is 1, **2, 3**, 4, and (2 + 3) / 2 is 2.5.

<details><summary>Hint 1 — the idea</summary>

First put the numbers in order. Then write the indexes under them. For 5 numbers the middle index is 2, for 7 numbers it is 3. How do you calculate it from the length?

</details>

<details><summary>Hint 2 — the steps</summary>

1. Make a sorted copy.
2. `middle = len(nums) // 2`.
3. Is the length odd? Then the number at `middle` is the answer.
4. Is it even? Then `middle` is the **right** one of the two. The other one is just before it.

</details>

<details><summary>Hint 3 — watch out</summary>

Try it with 4 numbers: `4 // 2` is 2. The indexes are 0, 1, 2, 3 and the two in the middle are 1 and 2. For the average use `/`, not `//`.

</details>

---

## Problem 4 — Short Words First

<!-- stars: 2 -->

Return a new list with the words in order of their **length**, the shortest first. Words with the same length stand in the order of the **alphabet**. All words are in small letters.

```python
def short_first(words):
```

| Call | Returns |
|---|---|
| `short_first(["pear", "fig", "kiwi"])` | `["fig", "kiwi", "pear"]` |
| `short_first(["bb", "a", "ab"])` | `["a", "ab", "bb"]` |
| `short_first([])` | `[]` |

<details><summary>Hint 1 — the idea</summary>

`sorted(words)` sorts by the alphabet. `sorted(words, key=len)` sorts by the length. Here you need both. What happens if you do one after the other?

</details>

<details><summary>Hint 2 — the steps</summary>

Way A: sort two times. Python's sort is **stable**: equal items keep their old order. So which sort must come last, the important one or the other one?

Way B: write a small function that gives back a tuple with two things: first the length, then the word. Use it as `key`.

</details>

<details><summary>Hint 3 — watch out</summary>

Python compares tuples from the left. `(3, "fig")` comes before `(4, "kiwi")` because 3 < 4. When the first items are equal, it compares the second items.

</details>

---

## Problem 5 — Three Colours

<!-- stars: 2.5 -->

A box holds red, white and blue balls. Return a new list with all the red ones first (`"R"`), then the white ones (`"W"`), then the blue ones (`"B"`).

Do **not** use `sort()` or `sorted()`. You can do it with one walk through the list.

```python
def three_colours(balls):
```

| Call | Returns |
|---|---|
| `three_colours(["B", "R", "W", "R"])` | `["R", "R", "W", "B"]` |
| `three_colours(["W", "W"])` | `["W", "W"]` |
| `three_colours([])` | `[]` |

<details><summary>Hint 1 — the idea</summary>

Imagine that you do this with real balls and three empty boxes. You never compare two balls. What do you do with each ball?

</details>

<details><summary>Hint 2 — the steps</summary>

There are two good ways:

- Three empty lists. Put every ball into the list of its colour. Join the three lists at the end.
- Three counters. Count every colour. Then build the answer: `["R"] * reds` makes a list with this many `"R"`.

</details>

<details><summary>Hint 3 — watch out</summary>

The alphabet does not help here: B < R < W, but we want R, W, B.

</details>

---

## Problem 6 — Squares in Order

<!-- stars: 3 -->

`nums` is **sorted**, but it can have negative numbers. Return a sorted list with the **square** of every number (the square of 3 is 3 × 3 = 9).

Do **not** use `sort()` or `sorted()`. The order of `nums` helps you.

```python
def sorted_squares(nums):
```

| Call | Returns |
|---|---|
| `sorted_squares([-4, -1, 0, 3])` | `[0, 1, 9, 16]` |
| `sorted_squares([1, 2, 3])` | `[1, 4, 9]` |
| `sorted_squares([-3, -2])` | `[4, 9]` |
| `sorted_squares([])` | `[]` |

Just squaring gives 16, 1, 0, 9. This is not sorted, because (-4) × (-4) is 16.

<details><summary>Hint 1 — the idea</summary>

Write the squares under `[-4, -1, 0, 3]`: 16, 1, 0, 9. Where can the **biggest** square be? Only at two places. Which ones?

</details>

<details><summary>Hint 2 — the steps</summary>

Put one finger on the first number and one finger on the last. Which of the two squares is bigger? Write it down. Which finger has to move now, and in which direction? Go on until every number is used. This is merging, from the outside to the inside.

</details>

<details><summary>Hint 3 — watch out</summary>

You find the biggest square **first**, but it must stand **last** in the answer. So collect the squares from big to small, and turn the list around at the end with `result[::-1]`. Check the last number: when both fingers are on it, is it still added?

</details>

---

## Problem 7 — Closest to Home *(optional)*

<!-- stars: 2.5 -->

Every point is a tuple `(x, y)`. Home is `(0, 0)`. Return a new list, the point closest to home first. The same distance: keep the old order.

The distance is √(x² + y²). You do not need the root: if x² + y² is smaller, the root is smaller too.

```python
def closest_first(points):
```

| Call | Returns |
|---|---|
| `closest_first([(3, 4), (1, 1), (0, 2)])` | `[(1, 1), (0, 2), (3, 4)]` |
| `closest_first([(0, 5), (5, 0)])` | `[(0, 5), (5, 0)]` |

<details><summary>Hint 1 — the idea</summary>

Which number do you want to sort by? Calculate it for the three points of the first example.

</details>

<details><summary>Hint 2 — the steps</summary>

Write a small function that gets one point and returns x² + y². Give this function to `sorted` as `key`, without brackets: `key=far`, not `key=far()`.

</details>

---

## Problem 8 — Merge the Queues *(optional)*

<!-- stars: 3 -->

In Lab 05 you merged two lists. This time you write down **where** each one came from.

Two queues of people stand in front of a door. Everybody has a ticket number, and each queue is already **sorted**. Let them in through one door, the smallest number first.

Return a list of strings that says **who comes from where**: `"1"` when the next person comes from the first queue, `"2"` when they come from the second. Equal numbers: the first queue goes first. Do not use `sort()` or `sorted()`.

```python
def merge_queues(first, second):
```

| Call | Returns |
|---|---|
| `merge_queues([2, 7], [3, 5])` | `["1", "2", "2", "1"]` |
| `merge_queues([4], [4])` | `["1", "2"]` |
| `merge_queues([], [1, 2])` | `["2", "2"]` |

In the first example the order is 2 (first queue), 3, 5 (second queue), 7 (first queue).

<details><summary>Hint 1 — the idea</summary>

Only the first person of each queue can be next. Look at the guide page "Merge sort".

</details>

<details><summary>Hint 2 — the steps</summary>

Keep one index for each queue. While both queues have people: compare the two in front, write down `"1"` or `"2"`, and move this index. When one queue is empty, everybody in the other queue goes in.

</details>
