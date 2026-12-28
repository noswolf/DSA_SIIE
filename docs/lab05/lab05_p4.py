"""
Lab 05, Problem 4 - Off the Menu

Write the body of the function below. Save this file as lab05_p4.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab05.py 4
"""


def remove_at(data, size, k):
    """Take out the item at index k. The items after it move one place to the left.

    remove_at(["rice", "fish", "soup", None], 3, 1) -> ["rice", "soup", None, None]
    size is how many places are used. The free places hold None.
    """
