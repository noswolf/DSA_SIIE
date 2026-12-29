"""
Lab 10, Problem 8 - Wait for a Warmer Day

Write the body of the function below. Save this file as lab10_p8.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab10.py 8
"""


def days_to_wait(temps):
    """For every day: how many days until a warmer one (0 = never).

    days_to_wait([30, 28, 29, 33]) -> [3, 1, 1, 0]
    """
