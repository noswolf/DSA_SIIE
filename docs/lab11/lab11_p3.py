"""
Lab 11, Problem 3 - Where Is the Front?

Write the body of the function below. Save this file as lab11_p3.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab11.py 3
"""


def ring_state(n, actions):
    """Return [front, rear, size] of a circular queue after all actions.

    ring_state(4, ["in", "in", "out"]) -> [1, 2, 1]
    """
