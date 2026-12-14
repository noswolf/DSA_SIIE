"""
Lab 02, Problem 7 (in class) - 3 n + 1

Write the body of the function below. Save this file as lab02_p7.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab02.py 7
"""


def collatz_length(n):
    """Return how many numbers are in the 3n + 1 list that starts at n (n is 1 or more).

    Even n -> n // 2, odd n -> 3 * n + 1, stop at 1. Count n and the last 1.
    collatz_length(6) -> 9   (6 3 10 5 16 8 4 2 1)
    collatz_length(1) -> 1
    """
