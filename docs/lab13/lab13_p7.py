"""
Lab 13, Problem 7 - Number k from Below

Write the body of the function below. Save this file as lab13_p7.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab13.py 7
"""


class Node:
    """One node: a value and up to two children. Do not change this class."""

    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right


def kth_smallest(root, k):
    """Return the k-th smallest value (k starts at 1).

    kth_smallest(TREE(50, 30, 70, 20, 40), 1) -> 20
    """
