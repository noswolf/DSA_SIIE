"""
Lab 14, Problem 4 - How Long Is the Way?

Write the body of the function below. Save this file as lab14_p4.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab14.py 4
"""


def way_length(roads, way):
    """Return the length of the way, or -1 if a road is missing.

    way_length({"A": {"B": 4, "C": 1}, "B": {"D": 5}, "C": {"B": 2}, "D": {}}, ["A", "C", "B"]) -> 3
    """
