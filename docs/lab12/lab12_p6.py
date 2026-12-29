"""
Lab 12, Problem 6 - Sum on Every Level

Write the body of the function below. Save this file as lab12_p6.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab12.py 6
"""


class Node:
    """One node: a value and up to two children. Do not change this class."""

    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right


def level_sums(root):
    """Return the sum of every level, from top to bottom.

    level_sums(TREE(5, 3, 8, None, 4)) -> [5, 11, 4]
    """
