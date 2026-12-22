"""
Lab 04, Problem 10 - Vehicles

Write the methods of the classes below. Save this file as lab04_p10.py.
- Do NOT use input(). The test file makes objects and calls the methods for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab04.py 10
"""


class Vehicle:
    """v = Vehicle(25); v.move() -> "Moved", and v.fuel is 15."""

    def __init__(self, fuel):
        """Store fuel."""

    def refuel(self, amount):
        """Add amount to fuel. Return the fuel now."""

    def move(self):
        """Uses 10 fuel: return "Moved". Not enough fuel: change nothing and return "Please add fuel."."""


class Car(Vehicle):
    """c = Car(120); c.move() -> "Drove", and c.fuel is 70."""

    def move(self):
        """Uses 50 fuel: return "Drove". Not enough fuel: change nothing and return "Please add fuel."."""


class Plane(Vehicle):
    """p = Plane(300); p.move() -> "Flew", and p.fuel is 100."""

    def move(self):
        """Uses 200 fuel: return "Flew". Not enough fuel: change nothing and return "Please add fuel."."""
