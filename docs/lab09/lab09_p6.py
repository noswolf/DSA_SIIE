"""
Lab 09, Problem 6 - Keep Every Second Node

Write the body of the function below. Save this file as lab09_p6.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab09.py 6
"""


class Node:
    """One node: a value and an arrow to the next node. Do not change this class."""

    def __init__(self, value, next=None):
        self.value = value
        self.next = next


def every_second(head):
    """Keep the 1st, 3rd, 5th ... node. Return the head.

    every_second((1 -> 2 -> 3 -> 4 -> 5)) -> (1 -> 3 -> 5)
    """
