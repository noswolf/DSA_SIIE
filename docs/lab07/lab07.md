# Lab 07 — Hash Tables

**Goal:** calculate where a key goes, and use `set` and `dict` to find things without searching.

Like the other labs, you will **not** use `input()`. Each problem is a **function**: it gets its values from its **parameters** and gives the answer back with **`return`**. A test file calls your functions and checks the answers.

> Before this lab: the Python guide pages of Module 7 (hashing, collisions, chaining, `dict` and `set`).

> This is **Lab 07 on this website**. It is not the course's Lab 5 notebook (its second half is about hash tables) or the course's Lab 7. You still do those.

---

## How to work

Each problem has its own file: `lab07_p1.py` for problem 1, `lab07_p2.py` for problem 2, and so on.

1. Open a problem on the website and press **Download lab07_pN.py**. Open it in IDLE or VS Code.
2. Do the example by hand first. On paper, draw the buckets, or write down what is in your set or dictionary after every step.
3. Write the Python. Keep the file name.
4. Run the tests. **On the website:** on the same problem page, press **Upload** and choose your file. The tests run by themselves. **On your computer:** put your files in the same folder as `test_lab07.py`, then run:

   ```
   python test_lab07.py        # all problems you have files for
   python test_lab07.py 4      # only problem 4
   ```

5. Read every `FAIL` line. It shows the call, the expected answer and your answer. Fix your file and upload it again.

### Rules

- No `input()`. No `print()` for the answer — use `return`.
- Problems 2 to 6 are practice for `set` and `dict`. If you ask `in` again and again, ask a set or a dictionary, not a list.
- Keep the function names exactly as written.
- Do not edit `test_lab07.py`.

### What to submit

| Problem | Submit |
|---|---|
| 1–6 | `lab07_p1.py` … `lab07_p6.py`, uploaded on each problem page |
| 7–8 (optional) | `lab07_p7.py` and `lab07_p8.py`, only if you want more practice |

---

## Problem 1 — Which Bucket?

<!-- stars: 1 -->

A school has `n` lockers with the numbers `0` to `n - 1`. The bag of a student goes into the locker `student number % n`.

`keys` is a list of student numbers. Return a **list** with the locker number of each student, in the same order. Two students may get the same locker.

```python
def find_buckets(keys, n):
```

| Call | Returns |
|---|---|
| `find_buckets([37, 50, 12], 7)` | `[2, 1, 5]` |
| `find_buckets([10, 21, 32], 10)` | `[0, 1, 2]` |
| `find_buckets([8, 15], 7)` | `[1, 1]` |
| `find_buckets([], 5)` | `[]` |

<details><summary>Hint 1 — the idea</summary>

Do one student first. Which operator gives the remainder?

</details>

<details><summary>Hint 2 — the steps</summary>

Start with an empty list for the answer. Go through `keys` with a loop. For each key, calculate the locker number and add it to the end of your list.

</details>

---

## Problem 2 — Count the Collisions

<!-- stars: 2 -->

The keys in `keys` go into a hash table with `n` buckets, one after the other. The bucket of a key is `key % n`. This table uses **chaining**: one bucket can hold many keys, so a key always stays in its own bucket.

A key makes a **collision** when its bucket already holds at least one key. Return how many keys make a collision. All keys are different.

```python
def count_collisions(keys, n):
```

| Call | Returns |
|---|---|
| `count_collisions([15, 22, 6], 7)` | `1` |
| `count_collisions([15, 22, 8], 7)` | `2` |
| `count_collisions([1, 2, 3], 7)` | `0` |
| `count_collisions([], 7)` | `0` |

In the second example all three keys get bucket 1. 15 finds it empty. 22 and 8 find it taken.

<details><summary>Hint 1 — the idea</summary>

You do not need to build the whole table. For each key, you only need to know one thing about its bucket. What is it?

</details>

<details><summary>Hint 2 — the steps</summary>

Keep the buckets that are already taken in a `set` (guide page "dict and set"). For each key: calculate its bucket, and ask if this bucket is in the set. If it is, count one collision. If it is not, add the bucket to the set.

</details>

---

## Problem 3 — Most Common Letter

<!-- stars: 2.5 -->

Return the letter that appears most often in `text`.

- Big and small letters are the same letter. Give the answer as a **small** letter.
- Do not count spaces. `text` has only letters and spaces.
- If two letters appear the same number of times, return the one that comes **first in the alphabet**.
- If there are no letters, return `""`.

```python
def common_letter(text):
```

| Call | Returns |
|---|---|
| `common_letter("Banana")` | `"a"` |
| `common_letter("Hello World")` | `"l"` |
| `common_letter("tea")` | `"a"` |
| `common_letter("")` | `""` |

In "tea" every letter appears once. `a` comes first in the alphabet.

<details><summary>Hint 1 — the idea</summary>

Two parts: first count every letter, then find the best one. What do you keep for each letter? Which is better for this, a set or a dictionary?

</details>

<details><summary>Hint 2 — the steps</summary>

`text.lower()` gives the text in small letters. Count in a dictionary, like in the guide page "Dictionaries". Then go through the dictionary and remember the best letter so far. A letter is better when its count is bigger. It is also better when the count is **equal** and the letter comes earlier: Python compares letters with `<`, so `"a" < "e"` is `True`.

</details>

---

## Problem 4 — In Both Lists

<!-- stars: 2.5 -->

Two friends write down the songs they like. Return a list of the songs that are in **both** lists.

- Every song is in the answer only **once**, even if a friend wrote it two times.
- Keep the order of the `first` list.

```python
def in_both(first, second):
```

| Call | Returns |
|---|---|
| `in_both(["Yellow", "Halo", "Creep"], ["Creep", "Yellow"])` | `["Yellow", "Creep"]` |
| `in_both(["Halo", "Halo"], ["Halo"])` | `["Halo"]` |
| `in_both(["Halo"], ["Creep"])` | `[]` |
| `in_both([], ["Creep"])` | `[]` |

<details><summary>Hint 1 — the idea</summary>

For each song of the first list you ask: is it in the second list? With a list this question is O(N). How can you make it O(1)?

</details>

<details><summary>Hint 2 — the steps</summary>

Make a set from `second`. Then go through `first` in order. A song goes into the answer when it is in the set **and** it is not in the answer yet. For the second question, you can keep another set with the songs you already took.

</details>

---

## Problem 5 — The Missing Card

<!-- stars: 2 -->

`deck` is a list with all the cards of a game. Every card is different. Someone mixes the cards and loses **one**. `hand` is a list with the cards that are left, in any order.

Return the card that is missing. Do not change the two lists.

```python
def missing_card(deck, hand):
```

| Call | Returns |
|---|---|
| `missing_card(["AS", "KS", "QS"], ["QS", "AS"])` | `"KS"` |
| `missing_card(["2H", "3H", "4H", "5H"], ["5H", "4H", "3H"])` | `"2H"` |
| `missing_card(["AS"], [])` | `"AS"` |

`"AS"` is the ace of spades, `"KS"` is the king of spades, `"2H"` is the two of hearts.

<details><summary>Hint 1 — the idea</summary>

Which list do you walk through, and which list do you ask? Try it with the first example: what question do you ask about each card of the deck?

</details>

<details><summary>Hint 2 — the steps</summary>

Put the cards of `hand` into a set. Then go through `deck`. The first card that is not in the set is the answer.

</details>

---

## Problem 6 — Pairs That Make N

<!-- stars: 3.5 -->

Take one number from `first` and one number from `second`. How many pairs have the sum `n`?

The same number can be in a list many times. Each copy counts, so it makes its own pair.

```python
def count_pairs(first, second, n):
```

| Call | Returns |
|---|---|
| `count_pairs([1, 2, 3], [4, 5, 6], 7)` | `3` |
| `count_pairs([2, 2], [5, 5, 5], 7)` | `6` |
| `count_pairs([1, 2], [3, 4], 10)` | `0` |
| `count_pairs([], [1], 1)` | `0` |

In the first example the pairs are 1 + 6, 2 + 5 and 3 + 4. In the second example each 2 makes a pair with each 5: 2 × 3 = 6 pairs.

<details><summary>Hint 1 — the idea</summary>

Two loops, one inside the other, look at every pair: that is O(N²). Try it with one loop. You hold a 2 and the sum must be 7. Which number do you need from the second list? How many copies of it are there?

</details>

<details><summary>Hint 2 — the steps</summary>

First go through `second` and count every number in a dictionary. Then go through `first`. For each number, calculate its partner: the sum minus this number. Add the count of the partner to your answer. `counts.get(partner, 0)` gives 0 when the partner is not there.

</details>

---

## Problem 7 — Buckets of Lists *(optional)*

<!-- stars: 3 -->

Build a hash table with chaining. The table is a list of `n` buckets, and every bucket is a list.

Put the keys in one after the other. The bucket of a key is `key % n`, and a new key goes to the **end** of the list in its bucket. If the key is **already** in the table, do not put it in again. Return the table.

```python
def make_table(keys, n):
```

| Call | Returns |
|---|---|
| `make_table([12, 30, 7], 5)` | `[[30], [], [12, 7], [], []]` |
| `make_table([4, 4, 6], 2)` | `[[4, 6], []]` |
| `make_table([], 3)` | `[[], [], []]` |

<details><summary>Hint 1 — the idea</summary>

First make a table with `n` empty buckets. Look at the box "Make empty buckets" on the guide page "Chaining". Which of the two ways is right?

</details>

<details><summary>Hint 2 — the steps</summary>

Then go through the keys. Calculate the bucket number. `table[number]` is a normal list: ask if the key is already in it, and add it to the end if it is not. You do not have to look in the other buckets. Why?

</details>

---

## Problem 8 — First Letter Seen Once *(optional)*

<!-- stars: 2.5 -->

Return the **first** letter of `text` that appears only **once** in the whole text. If there is no such letter, return `""`. `text` has only small letters.

```python
def first_single(text):
```

| Call | Returns |
|---|---|
| `first_single("level")` | `"v"` |
| `first_single("banana")` | `"b"` |
| `first_single("aabb")` | `""` |
| `first_single("")` | `""` |

In "level", `l` and `e` appear two times. `v` appears once.

<details><summary>Hint 1 — the idea</summary>

You read the first letter. Can you already say that it appears only once? What must you know first?

</details>

<details><summary>Hint 2 — the steps</summary>

Go through the text two times. The first time, count every letter in a dictionary. The second time, look at the letters in order and stop at the first one with the count 1.

</details>
