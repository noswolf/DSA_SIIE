# Lab 03 — Counting steps and Big-O

**Goal:** count how much work a function does, and write code that stays fast when the input is big.

Like the other labs, you will **not** use `input()`. Problems 1, 2, 3 and 8 are **functions**: each one gets its values from its **parameters** and gives the answer back with **`return`**. A test file calls your functions and checks the answers. Problems 7 and 9 are **graphs** in a notebook (`.ipynb`): you time code with `timeit`, look at how the time grows, and your TA checks your notebook.

- **Do in class:** problems 1, 2, 3, 7, 8 and 9.
- **Not needed:** problem 4 (it stays on the site, greyed out).
- **Challenges (optional):** problems 5 and 6. They need a set or a dictionary in a new way. Try them if you have time. They do not count.

> Before this lab: the Python guide pages of Module 3 (graphs with matplotlib, counting steps, Big-O, measuring time with `timeit`).

---

## How to work

Each problem has its own file: `lab03_p1.py` for problem 1, `lab03_p2.py` for problem 2, and so on. This is the same as Lab 01 and Lab 02.

1. Open a problem on the website and press **Download lab03_pN.py**. Open it in IDLE or VS Code.
2. Read it. Write down the **inputs** (parameters) and the **output** (what you return), and work out 2–3 examples by hand. For the "steps" problems, count the steps on paper too.
3. Write the Python. Keep the file name.
4. Run the tests. **On the website:** on the same problem page, press **Upload** and choose your file. The tests run by themselves. **On your computer:** put your files in the same folder as `test_lab03.py`, then run:

   ```
   python test_lab03.py        # all problems you have files for
   python test_lab03.py 8      # only problem 8
   ```

5. Read every `FAIL` line, fix your file, and upload it again.

A `TOO SLOW` line means your answer may be right, but your code needs too many steps for a big input. Think about Big-O.

The tests only use your `import`, `def` and `class` lines. Code that draws graphs or measures time is not run by the tests.

**Problems 7 and 9 are different:** do them in a notebook (`.ipynb`), not in a `.py` file. They have no website test: your TA checks your notebook (the code, the graph and your answers). See "Or work in Google Colab" below to get the notebook.

### Or work in Google Colab (one notebook)

Prefer Google Colab? One notebook holds every problem, and there is nothing to install. Upload one file, and the website tests every problem at once.

1. Open the starter notebook: [Open lab03.ipynb in Colab](https://colab.research.google.com/github/noswolf/DSA_SIIE/blob/main/docs/lab03/lab03.ipynb). Sign in with your Google account.
2. Press **File → Save a copy in Drive**. Work in your copy, or your work is lost.
3. Write the Python in its cell. Run the **Check** cell under it: it shows ✓ or ✗ for each example, the same examples as the website. A ✗ never stops **Runtime → Run all**, so you can work on the problems in any order.
4. Press **File → Download → Download .ipynb**.
5. On the website, open **Lab 03 · Python** and press **Upload your .ipynb**. The tests run on **every** problem at once. Read every `FAIL` line, fix your notebook, and upload again.

### Rules

- No `input()`. No `print()` for the answer — use `return`.
- The tests do **not** need matplotlib. Drawing graphs is for practice (see "Draw it" under problems 1 and 2). Problems 7 and 9 are graphs in your notebook, checked by your TA.
- The challenges (problems 5 and 6) have one **big** test (100,000 numbers). Each problem must finish in 5 seconds.
- Do not edit `test_lab03.py`.

### What to submit

| Problem | Submit |
|---|---|
| 1, 2, 3, 8 (and the challenges 5, 6 if you try them) | `lab03_p1.py`, `lab03_p2.py`, `lab03_p3.py`, `lab03_p8.py`, uploaded on each problem page |
| 7 and 9 | your notebook `lab03.ipynb` (Colab, Jupyter or VS Code): your TA checks the code, the graph and your answers in class |

Working in Colab for every problem? Upload your `lab03.ipynb` once: it counts for problems 1, 2, 3, 8, 5 and 6. Problems 7 and 9 are in the same notebook.

---

## Problem 1 — Count the Pairs

<!-- stars: 1.5 -->

Think of a list with `n` items. Its **positions** are 0, 1, 2, … n − 1. A **pair** is two different positions `i` and `j`, with `i` before `j` (`i < j`).

**Worked example, n = 3.** The positions are 0, 1, 2. Write every pair by hand:

| i | j | pair |
|---|---|---|
| 0 | 1 | (0, 1) |
| 0 | 2 | (0, 2) |
| 1 | 2 | (1, 2) |

There are **3** pairs. (1, 0) is not new: it is the pair (0, 1) again. (1, 1) is not a pair: it is one position.

This code visits every pair once. Each visit is **one step**:

```python
for i in range(n):
    for j in range(i + 1, n):
        ...   # one step
```

For n = 3: when `i = 0`, `j` is 1 and 2 (2 steps). When `i = 1`, `j` is 2 (1 step). When `i = 2`, `j` has nothing left (0 steps). Total: 2 + 1 + 0 = **3** steps, the same as the table.

**Your task:** return how many steps the code does for a given `n`. Use the two loops and count. (For fun: can you find a formula after?)

```python
def count_pairs(n):
```

| Call | Returns |
|---|---|
| `count_pairs(0)` | `0` |
| `count_pairs(2)` | `1` |
| `count_pairs(4)` | `6` |
| `count_pairs(10)` | `45` |

**Draw it (optional):** make `xs = list(range(1, 51))` and `ys = [count_pairs(n) for n in xs]`, then `plt.plot(xs, ys)`. The curve bends up: this is **O(N²)**.

<details><summary>Hint 1 — the idea</summary>

Start a counter at 0. Put `count = count + 1` where the `...` is. Return the counter after both loops.

</details>

<details><summary>Hint 2 — the steps</summary>

`count = 0` · `for i in range(n):` · inside it `for j in range(i + 1, n):` · inside that `count = count + 1` · after the loops `return count`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
count = 0
for i from 0 to n - 1:
    for j from i + 1 to n - 1:
        count = count + 1
return count
```

</details>

---

## Problem 2 — Linear Search with Steps

<!-- stars: 2 -->

### Problem description

**Linear search** is the simplest way to find a value in a list. You check the items **one by one**, from the first to the last:

- Look at the item at index 0. Is it `target`? If yes, you found it: stop.
- If not, look at the next index, and so on.
- If you reach the end of the list, `target` is not there.

Each item you look at is **one step**. So the function also counts how many items it looked at.

### Constraints

- Use a loop and indexing (`nums[i]`) only.
- Do **not** use `nums.index()`, `in`, `enumerate()` or slicing (`nums[a:b]`).
- `nums` can be empty. It can hold the same number more than once: return the **first** index.

### Output format

Return a **tuple** of two numbers: `(index, steps)`.

- `index`: the first index where `nums[index] == target`, or `-1` if `target` is not in the list.
- `steps`: how many items you looked at.

### Examples

`linear_search([4, 8, 1, 9], 1)`: look at 4 (step 1), 8 (step 2), 1 (step 3): found at index 2. Return `(2, 3)`.

`linear_search([4, 8, 1, 9], 7)`: look at all 4 items, none is 7. Return `(-1, 4)`.

```python
def linear_search(nums, target):
```

| Call | Returns |
|---|---|
| `linear_search([4, 8, 1, 9], 1)` | `(2, 3)` |
| `linear_search([4, 8, 1, 9], 4)` | `(0, 1)` |
| `linear_search([4, 8, 1, 9], 7)` | `(-1, 4)` |
| `linear_search([], 7)` | `(-1, 0)` |

**Draw it (optional):** for N = 10, 20, … 100, search for a number that is not in `list(range(N))`, and plot the steps against N. The line is straight: this is **O(N)**.

<details><summary>Hint 1 — the idea</summary>

Go over the indexes. Add 1 to `steps` before you compare. When the item is `target`, return at once.

</details>

<details><summary>Hint 2 — the steps</summary>

`steps = 0` · `for i in range(len(nums)):` · `steps = steps + 1` · `if nums[i] == target: return (i, steps)` · after the loop `return (-1, steps)`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
steps = 0
for each index i of nums:
    steps = steps + 1
    if nums[i] is target: return (i, steps)
return (-1, steps)
```

</details>

---

## Problem 3 — Halvings

<!-- stars: 1.5 -->

Start with `n`. Divide it by 2 (with `//`) again and again until it is 1. Return how many times you divided.

This number grows very slowly: it is about **log₂ n**. Even for n = 1,000,000 you divide only 19 times.

```python
def halvings(n):
```

| Call | Returns |
|---|---|
| `halvings(1)` | `0` |
| `halvings(8)` | `3` |
| `halvings(10)` | `3` |
| `halvings(1000000)` | `19` |

`n` is 1 or more. `10 → 5 → 2 → 1` is 3 times.

<details><summary>Hint 1 — the idea</summary>

A while loop that runs while `n > 1`. Each time, halve `n` and add 1 to the count.

</details>

<details><summary>Hint 2 — the steps</summary>

`count = 0` · `while n > 1:` · `n = n // 2` and `count = count + 1` · after the loop `return count`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
count = 0
while n > 1:
    n = n // 2
    count = count + 1
return count
```

</details>

---

## Problem 4 — Binary Search with Steps *(skip: not needed)*

<!-- stars: 3 -->

`nums` is **sorted** from small to big, with no repeated numbers. Find `target` with **binary search**:

- Keep two ends: `lo = 0` and `hi = len(nums) - 1`.
- While `lo <= hi`: look at the middle `mid = (lo + hi) // 2`. That is **one step**.
  - If `nums[mid]` is `target`, you found it.
  - If `nums[mid]` is smaller than `target`, the answer can only be on the right: `lo = mid + 1`.
  - Else it can only be on the left: `hi = mid - 1`.

Return a **tuple** `(index, steps)`. If `target` is not there, return `(-1, steps)`.

```python
def binary_search(nums, target):
```

| Call | Returns |
|---|---|
| `binary_search([1, 3, 5, 7, 9, 11, 13], 7)` | `(3, 1)` |
| `binary_search([1, 3, 5, 7, 9, 11, 13], 11)` | `(5, 2)` |
| `binary_search([1, 3, 5, 7, 9, 11, 13], 4)` | `(-1, 3)` |
| `binary_search([], 4)` | `(-1, 0)` |

For 1,000,000 numbers, linear search can need 1,000,000 steps. Binary search needs at most 20: **O(log N)**.

<details><summary>Hint 1 — the idea</summary>

Each step looks at the middle and throws away half of what is left. Count one step each time you compute `mid`.

</details>

<details><summary>Hint 2 — the steps</summary>

`lo, hi, steps = 0, len(nums) - 1, 0` · `while lo <= hi:` · `mid = (lo + hi) // 2` · `steps += 1` · three cases: `==` → `return (mid, steps)`, `<` → `lo = mid + 1`, else `hi = mid - 1` · after the loop `return (-1, steps)`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
lo = 0, hi = last index, steps = 0
while lo <= hi:
    mid = (lo + hi) // 2
    steps = steps + 1
    if nums[mid] == target: return (mid, steps)
    if nums[mid] < target: lo = mid + 1
    else: hi = mid - 1
return (-1, steps)
```

</details>

---

## Problem 5 — Has a Duplicate? *(challenge: optional)*

<!-- stars: 3 · speed -->

> **Challenge, optional.** This problem does not count. It needs a new idea: a **set** or a **dictionary** used to remember what you have seen. Do problems 1, 2, 3, 7, 8 and 9 first.

Return `True` if some number appears **more than once** in `nums`, else `False`.

The big test has 100,000 numbers and must finish in 5 seconds. Comparing every pair is O(N²): about 5,000,000,000 comparisons. That is too slow. Find an **O(N)** way.

```python
def has_duplicate(nums):
```

| Call | Returns |
|---|---|
| `has_duplicate([3, 1, 4, 1, 5])` | `True` |
| `has_duplicate([3, 1, 4])` | `False` |
| `has_duplicate([])` | `False` |
| `has_duplicate([7, 7])` | `True` |

<details><summary>Hint 1 — the idea</summary>

Remember the numbers you have already seen. `x in seen` is O(1) when `seen` is a **set** or a **dictionary**, but O(N) when it is a list.

</details>

<details><summary>Hint 2 — the steps</summary>

`seen = set()` · `for x in nums:` · if `x in seen`: return `True` · else `seen.add(x)` · after the loop return `False`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
seen = empty set
for each x in nums:
    if x is in seen: return True
    add x to seen
return False
```

</details>

---

## Problem 6 — Two Sum *(challenge: optional)*

<!-- stars: 3.5 · speed -->

> **Challenge, optional.** This problem does not count. The fast way needs a **dictionary** used in a new way. Do problems 1, 2, 3, 7, 8 and 9 first.

Find two **different positions** `i < j` with `nums[i] + nums[j] == target`. Return the tuple `(i, j)`.

**What is a position?** It is the index of an item. In `nums = [3, 2, 4]`, position 0 holds 3, position 1 holds 2, position 2 holds 4.

**Example:** `nums = [3, 2, 4]`, `target = 6`.

- Positions 0 and 1: 3 + 2 = 5. No.
- Positions 0 and 2: 3 + 4 = 7. No.
- Positions 1 and 2: 2 + 4 = 6. **Yes.** Return `(1, 2)`.
- 3 + 3 is also 6, but both 3s would be position 0. You cannot use one position two times.

If there are many answers, return the one with the **smallest `j`**. If that `j` has many `i`, return the **smallest `i`**. If there is no answer, return `(-1, -1)`.

The big test has 100,000 numbers: checking every pair is too slow. Find an **O(N)** way.

```python
def two_sum(nums, target):
```

| Call | Returns |
|---|---|
| `two_sum([2, 7, 11, 15], 9)` | `(0, 1)` |
| `two_sum([3, 2, 4], 6)` | `(1, 2)` |
| `two_sum([3, 3, 3], 6)` | `(0, 1)` |
| `two_sum([1, 2], 7)` | `(-1, -1)` |

<details><summary>Hint 1 — the idea</summary>

Go from left to right. At position `j`, the partner you need is `target - nums[j]`. Keep a **dictionary** from a number to the **first** index where you saw it. Then "have I seen the partner?" is one O(1) look-up.

</details>

<details><summary>Hint 2 — the steps</summary>

`first = {}` · `for j in range(len(nums)):` · `need = target - nums[j]` · if `need in first`: `return (first[need], j)` · if `nums[j]` is not in `first` yet: `first[nums[j]] = j` · after the loop `return (-1, -1)`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
first = empty dictionary
for j from 0 to the last index:
    need = target - nums[j]
    if need is a key of first: return (first[need], j)
    if nums[j] is not a key of first: first[nums[j]] = j
return (-1, -1)
```

Check the order: look for the partner **before** you add `nums[j]`, so `i` and `j` are never the same position.

</details>

---

## Problem 7 — Time It and Plot It *(check: by TA)*

<!-- stars: 2 -->

Measure how the running time of two functions grows when `n` grows, and draw both in one graph. The real DSA labs check Big-O this way. There is no test for this problem: **your TA checks your notebook in class**, the same as last year's labs.

Use your `count_pairs` from problem 1 (O(N²)) and Python's `sum(range(n))` (O(N)).

**Get ready:** Do it in your **notebook** (`.ipynb`): open [lab03.ipynb in Colab](https://colab.research.google.com/github/noswolf/DSA_SIIE/blob/main/docs/lab03/lab03.ipynb), or open the same file in Jupyter or VS Code. Use the problem 7 cell: it already has the imports. The notebook needs your `count_pairs`: write it in the problem 1 cell (or paste it from your `lab03_p1.py`) and run that cell first.

1. Make the sizes: `ns = np.linspace(10, 500, 20, dtype=int)` gives 20 whole numbers from 10 to 500.

2. For each `n` in `ns`, time each function with `timeit.timeit`, 10 runs each. Put the times in two lists.

   ```python
   t = timeit.timeit('count_pairs(n)', setup=f'n={n}', globals=globals(), number=10)
   ```

3. Draw both lists against `ns` in **one** graph with `plt.plot`. Add `plt.xlabel`, `plt.ylabel`, `plt.title` and `plt.legend`.

Write your answers in the answer cell under the graph. Your TA reads them and may ask you to explain:

- Which line goes up faster? Why?
- What is the Big-O of each line?
- When `n` is two times bigger, about how many times longer does each line take?

<details><summary>Hint 1 — the idea</summary>

`timeit.timeit` runs the code `number` times and returns the **total** seconds. `setup=f'n={n}'` gives the code its `n`, and `globals=globals()` lets it see your `count_pairs`. Keep one list of times for each function.

</details>

<details><summary>Hint 2 — the steps</summary>

`t_pairs = []` · `t_sum = []` · `for n in ns:` append the time of `'count_pairs(n)'` to `t_pairs`, and the time of `'sum(range(n))'` to `t_sum` · then `plt.plot(ns, t_pairs, label='count_pairs: O(N²)')` and `plt.plot(ns, t_sum, label='sum: O(N)')`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
ns = 20 sizes from 10 to 500
t_pairs = empty list, t_sum = empty list
for each n in ns:
    add timeit of count_pairs(n), 10 runs, to t_pairs
    add timeit of sum(range(n)), 10 runs, to t_sum
plot ns against t_pairs, and ns against t_sum, each with a label
add the x label, the y label, a title and the legend
```

</details>

---

## Problem 8 — In All Three Lists

<!-- stars: 2 -->

### Problem description

You get three lists of numbers: `a`, `b` and `c`. Is there **one number that is in all three lists**? Return `True` if yes, `False` if no.

### Constraints

- Use loops and `if` only. Do **not** use a set or a dictionary.
- A list can be empty. The three lists can have different lengths.

### Output format

Return a bool: `True` or `False` (not the string `"True"`).

### Examples

`in_all_three([50, 20, 80], [40, 30, 20], [20, 70, 90])`: 20 is in `a`, in `b` and in `c`. Return `True`.

`in_all_three([40, 60, 80, 100], [10, 30, 50, 60], [10, 20, 30, 40])`: 60 is in `a` and `b` but not in `c`. 10 and 30 are in `b` and `c` but not in `a`. No number is in all three. Return `False`.

```python
def in_all_three(a, b, c):
```

| Call | Returns |
|---|---|
| `in_all_three([50, 20, 80], [40, 30, 20], [20, 70, 90])` | `True` |
| `in_all_three([40, 60, 80, 100], [10, 30, 50, 60], [10, 20, 30, 40])` | `False` |
| `in_all_three([1], [1], [1])` | `True` |
| `in_all_three([], [1, 2], [1, 2])` | `False` |

Problem 9 times two ways to solve this problem: three loops, and `in`.

---

## Problem 9 — Two Ways, One Graph *(check: by TA)*

<!-- stars: 2 -->

Two functions can solve the **same** problem with a different number of steps. Time both and see it on a graph. There is no test for this problem: **your TA checks your notebook in class**, the same as last year's labs.

**Get ready:** Do it in your **notebook** (`.ipynb`): open [lab03.ipynb in Colab](https://colab.research.google.com/github/noswolf/DSA_SIIE/blob/main/docs/lab03/lab03.ipynb), or open the same file in Jupyter or VS Code. Use the problem 9 cell: it already has the imports and the two functions below.

```python
def way1(a, b, c):
    # Way 1: three loops, one inside the other. O(N^3)
    for x in a:
        for y in b:
            for z in c:
                if x == y and y == z:
                    return True
    return False

def way2(a, b, c):
    # Way 2: one loop, and `in` (a hidden loop) for b and c. O(N^2)
    for x in a:
        if x in b and x in c:
            return True
    return False
```

The two ways:

- **Way 1, three loops:** a loop over `a`, inside it a loop over `b`, inside it a loop over `c`. For lists of length n that is n × n × n steps: **O(N³)**.
- **Way 2, `in`:** one loop over `a`, and for each `x` ask `x in b and x in c`. Each `in` on a list is a hidden loop of n steps, so this is about n × 2n steps: **O(N²)**.

Both ways give the same answers. Time them like this:

1. Make the sizes: `ns = np.linspace(10, 150, 8, dtype=int)` gives 8 whole numbers from 10 to 150.
2. For each `n`, make three lists with **no** common number, so nothing is found and every loop runs to the end (the worst case):

   ```python
   a = list(range(0, n))
   b = list(range(n, 2 * n))
   c = list(range(2 * n, 3 * n))
   ```

3. Time each way 5 times with `timeit`, the same way as the Python guide page "Measuring time with timeit":

   ```python
   def run1():
       way1(a, b, c)
   t1.append(timeit.timeit(run1, number=5))
   ```

4. Draw both lists of times against `ns` in **one** graph. Add `plt.xlabel`, `plt.ylabel`, `plt.title` and `plt.legend`.

Write your answers in the answer cell under the graph. Your TA reads them and may ask you to explain:

- Which way is faster for big `n`? Why?
- When `n` is two times bigger, about how many times longer does each way take? (Hint: 2 × 2 × 2 and 2 × 2.)

