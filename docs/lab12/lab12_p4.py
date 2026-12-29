"""
Lab 12, Problem 4 - How Many Levels?

Write the body of the function below. Save this file as lab12_p4.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab12.py 4
"""


class Node:
    """One node: a value and up to two children. Do not change this class."""

    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right


def levels(root):
    """Return the number of levels.

    levels(TREE(5, 3, 8)) -> 2
    """
