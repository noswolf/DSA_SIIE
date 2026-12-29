"""
Lab 13, Problem 8 - Build a Good Tree

Write the body of the function below. Save this file as lab13_p8.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab13.py 8
"""


class Node:
    """One node: a value and up to two children. Do not change this class."""

    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right


def build_tree(nums):
    """Build the lowest BST from sorted numbers. Root = index len(nums) // 2.

    build_tree([1, 2, 3]) -> TREE(2, 1, 3)
    """
