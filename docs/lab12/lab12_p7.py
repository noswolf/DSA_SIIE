"""
Lab 12, Problem 7 - In the Mirror

Write the body of the function below. Save this file as lab12_p7.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab12.py 7
"""


class Node:
    """One node: a value and up to two children. Do not change this class."""

    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right


def mirror(root):
    """Swap left and right at every node. Return the root.

    mirror(TREE(5, 3, 8)) -> TREE(5, 8, 3)
    """
