"""
Lab 09, Problem 4 - Join Two Lists

Write the body of the function below. Save this file as lab09_p4.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab09.py 4
"""


class Node:
    """One node: a value and an arrow to the next node. Do not change this class."""

    def __init__(self, value, next=None):
        self.value = value
        self.next = next


def join(first, second):
    """Join the second list to the end of the first. Return the first node.

    join((1 -> 2), (8 -> 9)) -> (1 -> 2 -> 8 -> 9)
    """
