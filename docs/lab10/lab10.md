# Lab 10 — Stacks

**Goal:** use a stack when the newest thing must come out first.

Like the other labs, you will **not** use `input()`. Each problem is a **function**: it gets its values from its **parameters** and gives the answer back with **`return`**. A test file calls your functions and checks the answers.

> Before this lab: the Python guide pages of Module 10 (push, pop, top).

> This is **Lab 10 on this website**. It is not the course's Lab 8 notebook. There you finish a stack class and check brackets. You still do those.

---

## How to work

Each problem has its own file: `lab10_p1.py` for problem 1, `lab10_p2.py` for problem 2, and so on.

1. Open a problem on the website and press **Download lab10_pN.py**. Open it in IDLE or VS Code.
2. Do the example by hand first. Draw the stack as a pile, and cross out what you pop.
3. Write the Python. Keep the file name.
4. Run the tests. **On the website:** on the same problem page, press **Upload** and choose your file. The tests run by themselves. **On your computer:** put your files in the same folder as `test_lab10.py`, then run:

   ```
   python test_lab10.py        # all problems you have files for
   python test_lab10.py 4      # only problem 4
   ```

5. Read every `FAIL` line. It shows the call, the expected answer and your answer. Fix your file and upload it again.

### Rules

- No `input()`. No `print()` for the answer — use `return`.
- Use a Python list as your stack, and only its end: `append(x)` to push, `pop()` to pop, `stack[-1]` to look at the top.
- Before you pop or look at the top, ask: is the stack empty?
- Keep the function names exactly as written.
- Do not edit `test_lab10.py`.

### What to submit

| Problem | Submit |
|---|---|
| 1–6 | `lab10_p1.py` … `lab10_p6.py`, uploaded on each problem page |
| 7–8 (optional) | only if you want more practice |

---

## Problem 1 — Undo

<!-- stars: 1.5 -->

Somebody writes words. The action `"undo"` takes away the **last word that is still there**. If there is no word, it does nothing. Return the list of words at the end.

```python
def undo(actions):
```

| Call | Returns |
|---|---|
| `undo(["hi", "you", "undo", "all"])` | `["hi", "all"]` |
| `undo(["a", "b", "undo", "undo"])` | `[]` |
| `undo(["undo", "x"])` | `["x"]` |

<details><summary>Hint 1 — the idea</summary>

Play the first example with paper cards. Where do you put a new word? Which word does `undo` take away?

</details>

<details><summary>Hint 2 — the steps</summary>

1. Start with an empty stack.
2. Go through the actions.
3. Is it `"undo"`? Pop, but only if there is something on the stack.
4. If not, push the word.
5. The stack **is** the answer.

</details>

<details><summary>Hint 3 — watch out</summary>

`IndexError: pop from empty list`? This happens in the third example: `undo` comes first. Ask if the stack is empty before you pop.

</details>

---

## Problem 2 — Where Am I?

<!-- stars: 2 -->

You walk through folders on a computer. You start in the main folder.

- `".."` = go back one folder. In the main folder nothing happens.
- `"."` = stay here.
- Any other text = go into the folder with this name.

Return the way from the main folder to where you are, as a text: the names joined with `"/"`. In the main folder return `""`.

```python
def where_am_i(steps):
```

| Call | Returns |
|---|---|
| `where_am_i(["music", "rock", "..", "pop"])` | `"music/pop"` |
| `where_am_i(["a", ".", "b"])` | `"a/b"` |
| `where_am_i(["..", "x", ".."])` | `""` |

<details><summary>Hint 1 — the idea</summary>

Which folder do you leave with `".."`? The one you went into last. So what do you keep, and where do you take it away?

</details>

<details><summary>Hint 2 — the steps</summary>

Three cases, so `if`, `elif`, `else`: go back (pop, if you can), stay (do nothing), go in (push). At the end, join the stack into one text.

</details>

<details><summary>Hint 3 — watch out</summary>

`"/".join(stack)` puts the items of a list together, with a `/` between them. For an empty list it gives `""`. For "do nothing" you can write `pass`.

</details>

---

## Problem 3 — Backspace

<!-- stars: 2 -->

Somebody types on a keyboard. `#` is the backspace key: it deletes the letter before it. If there is no letter, nothing happens. Return the text on the screen.

```python
def typed(keys):
```

| Call | Returns |
|---|---|
| `typed("helo#lo")` | `"hello"` |
| `typed("ab##c")` | `"c"` |
| `typed("##a")` | `"a"` |

<details><summary>Hint 1 — the idea</summary>

Type the second example yourself: a, b, back, back, c. After every key, write down what is on the screen. Which letter goes away with a backspace?

</details>

<details><summary>Hint 2 — the steps</summary>

Go through `keys` one letter at a time. A `#` pops the last letter (if there is one). Every other key is pushed. At the end, join the letters into one text.

</details>

<details><summary>Hint 3 — watch out</summary>

`"".join(stack)` joins the letters with nothing between them. Do not cut the text with slices again and again: a stack is easier, and faster.

</details>

---

## Problem 4 — Pairs Go Away

<!-- stars: 2.5 -->

In a game, two **equal** letters side by side disappear. Then the letters around them come together, and maybe they make a new pair. Return the text when no pair is left.

```python
def pairs_away(text):
```

| Call | Returns |
|---|---|
| `pairs_away("abbaca")` | `"ca"` |
| `pairs_away("aab")` | `"b"` |
| `pairs_away("abc")` | `"abc"` |
| `pairs_away("")` | `""` |

`abbaca`: `bb` goes away, and `aaca` is left. Now `aa` goes away, and `ca` is left.

<details><summary>Hint 1 — the idea</summary>

Read the text from left to right and put every letter on a stack. When a new letter comes, which letter is its left neighbour? Even after some pairs went away?

</details>

<details><summary>Hint 2 — the steps</summary>

For every letter, look at the top of the stack:

- The top is the same letter: they are a pair. Pop the top, and do **not** push the new letter.
- Something else, or the stack is empty: push the letter.

</details>

<details><summary>Hint 3 — watch out</summary>

Why is this enough? When `bb` goes away in `abba`, the top is `a` again. The next letter is `a`: a new pair, without any extra work.

</details>

---

## Problem 5 — Strange Score

<!-- stars: 2.5 -->

A game has strange rules for its points. `notes` is a list of texts:

| Note | What it means |
|---|---|
| a number, like `"5"` or `"-2"` | a new round with this many points |
| `"C"` | cancel: the last round does not count, take it away |
| `"D"` | a new round with two times the points of the last round |
| `"+"` | a new round with the sum of the last **two** rounds |

Return the sum of all rounds at the end. The notes are always possible: there is always a last round when you need one.

```python
def total_score(notes):
```

| Call | Returns |
|---|---|
| `total_score(["5", "2", "C", "D", "+"])` | `30` |
| `total_score(["4", "D"])` | `12` |
| `total_score(["1", "C"])` | `0` |

The first example: `5` → [5]. `2` → [5, 2]. `C` → [5]. `D` → [5, 10]. `+` → [5, 10, 15]. The sum is 30.

<details><summary>Hint 1 — the idea</summary>

Do the first example on paper, one note at a time, and write down the rounds that count. Which rounds do you look at? Always the last ones.

</details>

<details><summary>Hint 2 — the steps</summary>

Keep the rounds that count on a stack, as numbers. For every note decide: pop (`C`), push the double of the top (`D`), push the sum of the two on the top (`+`), or push the number. At the end add all rounds: `sum(stack)`.

</details>

<details><summary>Hint 3 — watch out</summary>

The notes are **texts**. `"5"` is not 5: use `int(note)`. Check for `C`, `D` and `+` first, because `int("C")` crashes. The top is `stack[-1]` and the one below it is `stack[-2]`.

</details>

---

## Problem 6 — Back and Forward

<!-- stars: 3 -->

You open pages in a browser. You start on the page `"home"`.

- `"back"` = go to the page before. If there is none, stay.
- `"forward"` = undo a `"back"`. If there is nothing to undo, stay.
- Any other text = open this page. After this, `"forward"` has nothing to undo any more.

Return the page you are on at the end.

```python
def browse(actions):
```

| Call | Returns |
|---|---|
| `browse(["news", "shop", "back"])` | `"news"` |
| `browse(["news", "shop", "back", "back", "forward"])` | `"news"` |
| `browse(["news", "back", "maps", "forward"])` | `"maps"` |
| `browse(["back"])` | `"home"` |

<details><summary>Hint 1 — the idea</summary>

One stack is not enough. When you go back, the page you leave must not be lost: `forward` needs it. Where do you put it?

</details>

<details><summary>Hint 2 — the steps</summary>

Use one variable for the page you are on, and **two stacks**: pages behind you, and pages in front of you.

- **back:** the current page goes onto the front stack. The new current page comes from the behind stack.
- **forward:** the same, the other way around.
- **new page:** the current page goes onto the behind stack, and the front stack becomes empty.

</details>

<details><summary>Hint 3 — watch out</summary>

Play the third example: home → news → back → maps. After `back`, news is on the front stack. When you open maps, news must disappear from there.

</details>

---

## Problem 7 — Calculator Without Brackets *(optional)*

<!-- stars: 3.5 -->

Some calculators write the operator **after** its two numbers: `3 4 +` means 3 + 4. Then nobody needs brackets: `2 3 + 4 *` means (2 + 3) × 4.

`tokens` is a list of texts: whole numbers, `"+"`, `"-"` and `"*"`. Return the result.

```python
def calculate(tokens):
```

| Call | Returns |
|---|---|
| `calculate(["3", "4", "+"])` | `7` |
| `calculate(["2", "3", "+", "4", "*"])` | `20` |
| `calculate(["9", "2", "-"])` | `7` |

<details><summary>Hint 1 — the idea</summary>

Read `2 3 + 4 *` from left to right. When you see the `+`, which two numbers does it need? The last two. And its result is a number for the next operator.

</details>

<details><summary>Hint 2 — the steps</summary>

A number is pushed. An operator pops **two** numbers, calculates, and pushes the result. At the end there is one number on the stack: the answer.

</details>

<details><summary>Hint 3 — watch out</summary>

For `9 2 -` the first pop gives the 2 and the second pop gives the 9. The answer is 9 - 2, not 2 - 9. So give the two pops good names.

</details>

---

## Problem 8 — Wait for a Warmer Day *(optional)*

<!-- stars: 4 -->

`temps` has the temperature of every day. For every day, how many days must you wait until it is **warmer**? If no warmer day comes, write `0`.

```python
def days_to_wait(temps):
```

| Call | Returns |
|---|---|
| `days_to_wait([30, 28, 29, 33])` | `[3, 1, 1, 0]` |
| `days_to_wait([30, 30])` | `[0, 0]` |
| `days_to_wait([25, 24, 23])` | `[0, 0, 0]` |

<details><summary>Hint 1 — the idea</summary>

Two loops give the right answer, but they are O(N²). Think of days that **wait**: a day waits on a stack until a warmer day comes. When a warm day comes, whom does it free first?

</details>

<details><summary>Hint 2 — the steps</summary>

1. Start with a list full of zeros.
2. Keep the **indexes** of the waiting days on a stack.
3. For every new day: while the day on the top is colder than today, pop it. Its answer is today's index minus its own index.
4. Then today waits too: push its index.
5. Days that still wait at the end keep the 0.

</details>

<details><summary>Hint 3 — watch out</summary>

Use `while`, not `if`: one warm day can free many days. In the first example the 33 frees two days, 29 and 30.

</details>
