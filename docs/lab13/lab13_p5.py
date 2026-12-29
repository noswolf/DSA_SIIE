"""
Lab 13, Problem 5 - The Closest Number

Write the body of the function below. Save this file as lab13_p5.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab13.py 5
"""


class Node:
    """One node: a value and up to two children. Do not change this class."""

    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right


def closest(root, x):
    """Return the value closest to x (the smaller one if two are equally close).

    closest(TREE(50, 30, 70, 20, 40), 43) -> 40
    """
