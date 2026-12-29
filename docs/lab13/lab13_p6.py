"""
Lab 13, Problem 6 - Is It a BST?

Write the body of the function below. Save this file as lab13_p6.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab13.py 6
"""


class Node:
    """One node: a value and up to two children. Do not change this class."""

    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right


def is_bst(root):
    """Return True if every left side is smaller and every right side is bigger.

    is_bst(TREE(5, 3, 8)) -> True
    """
