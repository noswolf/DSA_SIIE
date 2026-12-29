"""
Lab 09, Problem 8 - Is There a Loop?

Write the body of the function below. Save this file as lab09_p8.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab09.py 8
"""


class Node:
    """One node: a value and an arrow to the next node. Do not change this class."""

    def __init__(self, value, next=None):
        self.value = value
        self.next = next


def has_loop(head):
    """Return True if an arrow points back to an earlier node.

    has_loop((1 -> 2 -> 3 -> back to 2)) -> True
    """
