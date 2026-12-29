# Lab 14 — Graphs

**Goal:** read a graph, and find out what you can reach.

Like the other labs, you will **not** use `input()`. Each problem is a **function**: it gets its values from its **parameters** and gives the answer back with **`return`**. A test file calls your functions and checks the answers.

> Before this lab: the Python guide pages of Module 14 (lines between things, BFS, DFS, Dijkstra).

> This is **Lab 14 on this website**. It is not the course's Lab 11 notebook, where you write DFS, BFS and Dijkstra. You still do those.

---

## The graphs in this lab

There are no classes here. A graph is a **dictionary**: every node has a list of its neighbours.

```python
graph = {
    "A": ["B", "C"],
    "B": ["A"],
    "C": ["A"],
    "D": [],
}
```

```
    A --- B
    |
    C          D
```

- `graph["A"]` is the list of neighbours of A.
- `for node in graph:` goes through all nodes.
- If a line goes in both directions, it is in **both** lists: B is in the list of A, and A is in the list of B.
- D has no lines, but it is a node too.

---

## How to work

Each problem has its own file: `lab14_p1.py` for problem 1, `lab14_p2.py` for problem 2, and so on.

1. Open a problem on the website and press **Download lab14_pN.py**. Open it in IDLE or VS Code.
2. Do the example by hand first. Draw the graph: circles and lines. Put a tick on every node you have visited.
3. Write the Python. Keep the file name.
4. Run the tests. **On the website:** on the same problem page, press **Upload** and choose your file. The tests run by themselves. **On your computer:** put your files in the same folder as `test_lab14.py`, then run:

   ```
   python test_lab14.py        # all problems you have files for
   python test_lab14.py 4      # only problem 4
   ```

5. Read every `FAIL` line. It shows the call, the expected answer and your answer. Fix your file and upload it again.

### Rules

- No `input()`. No `print()` for the answer — use `return`.
- Before you visit a node, ask: was I here already? A graph can have circles, and without this question your program never ends.
- Remember visited nodes in a `set`: `seen = set()`, `seen.add(node)`, `node in seen`.
- Keep the function names exactly as written.
- Do not edit `test_lab14.py`.

### What to submit

| Problem | Submit |
|---|---|
| 1–6 | `lab14_p1.py` … `lab14_p6.py`, uploaded on each problem page |
| 7–8 (optional) | only if you want more practice |

---

## Problem 1 — Count the Lines

<!-- stars: 1.5 -->

`graph` is an undirected graph: every line is in the lists of **both** its nodes. Return how many lines there are.

```python
def count_lines(graph):
```

| Call | Returns |
|---|---|
| `count_lines({"A": ["B", "C"], "B": ["A"], "C": ["A"]})` | `2` |
| `count_lines({"A": [], "B": []})` | `0` |
| `count_lines({})` | `0` |

<details><summary>Hint 1 — the idea</summary>

Draw the first graph. How many lines do you see? Now count all names in all lists. Why is it not the same number?

</details>

<details><summary>Hint 2 — the steps</summary>

Add the lengths of all lists. Every line is counted two times, once at each end. What do you do with the sum?

</details>

<details><summary>Hint 3 — watch out</summary>

`graph.values()` gives you all the lists. Use `//` to halve, so the answer is a whole number and not `2.0`.

</details>

---

## Problem 2 — Build the Graph

<!-- stars: 2 -->

Make the dictionary of an **undirected** graph. `nodes` is a list of all names. `lines` is a list of pairs: `["A", "B"]` is a line between A and B. Every node is a key, even without lines. Put the neighbours into the lists in the order of `lines`.

```python
def make_graph(nodes, lines):
```

| Call | Returns |
|---|---|
| `make_graph(["A", "B", "C"], [["A", "B"], ["A", "C"]])` | `{"A": ["B", "C"], "B": ["A"], "C": ["A"]}` |
| `make_graph(["A", "B"], [])` | `{"A": [], "B": []}` |

<details><summary>Hint 1 — the idea</summary>

Start with all nodes and empty lists. What changes in the dictionary when you read the line A-B? There are **two** changes.

</details>

<details><summary>Hint 2 — the steps</summary>

1. Give every node an empty list.
2. For every line with the two ends a and b: put b into the list of a, and put a into the list of b.

</details>

<details><summary>Hint 3 — watch out</summary>

`for a, b in lines:` takes the two names of a pair at once. Give every node its **own** new list `[]` inside the loop.

</details>

---

## Problem 3 — The Famous Person

<!-- stars: 2.5 -->

`knows` is a **directed** graph: `knows["Ann"]` is the list of people Ann knows. A famous person is known by **everybody else**, but knows **nobody**. Return the name, or `None` if there is no such person.

```python
def famous(knows):
```

| Call | Returns |
|---|---|
| `famous({"Ann": ["Bob"], "Bob": [], "Cat": ["Ann", "Bob"]})` | `"Bob"` |
| `famous({"Ann": ["Bob"], "Bob": ["Ann"]})` | `None` |
| `famous({"Ann": [], "Bob": []})` | `None` |

With only one person in the graph, this person is famous: there is nobody else.

<details><summary>Hint 1 — the idea</summary>

Which list must be empty? And how many arrows must point to the famous person?

</details>

<details><summary>Hint 2 — the steps</summary>

1. Count for every person how many people know them.
2. Look for a person with an empty list **and** a count of "all people minus one".

</details>

<details><summary>Hint 3 — watch out</summary>

For the counting you need a dictionary with 0 for every person at the start. Then go through all lists and add 1 for every name you read.

</details>

---

## Problem 4 — How Long Is the Way?

<!-- stars: 2.5 -->

Now the lines have numbers. `roads["A"]` is a dictionary: the neighbours of A, and how many kilometres it is to them. `way` is a list of nodes that you want to visit in this order.

Return the length of the way. If there is no road between two nodes of the way, return `-1`.

```python
def way_length(roads, way):
```

| Call | Returns |
|---|---|
| `way_length({"A": {"B": 4, "C": 1}, "B": {"D": 5}, "C": {"B": 2}, "D": {}}, ["A", "C", "B"])` | `3` |
| `way_length({"A": {"B": 4}, "B": {}}, ["B", "A"])` | `-1` |
| `way_length({"A": {}}, ["A"])` | `0` |

In the second example there is a road from A to B, but not from B to A.

<details><summary>Hint 1 — the idea</summary>

The way A, C, B has two steps: from A to C, and from C to B. A way with 5 nodes, how many steps does it have?

</details>

<details><summary>Hint 2 — the steps</summary>

Go through the steps, with an index. In every step you have a start (`way[i]`) and an end (`way[i + 1]`). Is the end a neighbour of the start? Then add the kilometres. If not, return -1 at once.

</details>

<details><summary>Hint 3 — watch out</summary>

`roads["A"]` is a dictionary, so `roads["A"]["C"]` is the number of kilometres. Ask with `in` first, or you get a `KeyError`. The last node has no next one: stop the loop one earlier.

</details>

---

## Problem 5 — Can I Get There?

<!-- stars: 3 -->

Return `True` if you can walk along the lines from `start` to `goal`, else `False`. If start and goal are the same node, the answer is `True`. The graph can have cycles.

```python
def can_reach(graph, start, goal):
```

| Call | Returns |
|---|---|
| `can_reach({"A": ["B"], "B": ["A", "C"], "C": ["B"], "D": []}, "A", "C")` | `True` |
| `can_reach({"A": ["B"], "B": ["A", "C"], "C": ["B"], "D": []}, "A", "D")` | `False` |
| `can_reach({"A": []}, "A", "A")` | `True` |

<details><summary>Hint 1 — the idea</summary>

Start at `start` and visit everything you can reach. Did you see the goal? Play it on the drawing, and tick every node you visit.

</details>

<details><summary>Hint 2 — the steps</summary>

You need two things: the nodes you have **seen**, and the nodes you still have to **visit**.

1. Put the start into both.
2. As long as there is something to visit: take one node out. Is it the goal?
3. Look at its neighbours. Whom have you not seen yet? Mark them as seen, and put them on the list to visit.
4. Nothing left to visit, and no goal? Then you cannot get there.

</details>

<details><summary>Hint 3 — watch out</summary>

Take from the end (`pop()`, a stack) or from the front (`popleft()`, a queue): both are right here, because you only ask **if** you can get there. If the website says TIMEOUT, or the test on your computer never stops (press Ctrl+C), you visit the same nodes again and again: check your `seen` set.

</details>

---

## Problem 6 — Rooms and Keys

<!-- stars: 3 -->

There are `n` rooms, 0 to n - 1. Only room 0 is open. In every room lie some keys: `rooms[i]` is the list of the room numbers whose keys lie in room `i`. Can you open **all** rooms? Return `True` or `False`.

```python
def open_all(rooms):
```

| Call | Returns |
|---|---|
| `open_all([[1], [2], []])` | `True` |
| `open_all([[1], [0], [1]])` | `False` |
| `open_all([[]])` | `True` |

In the second example nobody finds the key for room 2.

<details><summary>Hint 1 — the idea</summary>

Where is the graph? A room is a node. What is an arrow?

</details>

<details><summary>Hint 2 — the steps</summary>

It is the same walk as in the problem before, but without a goal. Start in room 0 and visit all rooms you can open. At the end, compare how many rooms you have seen with how many there are.

</details>

<details><summary>Hint 3 — watch out</summary>

`rooms` is a list, not a dictionary: the room number is the index. So `rooms[3]` gives the keys in room 3.

</details>

---

## Problem 7 — The Fewest Steps *(optional)*

<!-- stars: 3.5 -->

Return the **smallest** number of lines from `start` to `goal`. The same node: `0`. No way: `-1`.

```python
def fewest_steps(graph, start, goal):
```

| Call | Returns |
|---|---|
| `fewest_steps({"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"], "D": ["B", "C", "E"], "E": ["D"]}, "A", "E")` | `3` |
| `fewest_steps({"A": ["B"], "B": ["A"], "C": []}, "A", "C")` | `-1` |
| `fewest_steps({"A": []}, "A", "A")` | `0` |

<details><summary>Hint 1 — the idea</summary>

Which walk goes ring by ring: BFS or DFS? In which ring is the goal?

</details>

<details><summary>Hint 2 — the steps</summary>

Use a queue. Remember for every node how many steps it is from the start. A new neighbour has one step more than the node you come from.

</details>

<details><summary>Hint 3 — watch out</summary>

A dictionary `steps = {start: 0}` can do two jobs: it knows the numbers, and `other in steps` tells you if you have seen a node.

</details>

---

## Problem 8 — Count the Islands *(optional)*

<!-- stars: 4 -->

`grid` is a map: a list of texts. `#` is land and `.` is water. Land that touches up, down, left or right belongs to the same island (not over the corner). Return the number of islands.

```python
def count_islands(grid):
```

| Call | Returns |
|---|---|
| `count_islands(["##.", "...", ".##"])` | `2` |
| `count_islands(["#.#", ".#.", "#.#"])` | `5` |
| `count_islands(["..."])` | `0` |
| `count_islands([])` | `0` |

<details><summary>Hint 1 — the idea</summary>

Where is the graph? Every piece of land is a node, and its neighbours are the four places around it. When do you find a **new** island?

</details>

<details><summary>Hint 2 — the steps</summary>

1. Go through all places of the map.
2. Land that you have not seen: a new island, count 1.
3. From there, walk over the whole island and mark every piece as seen. So it is never counted again.

</details>

<details><summary>Hint 3 — watch out</summary>

A place is a pair `(row, col)`, and you can put it into a set. The neighbours are `(row + 1, col)`, `(row - 1, col)`, `(row, col + 1)`, `(row, col - 1)`. Check first that they are on the map: `0 <= row < len(grid)`. Index -1 does not crash, it looks at the other side!

</details>
