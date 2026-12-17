"""
Lab 04, Problem 7 - Follow the Chain

Write the methods of the class below. Save this file as lab04_p7.py.
- Do NOT use input(). The test file makes objects and calls the methods for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab04.py 7
"""


class Chain:
    """c = Chain(["C", "A", "B"], [None, 2, 0], 1) -> c.to_list() is ["A", "B", "C"]."""

    def __init__(self, values, nxt, head):
        """Keep values, nxt and head."""

    def to_list(self):
        """Walk from head, following nxt. Return the items in chain order."""

    def length(self):
        """Return how many items are in the chain (walk it)."""

    def insert_after(self, i, value):
        """Add value at the end of values, link it right after item i. Return its index."""
