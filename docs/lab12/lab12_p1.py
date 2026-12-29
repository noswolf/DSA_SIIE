"""
Lab 12, Problem 1 - Count the Leaves

Write the body of the function below. Save this file as lab12_p1.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab12.py 1
"""


class Node:
    """One node: a value and up to two children. Do not change this class."""

    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right


def count_leaves(root):
    """Return how many nodes have no children.

    count_leaves(TREE(5, 3, 8)) -> 2
    """
