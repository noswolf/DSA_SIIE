"""
Lab 04, Problem 9 - Wallet and Employee

Write the methods of the classes below. Save this file as lab04_p9.py.
- Do NOT use input(). The test file makes objects and calls the methods for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab04.py 9
"""


class Wallet:
    """w = Wallet(100); w.pay(30) -> True, and w.balance is 70."""

    def __init__(self, balance):
        """Store balance."""

    def pay(self, amount):
        """If there is enough money: take amount away and return True. Else change nothing and return False."""


class Employee:
    """e = Employee("Ann", Wallet(100)) -> e.energy is 50."""

    def __init__(self, name, wallet):
        """Store name and wallet. Energy starts at 50."""

    def buy(self, price, energy):
        """Pay price from the wallet. If it worked: add energy (100 at most) and return True. Else return False."""

    def work(self, hours):
        """Lose 10 energy for each hour (0 at least). Return the energy left."""
