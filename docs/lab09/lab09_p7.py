"""
Lab 09, Problem 7 - Turn It Around

Write the body of the function below. Save this file as lab09_p7.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab09.py 7
"""


class Node:
    """One node: a value and an arrow to the next node. Do not change this class."""

    def __init__(self, value, next=None):
        self.value = value
        self.next = next


def turn_around(head):
    """Turn the list around. Return the new head.

    turn_around((1 -> 2 -> 3)) -> (3 -> 2 -> 1)
    """
