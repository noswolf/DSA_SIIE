"""
Lab 09, Problem 5 - Remove the Repeats

Write the body of the function below. Save this file as lab09_p5.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab09.py 5
"""


class Node:
    """One node: a value and an arrow to the next node. Do not change this class."""

    def __init__(self, value, next=None):
        self.value = value
        self.next = next


def remove_repeats(head):
    """Keep every value of a sorted list only once. Return the head.

    remove_repeats((1 -> 1 -> 2 -> 3 -> 3)) -> (1 -> 2 -> 3)
    """
