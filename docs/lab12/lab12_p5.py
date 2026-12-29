"""
Lab 12, Problem 5 - Twins

Write the body of the function below. Save this file as lab12_p5.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab12.py 5
"""


class Node:
    """One node: a value and up to two children. Do not change this class."""

    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right


def same_tree(first, second):
    """Return True if both trees have the same shape and values.

    same_tree(TREE(1, 2, 3), TREE(1, 2, 3)) -> True
    """
