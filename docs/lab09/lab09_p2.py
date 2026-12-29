"""
Lab 09, Problem 2 - The Biggest Value

Write the body of the function below. Save this file as lab09_p2.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab09.py 2
"""


class Node:
    """One node: a value and an arrow to the next node. Do not change this class."""

    def __init__(self, value, next=None):
        self.value = value
        self.next = next


def biggest(head):
    """Return the biggest value, or None for an empty list.

    biggest((3 -> 9 -> 2)) -> 9
    """
