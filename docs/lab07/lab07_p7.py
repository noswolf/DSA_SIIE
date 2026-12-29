"""
Lab 07, Problem 7 - Buckets of Lists

Write the body of the function below. Save this file as lab07_p7.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab07.py 7
"""


def make_table(keys, n):
    """Return a hash table with chaining: a list of n lists.

    make_table([12, 30, 7], 5) -> [[30], [], [12, 7], [], []]
    """
