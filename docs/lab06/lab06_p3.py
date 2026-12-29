"""
Lab 06, Problem 3 - Guess the Number

Write the body of the function below. Save this file as lab06_p3.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab06.py 3
"""


def count_guesses(n, secret):
    """Return how many guesses you need when you always guess the middle.

    The secret is a whole number from 1 to n.
    count_guesses(10, 8) -> 2   (the guesses are 5 and 8)
    """
