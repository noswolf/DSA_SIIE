"""
Lab 14, Problem 7 - The Fewest Steps

Write the body of the function below. Save this file as lab14_p7.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab14.py 7
"""


def fewest_steps(graph, start, goal):
    """Return the smallest number of lines from start to goal, or -1.

    fewest_steps({"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"], "D": ["B", "C", "E"], "E": ["D"]}, "A", "E") -> 3
    """
