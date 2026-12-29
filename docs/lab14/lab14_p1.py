"""
Lab 14, Problem 1 - Count the Lines

Write the body of the function below. Save this file as lab14_p1.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab14.py 1
"""


def count_lines(graph):
    """Return how many lines an undirected graph has.

    count_lines({"A": ["B", "C"], "B": ["A"], "C": ["A"]}) -> 2
    """
