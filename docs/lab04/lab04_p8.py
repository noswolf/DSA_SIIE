"""
Lab 04, Problem 8 - Student Grades

Write the methods of the classes below. Save this file as lab04_p8.py.
- Do NOT use input(). The test file makes objects and calls the methods for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab04.py 8
"""


class Student:
    """s = Student("Ann", 40, 45) -> s.total() is 85, s.grade() is "A".

    Add a class attribute here: PASS_MARK = 50 (one number shared by every student).
    """

    def __init__(self, name, midterm, final):
        """Store name, midterm and final."""

    def total(self):
        """Return midterm + final."""

    def grade(self):
        """Return "A" (80 or more), "B" (70 or more), "C" (60 or more), "D" (50 or more) or "F"."""

    def passed(self):
        """Return True if the total is at least Student.PASS_MARK."""

    def __str__(self):
        """Return "name: total (grade)", for example "Ann: 85 (A)"."""
