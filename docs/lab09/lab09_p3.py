"""
Lab 09, Problem 3 - From List to Nodes

Write the body of the function below. Save this file as lab09_p3.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab09.py 3
"""


class Node:
    """One node: a value and an arrow to the next node. Do not change this class."""

    def __init__(self, value, next=None):
        self.value = value
        self.next = next


def make_nodes(values):
    """Return the first node of a linked list with these values.

    make_nodes([4, 7, 1]) -> (4 -> 7 -> 1)
    """
