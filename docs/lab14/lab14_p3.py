"""
Lab 14, Problem 3 - The Famous Person

Write the body of the function below. Save this file as lab14_p3.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab14.py 3
"""


def famous(knows):
    """Return who is known by all others and knows nobody, or None.

    famous({"Ann": ["Bob"], "Bob": [], "Cat": ["Ann", "Bob"]}) -> "Bob"
    """
