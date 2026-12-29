"""
Lab 11, Problem 2 - Hot Potato

Write the body of the function below. Save this file as lab11_p2.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab11.py 2
"""


def last_player(names, k):
    """The potato moves k times, then the holder is out. Return the last player.

    last_player(["Ann", "Bob", "Cat"], 1) -> "Cat"
    """
