"""
Lab 11, Problem 5 - Calls in the Last 10 Minutes

Write the body of the function below. Save this file as lab11_p5.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab11.py 5
"""


def recent_calls(times):
    """For every call: how many calls from t - 10 to t.

    recent_calls([1, 5, 11, 12]) -> [1, 2, 3, 3]
    """
