"""
Lab 07, Problem 1 - Which Bucket?

Write the body of the function below. Save this file as lab07_p1.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab07.py 1
"""


def find_buckets(keys, n):
    """Return a list with the bucket number (key % n) of every key.

    find_buckets([37, 50, 12], 7) -> [2, 1, 5]
    """
