"""
Lab 04, Problem 7 - Shapes

Write the methods of the classes below. Save this file as lab04_p7.py.
- Do NOT use input(). The test file makes objects and calls the methods for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab04.py 7
"""


class Shape:
    """Every shape has area() and describe(). Make Shape abstract: nobody can write Shape()."""
    name = "Shape"

    def area(self):
        """Every child class writes its own area()."""

    def describe(self):
        """Return "<name> with area <area rounded to 2 places>", for example "Circle with area 12.56"."""


class Circle(Shape):
    """c = Circle(2) -> c.area() is 12.56 (use 3.14 for pi)."""
    name = "Circle"

    def __init__(self, radius):
        """Store radius."""

    def area(self):
        """Return 3.14 * radius * radius."""


class Square(Shape):
    """s = Square(3) -> s.area() is 9."""
    name = "Square"

    def __init__(self, side):
        """Store side."""

    def area(self):
        """Return side * side."""
