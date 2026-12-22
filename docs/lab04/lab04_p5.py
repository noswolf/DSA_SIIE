"""
Lab 04, Problem 5 - Library

Write the methods of the classes below. Save this file as lab04_p5.py.
- Do NOT use input(). The test file makes objects and calls the methods for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab04.py 5
"""


class Library:
    """lib = Library("City"); lib.add(Book("Dune", 1965)) -> 1."""

    def __init__(self, name):
        """Store name as self.name. Start with an empty list of books."""

    def add(self, book):
        """Put book in the list. Return how many books the library has now."""

    def count_available(self):
        """Return how many books are not borrowed."""

    def borrow(self, title):
        """Find the book with this title and borrow it. Return True if it worked, else False."""

    def titles_after(self, year):
        """Return a list of the titles of books from after year, in the order they were added."""


class Book:
    """b = Book("Dune", 1965) -> b.available is True."""

    def __init__(self, title, year):
        """Store title and year. A new book is available (self.available = True)."""

    def borrow(self):
        """If available: make it not available and return True. Else return False."""

    def give_back(self):
        """Make the book available again."""
