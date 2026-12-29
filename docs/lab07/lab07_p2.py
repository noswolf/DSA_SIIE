"""
Lab 07, Problem 2 - Count the Collisions

Write the body of the function below. Save this file as lab07_p2.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab07.py 2
"""


def count_collisions(keys, n):
    """Return how many keys find their bucket (key % n) already taken.

    count_collisions([15, 22, 6], 7) -> 1
    """
