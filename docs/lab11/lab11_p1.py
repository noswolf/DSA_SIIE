"""
Lab 11, Problem 1 - Who Is Served?

Write the body of the function below. Save this file as lab11_p1.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab11.py 1
"""


def serve(events):
    """Return the served people. "next" serves the first one in the line.

    serve(["Ann", "Bob", "next", "Cat", "next"]) -> ["Ann", "Bob"]
    """
