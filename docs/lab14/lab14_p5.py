"""
Lab 14, Problem 5 - Can I Get There?

Write the body of the function below. Save this file as lab14_p5.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab14.py 5
"""


def can_reach(graph, start, goal):
    """Return True if there is a way from start to goal.

    can_reach({"A": ["B"], "B": ["A", "C"], "C": ["B"], "D": []}, "A", "C") -> True
    """
