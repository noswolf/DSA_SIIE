"""
Lab 12, Problem 8 - A Way with This Sum

Write the body of the function below. Save this file as lab12_p8.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab12.py 8
"""


class Node:
    """One node: a value and up to two children. Do not change this class."""

    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right


def has_path(root, target):
    """Return True if a way from the root to a leaf has this sum.

    has_path(TREE(5, 3, 8, None, 4), 12) -> True
    """
