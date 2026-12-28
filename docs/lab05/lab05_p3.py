"""
Lab 05, Problem 3 - Add to the Menu

Write the body of the function below. Save this file as lab05_p3.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab05.py 3
"""


def insert_at(data, size, k, value):
    """Put value at index k. The items from index k on move one place to the right.

    insert_at(["rice", "soup", "cake", None], 3, 1, "fish") -> ["rice", "fish", "soup", "cake"]
    size is how many places are used. The free places hold None.
    """
