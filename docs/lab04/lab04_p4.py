"""
Lab 04, Problem 4 - Fraction

Write the methods of the classes below. Save this file as lab04_p4.py.
- Do NOT use input(). The test file makes objects and calls the methods for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab04.py 4
"""


class Fraction:
    """f = Fraction(3, 4) -> str(f) is "3/4", f.to_float() is 0.75."""

    def __init__(self, top, bottom):
        """Store top and bottom as self.top and self.bottom."""

    def to_float(self):
        """Return top / bottom."""

    def add(self, other):
        """Return a NEW Fraction: self + other. Top = a.top*b.bottom + b.top*a.bottom, bottom = a.bottom*b.bottom."""

    def __str__(self):
        """Return the text "top/bottom", for example "3/4"."""
