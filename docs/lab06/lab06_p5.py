"""
Lab 06, Problem 5 - The First Bad One

Write the body of the function below. Save this file as lab06_p5.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab06.py 5
"""


def first_bad(items):
    """Return the index of the first "bad" item, or -1.

    All the "ok" items come before all the "bad" items.
    first_bad(["ok", "ok", "bad", "bad", "bad"]) -> 2
    """
