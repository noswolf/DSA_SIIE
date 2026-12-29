"""
Lab 13, Problem 4 - The Next Bigger One

Write the body of the function below. Save this file as lab13_p4.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab13.py 4
"""


class Node:
    """One node: a value and up to two children. Do not change this class."""

    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right


def next_bigger(root, x):
    """Return the smallest value bigger than x, or None.

    next_bigger(TREE(50, 30, 70, 20, 40), 30) -> 40
    """
