"""
Lab 14, Problem 2 - Build the Graph

Write the body of the function below. Save this file as lab14_p2.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab14.py 2
"""


def make_graph(nodes, lines):
    """Return the graph as a dictionary: node -> list of neighbours.

    make_graph(["A", "B", "C"], [["A", "B"], ["A", "C"]]) -> {"A": ["B", "C"], "B": ["A"], "C": ["A"]}
    """
