# Lab 11 — Queues

**Goal:** use a queue when the first thing that came must go first.

Like the other labs, you will **not** use `input()`. Each problem is a **function**: it gets its values from its **parameters** and gives the answer back with **`return`**. A test file calls your functions and checks the answers.

> Before this lab: the Python guide pages of Module 11 (enqueue, dequeue, the ring).

> This is **Lab 11 on this website**. It is not the course's Lab 8 notebook. There you finish a queue class. You still do those.

---

## How to work

Each problem has its own file: `lab11_p1.py` for problem 1, `lab11_p2.py` for problem 2, and so on.

1. Open a problem on the website and press **Download lab11_pN.py**. Open it in IDLE or VS Code.
2. Do the example by hand first. Draw the line of people. Cross out who leaves at the front, and write new ones at the back.
3. Write the Python. Keep the file name.
4. Run the tests. **On the website:** on the same problem page, press **Upload** and choose your file. The tests run by themselves. **On your computer:** put your files in the same folder as `test_lab11.py`, then run:

   ```
   python test_lab11.py        # all problems you have files for
   python test_lab11.py 4      # only problem 4
   ```

5. Read every `FAIL` line. It shows the call, the expected answer and your answer. Fix your file and upload it again.

### Rules

- No `input()`. No `print()` for the answer — use `return`.
- Use `deque` from `collections` as your queue (guide page "A queue in Python"): `append(x)` at the back, `popleft()` at the front. A list with `pop(0)` passes the tests too, but it is slow for long queues.
- Before you take somebody out, ask: is the queue empty?
- Do not change a list you get. `deque(names)` and `list(names)` make a copy, and you can change the copy.
- Keep the function names exactly as written.
- Do not edit `test_lab11.py`.

### What to submit

| Problem | Submit |
|---|---|
| 1–6 | `lab11_p1.py` … `lab11_p6.py`, uploaded on each problem page |
| 7–8 (optional) | only if you want more practice |

---

## Problem 1 — Who Is Served?

<!-- stars: 1.5 -->

A shop has one line. `events` says what happens: a **name** means that this person joins the line, and `"next"` means that the first person is served and leaves. If nobody waits, `"next"` does nothing.

Return the names of the served people, in order.

```python
def serve(events):
```

| Call | Returns |
|---|---|
| `serve(["Ann", "Bob", "next", "Cat", "next"])` | `["Ann", "Bob"]` |
| `serve(["next", "Ann"])` | `[]` |
| `serve(["Ann", "next", "next"])` | `["Ann"]` |

<details><summary>Hint 1 — the idea</summary>

Play the first example with paper cards. Where do you put a new card? Which card do you take?

</details>

<details><summary>Hint 2 — the steps</summary>

1. An empty queue for the people who wait, an empty list for the served people.
2. Go through the events.
3. `"next"`: if somebody waits, take the first one out of the queue and add the name to the answer.
4. A name: this person goes to the back of the queue.

</details>

<details><summary>Hint 3 — watch out</summary>

Compare with "Undo" in Lab 10. The code looks almost the same. The only difference is **which end** you take from: `pop()` takes the newest, `popleft()` takes the oldest.

</details>

---

## Problem 2 — Hot Potato

<!-- stars: 2 -->

The players stand in a circle and give a hot potato around. The first player in `names` holds it. The potato moves on `k` times. Who holds it then is **out**. The game goes on with the next player, who now holds the potato. Return the name of the last player.

```python
def last_player(names, k):
```

| Call | Returns |
|---|---|
| `last_player(["Ann", "Bob", "Cat"], 1)` | `"Cat"` |
| `last_player(["Ann", "Bob"], 2)` | `"Bob"` |
| `last_player(["Ann"], 5)` | `"Ann"` |

First example: Ann gives it to Bob, Bob is out. Now Cat has it and gives it to Ann, Ann is out. Cat is the last one.

<details><summary>Hint 1 — the idea</summary>

A circle is a queue: who gives the potato away goes to the back of the line. Who stands at the front holds the potato.

</details>

<details><summary>Hint 2 — the steps</summary>

1. Put all names into a queue.
2. While more than one player is left: `k` times, take the first player out and put them at the back.
3. Now the player at the front holds the potato: take them out for good.
4. Return the only one who is left.

</details>

<details><summary>Hint 3 — watch out</summary>

Two loops, one inside the other. The outer one asks how many players are left. The inner one moves the potato `k` times. The player who goes out does **not** go to the back.

</details>

---

## Problem 3 — Where Is the Front?

<!-- stars: 2.5 -->

A circular queue has `n` places, with the indexes `0` to `n - 1`. At the start it is empty: `front` is 0, `rear` is 0 and `size` is 0. As in the guide, `rear` is the **next free place**.

`actions` is a list of `"in"` (enqueue) and `"out"` (dequeue). If the queue is full, `"in"` does nothing. If it is empty, `"out"` does nothing.

Return the list `[front, rear, size]` at the end. You only need these three numbers, not the items.

```python
def ring_state(n, actions):
```

| Call | Returns |
|---|---|
| `ring_state(4, ["in", "in", "out"])` | `[1, 2, 1]` |
| `ring_state(2, ["in", "in", "in"])` | `[0, 0, 2]` |
| `ring_state(3, ["out"])` | `[0, 0, 0]` |

<details><summary>Hint 1 — the idea</summary>

Play the first example in the ring picture of the guide. Which of the three numbers change with an `in`? Which change with an `out`?

</details>

<details><summary>Hint 2 — the steps</summary>

For `"in"`: is there a free place? Then rear goes one step and the size grows. For `"out"`: is somebody there? Then front goes one step and the size gets smaller. For one step in the ring, look at the guide page "A queue in a ring".

</details>

<details><summary>Hint 3 — watch out</summary>

In the second example, front and rear are both 0 and the queue is full. So never compare front and rear to find out if it is full. Which number tells you?

</details>

---

## Problem 4 — Tickets, Please

<!-- stars: 2.5 -->

People stand in a line to buy tickets. `tickets[i]` says how many tickets person `i` wants. But everybody can buy only **one** ticket at a time. This takes 1 minute. Who wants more goes to the back of the line again. Who has all tickets leaves.

How many minutes until person `k` has all their tickets?

```python
def wait_time(tickets, k):
```

| Call | Returns |
|---|---|
| `wait_time([2, 3, 2], 2)` | `6` |
| `wait_time([5, 1, 1, 1], 0)` | `8` |
| `wait_time([1], 0)` | `1` |

<details><summary>Hint 1 — the idea</summary>

Play the first example on paper. The first round takes 3 minutes. What does each person still want after that? The question is about person 2, so you must know who is who, even when they change places.

</details>

<details><summary>Hint 2 — the steps</summary>

1. Put the **numbers of the people** (0, 1, 2 …) into the queue, not their tickets.
2. Copy `tickets`, so you can count down.
3. Every minute: take the first person out, one ticket less for them, one minute more.
4. Do they still want tickets? Back to the line. If not, and it is person `k`: return the minutes.

</details>

<details><summary>Hint 3 — watch out</summary>

`tickets[person]` tells you how many tickets this person still wants. Work with a copy (`list(tickets)`), so the list you got does not change.

</details>

---

## Problem 5 — Calls in the Last 10 Minutes

<!-- stars: 2.5 -->

A phone writes down the minute of every call, in order. Return a list with one number for every call, in the same order: how many calls came in the **last 10 minutes**, together with this one? A call at minute `t` counts all calls from minute `t - 10` to minute `t`.

```python
def recent_calls(times):
```

| Call | Returns |
|---|---|
| `recent_calls([1, 5, 11, 12])` | `[1, 2, 3, 3]` |
| `recent_calls([1, 100])` | `[1, 1]` |
| `recent_calls([])` | `[]` |

At minute 11 the calls from minute 1 to 11 count: 1, 5 and 11. At minute 12 the call from minute 1 is too old.

<details><summary>Hint 1 — the idea</summary>

Which calls do you still need when a new call comes? Which one gets too old first? The oldest one. Where does it stand in a queue?

</details>

<details><summary>Hint 2 — the steps</summary>

For every new call:

1. Put it at the back of the queue.
2. While the call at the **front** is too old, take it out.
3. The answer for this call is the size of the queue.

</details>

<details><summary>Hint 3 — watch out</summary>

Too old means: smaller than `t - 10`. Use `while`, not `if`: after a long break many old calls must go. You never need to look behind the first one that is still young enough. Why?

</details>

---

## Problem 6 — Lunch Time

<!-- stars: 3 -->

The school has two kinds of lunch: `"rice"` and `"noodles"`. The students stand in a line, and everybody wants only one kind. The plates stand on a **pile**: `plates[0]` is the top one.

- The first student wants the top plate: they take it and leave.
- They do not want it: they go to the back of the line.
- When **nobody** in the line wants the top plate, it is over.

Return how many students get no lunch. There are as many plates as students.

```python
def no_lunch(students, plates):
```

| Call | Returns |
|---|---|
| `no_lunch(["rice", "noodles"], ["noodles", "rice"])` | `0` |
| `no_lunch(["rice", "rice"], ["rice", "noodles"])` | `1` |
| `no_lunch(["noodles", "noodles"], ["rice", "rice"])` | `2` |

<details><summary>Hint 1 — the idea</summary>

Play the first example. The students are a queue. How do you notice that nobody wants the top plate? Think about how many students went to the back, one after the other.

</details>

<details><summary>Hint 2 — the steps</summary>

1. Students into a queue. For the plates, one index is enough: it shows which plate is on top.
2. While there are students, and somebody wants the top plate: take the first student out. Either they take the plate (next plate), or they go to the back.
3. Return how many students are still in the queue.

</details>

<details><summary>Hint 3 — watch out</summary>

`plates[top] in line` asks if anybody in the queue wants the top plate. Another way: count how many students went to the back without a break. If this number is as big as the line, everybody said no.

</details>

---

## Problem 7 — Throw One, Move One *(optional)*

<!-- stars: 2.5 -->

You hold `n` cards with the numbers 1 to `n`. Card 1 is on top. As long as you have two cards or more: **throw away** the top card, then move the new top card **to the bottom**.

Return a list with two things: the list of thrown cards, in order, and the last card.

```python
def card_game(n):
```

| Call | Returns |
|---|---|
| `card_game(4)` | `[[1, 3, 2], 4]` |
| `card_game(1)` | `[[], 1]` |
| `card_game(2)` | `[[1], 2]` |

<details><summary>Hint 1 — the idea</summary>

Take four real cards and play it. Top and bottom: which end of the queue is which?

</details>

<details><summary>Hint 2 — the steps</summary>

A queue with the numbers 1 to n. In every round there are two dequeues: the first card goes to the list of thrown cards, the second one goes to the back of the queue.

</details>

---

## Problem 8 — A Queue from Two Stacks *(optional)*

<!-- stars: 3.5 -->

You have no queue, only **two stacks** (Python lists with `append()` and `pop()`, only at the end). Make them work like a queue.

`actions` has numbers (enqueue this number) and `"out"` (dequeue). Return the list of all numbers that came out, in order. `"out"` on an empty queue does nothing.

```python
def two_stacks(actions):
```

| Call | Returns |
|---|---|
| `two_stacks([1, 2, "out", 3, "out"])` | `[1, 2]` |
| `two_stacks(["out", 5, "out"])` | `[5]` |

<details><summary>Hint 1 — the idea</summary>

A stack turns the order around. What happens if you pour one stack into another one?

</details>

<details><summary>Hint 2 — the steps</summary>

New numbers go onto the stack **in**. To take one out, look at the stack **out**. If it is empty, pour everything from **in** to **out**. Now the oldest number is on top of **out**.

</details>

<details><summary>Hint 3 — watch out</summary>

Pour only when **out** is empty. If you pour earlier, new numbers land on top of older ones.

</details>
